// Cloud Database Synchronization Layer (Supabase REST + Automatic Background Sync)
(function () {
  const DB_CFG_KEY = 'supabaseDbConfig';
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

  const DEFAULT_SUPABASE_URL = 'https://cuxdregshburudugfpuo.supabase.co';
  const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_5Tl3jUNXXSpccKdqnKlH7g_9igNDGbj';

  function getDbConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(DB_CFG_KEY) || '{}');
      return {
        url: (saved.url || DEFAULT_SUPABASE_URL).trim().replace(/\/$/, ''),
        anonKey: (saved.anonKey || DEFAULT_SUPABASE_ANON_KEY).trim()
      };
    } catch (e) {
      return { url: DEFAULT_SUPABASE_URL, anonKey: DEFAULT_SUPABASE_ANON_KEY };
    }
  }

  function isDbConnected() {
    const cfg = getDbConfig();
    return Boolean(cfg.url && cfg.anonKey);
  }

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;
  let isApplyingRemote = false;
  const pushTimers = {};

  function authHeaders(cfg) {
    const h = {
      'apikey': cfg.anonKey
    };
    if (cfg.anonKey && cfg.anonKey.startsWith('eyJ')) {
      h['Authorization'] = 'Bearer ' + cfg.anonKey;
    }
    return h;
  }

  function headers(cfg) {
    return {
      ...authHeaders(cfg),
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates,return=minimal'
    };
  }

  async function pushKeyToCloud(key, rawValue) {
    const cfg = getDbConfig();
    if (!cfg.url || !cfg.anonKey) return;

    try {
      await fetch(`${cfg.url}/rest/v1/app_kv_store`, {
        method: 'POST',
        headers: headers(cfg),
        body: JSON.stringify({
          store_key: key,
          store_value: rawValue,
          updated_at: new Date().toISOString()
        })
      });

      // Mirror key domain records into structured SQL tables for SQL querying & reporting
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
          await fetch(`${cfg.url}/rest/v1/platform_users`, {
            method: 'POST',
            headers: headers(cfg),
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
          await fetch(`${cfg.url}/rest/v1/recharge_requests`, {
            method: 'POST',
            headers: headers(cfg),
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
          await fetch(`${cfg.url}/rest/v1/withdrawal_requests`, {
            method: 'POST',
            headers: headers(cfg),
            body: JSON.stringify(rows)
          });
        }
      }
    } catch (err) {
      // Fail silently and retry on next sync cycle
    }
  }

  function schedulePush(key, rawValue) {
    clearTimeout(pushTimers[key]);
    pushTimers[key] = setTimeout(() => {
      pushKeyToCloud(key, rawValue);
    }, 250);
  }

  // Keep per-user balance mirrored cleanly when active user balance changes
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

  async function pullAllFromCloud() {
    const cfg = getDbConfig();
    if (!cfg.url || !cfg.anonKey) return false;

    try {
      const res = await fetch(`${cfg.url}/rest/v1/app_kv_store?select=store_key,store_value,updated_at`, {
        method: 'GET',
        headers: authHeaders(cfg)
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
          const currentLocal = localStorage.getItem(k);
          if (currentLocal !== v) {
            origSetItem.call(localStorage, k, v);
            changed = true;
          }
        });

        // Sync active user's balance from registeredUsers if updated by Admin in cloud
        const activePhone = localStorage.getItem('userPhone');
        if (activePhone) {
          const users = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
          if (users[activePhone] && typeof users[activePhone].balance === 'number') {
            const cloudBal = users[activePhone].balance.toFixed(2);
            if (localStorage.getItem('userBalance') !== cloudBal) {
              origSetItem.call(localStorage, 'userBalance', cloudBal);
              changed = true;
            }
          }
        }
      } finally {
        isApplyingRemote = false;
      }

      if (changed) {
        window.dispatchEvent(new Event('storage'));
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  async function pushAllLocalToCloud() {
    if (!isDbConnected()) return false;
    const keysToPush = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && shouldSyncKey(k)) {
        keysToPush.push([k, localStorage.getItem(k)]);
      }
    }
    for (const [k, v] of keysToPush) {
      await pushKeyToCloud(k, v);
    }
    return true;
  }

  window.CloudDB = {
    getConfig: getDbConfig,
    isConnected: isDbConnected,
    saveConfig: async function (url, anonKey) {
      origSetItem.call(localStorage, DB_CFG_KEY, JSON.stringify({
        url: (url || '').trim().replace(/\/$/, ''),
        anonKey: (anonKey || '').trim()
      }));
      const ok = await pullAllFromCloud();
      if (ok) {
        await pushAllLocalToCloud();
      }
      return ok;
    },
    clearConfig: function () {
      origRemoveItem.call(localStorage, DB_CFG_KEY);
    },
    pullNow: pullAllFromCloud,
    pushAllNow: pushAllLocalToCloud
  };

  // Start silent automatic background sync when connected
  document.addEventListener('DOMContentLoaded', () => {
    if (isDbConnected()) {
      pullAllFromCloud();
    }
  });

  setInterval(() => {
    if (isDbConnected() && document.visibilityState === 'visible') {
      pullAllFromCloud();
    }
  }, 2500);
})();
