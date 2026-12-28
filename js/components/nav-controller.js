/* Sticky Lesson Selector, mode switching, ARIA controls/labelledby/current sync & completion persistence */
(function (DBRef) {
  'use strict';

  var completed = new Set();
  var activeView = { mode: 'lecture', id: 'lec01' };

  function loadState() {
    var savedProg = DBRef.storage.getJSON(DBRef.storage.KEYS.PROGRESS, []);
    completed = new Set(Array.isArray(savedProg) ? savedProg : []);
    var savedActive = DBRef.storage.getJSON(DBRef.storage.KEYS.ACTIVE, null);
    if (savedActive && savedActive.mode) activeView = savedActive;
  }

  function saveState() {
    DBRef.storage.setJSON(DBRef.storage.KEYS.PROGRESS, Array.from(completed));
    DBRef.storage.setJSON(DBRef.storage.KEYS.ACTIVE, activeView);
  }

  function updateProgressBar() {
    var bar = document.getElementById('reading-progress');
    if (!bar) return;
    var total = DBRef.lectures.length || 1;
    bar.style.width = Math.round((completed.size / total) * 100) + '%';
  }

  function updateScrollButtons() {
    var track = document.getElementById('lesson-track');
    var prev = document.getElementById('strip-prev');
    var next = document.getElementById('strip-next');
    if (!track || !prev || !next) return;
    var hasOverflow = track.scrollWidth > track.clientWidth + 6;
    prev.hidden = !hasOverflow;
    next.hidden = !hasOverflow;
  }

  function syncQuickButtons() {
    var qLab = document.getElementById('btn-quick-lab');
    var qQuiz = document.getElementById('btn-quick-quiz');
    if (qLab) qLab.setAttribute('aria-current', activeView.mode === 'lab' ? 'page' : 'false');
    if (qQuiz) qQuiz.setAttribute('aria-current', activeView.mode === 'quiz' ? 'page' : 'false');
  }

  function buildStrip() {
    var track = document.getElementById('lesson-track');
    if (!track) return;
    track.innerHTML = '';

    function makePill(label, id, mode, isDone, isMode) {
      var selected = activeView.mode === mode && (mode !== 'lecture' || activeView.id === id);
      var tabId = 'tab-' + mode + (mode === 'lecture' ? '-' + id : '');
      var panelId = 'panel-' + mode;
      var children = [DBRef.el('span', { text: label })];
      if (isDone) children.push(DBRef.el('span', { className: 'pill-check', text: '✓', 'aria-label': DBRef.t('completed') }));
      return DBRef.el('button', {
        type: 'button',
        id: tabId,
        role: 'tab',
        className: 'lesson-pill' + (isMode ? ' lesson-pill-mode' : ''),
        'aria-selected': String(selected),
        'aria-controls': panelId,
        tabindex: selected ? '0' : '-1',
        dataset: { mode: mode, targetId: id },
        onClick: function () {
          if (mode === 'lecture') openLecture(id, null, true);
          else if (mode === 'lab') openLab(null, 'editor', true);
          else openQuiz(null, true);
        }
      }, children);
    }

    DBRef.lectures.forEach(function (lec) {
      track.appendChild(makePill(lec.shortTitle, lec.id, 'lecture', completed.has(lec.id), false));
    });
    track.appendChild(makePill(DBRef.t('navLab'), 'lab', 'lab', false, true));
    track.appendChild(makePill(DBRef.t('navQuiz'), 'quiz', 'quiz', false, true));

    var panelNode = document.getElementById('panel-' + activeView.mode);
    var activeTabId = 'tab-' + activeView.mode + (activeView.mode === 'lecture' ? '-' + activeView.id : '');
    if (panelNode) panelNode.setAttribute('aria-labelledby', activeTabId);

    syncQuickButtons();
    updateScrollButtons();
    var activeBtn = track.querySelector('[aria-selected="true"]');
    if (activeBtn && activeBtn.scrollIntoView) {
      activeBtn.scrollIntoView({ behavior: 'auto', inline: 'nearest', block: 'nearest' });
    }
  }

  function showPanel(mode) {
    ['lecture', 'lab', 'quiz'].forEach(function (p) {
      var node = document.getElementById('panel-' + p);
      if (node) node.hidden = (p !== mode);
    });
  }

  function focusMainIfRequested(moveFocus) {
    if (!moveFocus) return;
    var main = document.getElementById('main-content');
    if (main && main.focus) main.focus({ preventScroll: true });
  }

  function openLecture(lecId, sectionId, moveFocus) {
    var lec = DBRef.lectures.find(function (l) { return l.id === lecId; }) || DBRef.lectures[0];
    if (!lec) return;
    activeView = { mode: 'lecture', id: lec.id };
    saveState();
    showPanel('lecture');
    DBRef.lectureRenderer.render(lec);
    buildStrip();
    updateProgressBar();
    try { history.replaceState(null, '', '#' + lec.id); } catch (e) { /* ignore on restricted file:// */ }

    if (sectionId) {
      setTimeout(function () {
        var el = document.getElementById(sectionId);
        if (!el) return;
        var det = el.closest ? el.closest('details') : null;
        if (det) det.open = true;
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      focusMainIfRequested(moveFocus);
    }
  }

  function openLab(presetSql, subTab, moveFocus) {
    activeView = { mode: 'lab', id: 'lab' };
    saveState();
    showPanel('lab');
    buildStrip();
    if (DBRef.sqlLab && DBRef.sqlLab.mount) DBRef.sqlLab.mount(presetSql, subTab || 'editor');
    try { history.replaceState(null, '', '#lab'); } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'auto' });
    focusMainIfRequested(moveFocus);
  }

  function openQuiz(lecFilter, moveFocus, focusQuestionId) {
    activeView = { mode: 'quiz', id: 'quiz' };
    saveState();
    showPanel('quiz');
    buildStrip();
    if (DBRef.quizRunner && DBRef.quizRunner.mount) DBRef.quizRunner.mount(lecFilter, focusQuestionId);
    try { history.replaceState(null, '', '#quiz'); } catch (e) { /* ignore */ }
    if (!focusQuestionId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      focusMainIfRequested(moveFocus);
    }
  }

  function toggleComplete(lecId) {
    if (completed.has(lecId)) completed.delete(lecId);
    else completed.add(lecId);
    saveState();
    buildStrip();
    updateProgressBar();
    return completed.has(lecId);
  }

  function resetProgress() {
    completed.clear();
    DBRef.storage.clearAppKeys();
    buildStrip();
    updateProgressBar();
    if (DBRef.quizRunner && DBRef.quizRunner.resetAll) DBRef.quizRunner.resetAll();
    if (activeView.mode === 'lecture') openLecture(activeView.id);
    DBRef.showToast(DBRef.t('resetProgressDone'), 'success');
  }

  function init() {
    loadState();
    var hash = (window.location.hash || '').replace('#', '');
    if (hash === 'lab') activeView = { mode: 'lab', id: 'lab' };
    else if (hash === 'quiz') activeView = { mode: 'quiz', id: 'quiz' };
    else if (DBRef.lectures.some(function (l) { return l.id === hash; })) activeView = { mode: 'lecture', id: hash };

    var track = document.getElementById('lesson-track');
    var prev = document.getElementById('strip-prev');
    var next = document.getElementById('strip-next');
    if (prev && track) prev.addEventListener('click', function () { track.scrollBy({ left: 220, behavior: 'smooth' }); });
    if (next && track) next.addEventListener('click', function () { track.scrollBy({ left: -220, behavior: 'smooth' }); });
    window.addEventListener('resize', DBRef.debounce(updateScrollButtons, 150));

    if (track) {
      track.addEventListener('keydown', function (ev) {
        if (ev.code !== 'ArrowLeft' && ev.code !== 'ArrowRight') return;
        var pills = Array.prototype.slice.call(track.querySelectorAll('.lesson-pill'));
        var idx = pills.indexOf(document.activeElement);
        if (idx < 0) return;
        ev.preventDefault();
        var delta = ev.code === 'ArrowLeft' ? 1 : -1;
        pills[(idx + delta + pills.length) % pills.length].focus();
      });
    }

    if (activeView.mode === 'lab') openLab(null, 'editor', false);
    else if (activeView.mode === 'quiz') openQuiz(null, false);
    else openLecture(activeView.id, null, false);
  }

  DBRef.nav = {
    init: init,
    openLecture: openLecture,
    openLab: openLab,
    openQuiz: openQuiz,
    toggleComplete: toggleComplete,
    isCompleted: function (id) { return completed.has(id); },
    resetProgress: resetProgress,
    getActiveView: function () { return activeView; }
  };
})(window.DBRef);
