/* Application bootstrap & physical KeyboardEvent.code shortcuts (AR/EN safe) */
(function (DBRef) {
  'use strict';

  function bindGlobalEvents() {
    var quickLab = document.getElementById('btn-quick-lab');
    var quickQuiz = document.getElementById('btn-quick-quiz');
    var resetBtn = document.getElementById('btn-reset-progress');

    if (quickLab) quickLab.addEventListener('click', function () { DBRef.nav.openLab(null, 'editor', true); });
    if (quickQuiz) quickQuiz.addEventListener('click', function () { DBRef.nav.openQuiz(null, true); });
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        DBRef.confirmDialog(DBRef.t('resetProgressConfirm'), DBRef.t('resetProgress'), {
          op: DBRef.t('opReset'), target: DBRef.t('appTitle'), scope: DBRef.t('scopeDb')
        }).then(function (ok) {
          if (ok) DBRef.nav.resetProgress();
        });
      });
    }

    document.addEventListener('keydown', function (ev) {
      var confirmDlg = document.getElementById('confirm-dialog');
      var mod = ev.ctrlKey || ev.metaKey;

      if (mod && ev.code === 'KeyK') {
        if (confirmDlg && !confirmDlg.hidden) return;
        ev.preventDefault();
        var sDialog = document.getElementById('search-dialog');
        if (sDialog && !sDialog.hidden) DBRef.search.close();
        else DBRef.search.open();
        return;
      }

      if (ev.code === 'Escape') {
        if (confirmDlg && !confirmDlg.hidden) return;
        var searchDlg = document.getElementById('search-dialog');
        if (searchDlg && !searchDlg.hidden) {
          ev.preventDefault();
          DBRef.search.close();
        }
        return;
      }

      if (mod && ev.code === 'Enter') {
        var active = DBRef.nav.getActiveView();
        if (active && active.mode === 'lab') {
          ev.preventDefault();
          DBRef.sqlLab.executeCurrent();
        }
      }
    });
  }

  function bootstrap() {
    DBRef.hydrateStrings(document);
    DBRef.theme.init();
    if (DBRef.storage && !DBRef.storage.isPersistent()) {
      var badge = document.getElementById('storage-status');
      if (badge) {
        badge.textContent = DBRef.t('storageTemp');
        badge.hidden = false;
      }
    }
    DBRef.search.init();
    DBRef.nav.init();
    bindGlobalEvents();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
  else bootstrap();
})(window.DBRef);
