/* Interactive 6-Mode SQL Query Builder: filters, Arabic ARIA, why-hints & sandbox execution */
(function (DBRef) {
  'use strict';

  var MODES = [
    { id: 'ALL', key: 'qbAll' },
    { id: 'SELECT', key: 'qbSelect' },
    { id: 'INSERT', key: 'qbInsert' },
    { id: 'UPDATE', key: 'qbUpdate' },
    { id: 'DELETE', key: 'qbDelete' },
    { id: 'CREATE', key: 'qbCreate' },
    { id: 'DROP', key: 'qbDrop' }
  ];

  var activeMode = 'ALL';
  var taskIdx = 0;
  var selectedTokens = [];
  var poolTokens = [];
  var statusState = null;
  var liveResult = null;

  function filteredTasks() {
    var all = DBRef.builderTasks || [];
    if (activeMode === 'ALL') return all;
    return all.filter(function (t) { return (t.category || 'SELECT') === activeMode; });
  }

  function seededShuffle(items, seedStr) {
    var arr = items.slice();
    var seed = 0;
    for (var s = 0; s < seedStr.length; s++) seed = (seed * 31 + seedStr.charCodeAt(s)) % 1000003;
    for (var i = arr.length - 1; i > 0; i--) {
      seed = (seed * 16807) % 2147483647;
      var j = seed % (i + 1);
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  }

  function loadTask(idx) {
    var list = filteredTasks();
    if (!list.length) { poolTokens = []; selectedTokens = []; return; }
    taskIdx = (idx + list.length) % list.length;
    var task = list[taskIdx];
    selectedTokens = [];
    statusState = null;
    liveResult = null;
    var uid = 0;
    var raw = task.tokens.concat(task.distractors || []).map(function (txt) {
      return { id: task.id + '_' + (uid++), text: txt };
    });
    poolTokens = seededShuffle(raw, task.id);
  }

  function checkAndRun(panel) {
    var list = filteredTasks();
    var task = list[taskIdx];
    if (!task) return;
    var expected = task.tokens;
    var wrongIndex = -1;
    var maxCheck = Math.max(expected.length, selectedTokens.length);
    for (var i = 0; i < maxCheck; i++) {
      if (!selectedTokens[i] || selectedTokens[i].text !== expected[i]) { wrongIndex = i; break; }
    }
    if (wrongIndex >= 0) {
      var badTxt = selectedTokens[wrongIndex] ? selectedTokens[wrongIndex].text : '';
      var isDistractor = badTxt && (task.distractors || []).indexOf(badTxt) >= 0;
      var hint = isDistractor ? (badTxt + ' — ' + (task.why || '')) : (task.why || '');
      statusState = { ok: false, wrongIndex: wrongIndex, why: hint };
      liveResult = null;
    } else {
      statusState = { ok: true, wrongIndex: -1, why: task.why || '' };
      var builtSql = selectedTokens.map(function (t) { return t.text; }).join(' ');
      liveResult = DBRef.sql.run(builtSql, {
        db: DBRef.db.makeSeedClone(),
        sandbox: true,
        confirmed: true,
        readOnly: false
      });
    }
    drawInto(panel);
  }

  function drawInto(panel) {
    var list = filteredTasks();
    if (!poolTokens.length && list.length && !selectedTokens.length) loadTask(taskIdx);
    if (taskIdx >= list.length) loadTask(0);
    var task = list[taskIdx];
    panel.innerHTML = '';

    panel.appendChild(DBRef.el('div', { className: 'editor-toolbar' }, [
      DBRef.el('h2', { className: 'schema-title', text: DBRef.t('qbTitle') + ' (' + (list.length ? taskIdx + 1 : 0) + '/' + list.length + ')' }),
      DBRef.el('div', { className: 'editor-btn-group' }, [
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: '→ ' + DBRef.t('qbPrev'), onClick: function () { loadTask(taskIdx - 1); drawInto(panel); } }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('qbNext') + ' ←', onClick: function () { loadTask(taskIdx + 1); drawInto(panel); } })
      ])
    ]));

    /* Mode filters */
    var filterRow = DBRef.el('div', { className: 'qb-filters', role: 'group', 'aria-label': DBRef.t('qbFilterAria') });
    MODES.forEach(function (m) {
      filterRow.appendChild(DBRef.el('button', {
        type: 'button', className: 'exercise-chip',
        'aria-pressed': String(activeMode === m.id),
        text: DBRef.t(m.key),
        onClick: function () { activeMode = m.id; loadTask(0); drawInto(panel); }
      }));
    });
    panel.appendChild(filterRow);

    if (!task) {
      panel.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noQuestionsMatch') }));
      return;
    }

    var catBadgeMap = {
      SELECT: 'badge-extra',
      INSERT: 'badge-success',
      UPDATE: 'badge-correction',
      DELETE: 'badge-danger',
      CREATE: 'badge-info',
      DROP: 'badge-danger'
    };

    /* Professional custom accessible task dropdown (no truncation, no OS overlap) */
    var taskOptions = list.map(function (it, idx) {
      var cat = it.category || 'SELECT';
      return {
        value: String(idx),
        num: idx + 1 < 10 ? '0' + (idx + 1) : String(idx + 1),
        badge: cat,
        badgeCls: catBadgeMap[cat] || 'badge-info',
        label: it.prompt
      };
    });
    var activeCat = task.category || 'SELECT';
    var taskSel = DBRef.customSelect
      ? DBRef.customSelect({
          id: 'qb-task-select',
          title: DBRef.t('qbSelectTask'),
          ariaLabel: DBRef.t('qbSelectTask'),
          value: String(taskIdx),
          minMenuWidth: 380,
          options: taskOptions,
          onChange: function (val) { loadTask(Number(val)); drawInto(panel); }
        })
      : (function () {
          var fallback = DBRef.el('select', {
            id: 'qb-task-select', className: 'filter-select',
            onChange: function () { loadTask(Number(fallback.value)); drawInto(panel); }
          });
          taskOptions.forEach(function (o) {
            var opt = DBRef.el('option', { value: o.value, text: o.num + ' ' + o.label });
            if (o.value === String(taskIdx)) opt.selected = true;
            fallback.appendChild(opt);
          });
          return fallback;
        })();
    panel.appendChild(DBRef.el('div', { className: 'qb-task-select-row' }, [
      DBRef.el('label', { for: 'qb-task-select', className: 'stat-label', text: DBRef.t('qbSelectTask') }),
      taskSel,
      DBRef.el('span', { className: 'badge cselect-badge ' + (catBadgeMap[activeCat] || 'badge-info'), text: activeCat })
    ]));

    panel.appendChild(DBRef.el('p', { className: 'qb-prompt', text: task.prompt }));
    panel.appendChild(DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('qbHintMove') }));

    panel.appendChild(DBRef.el('div', { className: 'stat-label', text: DBRef.t('qbSelectedLabel') }));
    var zone = DBRef.el('div', { className: 'qb-zone' });
    if (!selectedTokens.length) {
      zone.appendChild(DBRef.el('span', { className: 'dialog-desc', dir: 'rtl', text: DBRef.t('qbEmptyZone') }));
    } else {
      selectedTokens.forEach(function (tok, idx) {
        var cls = 'qb-token qb-token-selected';
        if (statusState && statusState.ok) cls = 'qb-token qb-token-ok';
        else if (statusState && statusState.wrongIndex === idx) cls = 'qb-token qb-token-wrong';
        zone.appendChild(DBRef.el('span', { className: cls }, [
          idx > 0 ? DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '‹', 'aria-label': DBRef.t('qbMoveLeftAria'),
            onClick: function () {
              var t = selectedTokens[idx - 1]; selectedTokens[idx - 1] = selectedTokens[idx]; selectedTokens[idx] = t;
              statusState = null; drawInto(panel);
            }
          }) : null,
          DBRef.el('span', { text: tok.text }),
          idx < selectedTokens.length - 1 ? DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '›', 'aria-label': DBRef.t('qbMoveRightAria'),
            onClick: function () {
              var t = selectedTokens[idx + 1]; selectedTokens[idx + 1] = selectedTokens[idx]; selectedTokens[idx] = t;
              statusState = null; drawInto(panel);
            }
          }) : null,
          DBRef.el('button', {
            type: 'button', className: 'qb-move-btn', text: '×', 'aria-label': DBRef.t('qbRemoveAria'),
            onClick: function () {
              selectedTokens.splice(idx, 1); poolTokens.push(tok); statusState = null; drawInto(panel);
            }
          })
        ]));
      });
    }
    panel.appendChild(zone);

    panel.appendChild(DBRef.el('div', { className: 'stat-label', text: DBRef.t('qbBankLabel') }));
    var bank = DBRef.el('div', { className: 'qb-bank' });
    poolTokens.forEach(function (tok, idx) {
      bank.appendChild(DBRef.el('button', {
        type: 'button', className: 'qb-token', text: tok.text,
        onClick: function () { poolTokens.splice(idx, 1); selectedTokens.push(tok); statusState = null; drawInto(panel); }
      }));
    });
    panel.appendChild(bank);

    var builtSql = selectedTokens.map(function (t) { return t.text; }).join(' ');
    if (builtSql) {
      var previewCard = DBRef.el('div', { className: 'code-card qb-preview' }, [
        DBRef.el('div', { className: 'code-card-head' }, [
          DBRef.el('span', { className: 'code-card-label', text: DBRef.t('qbPreviewSql') }),
          DBRef.el('div', { className: 'code-card-actions' }, [
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(builtSql); } }),
            DBRef.el('button', {
              type: 'button', className: 'btn btn-sm', text: DBRef.t('qbOpenInLab'),
              onClick: function () { if (DBRef.sqlLab && DBRef.sqlLab.openWithSql) DBRef.sqlLab.openWithSql(builtSql); }
            })
          ])
        ])
      ]);
      var pBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(builtSql);
      pre.appendChild(codeEl);
      pBody.appendChild(pre);
      previewCard.appendChild(pBody);
      panel.appendChild(previewCard);
    }

    panel.appendChild(DBRef.el('div', { className: 'q-actions' }, [
      DBRef.el('button', { type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('qbCheck'), onClick: function () { checkAndRun(panel); } }),
      DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('qbReset'), onClick: function () { loadTask(taskIdx); drawInto(panel); } })
    ]));

    if (statusState) {
      var fbText = statusState.ok
        ? ('✓ ' + DBRef.t('qbCorrect') + (statusState.why ? ' — ' + statusState.why : ''))
        : ('✗ ' + DBRef.t('qbWrongAt', { i: statusState.wrongIndex + 1 }) + (statusState.why ? ' | ' + DBRef.t('qbWhyPrefix') + statusState.why : ''));
      panel.appendChild(DBRef.el('div', { className: 'q-feedback ' + (statusState.ok ? 'q-feedback-ok' : 'q-feedback-bad'), text: fbText }));
    }

    if (liveResult && DBRef.sqlResultsView) {
      panel.appendChild(DBRef.el('div', { className: 'lec-meta-row' }, [
        DBRef.el('span', { className: 'badge badge-info', text: DBRef.t('qbSandboxNote') })
      ]));
      var rHost = DBRef.el('div', { className: 'sql-results-area' });
      DBRef.sqlResultsView.render(liveResult, rHost, null);
      panel.appendChild(rHost);
    }
  }

  function render() {
    var panel = DBRef.el('div', { className: 'qb-panel' });
    drawInto(panel);
    return panel;
  }

  DBRef.queryBuilder = { render: render };
})(window.DBRef);
