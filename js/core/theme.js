/* Light (default) / Dark mode controller with LocalStorage & theme-color meta sync */
(function (DBRef) {
  'use strict';

  var current = 'light';

  function syncThemeColor() {
    var meta = document.getElementById('meta-theme-color');
    if (!meta || typeof window.getComputedStyle !== 'function') return;
    var val = window.getComputedStyle(document.documentElement).getPropertyValue('--color-surface').trim();
    if (val) meta.setAttribute('content', val);
  }

  function apply(mode, persist) {
    current = mode === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', current);
    if (persist && DBRef.storage) {
      DBRef.storage.setRaw(DBRef.storage.KEYS.THEME, current);
    }
    syncButton();
    syncThemeColor();
  }

  function syncButton() {
    var btn = document.getElementById('btn-theme-toggle');
    var icon = document.getElementById('theme-icon');
    var label = document.getElementById('theme-label');
    if (!btn) return;
    var isDark = current === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    if (icon) icon.textContent = isDark ? '☀' : '☾';
    if (label && DBRef.t) label.textContent = DBRef.t(isDark ? 'themeLight' : 'themeDark');
  }

  function toggle() {
    apply(current === 'dark' ? 'light' : 'dark', true);
  }

  function init() {
    var saved = DBRef.storage ? DBRef.storage.getRaw(DBRef.storage.KEYS.THEME, 'light') : 'light';
    apply(saved === 'dark' ? 'dark' : 'light', false);
    var btn = document.getElementById('btn-theme-toggle');
    if (btn) btn.addEventListener('click', toggle);
  }

  DBRef.theme = {
    init: init,
    toggle: toggle,
    apply: apply,
    syncButton: syncButton,
    getCurrent: function () { return current; }
  };
})(window.DBRef);
