// Cross-App Sync Bridge (Connects User App & Admin App silently via Cloud + Local Bridge)
(function () {
  const BRIDGE_URL = 'https://cuxdregshburudugfpuo.supabase.co';
  const BRIDGE_KEY = 'sb_publishable_5Tl3jUNXXSpccKdqnKlH7g_9igNDGbj';
  const CHANNEL_NAME = 'user_admin_sync_bridge_v1';

  const SYNCED_KEYS = [
    'appConfig',
    'registeredUsers',
    'rechargeRequests',
    'withdrawalRequests',
    'ordersList',
    'adminTasks',
    'adminNotifications',
    'supportChats',
    'userSpinControls',
    'spinLogs'
  ];

  function isUserScopedKey(key) {
    return (
      key.startsWith('userSpins_') ||
      key.startsWith('claimedTasks_') ||
      key.startsWith('userBalance_') ||
      key.startsWith('userBankInfo_')
    );
  }

  function shouldSyncKey(key) {
    return SYNCED_KEYS.includes(key) || isUserScopedKey(key);
  }

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;
  let isApplyingRemote = false;
  let syncStatus = 'Synced';
  const pushTimers = {};

  // Same-browser instant bridge channel (User tab <-> Admin tab)
  let bc = null;
  try {
    if ('BroadcastChannel' in window) {
      bc = new BroadcastChannel(CHANNEL_NAME);
      bc.onmessage = function (ev) {
        if (!ev || !ev.data || ev.data.type !== 'SYNC_KEY') return;
        const { key, value } = ev.data;
        if (!key || !shouldSyncKey(key)) return;
        if (localStorage.getItem(key) !== value) {
          isApplyingRemote = true;
          try {
            origSetItem.call(localStorage, key, value);
            reconcileActiveUserSession();
          } finally {
            isApplyingRemote = false;
          }
          window.dispatchEvent(new Event('storage'));
        }
      };
    }
  } catch (e) {}

  function authHeaders() {
    const h = { 'apikey': BRIDGE_KEY };
    if (BRIDGE_KEY.startsWith('eyJ')) {
      h['Authorization'] = 'Bearer ' + BRIDGE_KEY;
    }
    return h;
  }

  function writeHeaders() {
    return {
      ...authHeaders(),
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates,return=minimal'
    };
  }

  function updateStatusBadges(stateText) {
    syncStatus = stateText;
    document.querySelectorAll('[data-sync-badge]').forEach(el => {
      el.textContent = stateText;
    });
  }

  function reconcileActiveUserSession() {
    const activePhone = localStorage.getItem('userPhone');
    if (!activePhone) return;
    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
      const u = users[activePhone];
      if (u) {
        if (typeof u.balance === 'number') {
          const syncedBal = u.balance.toFixed(2);
          if (localStorage.getItem('userBalance') !== syncedBal) {
            origSetItem.call(localStorage, 'userBalance', syncedBal);
          }
        }
        if (u.blocked) {
          origRemoveItem.call(localStorage, 'userPhone');
          if (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
            window.location.href = 'index.html';
          }
        }
      }
    } catch (e) {}
  }

  async function pushKeyToBridge(key, rawValue) {
    if (!BRIDGE_URL || !BRIDGE_KEY) return false;
    try {
      const res = await fetch(`${BRIDGE_URL}/rest/v1/app_kv_store`, {
        method: 'POST',
        headers: writeHeaders(),
        body: JSON.stringify({
          store_key: key,
          store_value: rawValue,
          updated_at: new Date().toISOString()
        })
      });

      // Also mirror structured records for clean backend reporting
      if (key === 'registeredUsers') {
        const users = JSON.parse(rawValue || '{}');
        const rows = Object.entries(users).map(([phone, u]) => ({
          phone,
          invite_code: u.inviteCode || '',
          invited_by: u.invitedBy || '',
          balance: Number(u.balance || 0),
          earnings: Number(u.earnings || 0),
          blocked: Boolean(u.blocked),
          created_at_label: u.createdAt || ''
        }));
        if (rows.length > 0) {
          await fetch(`${BRIDGE_URL}/rest/v1/platform_users`, {
            method: 'POST',
            headers: writeHeaders(),
            body: JSON.stringify(rows)
          });
        }
      } else if (key === 'rechargeRequests') {
        const list = JSON.parse(rawValue || '[]');
        if (list.length > 0) {
          const rows = list.slice(0, 50).map(r => ({
            id: r.id,
            phone: r.phone || '',
            amount: Number(r.amount || 0),
            method: r.method || '',
            sender_info: r.senderInfo || '',
            tx_ref: r.txRef || '',
            status: r.status || 'pending',
            created_time: r.time || ''
          }));
          await fetch(`${BRIDGE_URL}/rest/v1/recharge_requests`, {
            method: 'POST',
            headers: writeHeaders(),
            body: JSON.stringify(rows)
          });
        }
      } else if (key === 'withdrawalRequests') {
        const list = JSON.parse(rawValue || '[]');
        if (list.length > 0) {
          const rows = list.slice(0, 50).map(w => ({
            id: w.id,
            phone: w.phone || '',
            amount: Number(w.amount || 0),
            payment_method: w.paymentMethod || '',
            account_number: w.accountNum || '',
            status: w.status || 'pending',
            created_time: w.time || ''
          }));
          await fetch(`${BRIDGE_URL}/rest/v1/withdrawal_requests`, {
            method: 'POST',
            headers: writeHeaders(),
            body: JSON.stringify(rows)
          });
        }
      }

      if (res.ok) updateStatusBadges('Synced');
      return res.ok;
    } catch (err) {
      return false;
    }
  }

  function schedulePush(key, rawValue) {
    if (bc) {
      try { bc.postMessage({ type: 'SYNC_KEY', key, value: rawValue }); } catch (e) {}
    }
    clearTimeout(pushTimers[key]);
    pushTimers[key] = setTimeout(() => {
      pushKeyToBridge(key, rawValue);
    }, 180);
  }

  function syncActiveUserBalanceRecord(newBalStr) {
    const activePhone = localStorage.getItem('userPhone');
    if (!activePhone) return;
    const val = parseFloat(newBalStr);
    if (isNaN(val)) return;

    origSetItem.call(localStorage, `userBalance_${activePhone}`, val.toFixed(2));
    schedulePush(`userBalance_${activePhone}`, val.toFixed(2));

    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
      if (users[activePhone] && Number(users[activePhone].balance) !== val) {
        users[activePhone].balance = val;
        const serialized = JSON.stringify(users);
        origSetItem.call(localStorage, 'registeredUsers', serialized);
        schedulePush('registeredUsers', serialized);
      }
    } catch (e) {}
  }

  Storage.prototype.setItem = function (key, value) {
    const strVal = String(value);
    origSetItem.call(this, key, strVal);
    if (this === window.localStorage && !isApplyingRemote) {
      if (key === 'userBalance') {
        syncActiveUserBalanceRecord(strVal);
      } else if (shouldSyncKey(key)) {
        schedulePush(key, strVal);
      }
    }
  };

  Storage.prototype.removeItem = function (key) {
    origRemoveItem.call(this, key);
  };

  async function pullAllFromBridge() {
    if (!BRIDGE_URL || !BRIDGE_KEY) return false;
    try {
      const res = await fetch(`${BRIDGE_URL}/rest/v1/app_kv_store?select=store_key,store_value,updated_at`, {
        method: 'GET',
        headers: authHeaders()
      });
      if (!res.ok) return false;
      const rows = await res.json();
      if (!Array.isArray(rows)) return false;

      let changed = false;
      isApplyingRemote = true;
      try {
        rows.forEach(row => {
          const k = row.store_key;
          const v = row.store_value;
          if (!k || v === null || v === undefined) return;
          if (localStorage.getItem(k) !== v) {
            origSetItem.call(localStorage, k, v);
            changed = true;
          }
        });
        reconcileActiveUserSession();
      } finally {
        isApplyingRemote = false;
      }

      updateStatusBadges('Synced');
      if (changed) {
        window.dispatchEvent(new Event('storage'));
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  async function pushAllLocalToBridge() {
    const keysToPush = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && shouldSyncKey(k)) {
        keysToPush.push([k, localStorage.getItem(k)]);
      }
    }
    for (const [k, v] of keysToPush) {
      await pushKeyToBridge(k, v);
    }
    updateStatusBadges('Synced');
    return true;
  }

  window.AppBridge = window.CloudDB = {
    isConnected: () => true,
    getStatus: () => syncStatus,
    syncNow: async function () {
      await pushAllLocalToBridge();
      await pullAllFromBridge();
      updateStatusBadges('Synced');
      return true;
    },
    pullNow: pullAllFromBridge,
    pushAllNow: pushAllLocalToBridge
  };

  // Pull immediately on script load and again on DOM ready
  pullAllFromBridge();
  document.addEventListener('DOMContentLoaded', () => {
    updateStatusBadges('Synced');
    pullAllFromBridge();
  });
  window.addEventListener('focus', pullAllFromBridge);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') pullAllFromBridge();
  });
  setInterval(() => {
    if (document.visibilityState === 'visible') pullAllFromBridge();
  }, 2000);
})();
