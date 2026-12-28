/* Lazy Lecture renderer: Download .sql, Bidi isolation, card tables, zoomable SVGs & section scroll-spy */
(function (DBRef) {
  'use strict';

  var activeObserver = null;
  var currentLecId = 'lec01';

  function badgeEl(type) {
    var map = {
      source: { cls: 'badge badge-source', key: 'badgeSource' },
      correction: { cls: 'badge badge-correction', key: 'badgeCorrection' },
      extra: { cls: 'badge badge-extra', key: 'badgeExtra' },
      note: { cls: 'badge badge-info', key: 'badgeNote' }
    };
    var cfg = map[type] || map.source;
    var prefix = type === 'correction' ? '⚠ ' : (type === 'extra' ? '+ ' : '');
    return DBRef.el('span', { className: cfg.cls, text: prefix + DBRef.t(cfg.key) });
  }

  function bidiEl(tag, text, attrs) {
    var node = DBRef.el(tag, attrs || null);
    if (DBRef.appendBidiText) DBRef.appendBidiText(node, text);
    else node.textContent = String(text == null ? '' : text);
    return node;
  }

  function openDiagramZoom(svgMarkup, captionText, triggerBtn) {
    var backdrop = DBRef.el('div', { className: 'dialog-backdrop' });
    var closeBtn = DBRef.el('button', {
      type: 'button', className: 'btn btn-ghost btn-icon',
      text: '×', 'aria-label': DBRef.t('closeDialogAria')
    });
    var zoomBody = DBRef.el('div', { className: 'diagram-zoom-body' });
    zoomBody.innerHTML = svgMarkup;

    var box = DBRef.el('div', {
      className: 'dialog-box diagram-modal-box',
      role: 'dialog',
      'aria-modal': 'true',
      'aria-label': captionText || DBRef.t('diagramZoomTitle')
    }, [
      DBRef.el('div', { className: 'dialog-header' }, [
        DBRef.el('h2', { className: 'dialog-title', text: captionText || DBRef.t('diagramZoomTitle') }),
        closeBtn
      ]),
      zoomBody
    ]);

    backdrop.appendChild(box);
    document.body.appendChild(backdrop);
    var releaseTrap = DBRef.focusTrap ? DBRef.focusTrap(backdrop) : function () {};

    function close() {
      releaseTrap();
      document.removeEventListener('keydown', onKey, true);
      if (backdrop.parentNode) backdrop.parentNode.removeChild(backdrop);
      if (triggerBtn && triggerBtn.focus) triggerBtn.focus();
    }
    function onKey(ev) {
      if (ev.code === 'Escape') { ev.preventDefault(); ev.stopPropagation(); close(); }
    }
    closeBtn.addEventListener('click', close);
    backdrop.addEventListener('click', function (ev) { if (ev.target === backdrop) close(); });
    document.addEventListener('keydown', onKey, true);
    closeBtn.focus();
  }

  function renderBlock(block, codeCtx) {
    if (!block) return null;

    if (block.type === 'p') return bidiEl('p', block.text);

    if (block.type === 'list') {
      var list = DBRef.el(block.ordered ? 'ol' : 'ul');
      (block.items || []).forEach(function (it) { list.appendChild(bidiEl('li', it)); });
      return list;
    }

    if (block.type === 'table') {
      var headers = block.headers || [];
      var useCards = headers.length >= 3;
      var wrap = DBRef.el('div', { className: 'table-scroll' });
      if (block.caption) wrap.appendChild(DBRef.el('div', { className: 'table-caption', text: block.caption }));
      var tbl = DBRef.el('table', { className: 'data-table' + (useCards ? ' data-table-cards' : '') });
      var thead = DBRef.el('thead');
      var hRow = DBRef.el('tr');
      headers.forEach(function (h) { hRow.appendChild(DBRef.el('th', { text: h })); });
      thead.appendChild(hRow);
      var tbody = DBRef.el('tbody');
      (block.rows || []).forEach(function (r) {
        var tr = DBRef.el('tr');
        r.forEach(function (cell, cIdx) {
          var td = DBRef.el('td', useCards ? { 'data-label': headers[cIdx] || '' } : null);
          if (String(cell).toUpperCase() === 'NULL') {
            td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
          } else {
            if (DBRef.appendBidiText) DBRef.appendBidiText(td, String(cell));
            else td.textContent = String(cell);
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      tbl.appendChild(thead);
      tbl.appendChild(tbody);
      wrap.appendChild(tbl);
      return wrap;
    }

    if (block.type === 'code') {
      var fileSlug = (codeCtx || currentLecId) + '-' + (block.label || 'query');
      var card = DBRef.el('div', { className: 'code-card' });
      var actions = DBRef.el('div', { className: 'code-card-actions' });
      if (block.runnable) {
        actions.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('tryInLab'),
          onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(block.code, 'editor'); }
        }));
      }
      actions.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'),
        onClick: function () { DBRef.copyText(block.code); }
      }));
      actions.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'),
        onClick: function () { DBRef.downloadSql(block.code, fileSlug); }
      }));
      card.appendChild(DBRef.el('div', { className: 'code-card-head' }, [
        DBRef.el('span', { className: 'code-card-label', text: block.label || DBRef.t('sqlDefaultLabel') }),
        actions
      ]));
      var body = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = (DBRef.sql && DBRef.sql.highlight) ? DBRef.sql.highlight(block.code) : DBRef.escapeHtml(block.code);
      pre.appendChild(codeEl);
      body.appendChild(pre);
      card.appendChild(body);
      return card;
    }

    if (block.type === 'callout') {
      var variant = block.variant || 'info';
      var glyph = variant === 'danger' ? '⛔ ' : (variant === 'warning' || variant === 'correction' ? '⚠ ' : 'ℹ ');
      var c = DBRef.el('div', { className: 'callout callout-' + variant });
      if (block.title) c.appendChild(DBRef.el('div', { className: 'callout-title', text: glyph + block.title }));
      if (block.text) c.appendChild(bidiEl('p', block.text));
      if (block.items) {
        var ul = DBRef.el('ul');
        block.items.forEach(function (it) { ul.appendChild(bidiEl('li', it)); });
        c.appendChild(ul);
      }
      return c;
    }

    if (block.type === 'compare') {
      var grid = DBRef.el('div', { className: 'compare-grid' });
      (block.items || []).forEach(function (item) {
        var cardEl = DBRef.el('div', { className: 'compare-item' }, [DBRef.el('h4', { text: item.title })]);
        var ul = DBRef.el('ul');
        (item.points || []).forEach(function (pt) { ul.appendChild(bidiEl('li', pt)); });
        cardEl.appendChild(ul);
        grid.appendChild(cardEl);
      });
      return grid;
    }

    if (block.type === 'diagram') {
      var fn = DBRef.diagrams && DBRef.diagrams[block.name];
      if (!fn) return null;
      var svgMarkup = fn();
      var fig = DBRef.el('figure', { className: 'diagram-figure' });
      var zoomBtn = DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('diagramZoom'),
        onClick: function () { openDiagramZoom(svgMarkup, block.caption || '', zoomBtn); }
      });
      fig.appendChild(DBRef.el('div', { className: 'diagram-toolbar' }, [
        DBRef.el('span', { className: 'diagram-scroll-hint', text: '⇄ ' + DBRef.t('diagramScrollHint') }),
        zoomBtn
      ]));
      var scroll = DBRef.el('div', { className: 'diagram-scroll' });
      scroll.innerHTML = svgMarkup;
      fig.appendChild(scroll);
      if (block.caption) fig.appendChild(DBRef.el('figcaption', { className: 'diagram-caption', text: block.caption }));
      return fig;
    }

    if (block.type === 'disclosure') {
      var det = DBRef.el('details', { className: 'disclosure' });
      det.appendChild(DBRef.el('summary', { text: block.summary }));
      var dBody = DBRef.el('div', { className: 'disclosure-body' });
      (block.blocks || []).forEach(function (b) {
        var child = renderBlock(b, codeCtx);
        if (child) dBody.appendChild(child);
      });
      det.appendChild(dBody);
      return det;
    }

    if (block.type === 'joinViz' && DBRef.joinViz) return DBRef.joinViz.render();
    return null;
  }

  function setupScrollSpy(tocList, sectionWrappers) {
    if (activeObserver) { activeObserver.disconnect(); activeObserver = null; }
    if (typeof IntersectionObserver === 'undefined' || !sectionWrappers.length) return;
    var linksMap = {};
    tocList.querySelectorAll('.toc-link').forEach(function (a) { linksMap[a.dataset.sectionId] = a; });
    var visible = new Map();
    activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.dataset.secId;
        if (entry.isIntersecting) visible.set(id, entry.intersectionRatio);
        else visible.delete(id);
      });
      var bestId = null;
      sectionWrappers.forEach(function (sw) {
        if (!bestId && visible.has(sw.dataset.secId)) bestId = sw.dataset.secId;
      });
      if (!bestId) return;
      Object.keys(linksMap).forEach(function (k) { linksMap[k].classList.toggle('is-active', k === bestId); });
    }, { rootMargin: '-12% 0px -55% 0px', threshold: [0, 0.1, 0.35] });
    sectionWrappers.forEach(function (n) { activeObserver.observe(n); });
  }

  function renderLecture(lecture) {
    var article = document.getElementById('lecture-article');
    var tocList = document.getElementById('toc-list');
    var tocDetails = document.getElementById('toc-details');
    if (!article || !tocList) return;

    article.innerHTML = '';
    tocList.innerHTML = '';
    if (!lecture) {
      article.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noLectureData') }));
      return;
    }
    currentLecId = lecture.id;
    if (tocDetails) tocDetails.open = window.innerWidth > 1024;

    var hero = DBRef.el('header', { className: 'lec-hero' }, [
      DBRef.el('div', { className: 'lec-meta-row' }, [
        badgeEl(lecture.meta && lecture.meta.badge),
        DBRef.el('span', { className: 'badge badge-source', text: lecture.meta ? lecture.meta.pages : '' }),
        DBRef.el('span', { className: 'badge badge-info', text: lecture.meta ? lecture.meta.instructor : '' })
      ]),
      DBRef.el('h1', { text: lecture.title }),
      bidiEl('p', lecture.subtitle, { className: 'lec-lead' })
    ]);

    if (Array.isArray(lecture.objectives) && lecture.objectives.length) {
      var objList = DBRef.el('ul', { className: 'objectives-list' });
      lecture.objectives.forEach(function (o) { objList.appendChild(bidiEl('li', o)); });
      hero.appendChild(DBRef.el('div', { className: 'objectives-box' }, [
        DBRef.el('div', { className: 'objectives-title', text: DBRef.t('objectivesTitle') }),
        objList
      ]));
    }
    article.appendChild(hero);

    var sectionWrappers = [];
    (lecture.sections || []).forEach(function (sec) {
      var heading = DBRef.el('h2', { id: sec.id, text: sec.title });
      var headRow = DBRef.el('div', { className: 'section-heading-row' }, [heading]);
      if (sec.badge && sec.badge !== 'source') headRow.appendChild(badgeEl(sec.badge));
      var secEl = DBRef.el('section', { className: 'lec-section', id: 'wrap-' + sec.id, dataset: { secId: sec.id } }, [headRow]);
      (sec.blocks || []).forEach(function (b) {
        var node = renderBlock(b, lecture.id + '-' + sec.id);
        if (node) secEl.appendChild(node);
      });
      article.appendChild(secEl);
      sectionWrappers.push(secEl);

      tocList.appendChild(DBRef.el('a', {
        href: '#' + sec.id, className: 'toc-link', dataset: { sectionId: sec.id }, text: sec.title,
        onClick: function (ev) {
          ev.preventDefault();
          heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (tocDetails && window.innerWidth <= 1024) tocDetails.open = false;
        }
      }));
    });

    if (Array.isArray(lecture.commonErrors) && lecture.commonErrors.length) {
      article.appendChild(renderBlock({ type: 'callout', variant: 'danger', title: DBRef.t('commonErrorsTitle'), items: lecture.commonErrors }, lecture.id));
    }
    if (Array.isArray(lecture.summary) && lecture.summary.length) {
      article.appendChild(renderBlock({ type: 'callout', variant: 'success', title: DBRef.t('summaryTitle'), items: lecture.summary }, lecture.id));
    }

    var all = DBRef.lectures;
    var idx = all.findIndex(function (l) { return l.id === lecture.id; });
    var done = DBRef.nav && DBRef.nav.isCompleted(lecture.id);
    article.appendChild(DBRef.el('nav', { className: 'lec-pager' }, [
      idx > 0 ? DBRef.el('button', { type: 'button', className: 'btn', text: '→ ' + DBRef.t('prevLesson'), onClick: function () { DBRef.nav.openLecture(all[idx - 1].id); } }) : DBRef.el('span'),
      DBRef.el('button', {
        type: 'button', className: 'btn ' + (done ? 'btn-primary' : ''), text: DBRef.t(done ? 'completed' : 'markComplete'),
        onClick: function (ev) {
          if (!DBRef.nav) return;
          var nowDone = DBRef.nav.toggleComplete(lecture.id);
          ev.currentTarget.textContent = DBRef.t(nowDone ? 'completed' : 'markComplete');
          ev.currentTarget.className = 'btn ' + (nowDone ? 'btn-primary' : '');
        }
      }),
      idx >= 0 && idx < all.length - 1
        ? DBRef.el('button', { type: 'button', className: 'btn btn-primary', text: DBRef.t('nextLesson') + ' ←', onClick: function () { DBRef.nav.openLecture(all[idx + 1].id); } })
        : DBRef.el('button', { type: 'button', className: 'btn btn-primary', text: DBRef.t('navQuiz') + ' ←', onClick: function () { DBRef.nav.openQuiz('all'); } })
    ]));

    setupScrollSpy(tocList, sectionWrappers);
  }

  DBRef.lectureRenderer = { render: renderLecture };
})(window.DBRef);
