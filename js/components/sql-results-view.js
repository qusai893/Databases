/* SQL Results & Categorized Error Inspector (supports multi-statement & opt-in fix) */
(function (DBRef) {
  'use strict';

  function renderSelectGrid(res, host) {
    host.appendChild(DBRef.el('div', { className: 'sql-meta-bar' }, [
      DBRef.el('span', { className: 'badge badge-success', text: '✓ ' + DBRef.t('execOk') }),
      DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('execRowsMeta', { n: res.rows.length, ms: res.durationMs || 0 }) })
    ]));

    if (res.notice) {
      host.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('p', { text: 'ℹ ' + res.notice })
      ]));
    }

    if (!res.rows.length) {
      host.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('execEmpty') }));
      return;
    }

    var wrap = DBRef.el('div', { className: 'table-scroll' });
    var tbl = DBRef.el('table', { className: 'data-table data-table-grid' });
    var thead = DBRef.el('thead');
    var hr = DBRef.el('tr');
    res.columns.forEach(function (c) { hr.appendChild(DBRef.el('th', { dir: 'ltr', text: c })); });
    thead.appendChild(hr);
    var tbody = DBRef.el('tbody');
    res.rows.forEach(function (row, rIdx) {
      var isUnmatched = res.rowMeta && res.rowMeta[rIdx] === 'unmatched';
      var tr = DBRef.el('tr', { className: isUnmatched ? 'row-unmatched' : '' });
      row.forEach(function (val) {
        var td = DBRef.el('td', { dir: 'ltr' });
        if (val === null || val === undefined) {
          td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
        } else {
          td.textContent = String(val);
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    tbl.appendChild(thead);
    tbl.appendChild(tbody);
    wrap.appendChild(tbl);
    host.appendChild(wrap);
  }

  function renderErrorCard(res, host, handlers) {
    var catLabel = DBRef.sql.diag ? DBRef.sql.diag.categoryLabel(res.category) : res.category;
    var metaRow = DBRef.el('div', { className: 'err-meta-row' }, [
      DBRef.el('span', { className: 'badge badge-danger', text: catLabel })
    ]);
    if (res.line) {
      metaRow.appendChild(DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('errorLocLine', { l: res.line }) }));
    }
    if (res.col) {
      metaRow.appendChild(DBRef.el('span', { className: 'badge badge-source', text: DBRef.t('errorLocCol', { c: res.col }) }));
    }

    var box = DBRef.el('div', { className: 'callout callout-danger', role: 'alert' }, [
      DBRef.el('div', { className: 'callout-title', text: '✗ ' + DBRef.t('execErr') }),
      metaRow,
      DBRef.el('p', { text: res.message })
    ]);

    if (res.suggestion) {
      box.appendChild(DBRef.el('details', { className: 'disclosure', open: true }, [
        DBRef.el('summary', { text: DBRef.t('errorDetails') }),
        DBRef.el('div', { className: 'disclosure-body' }, [
          DBRef.el('p', { text: res.suggestion })
        ])
      ]));
    }

    if (res.category === 'HIDDEN' && handlers && handlers.onRestoreHint) {
      box.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm',
          text: DBRef.t('restoreAll'),
          onClick: handlers.onRestoreHint
        })
      ]));
    }

    if (res.correctedSql && handlers && handlers.onApplyFix) {
      var diffWrap = DBRef.el('div', { className: 'err-diff-box', hidden: true });
      var codeCard = DBRef.el('div', { className: 'code-card' });
      var codeBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(res.correctedSql);
      pre.appendChild(codeEl);
      codeBody.appendChild(pre);
      codeCard.appendChild(codeBody);
      diffWrap.appendChild(codeCard);
      diffWrap.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-primary btn-sm',
        text: DBRef.t('applyCorrection'),
        onClick: function () { handlers.onApplyFix(res.correctedSql); }
      }));

      box.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm',
          text: DBRef.t('showCorrection'),
          onClick: function () { diffWrap.hidden = !diffWrap.hidden; }
        })
      ]));
      box.appendChild(diffWrap);
    }

    host.appendChild(box);
  }

  function renderSingle(res, host, handlers) {
    if (res.unsupported) {
      var uCard = DBRef.el('div', { className: 'callout callout-warning', role: 'alert' }, [
        DBRef.el('div', { className: 'callout-title', text: '⚠ ' + DBRef.t('execUnsupported') }),
        DBRef.el('p', { text: res.message }),
        res.suggestion ? DBRef.el('p', { text: res.suggestion }) : null
      ]);
      if (handlers && (handlers.onOpenBuilder || handlers.onOpenLesson4)) {
        uCard.appendChild(DBRef.el('div', { className: 'q-actions' }, [
          handlers.onOpenBuilder ? DBRef.el('button', {
            type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('openBuilderBtn'), onClick: handlers.onOpenBuilder
          }) : null,
          handlers.onOpenLesson4 ? DBRef.el('button', {
            type: 'button', className: 'btn btn-sm', text: DBRef.t('openLesson4Btn'), onClick: handlers.onOpenLesson4
          }) : null
        ]));
      }
      host.appendChild(uCard);
      return;
    }

    if (!res.ok) {
      renderErrorCard(res, host, handlers);
      return;
    }

    if (res.kind !== 'SELECT') {
      var cls = res.noChange ? 'callout callout-warning' : 'callout callout-success';
      var title = res.noChange ? ('ℹ ' + DBRef.t('execNoChange')) : ('✓ ' + DBRef.t('execOk'));
      var card = DBRef.el('div', { className: cls, role: 'status' }, [
        DBRef.el('div', { className: 'callout-title', text: title }),
        DBRef.el('p', { text: res.message || DBRef.t('execAffectedMeta', { n: res.affected || 0 }) })
      ]);
      if (res.notice) card.appendChild(DBRef.el('p', { text: 'ℹ ' + res.notice }));
      host.appendChild(card);
      return;
    }

    renderSelectGrid(res, host);
  }

  function render(result, host, handlers) {
    host.innerHTML = '';
    if (!result) return;

    if (result.multi && Array.isArray(result.results) && result.results.length > 1) {
      var activeIdx = result.ok ? result.results.length - 1 : -1;
      var tabs = DBRef.el('div', { className: 'multi-tabs', role: 'tablist' });
      var slot = DBRef.el('div');

      function drawTab(i) {
        Array.prototype.forEach.call(tabs.children, function (btn, bi) {
          btn.setAttribute('aria-selected', String(bi === i));
        });
        slot.innerHTML = '';
        if (i >= 0 && result.results[i]) renderSingle(result.results[i], slot, handlers);
        else renderSingle(result, slot, handlers);
      }

      result.results.forEach(function (st, idx) {
        tabs.appendChild(DBRef.el('button', {
          type: 'button', role: 'tab', className: 'multi-tab-btn',
          'aria-selected': String(idx === activeIdx),
          text: DBRef.t('stmtBadge', { i: idx + 1 }) + ' · ' + st.kind,
          onClick: function () { drawTab(idx); }
        }));
      });
      host.appendChild(tabs);
      host.appendChild(slot);
      drawTab(activeIdx >= 0 ? activeIdx : 0);
      if (!result.ok) renderErrorCard(result, host, handlers);
      return;
    }

    renderSingle(result, host, handlers);
  }

  DBRef.sqlResultsView = { render: render };
})(window.DBRef);
