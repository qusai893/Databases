/* Interactive SQL Lab UI: targeted updates, line numbers, error band, copy/download/format & Trash */
(function (DBRef) {
  'use strict';

  var activeTab = 'editor';
  var editorText = 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID;';
  var expandedTable = 'Employee';
  var selectedExercise = null;
  var lastResult = null;
  var wrapLines = false;
  var expandedEditor = false;
  var sqlHistory = null;
  var histCursor = -1;

  var taRef = null;
  var hlRef = null;
  var gutterRef = null;
  var errBandRef = null;
  var shellRef = null;
  var hlTimer = null;

  function loadHistory() {
    if (sqlHistory) return sqlHistory;
    sqlHistory = DBRef.storage ? (DBRef.storage.getJSON(DBRef.storage.KEYS.HISTORY_SQL, []) || []) : [];
    return sqlHistory;
  }

  function pushHistory(sql) {
    var clean = String(sql || '').trim();
    if (!clean) return;
    var list = loadHistory();
    if (list[list.length - 1] !== clean) {
      list.push(clean);
      if (list.length > 15) list.shift();
      if (DBRef.storage) DBRef.storage.setJSON(DBRef.storage.KEYS.HISTORY_SQL, list);
    }
    histCursor = -1;
  }

  function getErrLine() {
    return (lastResult && !lastResult.ok && lastResult.line) ? lastResult.line : 0;
  }

  function syncGutterAndBand() {
    if (!taRef || !gutterRef) return;
    var linesCount = Math.max(1, taRef.value.split('\n').length);
    var errLine = getErrLine();
    gutterRef.innerHTML = '';
    for (var i = 1; i <= linesCount; i++) {
      gutterRef.appendChild(DBRef.el('span', {
        className: 'sql-gutter-line' + (i === errLine ? ' is-error' : ''),
        text: String(i)
      }));
    }
    gutterRef.scrollTop = taRef.scrollTop;

    if (errBandRef) {
      if (errLine > 0 && !wrapLines) {
        var cs = window.getComputedStyle(taRef);
        var lh = parseFloat(cs.lineHeight) || 23.1;
        var pt = parseFloat(cs.paddingTop) || 12;
        errBandRef.style.top = (pt + (errLine - 1) * lh - taRef.scrollTop) + 'px';
        errBandRef.style.height = lh + 'px';
        errBandRef.hidden = false;
      } else {
        errBandRef.hidden = true;
      }
    }
  }

  function syncHighlight(immediate) {
    if (!taRef || !hlRef) return;
    var runPaint = function () {
      if (!taRef || !hlRef) return;
      var val = taRef.value;
      var padded = val.charAt(val.length - 1) === '\n' ? val + ' ' : val;
      hlRef.innerHTML = DBRef.sql.highlight(padded);
      hlRef.scrollTop = taRef.scrollTop;
      hlRef.scrollLeft = taRef.scrollLeft;
      syncGutterAndBand();
    };
    if (!immediate && taRef.value.length > 15000) {
      clearTimeout(hlTimer);
      hlTimer = setTimeout(runPaint, 120);
      return;
    }
    runPaint();
  }

  function updateToolbarUndo() {
    var undoBtn = document.getElementById('btn-sql-undo');
    if (undoBtn) undoBtn.disabled = !DBRef.db.canUndo();
  }

  function updateResultsHost() {
    var host = document.getElementById('sql-results-host');
    if (!host || !DBRef.sqlResultsView) return;
    DBRef.sqlResultsView.render(lastResult, host, {
      onOpenBuilder: function () { activeTab = 'builder'; render(); },
      onOpenLesson4: function () { DBRef.nav.openLecture('lec04'); },
      onApplyFix: applyCorrectedSql,
      onRestoreHint: function () {
        if (!DBRef.tx) return;
        DBRef.tx.restoreDatabase();
        Object.keys(DBRef.tx.getState().droppedTables || {}).forEach(function (t) { DBRef.tx.restoreTable(t, DBRef.db); });
        lastResult = null;
        refreshPanels();
        DBRef.showToast(DBRef.t('restoredDone'), 'success');
      }
    });
    syncGutterAndBand();
  }

  function refreshSchemaHost() {
    var host = document.getElementById('sql-schema-host');
    if (!host) return;
    host.innerHTML = '';
    host.appendChild(buildSchemaContent());
  }

  function refreshPanels() {
    refreshSchemaHost();
    updateResultsHost();
    updateToolbarUndo();
  }

  function applyCorrectedSql(fixedSql) {
    editorText = fixedSql;
    if (taRef) {
      taRef.value = fixedSql;
      syncHighlight(true);
      taRef.focus();
    }
    lastResult = null;
    updateResultsHost();
    DBRef.showToast(DBRef.t('correctionApplied'), 'success');
  }

  function executeCurrent(forceConfirmed) {
    if (taRef) editorText = taRef.value;
    if (!forceConfirmed) pushHistory(editorText);
    var res = DBRef.sql.run(editorText, { confirmed: Boolean(forceConfirmed) });
    if (res.needsConfirm) {
      var msg = DBRef.t(res.confirmKey, { t: res.confirmTable, n: res.confirmCount || 0 });
      DBRef.confirmDialog(msg, DBRef.t('confirmAction'), res.confirmMeta).then(function (ok) {
        if (ok) executeCurrent(true);
      });
      return;
    }
    lastResult = res;
    if (res.ok && res.kind !== 'SELECT' && !res.noChange) {
      refreshPanels();
      DBRef.showToast(res.message || DBRef.t('execOk'), 'success');
    } else {
      updateResultsHost();
      updateToolbarUndo();
    }
    if (window.innerWidth <= 680) {
      var rHost = document.getElementById('sql-results-host');
      if (rHost && rHost.scrollIntoView) rHost.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function buildTrashSection() {
    if (!DBRef.tx) return null;
    var st = DBRef.tx.getState();
    var counts = DBRef.tx.getTrashCounts();
    var hist = DBRef.tx.getHistory().slice(0, 5);
    if (!counts.rows && !counts.tables && !counts.dbDropped && !hist.length) return null;

    var panel = DBRef.el('div', { className: 'trash-panel' });
    var head = DBRef.el('div', { className: 'trash-head' }, [
      DBRef.el('h3', { className: 'trash-title', text: DBRef.t('trashTitle') }),
      (counts.rows || counts.tables || counts.dbDropped) ? DBRef.el('button', {
        type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('restoreAll'),
        onClick: function () {
          DBRef.tx.restoreDatabase();
          Object.keys(st.droppedTables || {}).forEach(function (t) { DBRef.tx.restoreTable(t, DBRef.db); });
          DBRef.tx.restoreAllDeletedRows(null, DBRef.db.get());
          DBRef.db.save();
          lastResult = null;
          refreshPanels();
          DBRef.showToast(DBRef.t('restoredDone'), 'success');
        }
      }) : null
    ]);
    panel.appendChild(head);

    var list = DBRef.el('div', { className: 'trash-list' });
    if (counts.dbDropped) {
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'badge badge-danger', text: DBRef.t('trashDbBadge') }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreDb'),
          onClick: function () {
            DBRef.tx.restoreDatabase();
            lastResult = null;
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    }
    Object.keys(st.droppedTables || {}).forEach(function (tName) {
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'trash-item-label', text: tName + ' (' + (st.droppedTables[tName].rows || []).length + ')' }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreTable'),
          onClick: function () {
            DBRef.tx.restoreTable(tName, DBRef.db);
            lastResult = null;
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    });
    Object.keys(st.deletedRows || {}).forEach(function (tName) {
      var bucket = st.deletedRows[tName] || [];
      if (!bucket.length) return;
      list.appendChild(DBRef.el('div', { className: 'trash-item' }, [
        DBRef.el('span', { className: 'trash-item-label', text: tName + ': ' + DBRef.t('trashRowsBadge', { n: bucket.length }) }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('restoreRow'),
          onClick: function () {
            DBRef.tx.restoreAllDeletedRows(tName, DBRef.db.get());
            DBRef.db.save();
            refreshPanels();
            DBRef.showToast(DBRef.t('restoredDone'), 'success');
          }
        })
      ]));
    });
    if (list.children.length) panel.appendChild(list);

    if (hist.length) {
      var ul = DBRef.el('ul', { className: 'history-list' });
      hist.forEach(function (h) { ul.appendChild(DBRef.el('li', { text: h.summary })); });
      panel.appendChild(DBRef.el('details', { className: 'disclosure' }, [
        DBRef.el('summary', { text: DBRef.t('historyTitle') + ' (' + DBRef.tx.getHistory().length + ')' }),
        DBRef.el('div', { className: 'disclosure-body' }, [ul])
      ]));
    }
    return panel;
  }

  function buildSchemaContent() {
    var frag = document.createDocumentFragment();
    var db = DBRef.db.get();
    frag.appendChild(DBRef.el('h2', { className: 'schema-title', text: DBRef.t('schemaTitle') }));
    if (DBRef.tx && DBRef.tx.isDbDropped()) {
      frag.appendChild(DBRef.el('div', { className: 'callout callout-danger' }, [
        DBRef.el('p', { text: DBRef.t('dbHiddenBanner') })
      ]));
    }

    Object.keys(DBRef.db.SCHEMA).forEach(function (tName) {
      var isOpen = expandedTable === tName;
      var count = (db[tName] || []).length;
      var isCustom = DBRef.db.isCustomTable && DBRef.db.isCustomTable(tName);
      frag.appendChild(DBRef.el('button', {
        type: 'button', className: 'schema-table-btn', 'aria-expanded': String(isOpen),
        onClick: function () { expandedTable = isOpen ? null : tName; refreshSchemaHost(); }
      }, [
        DBRef.el('span', { text: tName }),
        DBRef.el('span', { className: 'schema-table-meta' }, [
          isCustom ? DBRef.el('span', { className: 'badge badge-extra', text: DBRef.t('tableCustomBadge') }) : null,
          DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('schemaRowsCount', { n: count }) })
        ])
      ]));

      if (isOpen) {
        var ul = DBRef.el('ul', { className: 'schema-cols-list' });
        DBRef.db.SCHEMA[tName].forEach(function (col) {
          var tags = [];
          if (col.pk) tags.push('PK');
          if (col.fk) tags.push('FK');
          if (col.unique) tags.push('UQ');
          ul.appendChild(DBRef.el('li', null, [
            DBRef.el('span', { text: col.name + (tags.length ? ' [' + tags.join(',') + ']' : '') }),
            DBRef.el('span', { text: col.type })
          ]));
        });
        frag.appendChild(ul);
        frag.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-sm schema-preview-btn', text: DBRef.t('schemaPreview'),
          onClick: function () {
            editorText = 'SELECT * FROM ' + tName + ';';
            if (activeTab !== 'editor') { activeTab = 'editor'; render(); }
            else if (taRef) { taRef.value = editorText; syncHighlight(true); }
            executeCurrent(false);
          }
        }));
      }
    });

    var trash = buildTrashSection();
    if (trash) frag.appendChild(trash);
    return frag;
  }

  function renderEditorPanel() {
    var panel = DBRef.el('div', { className: 'editor-panel' });
    panel.appendChild(DBRef.el('div', { className: 'editor-toolbar' }, [
      DBRef.el('div', { className: 'editor-btn-group' }, [
        DBRef.el('button', { type: 'button', className: 'btn btn-primary btn-sm', text: '▶ ' + DBRef.t('runQuery'), onClick: function () { executeCurrent(false); } }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('formatSql'),
          onClick: function () {
            if (!DBRef.sql.format || !taRef) return;
            var f = DBRef.sql.format(taRef.value);
            if (!f.ok) { DBRef.showToast(f.error.message, 'warning'); return; }
            editorText = f.text; taRef.value = f.text; syncHighlight(true);
            DBRef.showToast(DBRef.t('sqlFormatted'), 'info');
          }
        }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(taRef ? taRef.value : editorText); } }),
        DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(taRef ? taRef.value : editorText, 'lab-query'); } }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('prevQuery'),
          onClick: function () {
            var list = loadHistory();
            if (!list.length) { DBRef.showToast(DBRef.t('noPrevQuery'), 'info'); return; }
            histCursor = histCursor < 0 ? list.length - 1 : Math.max(0, histCursor - 1);
            editorText = list[histCursor];
            if (taRef) { taRef.value = editorText; syncHighlight(true); }
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('wrapToggle'), 'aria-pressed': String(wrapLines),
          onClick: function (ev) {
            wrapLines = !wrapLines;
            ev.currentTarget.setAttribute('aria-pressed', String(wrapLines));
            if (shellRef) shellRef.classList.toggle('is-wrapped', wrapLines);
            syncGutterAndBand();
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t(expandedEditor ? 'collapseEditor' : 'expandEditor'),
          onClick: function (ev) {
            expandedEditor = !expandedEditor;
            ev.currentTarget.textContent = DBRef.t(expandedEditor ? 'collapseEditor' : 'expandEditor');
            if (shellRef) shellRef.classList.toggle('is-expanded', expandedEditor);
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('clearEditor'),
          onClick: function () {
            editorText = ''; lastResult = null;
            if (taRef) { taRef.value = ''; syncHighlight(true); taRef.focus(); }
            updateResultsHost();
            DBRef.showToast(DBRef.t('sqlCleared'), 'info');
          }
        }),
        DBRef.el('button', {
          type: 'button', id: 'btn-sql-undo', className: 'btn btn-sm',
          text: '↶ ' + DBRef.t('undoAction'), disabled: !DBRef.db.canUndo(),
          onClick: function () {
            if (DBRef.db.undo()) { lastResult = null; refreshPanels(); DBRef.showToast(DBRef.t('undoDone'), 'info'); }
            else DBRef.showToast(DBRef.t('undoEmpty'), 'warning');
          }
        })
      ]),
      DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('resetDb'),
        onClick: function () {
          DBRef.confirmDialog(DBRef.t('resetDbConfirm'), DBRef.t('resetDb'), {
            op: DBRef.t('opReset'), target: DBRef.t('scopeDb'), scope: DBRef.t('scopeDb')
          }).then(function (ok) {
            if (!ok) return;
            DBRef.db.reset(); lastResult = null; refreshPanels();
            DBRef.showToast(DBRef.t('resetDbDone'), 'success');
          });
        }
      })
    ]));

    shellRef = DBRef.el('div', { className: 'sql-editor-shell' + (wrapLines ? ' is-wrapped' : '') + (expandedEditor ? ' is-expanded' : '') });
    gutterRef = DBRef.el('div', { id: 'sql-gutter', className: 'sql-gutter', 'aria-hidden': 'true' });
    var wrap = DBRef.el('div', { className: 'sql-editor-wrap' });
    errBandRef = DBRef.el('div', { className: 'sql-err-band', hidden: true, 'aria-hidden': 'true' });
    hlRef = DBRef.el('pre', { className: 'sql-highlight-layer', 'aria-hidden': 'true' });
    taRef = DBRef.el('textarea', {
      id: 'sql-editor-textarea', className: 'sql-textarea', spellcheck: 'false',
      autocomplete: 'off', autocapitalize: 'off', placeholder: DBRef.t('editorPlaceholder'),
      'aria-label': DBRef.t('editorAria'),
      onInput: function () { editorText = taRef.value; syncHighlight(false); },
      onScroll: function () {
        if (hlRef) { hlRef.scrollTop = taRef.scrollTop; hlRef.scrollLeft = taRef.scrollLeft; }
        syncGutterAndBand();
      },
      onKeydown: function (ev) {
        if (ev.code === 'Tab' && !ev.shiftKey) {
          ev.preventDefault();
          var s = taRef.selectionStart; var e = taRef.selectionEnd;
          taRef.value = taRef.value.slice(0, s) + '  ' + taRef.value.slice(e);
          taRef.selectionStart = taRef.selectionEnd = s + 2;
          editorText = taRef.value; syncHighlight(true);
        }
      }
    });
    taRef.value = editorText;
    wrap.appendChild(errBandRef);
    wrap.appendChild(hlRef);
    wrap.appendChild(taRef);
    shellRef.appendChild(gutterRef);
    shellRef.appendChild(wrap);
    panel.appendChild(shellRef);
    syncHighlight(true);

    var rHost = DBRef.el('div', { id: 'sql-results-host', className: 'sql-results-area' });
    panel.appendChild(rHost);

    var exWrap = DBRef.el('div', { className: 'exercise-chips' }, [
      DBRef.el('span', { className: 'badge badge-info', text: DBRef.t('exercisesTitle') })
    ]);
    var exDetail = DBRef.el('div', { id: 'sql-exercise-detail' });
    function drawExDetail() {
      exDetail.innerHTML = '';
      Array.prototype.forEach.call(exWrap.querySelectorAll('.exercise-chip'), function (b) {
        b.setAttribute('aria-pressed', String(Boolean(selectedExercise && b.dataset.exId === selectedExercise.id)));
      });
      if (!selectedExercise) return;
      exDetail.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('div', { className: 'callout-title', text: selectedExercise.title }),
        DBRef.el('p', { text: selectedExercise.prompt }),
        DBRef.el('details', { className: 'disclosure' }, [
          DBRef.el('summary', { text: DBRef.t('showHint') }),
          DBRef.el('div', { className: 'disclosure-body' }, [DBRef.el('p', { text: selectedExercise.hint })])
        ]),
        DBRef.el('div', { className: 'q-actions' }, [
          DBRef.el('button', {
            type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('showSolution'),
            onClick: function () {
              editorText = selectedExercise.sql;
              if (taRef) { taRef.value = editorText; syncHighlight(true); }
              executeCurrent(false);
            }
          })
        ])
      ]));
    }
    DBRef.sqlExercises.forEach(function (ex) {
      exWrap.appendChild(DBRef.el('button', {
        type: 'button', className: 'exercise-chip', dataset: { exId: ex.id },
        'aria-pressed': String(Boolean(selectedExercise && selectedExercise.id === ex.id)),
        text: ex.title,
        onClick: function () { selectedExercise = ex; drawExDetail(); }
      }));
    });
    panel.appendChild(exWrap);
    panel.appendChild(exDetail);
    drawExDetail();
    return panel;
  }

  function render() {
    var root = document.getElementById('sql-lab-root');
    if (!root) return;
    root.innerHTML = '';

    var tabs = DBRef.el('div', { className: 'subtabs', role: 'tablist' }, [
      DBRef.el('button', {
        type: 'button', role: 'tab', className: 'subtab-btn', 'aria-selected': String(activeTab === 'editor'),
        text: DBRef.t('labTabEditor'), onClick: function () { activeTab = 'editor'; render(); }
      }),
      DBRef.el('button', {
        type: 'button', role: 'tab', className: 'subtab-btn', 'aria-selected': String(activeTab === 'builder'),
        text: DBRef.t('labTabBuilder'), onClick: function () { activeTab = 'builder'; render(); }
      })
    ]);

    root.appendChild(DBRef.el('div', { className: 'lab-header' }, [
      DBRef.el('div', null, [
        DBRef.el('h1', { text: DBRef.t('labTitle') }),
        DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('labSubtitle') })
      ]),
      tabs
    ]));

    var schemaHost = DBRef.el('aside', { id: 'sql-schema-host', className: 'schema-panel' });
    schemaHost.appendChild(buildSchemaContent());
    var mainPanel = (activeTab === 'builder' && DBRef.queryBuilder) ? DBRef.queryBuilder.render() : renderEditorPanel();
    root.appendChild(DBRef.el('div', { className: 'lab-grid' }, [schemaHost, mainPanel]));
    if (activeTab === 'editor') updateResultsHost();
  }

  function mount(presetSql, subTab) {
    if (subTab === 'builder' || subTab === 'editor') activeTab = subTab;
    if (typeof presetSql === 'string' && presetSql.trim()) {
      editorText = presetSql;
      lastResult = null;
      render();
      executeCurrent(false);
      return;
    }
    render();
  }

  DBRef.sqlLab = {
    mount: mount,
    render: render,
    executeCurrent: function () { if (activeTab === 'editor') executeCurrent(false); },
    openWithSql: function (sql) { mount(sql, 'editor'); },
    applyCorrectedSql: applyCorrectedSql
  };
})(window.DBRef);
