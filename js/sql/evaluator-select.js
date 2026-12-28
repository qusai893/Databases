/* SQL SELECT Pipeline: soft-DROP guards, row budget, strict GROUP BY, ON probe & rowMeta fix */
(function (DBRef) {
  'use strict';

  var MAX_INTERMEDIATE_ROWS = 5000;
  var E = function () { return DBRef.sql; };

  function getTableData(db, requestedName, tok, isLiveDb) {
    if (isLiveDb && DBRef.tx && DBRef.tx.isDbDropped()) {
      throw E().sqlError('قاعدة البيانات النشطة مخفية مؤقتاً في سلة الاستعادة.', tok,
        'نفّذ RESTORE DATABASE; أو استخدم زر «استعادة القاعدة» من السلة.', { category: 'HIDDEN' });
    }
    var real = DBRef.db.resolveTableName(requestedName, false);
    if (!real || !Array.isArray(db[real])) {
      var hiddenName = isLiveDb ? DBRef.db.resolveTableName(requestedName, true) : null;
      if (hiddenName && DBRef.tx && DBRef.tx.isTableDropped(hiddenName)) {
        throw E().sqlError('الجدول "' + hiddenName + '" مخفي حالياً في سلة الاستعادة.', tok,
          'نفّذ RESTORE TABLE ' + hiddenName + '; أو استعده من السلة.', { category: 'HIDDEN' });
      }
      var guess = E().diag ? E().diag.suggestTable(requestedName) : null;
      throw E().sqlError('الجدول "' + requestedName + '" غير موجود', tok,
        guess ? ('هل تقصد "' + guess + '"؟') : ('الجداول المتاحة: ' + Object.keys(DBRef.db.SCHEMA).join(', ')),
        { category: 'TABLE', wrongWord: guess ? requestedName : null, rightWord: guess || null });
    }
    return { real: real, rows: db[real], cols: DBRef.db.getColumns(real) };
  }

  function buildScope(entries) {
    var scope = Object.create(null);
    var allCols = [];
    var colsByAlias = Object.create(null);
    for (var i = 0; i < entries.length; i++) {
      scope[entries[i].alias] = entries[i].row;
      colsByAlias[entries[i].alias] = entries[i].cols;
      for (var c = 0; c < entries[i].cols.length; c++) allCols.push(entries[i].cols[c]);
    }
    Object.defineProperty(scope, '__schemaCols', { value: allCols, enumerable: false });
    Object.defineProperty(scope, '__colsByAlias', { value: colsByAlias, enumerable: false });
    return scope;
  }

  function validateGroupByRule(expr, qualifiedGroupKeys, unqualifiedGroupCols) {
    if (!expr) return;
    if (expr.type === 'CALL' && E().AGG_FUNCS.has(expr.name)) return;
    if (expr.type === 'COL') {
      var full = E().exprKey(expr);
      var bare = 'col:' + expr.name.toLowerCase();
      var ok = qualifiedGroupKeys.has(full) || unqualifiedGroupCols.has(bare);
      if (!ok && !expr.table) {
        /* Unqualified SELECT col allowed if ANY matching table alias appears in GROUP BY */
        qualifiedGroupKeys.forEach(function (k) {
          if (k.endsWith('.' + expr.name.toLowerCase())) ok = true;
        });
      }
      if (!ok) {
        throw E().sqlError('العمود "' + expr.name + '" ظاهر خارج تابع جامع وغير موجود في GROUP BY',
          expr.tok, 'أضف ' + (expr.table ? expr.table + '.' : '') + expr.name + ' إلى GROUP BY أو احذفه من SELECT.',
          { category: 'GROUP_BY' });
      }
      return;
    }
    if (expr.type === 'STAR' || expr.type === 'TABLE_STAR') {
      throw E().sqlError('لا يمكن استخدام * مع GROUP BY أو التوابع الجامعة',
        expr.tok, 'حدّد الأعمدة المجمّعة والتوابع الجامعة صراحةً.', { category: 'GROUP_BY' });
    }
    [expr.left, expr.right, expr.expr, expr.low, expr.high, expr.pattern].forEach(function (ch) {
      if (ch) validateGroupByRule(ch, qualifiedGroupKeys, unqualifiedGroupCols);
    });
    if (Array.isArray(expr.args)) {
      expr.args.forEach(function (a) { validateGroupByRule(a, qualifiedGroupKeys, unqualifiedGroupCols); });
    }
  }

  function makeOutputColumns(ast, aliasesOrder, colsByAlias) {
    var specs = [];
    var used = {};
    var hasDup = false;

    function addLabel(label) {
      var base = label || '(No column name)';
      var key = base.toLowerCase();
      if (used[key]) { used[key]++; hasDup = true; return base + ' (' + used[key] + ')'; }
      used[key] = 1;
      return base;
    }

    ast.columns.forEach(function (item) {
      if (item.expr.type === 'STAR') {
        aliasesOrder.forEach(function (al) {
          colsByAlias[al].forEach(function (colName) {
            specs.push({ label: addLabel(colName), expr: { type: 'COL', table: al, name: colName, tok: item.expr.tok } });
          });
        });
      } else if (item.expr.type === 'TABLE_STAR') {
        var req = item.expr.table.toLowerCase();
        var matchAl = aliasesOrder.find(function (al) { return al.toLowerCase() === req; });
        if (!matchAl) {
          throw E().sqlError('الاسم المستعار "' + item.expr.table + '" غير معروف', item.expr.tok,
            'تحقق من الأسماء المستعارة في FROM و JOIN.', { category: 'TABLE' });
        }
        colsByAlias[matchAl].forEach(function (colName) {
          specs.push({ label: addLabel(colName), expr: { type: 'COL', table: matchAl, name: colName, tok: item.expr.tok } });
        });
      } else {
        var lbl = item.alias || E().exprToLabel(item.expr);
        specs.push({ label: addLabel(lbl), alias: item.alias || null, expr: item.expr });
      }
    });

    return { specs: specs, hasDuplicateNames: hasDup };
  }

  function execSelect(ast, db, opts) {
    var isLiveDb = Boolean(!opts || (!opts.db && !opts.sandbox));
    var baseInfo = getTableData(db, ast.from.table, ast.from.tok, isLiveDb);
    var aliasesOrder = [ast.from.alias];
    var colsByAlias = Object.create(null);
    colsByAlias[ast.from.alias] = baseInfo.cols;
    var schemaEntries = [{ alias: ast.from.alias, cols: baseInfo.cols }];

    var rows = baseInfo.rows.map(function (r) {
      var s = buildScope([{ alias: ast.from.alias, row: r, cols: baseInfo.cols }]);
      s.__meta = 'matched';
      return s;
    });

    var joinUsed = ast.joins.length > 0;
    ast.joins.forEach(function (join) {
      var rightInfo = getTableData(db, join.table, join.tok, isLiveDb);
      if (aliasesOrder.some(function (a) { return a.toLowerCase() === join.alias.toLowerCase(); })) {
        throw E().sqlError('الاسم المستعار "' + join.alias + '" مكرر في نفس الاستعلام',
          join.tok, 'في SELF JOIN يجب استخدام اسمين مستعارين مختلفين مثل Emp و mgr.', { category: 'JOIN' });
      }
      var leftAliases = aliasesOrder.slice();
      aliasesOrder.push(join.alias);
      colsByAlias[join.alias] = rightInfo.cols;
      schemaEntries.push({ alias: join.alias, cols: rightInfo.cols });

      /* Validate ON expression even when either table has 0 rows */
      if (rows.length === 0 || rightInfo.rows.length === 0) {
        var probeEntries = schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; });
        E().evalExpr(join.on, buildScope(probeEntries), null);
      }

      var rightMatched = new Array(rightInfo.rows.length).fill(false);
      var nextRows = [];

      for (var lIdx = 0; lIdx < rows.length; lIdx++) {
        var leftScope = rows[lIdx];
        var leftMatched = false;
        for (var rIdx = 0; rIdx < rightInfo.rows.length; rIdx++) {
          var entries = leftAliases.map(function (al) {
            return { alias: al, row: leftScope[al], cols: colsByAlias[al] };
          });
          entries.push({ alias: join.alias, row: rightInfo.rows[rIdx], cols: rightInfo.cols });
          var candidate = buildScope(entries);
          if (E().evalExpr(join.on, candidate, null) === true) {
            if (nextRows.length >= MAX_INTERMEDIATE_ROWS) {
              throw E().sqlError('تجاوز ناتج الربط الحد الآمن (' + MAX_INTERMEDIATE_ROWS + ' صف).',
                join.onTok, 'تحقق من شرط ON لتجنب الربط الديكارتي الضخم.', { category: 'LIMIT' });
            }
            candidate.__meta = 'matched';
            nextRows.push(candidate);
            leftMatched = true;
            rightMatched[rIdx] = true;
          }
        }
        if (!leftMatched && (join.type === 'LEFT' || join.type === 'FULL')) {
          var padEntries = leftAliases.map(function (al) {
            return { alias: al, row: leftScope[al], cols: colsByAlias[al] };
          });
          padEntries.push({ alias: join.alias, row: null, cols: rightInfo.cols });
          var padLeft = buildScope(padEntries);
          padLeft.__meta = 'unmatched';
          nextRows.push(padLeft);
        }
      }

      if (join.type === 'RIGHT' || join.type === 'FULL') {
        for (var u = 0; u < rightInfo.rows.length; u++) {
          if (!rightMatched[u]) {
            var rPad = leftAliases.map(function (al) {
              return { alias: al, row: null, cols: colsByAlias[al] };
            });
            rPad.push({ alias: join.alias, row: rightInfo.rows[u], cols: rightInfo.cols });
            var padRight = buildScope(rPad);
            padRight.__meta = 'unmatched';
            nextRows.push(padRight);
          }
        }
      }
      rows = nextRows;
    });

    if (ast.where) {
      if (rows.length === 0) {
        E().evalExpr(ast.where, buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; })), null);
      } else {
        rows = rows.filter(function (scope) { return E().evalExpr(ast.where, scope, null) === true; });
      }
    }

    var hasAggInSelect = ast.columns.some(function (c) { return E().containsAggregate(c.expr); });
    var isGrouped = ast.groupBy.length > 0 || hasAggInSelect || Boolean(ast.having);
    var outMeta = makeOutputColumns(ast, aliasesOrder, colsByAlias);
    var aliasExprMap = Object.create(null);
    outMeta.specs.forEach(function (sp) { if (sp.alias) aliasExprMap[sp.alias.toLowerCase()] = sp.expr; });

    var records = [];
    if (isGrouped) {
      var qualifiedGroupKeys = new Set();
      var unqualifiedGroupCols = new Set();
      ast.groupBy.forEach(function (gExpr) {
        if (gExpr.type === 'COL' && !gExpr.table) unqualifiedGroupCols.add('col:' + gExpr.name.toLowerCase());
        else qualifiedGroupKeys.add(E().exprKey(gExpr));
      });
      outMeta.specs.forEach(function (sp) {
        validateGroupByRule(sp.expr, qualifiedGroupKeys, unqualifiedGroupCols);
      });

      var groups = [];
      if (ast.groupBy.length === 0) {
        groups = [rows];
      } else {
        var bucketMap = new Map();
        rows.forEach(function (scope) {
          var keyParts = ast.groupBy.map(function (ge) {
            var val = E().evalExpr(ge, scope, null);
            return val == null ? '__NULL__' : (typeof val + ':' + String(val).toLowerCase());
          });
          var bKey = keyParts.join('||');
          if (!bucketMap.has(bKey)) { bucketMap.set(bKey, []); groups.push(bucketMap.get(bKey)); }
          bucketMap.get(bKey).push(scope);
        });
      }

      if (ast.having) {
        groups = groups.filter(function (gRows) {
          var rep = gRows[0] || buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; }));
          return E().evalExpr(ast.having, rep, gRows) === true;
        });
      }

      groups.forEach(function (gRows) {
        if (gRows.length === 0 && ast.groupBy.length > 0) return;
        var rep = gRows[0] || buildScope(schemaEntries.map(function (e) { return { alias: e.alias, row: null, cols: e.cols }; }));
        var values = outMeta.specs.map(function (sp) { return E().evalExpr(sp.expr, rep, gRows); });
        var allUnmatched = gRows.length > 0 && gRows.every(function (gr) { return gr.__meta === 'unmatched'; });
        records.push({ values: values, scope: rep, groupRows: gRows, meta: allUnmatched ? 'unmatched' : 'matched' });
      });
    } else {
      rows.forEach(function (scope) {
        var values = outMeta.specs.map(function (sp) { return E().evalExpr(sp.expr, scope, null); });
        records.push({ values: values, scope: scope, groupRows: null, meta: scope.__meta || 'matched' });
      });
    }

    if (ast.distinct) {
      var seenSet = new Set();
      records = records.filter(function (rec) {
        var k = JSON.stringify(rec.values.map(function (v) { return typeof v === 'string' ? v.toLowerCase() : v; }));
        if (seenSet.has(k)) return false;
        seenSet.add(k);
        return true;
      });
    }

    if (ast.orderBy.length > 0) {
      records.sort(function (a, b) {
        for (var i = 0; i < ast.orderBy.length; i++) {
          var ob = ast.orderBy[i];
          var evalTarget = ob.expr;
          if (evalTarget.type === 'COL' && !evalTarget.table && aliasExprMap[evalTarget.name.toLowerCase()]) {
            evalTarget = aliasExprMap[evalTarget.name.toLowerCase()];
          }
          var va = E().evalExpr(evalTarget, a.scope, a.groupRows);
          var vb = E().evalExpr(evalTarget, b.scope, b.groupRows);
          var cmp;
          if (va == null && vb == null) cmp = 0;
          else if (va == null) cmp = -1;
          else if (vb == null) cmp = 1;
          else cmp = E().compareValues(va, vb);
          if (cmp !== 0) return ob.dir === 'DESC' ? -cmp : cmp;
        }
        return 0;
      });
    }

    var notice = outMeta.hasDuplicateNames
      ? 'تنبيه: تكرر اسم عمود في النتيجة. يُستحسن استخدام AS لمنح كل عمود اسماً مميزاً مثل Emp.FirstName AS EmployeeName.'
      : '';

    return {
      ok: true,
      kind: 'SELECT',
      columns: outMeta.specs.map(function (s) { return s.label; }),
      rows: records.map(function (r) { return r.values; }),
      rowMeta: (joinUsed && !isGrouped) ? records.map(function (r) { return r.meta; }) : null,
      notice: notice
    };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.MAX_INTERMEDIATE_ROWS = MAX_INTERMEDIATE_ROWS;
  DBRef.sql.execSelect = execSelect;
})(window.DBRef);
