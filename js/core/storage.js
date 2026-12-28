/* Safe LocalStorage wrapper separating QuotaExceededError from SecurityError */
(function (DBRef) {
  'use strict';

  var KEYS = {
    THEME: 'dbref_theme',
    DB: 'dbref_db_v1',
    PROGRESS: 'dbref_progress_v1',
    QUIZ: 'dbref_quiz_v1',
    ACTIVE: 'dbref_active_v1',
    TX: 'dbref_tx_v1',
    CUSTOM_SCHEMA: 'dbref_schema_v1',
    HISTORY_SQL: 'dbref_sql_hist_v1'
  };

  var memFallback = new Map();
  var persistent = false;
  var quotaLimited = false;
  var lastError = null;
  var lastWarnAt = 0;

  function isQuotaError(err) {
    if (!err) return false;
    var name = err.name || '';
    return name === 'QuotaExceededError' ||
           name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
           err.code === 22 ||
           err.code === 1014;
  }

  function probe() {
    try {
      var testKey = '__dbref_probe__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return true;
    } catch (err) {
      lastError = err && err.name ? err.name : 'StorageError';
      return false;
    }
  }

  persistent = probe();

  function reportIssue(err, quotaHit) {
    lastError = err && err.name ? err.name : (quotaHit ? 'QuotaExceededError' : 'StorageError');
    var now = Date.now();
    if (now - lastWarnAt > 5000) {
      lastWarnAt = now;
      var msgKey = quotaHit ? 'storageQuotaWarn' : 'storageFallback';
      if (DBRef.showToast && DBRef.strings && DBRef.strings[msgKey]) {
        DBRef.showToast(DBRef.t(msgKey), 'warning');
      }
    }
    var badge = document.getElementById('storage-status');
    if (badge && DBRef.t) {
      badge.textContent = DBRef.t('storageTemp');
      badge.hidden = false;
    }
  }

  function getByteSize(str) {
    var s = String(str == null ? '' : str);
    if (typeof Blob !== 'undefined') {
      try { return new Blob([s]).size; } catch (e) { /* fallback */ }
    }
    return s.length * 2;
  }

  function getRaw(key, fallback) {
    if (memFallback.has(key) && quotaLimited) {
      return memFallback.get(key);
    }
    if (persistent) {
      try {
        var val = window.localStorage.getItem(key);
        return val === null ? fallback : val;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaLimited = true;
          reportIssue(err, true);
        } else {
          persistent = false;
          reportIssue(err, false);
        }
      }
    }
    return memFallback.has(key) ? memFallback.get(key) : fallback;
  }

  function setRaw(key, value) {
    var str = String(value);
    if (persistent) {
      try {
        window.localStorage.setItem(key, str);
        memFallback.delete(key);
        quotaLimited = false;
        return true;
      } catch (err) {
        if (isQuotaError(err)) {
          quotaLimited = true;
          memFallback.set(key, str);
          reportIssue(err, true);
          return false;
        }
        persistent = false;
        reportIssue(err, false);
      }
    }
    memFallback.set(key, str);
    return false;
  }

  function getJSON(key, fallback) {
    var raw = getRaw(key, null);
    if (raw === null) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function setJSON(key, value) {
    try {
      return setRaw(key, JSON.stringify(value));
    } catch (err) {
      reportIssue(err, isQuotaError(err));
      return false;
    }
  }

  function remove(key) {
    memFallback.delete(key);
    if (persistent) {
      try { window.localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
  }

  function clearAppKeys() {
    Object.keys(KEYS).forEach(function (k) {
      if (k !== 'THEME') remove(KEYS[k]);
    });
    quotaLimited = false;
  }

  DBRef.storage = {
    KEYS: KEYS,
    isPersistent: function () { return persistent; },
    isQuotaLimited: function () { return quotaLimited; },
    getLastError: function () { return lastError; },
    getByteSize: getByteSize,
    getRaw: getRaw,
    setRaw: setRaw,
    getJSON: getJSON,
    setJSON: setJSON,
    remove: remove,
    clearAppKeys: clearAppKeys
  };
})(window.DBRef);
