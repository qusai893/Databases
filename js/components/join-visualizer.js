/* Interactive JOIN Visualizer: Copy/Download .sql, Zero String Literal & unique clipPath IDs */
(function (DBRef) {
  'use strict';

  var svgCounter = 0;

  var MODES = [
    {
      id: 'INNER',
      label: 'INNER JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nINNER JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescInner',
      leftCls: 'venn-dim', midCls: 'venn-fill-mid', rightCls: 'venn-dim'
    },
    {
      id: 'LEFT',
      label: 'LEFT JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nLEFT JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescLeft',
      leftCls: 'venn-fill-left', midCls: 'venn-fill-mid', rightCls: 'venn-dim'
    },
    {
      id: 'RIGHT',
      label: 'RIGHT JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nRIGHT JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescRight',
      leftCls: 'venn-dim', midCls: 'venn-fill-mid', rightCls: 'venn-fill-right'
    },
    {
      id: 'FULL',
      label: 'FULL JOIN',
      sql: 'SELECT e.FirstName, d.DeptName\nFROM Employee e\nFULL JOIN Department d ON e.DeptID = d.DeptID;',
      descKey: 'joinDescFull',
      leftCls: 'venn-fill-left', midCls: 'venn-fill-mid', rightCls: 'venn-fill-right'
    },
    {
      id: 'SELF',
      label: 'SELF JOIN',
      sql: 'SELECT Emp.FirstName AS EmployeeName, mgr.FirstName AS ManagerName\nFROM Employee Emp\nLEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID\nORDER BY Emp.EmpID;',
      descKey: 'joinDescSelf',
      isSelf: true
    }
  ];

  function buildVennSvg(mode, uid) {
    if (mode.isSelf) {
      return '<svg viewBox="0 0 210 130" width="200" height="124" role="img" aria-label="' + DBRef.escapeHtml(DBRef.t('joinSelfAria')) + '">' +
        '<path class="svg-edge-accent" d="M135 42 C185 18, 185 108, 135 88"/>' +
        '<rect x="28" y="34" width="110" height="60" rx="8" class="svg-node-alt"/>' +
        '<text x="83" y="56" class="svg-mono">Employee</text>' +
        '<text x="83" y="76" class="svg-label-sm">Emp → mgr</text>' +
        '<text x="178" y="64" class="svg-label-sm">' + DBRef.escapeHtml(DBRef.t('joinSelfTag')) + '</text>' +
        '</svg>';
    }
    var clipId = 'jv_' + uid + '_' + mode.id;
    return '<svg viewBox="0 0 210 130" width="200" height="124" role="img" aria-label="' + DBRef.escapeHtml(mode.label) + '">' +
      '<defs><clipPath id="' + clipId + '"><circle cx="80" cy="62" r="44"/></clipPath></defs>' +
      '<circle cx="80" cy="62" r="44" class="' + mode.leftCls + '"/>' +
      '<circle cx="130" cy="62" r="44" class="' + mode.rightCls + '"/>' +
      '<circle cx="130" cy="62" r="44" clip-path="url(#' + clipId + ')" class="' + mode.midCls + '"/>' +
      '<circle cx="80" cy="62" r="44" class="venn-circle-outline"/>' +
      '<circle cx="130" cy="62" r="44" class="venn-circle-outline"/>' +
      '<text x="64" y="118" class="svg-mono">Employee</text>' +
      '<text x="148" y="118" class="svg-mono">Department</text>' +
      '</svg>';
  }

  function render() {
    var instanceUid = ++svgCounter;
    var activeId = 'INNER';
    var box = DBRef.el('div', { className: 'join-viz' });
    var controls = DBRef.el('div', { className: 'join-viz-controls', role: 'group' });
    var body = DBRef.el('div', { className: 'join-viz-body' });

    function drawMode(modeId) {
      activeId = modeId;
      var mode = MODES.find(function (m) { return m.id === modeId; }) || MODES[0];

      Array.prototype.forEach.call(controls.children, function (btn) {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === activeId));
      });

      var res = DBRef.sql.run(mode.sql, { db: DBRef.db.makeSeedClone(), readOnly: true });
      body.innerHTML = '';

      var vennBox = DBRef.el('div', { className: 'join-venn-box' });
      vennBox.innerHTML = buildVennSvg(mode, instanceUid);
      if (res.ok) {
        vennBox.appendChild(DBRef.el('div', { className: 'badge badge-info', text: DBRef.t('joinRowCount', { n: res.rows.length }) }));
      }

      var detail = DBRef.el('div', { className: 'join-viz-detail' });
      detail.appendChild(DBRef.el('p', { className: 'join-summary', text: DBRef.t(mode.descKey) }));

      detail.appendChild(DBRef.el('div', { className: 'lec-meta-row' }, [
        DBRef.el('span', { className: 'badge badge-success', text: '● ' + DBRef.t('joinMatched') }),
        DBRef.el('span', { className: 'badge badge-correction', text: '◐ ' + DBRef.t('joinUnmatched') })
      ]));

      var codeCard = DBRef.el('div', { className: 'code-card' }, [
        DBRef.el('div', { className: 'code-card-head' }, [
          DBRef.el('span', { className: 'code-card-label', text: mode.label }),
          DBRef.el('div', { className: 'code-card-actions' }, [
            DBRef.el('button', {
              type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('tryInLab'),
              onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(mode.sql, 'editor'); }
            }),
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(mode.sql); } }),
            DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(mode.sql, 'join-' + mode.id.toLowerCase()); } })
          ])
        ])
      ]);
      var codeBody = DBRef.el('div', { className: 'code-card-body' });
      var pre = DBRef.el('pre');
      var codeEl = DBRef.el('code');
      codeEl.innerHTML = DBRef.sql.highlight(mode.sql);
      pre.appendChild(codeEl);
      codeBody.appendChild(pre);
      codeCard.appendChild(codeBody);
      detail.appendChild(codeCard);

      if (res.ok) {
        var wrap = DBRef.el('div', { className: 'table-scroll' });
        var table = DBRef.el('table', { className: 'data-table data-table-grid' });
        var thead = DBRef.el('thead');
        var hr = DBRef.el('tr');
        res.columns.forEach(function (col) { hr.appendChild(DBRef.el('th', { dir: 'ltr', text: col })); });
        thead.appendChild(hr);
        var tbody = DBRef.el('tbody');
        res.rows.forEach(function (row, rIdx) {
          var isUnmatched = res.rowMeta && res.rowMeta[rIdx] === 'unmatched';
          var tr = DBRef.el('tr', { className: isUnmatched ? 'row-unmatched' : 'row-matched' });
          row.forEach(function (val) {
            var td = DBRef.el('td', { dir: 'ltr' });
            if (val === null || val === undefined) td.appendChild(DBRef.el('span', { className: 'null-val', text: 'NULL' }));
            else td.textContent = String(val);
            tr.appendChild(td);
          });
          tbody.appendChild(tr);
        });
        table.appendChild(thead);
        table.appendChild(tbody);
        wrap.appendChild(table);
        detail.appendChild(wrap);
      }

      body.appendChild(vennBox);
      body.appendChild(detail);
    }

    MODES.forEach(function (m) {
      controls.appendChild(DBRef.el('button', {
        type: 'button', className: 'join-tab', text: m.label, dataset: { mode: m.id },
        'aria-pressed': String(m.id === activeId),
        onClick: function () { drawMode(m.id); }
      }));
    });

    box.appendChild(DBRef.el('h4', { text: DBRef.t('joinVizTitle') }));
    box.appendChild(DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('joinVizHint') }));
    box.appendChild(controls);
    box.appendChild(body);
    drawMode(activeId);
    return box;
  }

  DBRef.joinViz = { render: render };
})(window.DBRef);
