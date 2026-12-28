/* Offline full-site search: Arabic-normalized multi-term snippet highlights, focus trap & scroll restore */
(function (DBRef) {
  'use strict';

  var indexItems = null;
  var activeResultIdx = 0;
  var releaseTrap = null;
  var prevFocus = null;

  function flattenBlocks(blocks, out) {
    (blocks || []).forEach(function (b) {
      if (b.text) out.push(b.text);
      if (b.title) out.push(b.title);
      if (b.code) out.push(b.code);
      if (b.caption) out.push(b.caption);
      if (b.summary) out.push(b.summary);
      if (Array.isArray(b.items)) {
        b.items.forEach(function (it) {
          if (typeof it === 'string') out.push(it);
          else if (it && it.title) {
            out.push(it.title);
            if (Array.isArray(it.points)) out.push(it.points.join(' '));
          }
        });
      }
      if (Array.isArray(b.rows)) b.rows.forEach(function (row) { out.push(row.join(' ')); });
      if (Array.isArray(b.blocks)) flattenBlocks(b.blocks, out);
    });
  }

  function buildIndex() {
    var list = [];
    DBRef.lectures.forEach(function (lec) {
      list.push({
        kind: 'lecture', lecId: lec.id, sectionId: null, crumb: lec.shortTitle, title: lec.title,
        text: [lec.subtitle || '', (lec.objectives || []).join(' '), (lec.summary || []).join(' ')].join(' ')
      });
      (lec.sections || []).forEach(function (sec) {
        var parts = [];
        flattenBlocks(sec.blocks, parts);
        list.push({ kind: 'section', lecId: lec.id, sectionId: sec.id, crumb: lec.shortTitle, title: sec.title, text: parts.join(' ') });
      });
    });

    DBRef.sqlExercises.forEach(function (ex) {
      list.push({ kind: 'exercise', lecId: ex.lec, sql: ex.sql, crumb: DBRef.t('navLab'), title: ex.title, text: ex.prompt + ' ' + ex.sql + ' ' + (ex.hint || '') });
    });

    DBRef.quizQuestions.forEach(function (q) {
      list.push({ kind: 'quiz', qId: q.id, lecId: q.lec, crumb: DBRef.t('navQuiz'), title: q.topic, text: q.stem + ' ' + (q.explanation || q.modelAnswer || '') + ' ' + (q.expectedSql || '') });
    });

    indexItems = list.map(function (item) {
      return Object.assign({}, item, {
        nTitle: DBRef.normalizeArabic(item.title),
        nText: DBRef.normalizeArabic(item.text),
        nCrumb: DBRef.normalizeArabic(item.crumb)
      });
    });
    return indexItems;
  }

  function query(raw) {
    if (!indexItems) buildIndex();
    var q = DBRef.normalizeArabic(raw);
    if (!q) return [];
    var terms = q.split(/\s+/).filter(Boolean);
    var hits = [];

    indexItems.forEach(function (item) {
      var score = 0;
      var matchedAll = terms.every(function (term) {
        var inTitle = item.nTitle.indexOf(term) >= 0;
        var inCrumb = item.nCrumb.indexOf(term) >= 0;
        var inText = item.nText.indexOf(term) >= 0;
        if (inTitle) score += 12;
        if (inCrumb) score += 4;
        if (inText) score += 2;
        return inTitle || inCrumb || inText;
      });
      if (matchedAll && score > 0) hits.push({ item: item, score: score });
    });

    hits.sort(function (a, b) { return b.score - a.score; });
    return hits.slice(0, 24).map(function (h) { return h.item; });
  }

  function normalizeWithMap(str) {
    var norm = '';
    var map = [];
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      if (/[\u064B-\u065F\u0670\u0640]/.test(ch)) continue;
      if (/[\u0622\u0623\u0625\u0671]/.test(ch)) ch = '\u0627';
      else if (ch === '\u0629') ch = '\u0647';
      else if (ch === '\u0649') ch = '\u064A';
      else ch = ch.toLowerCase();
      norm += ch;
      map.push(i);
    }
    return { norm: norm, map: map };
  }

  function makeSafeSnippet(text, rawQuery) {
    var clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    var nq = DBRef.normalizeArabic(rawQuery);
    var terms = nq ? nq.split(/\s+/).filter(Boolean) : [];
    var indexed = normalizeWithMap(clean);
    var ranges = [];

    terms.forEach(function (term) {
      var from = 0;
      var pos;
      while ((pos = indexed.norm.indexOf(term, from)) >= 0) {
        var oStart = indexed.map[pos];
        var oEnd = indexed.map[pos + term.length - 1] + 1;
        ranges.push([oStart, oEnd]);
        from = pos + term.length;
        if (ranges.length >= 12) break;
      }
    });

    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var anchor = ranges.length ? ranges[0][0] : 0;
    var winStart = anchor > 40 ? anchor - 40 : 0;
    var winEnd = Math.min(clean.length, winStart + 150);
    var prefix = winStart > 0 ? '...' : '';
    var suffix = winEnd < clean.length ? '...' : '';
    var esc = DBRef.escapeHtml;

    var merged = [];
    ranges.forEach(function (rg) {
      if (rg[1] <= winStart || rg[0] >= winEnd) return;
      var s = Math.max(winStart, rg[0]);
      var e = Math.min(winEnd, rg[1]);
      if (merged.length && s <= merged[merged.length - 1][1]) {
        merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], e);
      } else {
        merged.push([s, e]);
      }
    });

    var out = '';
    var cursor = winStart;
    merged.forEach(function (rg) {
      if (rg[0] > cursor) out += esc(clean.slice(cursor, rg[0]));
      out += '<mark>' + esc(clean.slice(rg[0], rg[1])) + '</mark>';
      cursor = rg[1];
    });
    if (cursor < winEnd) out += esc(clean.slice(cursor, winEnd));
    return prefix + out + suffix;
  }

  function openResult(item) {
    close();
    if (item.kind === 'lecture' || item.kind === 'section') {
      DBRef.nav.openLecture(item.lecId, item.sectionId, false);
    } else if (item.kind === 'exercise') {
      DBRef.nav.openLab(item.sql, 'editor', true);
    } else if (item.kind === 'quiz') {
      DBRef.nav.openQuiz(item.lecId, false, item.qId);
    }
  }

  function renderResults(raw) {
    var container = document.getElementById('search-results');
    var countEl = document.getElementById('search-count');
    if (!container) return;
    container.innerHTML = '';

    if (!raw || !raw.trim()) {
      if (countEl) countEl.textContent = '';
      container.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('searchEmpty') }));
      return;
    }

    var hits = query(raw);
    if (countEl) countEl.textContent = DBRef.t('searchCount', { n: hits.length });
    if (!hits.length) {
      container.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('searchNoResults') }));
      return;
    }

    activeResultIdx = 0;
    hits.forEach(function (item, idx) {
      var btn = DBRef.el('button', {
        type: 'button', role: 'option',
        className: 'search-result' + (idx === 0 ? ' is-active' : ''),
        onClick: function () { openResult(item); }
      }, [
        DBRef.el('div', { className: 'search-result-meta' }, [DBRef.el('span', { text: item.crumb })]),
        DBRef.el('div', { className: 'search-result-title', text: item.title })
      ]);
      var snip = DBRef.el('p', { className: 'search-result-snippet' });
      snip.innerHTML = makeSafeSnippet(item.text, raw);
      btn.appendChild(snip);
      container.appendChild(btn);
    });
  }

  function open() {
    var dialog = document.getElementById('search-dialog');
    var input = document.getElementById('global-search-input');
    if (!dialog || !input || !dialog.hidden) return;
    prevFocus = document.activeElement;
    dialog.hidden = false;
    if (DBRef.focusTrap) releaseTrap = DBRef.focusTrap(dialog);
    input.focus();
    input.select();
    renderResults(input.value);
  }

  function close() {
    var dialog = document.getElementById('search-dialog');
    if (!dialog || dialog.hidden) return;
    dialog.hidden = true;
    if (releaseTrap) { releaseTrap(); releaseTrap = null; }
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    prevFocus = null;
  }

  function init() {
    var openBtn = document.getElementById('btn-open-search');
    var closeBtn = document.getElementById('btn-close-search');
    var dialog = document.getElementById('search-dialog');
    var input = document.getElementById('global-search-input');

    if (openBtn) openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (dialog) dialog.addEventListener('click', function (ev) { if (ev.target === dialog) close(); });
    if (input) {
      var debounced = DBRef.debounce(function () { renderResults(input.value); }, 180);
      input.addEventListener('input', debounced);
      input.addEventListener('keydown', function (ev) {
        var box = document.getElementById('search-results');
        if (!box) return;
        var items = Array.prototype.slice.call(box.querySelectorAll('.search-result'));
        if (!items.length) return;
        if (ev.code === 'ArrowDown' || ev.code === 'ArrowUp') {
          ev.preventDefault();
          items[activeResultIdx].classList.remove('is-active');
          activeResultIdx = (activeResultIdx + (ev.code === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          items[activeResultIdx].classList.add('is-active');
          items[activeResultIdx].scrollIntoView({ block: 'nearest' });
        } else if (ev.code === 'Enter') {
          ev.preventDefault();
          items[activeResultIdx].click();
        }
      });
    }
  }

  DBRef.search = {
    init: init,
    open: open,
    close: close,
    query: query,
    makeSafeSnippet: makeSafeSnippet,
    resetIndex: function () { indexItems = null; }
  };
})(window.DBRef);
