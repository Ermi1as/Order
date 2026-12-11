/**
 * db-sync.js — Cross-App Real-Time Synchronization Bridge
 * Synchronizes User App and Admin Control Panel across phones, tablets, and PCs.
 */
(function () {
  'use strict';

  const BRIDGE_URL = 'https://cuxdregshburudugfpuo.supabase.co';
  const BRIDGE_KEY = 'sb_publishable_5Tl3jUNXXSpccKdqnKlH7g_9igNDGbj';
  const CHANNEL_NAME = 'order_platform_bridge_v2';

  const GLOBAL_SYNC_KEYS = [
    'appConfig',
    'registeredUsers',
    'rechargeRequests',
    'withdrawalRequests',
    'ordersList',
    'adminTasks',
    'adminNotifications',
    'supportChats',
    'userSpinControls',
    'spinLogs',
    'userTaskFormsList'
  ];

  function isUserScopedKey(key) {
    return (
      key.startsWith('userSpins_') ||
      key.startsWith('claimedTasks_') ||
      key.startsWith('userBalance_') ||
      key.startsWith('userBalanceTs_') ||
      key.startsWith('userBankInfo_') ||
      key.startsWith('creditedRecharges_') ||
      key.startsWith('pendingDoubleOffer_') ||
      key.startsWith('userHundredWins_') ||
      key.startsWith('clickTaskPassed_') ||
      key.startsWith('clickTaskRewardPaid_') ||
      key.startsWith('taskSpinStepCount_') ||
      key.startsWith('taskHundredAwarded_') ||
      key.startsWith('userTaskForm_') ||
      key.startsWith('dayTaskProgress_') ||
      key.startsWith('forceTaskNegativeSpin_')
    );
  }

  function shouldSyncKey(key) {
    return GLOBAL_SYNC_KEYS.includes(key) || isUserScopedKey(key);
  }

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;
  let isApplyingRemote = false;
  let syncStatus = 'Synced';

  // Instant same-browser cross-tab channel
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
    const h = { apikey: BRIDGE_KEY };
    if (BRIDGE_KEY.startsWith('eyJ')) {
      h.Authorization = 'Bearer ' + BRIDGE_KEY;
    }
    return h;
  }

  function writeHeaders() {
    return {
      ...authHeaders(),
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal'
    };
  }

  function updateStatusBadges(stateText) {
    syncStatus = stateText;
    document.querySelectorAll('[data-sync-badge]').forEach(el => {
      el.textContent = stateText;
    });
  }

  function normalizePhone(ph) {
    return String(ph || '').trim();
  }

  /**
   * Reconciles active customer balance & suspension status deterministically
   * using timestamped per-user balance records so refresh never overwrites newer balances.
   */
  function reconcileActiveUserSession() {
    const activePhone = normalizePhone(localStorage.getItem('userPhone'));
    if (!activePhone) return false;
    let changed = false;

    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
      const u = users[activePhone];

      if (u && u.blocked) {
        origRemoveItem.call(localStorage, 'userPhone');
        if (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
          window.location.href = 'index.html';
        }
        return false;
      }

      const curLocalBal = parseFloat(localStorage.getItem('userBalance') || '0');
      const localTs = parseInt(localStorage.getItem(`userBalanceTs_${activePhone}`) || '0', 10);

      const remoteBalRaw = localStorage.getItem(`userBalance_${activePhone}`);
      const remoteBal = remoteBalRaw !== null ? parseFloat(remoteBalRaw) : NaN;
      const userObjBal = (u && typeof u.balance === 'number') ? u.balance : NaN;
      const userObjTs = (u && typeof u.balanceUpdatedAt === 'number') ? u.balanceUpdatedAt : 0;

      // Determine authoritative balance using newest timestamp
      let authoritativeBal = curLocalBal;
      if (!isNaN(userObjBal) && userObjTs > localTs) {
        authoritativeBal = userObjBal;
        origSetItem.call(localStorage, `userBalanceTs_${activePhone}`, String(userObjTs));
      } else if (!isNaN(remoteBal) && localTs === 0 && Math.abs(remoteBal - curLocalBal) > 0.001) {
        authoritativeBal = remoteBal;
      }

      // Ensure any newly approved rechargeRequest for this user is credited once
      const reqs = JSON.parse(localStorage.getItem('rechargeRequests') || '[]');
      const credKey = `creditedRecharges_${activePhone}`;
      const creditedIds = JSON.parse(localStorage.getItem(credKey) || '[]');
      let newlyCredited = false;

      reqs.forEach(r => {
        if (
          normalizePhone(r.phone) === activePhone &&
          r.status === 'approved' &&
          r.id &&
          !creditedIds.includes(r.id)
        ) {
          const adminAlreadyCredited = (!isNaN(userObjBal) && userObjTs > localTs && userObjBal >= curLocalBal + Number(r.amount) - 0.01);
          if (!adminAlreadyCredited) {
            const offerKey = `pendingDoubleOffer_${activePhone}`;
            const offer = JSON.parse(localStorage.getItem(offerKey) || 'null');
            let creditVal = Number(r.amount);
            if (offer && Number(r.amount) >= Number(offer.requiredDeposit || 0) && Number(offer.bonus2x) > 0) {
              const restoredBase = Number(offer.previousBalance || 0);
              authoritativeBal = +(restoredBase + Number(offer.bonus2x)).toFixed(2);
              origRemoveItem.call(localStorage, offerKey);
            } else {
              authoritativeBal = +(authoritativeBal + creditVal).toFixed(2);
            }
          }
          creditedIds.push(r.id);
          newlyCredited = true;
        }
      });

      if (newlyCredited) {
        const credStr = JSON.stringify(creditedIds);
        const nowTs = Date.now();
        origSetItem.call(localStorage, credKey, credStr);
        origSetItem.call(localStorage, `userBalanceTs_${activePhone}`, String(nowTs));
        pushKeyToBridge(credKey, credStr);
        pushKeyToBridge(`userBalanceTs_${activePhone}`, String(nowTs));
      }

      if (Math.abs(authoritativeBal - curLocalBal) > 0.001) {
        const formatted = authoritativeBal.toFixed(2);
        origSetItem.call(localStorage, 'userBalance', formatted);
        origSetItem.call(localStorage, `userBalance_${activePhone}`, formatted);
        if (users[activePhone]) {
          users[activePhone].balance = authoritativeBal;
          origSetItem.call(localStorage, 'registeredUsers', JSON.stringify(users));
        }
        changed = true;
      }
    } catch (e) {}

    return changed;
  }

  async function pushKeyToBridge(key, rawValue) {
    if (!BRIDGE_URL || !BRIDGE_KEY) return false;
    try {
      const res = await fetch(`${BRIDGE_URL}/rest/v1/app_kv_store`, {
        method: 'POST',
        headers: writeHeaders(),
        keepalive: rawValue.length < 30000,
        body: JSON.stringify({
          store_key: key,
          store_value: rawValue,
          updated_at: new Date().toISOString()
        })
      });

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
            keepalive: rawValue.length < 30000,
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
            keepalive: rawValue.length < 30000,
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
            keepalive: rawValue.length < 30000,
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
    pushKeyToBridge(key, rawValue);
  }

  function syncActiveUserBalanceRecord(newBalStr) {
    const activePhone = normalizePhone(localStorage.getItem('userPhone'));
    if (!activePhone) return;
    const val = parseFloat(newBalStr);
    if (isNaN(val)) return;

    const nowTs = Date.now();
    origSetItem.call(localStorage, `userBalance_${activePhone}`, val.toFixed(2));
    origSetItem.call(localStorage, `userBalanceTs_${activePhone}`, String(nowTs));
    schedulePush(`userBalance_${activePhone}`, val.toFixed(2));
    schedulePush(`userBalanceTs_${activePhone}`, String(nowTs));

    try {
      const users = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
      if (!users[activePhone]) {
        users[activePhone] = {
          inviteCode: localStorage.getItem('userInviteCode') || '849201',
          balance: val,
          balanceUpdatedAt: nowTs,
          earnings: 0,
          blocked: false,
          createdAt: new Date().toLocaleString()
        };
      } else {
        users[activePhone].balance = val;
        users[activePhone].balanceUpdatedAt = nowTs;
      }
      const serialized = JSON.stringify(users);
      origSetItem.call(localStorage, 'registeredUsers', serialized);
      schedulePush('registeredUsers', serialized);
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
    if (this === window.localStorage && !isApplyingRemote && key.startsWith('pendingDoubleOffer_')) {
      schedulePush(key, 'null');
    }
  };

  async function pullAllFromBridge() {
    if (window.__pauseCloudPull || !BRIDGE_URL || !BRIDGE_KEY) return false;
    try {
      const res = await fetch(`${BRIDGE_URL}/rest/v1/app_kv_store?select=store_key,store_value,updated_at`, {
        method: 'GET',
        cache: 'no-store',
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

          if (k === 'registeredUsers') {
            const localUsers = JSON.parse(localStorage.getItem('registeredUsers') || '{}');
            const remoteUsers = JSON.parse(v || '{}');
            const merged = { ...localUsers };
            Object.entries(remoteUsers).forEach(([ph, rUser]) => {
              const lUser = localUsers[ph];
              if (!lUser) {
                merged[ph] = rUser;
              } else {
                const lTs = Number(lUser.balanceUpdatedAt || 0);
                const rTs = Number(rUser.balanceUpdatedAt || 0);
                merged[ph] = rTs >= lTs
                  ? { ...lUser, ...rUser }
                  : { ...rUser, ...lUser, balance: lUser.balance, balanceUpdatedAt: lTs };
              }
            });
            const mergedStr = JSON.stringify(merged);
            if (localStorage.getItem('registeredUsers') !== mergedStr) {
              origSetItem.call(localStorage, 'registeredUsers', mergedStr);
              changed = true;
            }
            return;
          }

          if (localStorage.getItem(k) !== v) {
            origSetItem.call(localStorage, k, v);
            changed = true;
          }
        });

        if (reconcileActiveUserSession()) {
          changed = true;
        }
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
  }, 1800);
})();
