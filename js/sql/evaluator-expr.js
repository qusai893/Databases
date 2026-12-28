/* SQL Expression Evaluator: 3VL NULL logic, ReDoS-safe LIKE, date/numeric compare & real line/col */
(function (DBRef) {
  'use strict';

  var AGG_FUNCS = new Set(['AVG', 'MAX', 'MIN', 'SUM', 'COUNT']);
  var ISO_DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;

  function parseIsoDate(val) {
    if (typeof val !== 'string') return null;
    var m = ISO_DATE_RE.exec(val.trim());
    if (!m) return null;
    var y = Number(m[1]);
    var mo = Number(m[2]);
    var d = Number(m[3]);
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return y * 10000 + mo * 100 + d;
  }

  function matchLike(value, pattern) {
    if (value == null || pattern == null) return null;
    var s = String(value).toLowerCase();
    var p = String(pattern).toLowerCase();
    var m = s.length;
    var n = p.length;
    var prev = new Array(n + 1).fill(false);
    var curr = new Array(n + 1).fill(false);
    prev[0] = true;
    for (var j = 1; j <= n; j++) {
      if (p[j - 1] === '%') prev[j] = prev[j - 1];
    }
    for (var i = 1; i <= m; i++) {
      curr[0] = false;
      for (var k = 1; k <= n; k++) {
        var pc = p[k - 1];
        if (pc === '%') curr[k] = curr[k - 1] || prev[k];
        else if (pc === '_' || pc === s[i - 1]) curr[k] = prev[k - 1];
        else curr[k] = false;
      }
      var tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
  }

  function compareValues(a, b) {
    if (a == null || b == null) return null;
    if (typeof a === 'number' && typeof b === 'number') {
      return a < b ? -1 : (a > b ? 1 : 0);
    }
    var da = parseIsoDate(a);
    var db = parseIsoDate(b);
    if (da !== null && db !== null) {
      return da < db ? -1 : (da > db ? 1 : 0);
    }
    if ((typeof a === 'number' && typeof b === 'string' && b.trim() !== '') ||
        (typeof b === 'number' && typeof a === 'string' && a.trim() !== '')) {
      var na = Number(a);
      var nb = Number(b);
      if (!isNaN(na) && !isNaN(nb)) {
        return na < nb ? -1 : (na > nb ? 1 : 0);
      }
    }
    var la = String(a).toLowerCase();
    var lb = String(b).toLowerCase();
    return la < lb ? -1 : (la > lb ? 1 : 0);
  }

  function colError(msg, tok, colName, tip, category, guess) {
    var extras = { category: category || 'COLUMN' };
    if (guess) {
      extras.wrongWord = colName;
      extras.rightWord = guess;
      tip = 'هل تقصد "' + guess + '"؟ ' + (tip || '');
    }
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function resolveColumn(scopeRow, tableName, colName, tok) {
    var colLower = colName.toLowerCase();
    var aliases = Object.keys(scopeRow);
    var diag = DBRef.sql.diag;

    if (tableName) {
      var tLower = tableName.toLowerCase();
      var foundAlias = null;
      for (var i = 0; i < aliases.length; i++) {
        if (aliases[i].toLowerCase() === tLower) { foundAlias = aliases[i]; break; }
      }
      if (!foundAlias) {
        var aliasGuess = diag ? diag.findClosest(tableName, aliases, 2) : null;
        throw colError('الجدول أو الاسم المستعار "' + tableName + '" غير موجود في FROM أو JOIN',
          tok, tableName, 'تحقق من الاسم المستعار المستخدم بعد FROM/JOIN.', 'TABLE', aliasGuess);
      }
      var rec = scopeRow[foundAlias];
      if (!rec) {
        var mapCols = scopeRow.__colsByAlias && scopeRow.__colsByAlias[foundAlias];
        if (mapCols && mapCols.some(function (c) { return c.toLowerCase() === colLower; })) return null;
        var nullGuess = (diag && mapCols) ? diag.findClosest(colName, mapCols, 2) : null;
        throw colError('العمود "' + colName + '" غير موجود في "' + tableName + '"',
          tok, colName, 'راجع قائمة الأعمدة في مستكشف الجداول.', 'COLUMN', nullGuess);
      }
      var keys = Object.keys(rec);
      for (var k = 0; k < keys.length; k++) {
        if (keys[k].toLowerCase() === colLower) return rec[keys[k]];
      }
      var recGuess = diag ? diag.findClosest(colName, keys, 2) : null;
      throw colError('العمود "' + colName + '" غير موجود في "' + tableName + '"',
        tok, colName, 'راجع قائمة الأعمدة في مستكشف الجداول.', 'COLUMN', recGuess);
    }

    var matches = [];
    for (var a = 0; a < aliases.length; a++) {
      var rowObj = scopeRow[aliases[a]];
      if (!rowObj) continue;
      var rKeys = Object.keys(rowObj);
      for (var r = 0; r < rKeys.length; r++) {
        if (rKeys[r].toLowerCase() === colLower) {
          matches.push({ alias: aliases[a], value: rowObj[rKeys[r]] });
        }
      }
    }
    if (matches.length === 1) return matches[0].value;
    if (matches.length > 1) {
      throw colError('اسم العمود "' + colName + '" غامض لأنه موجود في أكثر من جدول',
        tok, colName, 'حدّد الاسم المستعار قبل العمود، مثل: ' + matches[0].alias + '.' + colName, 'AMBIGUOUS');
    }
    if (aliases.length > 0 && scopeRow.__schemaCols) {
      var sc = scopeRow.__schemaCols;
      var foundCount = 0;
      for (var s = 0; s < sc.length; s++) {
        if (sc[s].toLowerCase() === colLower) foundCount++;
      }
      if (foundCount === 1) return null;
      if (foundCount > 1) {
        throw colError('اسم العمود "' + colName + '" غامض لأنه موجود في أكثر من جدول',
          tok, colName, 'أضف الاسم المستعار للجدول قبل اسم العمود.', 'AMBIGUOUS');
      }
    }
    var guessAny = (diag && scopeRow.__schemaCols) ? diag.findClosest(colName, scopeRow.__schemaCols, 2) : null;
    throw colError('العمود "' + colName + '" غير معروف في الجداول المختارة',
      tok, colName, 'تحقق من الإملاء الصحيح أو من وجوده في الجدول.', 'COLUMN', guessAny);
  }

  function containsAggregate(node) {
    if (!node) return false;
    if (node.type === 'CALL' && AGG_FUNCS.has(node.name)) return true;
    return containsAggregate(node.left) || containsAggregate(node.right) ||
           containsAggregate(node.expr) || containsAggregate(node.low) ||
           containsAggregate(node.high) || containsAggregate(node.pattern) ||
           (Array.isArray(node.args) && node.args.some(containsAggregate)) ||
           (Array.isArray(node.list) && node.list.some(containsAggregate));
  }

  function exprToLabel(node) {
    if (!node) return '';
    if (node.type === 'COL') return node.name;
    if (node.type === 'CALL') return node.name + '(' + (node.distinct ? 'DISTINCT ' : '') + node.args.map(exprToLabel).join(', ') + ')';
    if (node.type === 'STAR') return '*';
    if (node.type === 'ARITH') return '(No column name)';
    if (node.type === 'LIT') return String(node.value);
    return 'expr';
  }

  function exprKey(node) {
    if (!node) return '';
    if (node.type === 'COL') return 'col:' + (node.table ? node.table.toLowerCase() + '.' : '') + node.name.toLowerCase();
    if (node.type === 'LIT') return 'lit:' + JSON.stringify(node.value);
    if (node.type === 'STAR') return '*';
    if (node.type === 'NEG') return 'neg(' + exprKey(node.expr) + ')';
    if (node.type === 'ARITH') return 'ar(' + node.op + ',' + exprKey(node.left) + ',' + exprKey(node.right) + ')';
    if (node.type === 'CALL') return 'fn(' + node.name + (node.distinct ? ':D:' : ':') + node.args.map(exprKey).join(',') + ')';
    return JSON.stringify(node);
  }

  function evalAggregate(node, groupRows) {
    var fn = node.name;
    if (fn === 'COUNT') {
      if (node.args.length === 1 && node.args[0].type === 'STAR') return groupRows.length;
      if (node.args.length !== 1) throw DBRef.sql.sqlError('الدالة COUNT تقبل معاملاً واحداً فقط', node.tok, '', { category: 'AGGREGATE' });
      var vals = [];
      for (var i = 0; i < groupRows.length; i++) {
        var v = evalExpr(node.args[0], groupRows[i], null);
        if (v != null) vals.push(v);
      }
      if (!node.distinct) return vals.length;
      var seen = new Set(vals.map(function (x) { return typeof x + ':' + String(x).toLowerCase(); }));
      return seen.size;
    }

    if (node.args.length !== 1) throw DBRef.sql.sqlError('الدالة ' + fn + ' تقبل عموداً واحداً فقط', node.tok, '', { category: 'AGGREGATE' });
    var nonNull = [];
    for (var r = 0; r < groupRows.length; r++) {
      var val = evalExpr(node.args[0], groupRows[r], null);
      if (val != null) nonNull.push(val);
    }
    if (nonNull.length === 0) return null;

    if (fn === 'MIN' || fn === 'MAX') {
      var best = nonNull[0];
      for (var b = 1; b < nonNull.length; b++) {
        var cmp = compareValues(nonNull[b], best);
        if (fn === 'MIN' ? cmp < 0 : cmp > 0) best = nonNull[b];
      }
      return best;
    }

    var sum = 0;
    for (var s = 0; s < nonNull.length; s++) {
      var num = Number(nonNull[s]);
      if (isNaN(num)) throw DBRef.sql.sqlError('الدالة ' + fn + ' تحتاج قيماً رقمية', node.tok, 'اختر عموداً رقمياً مثل Salary أو UnitPrice.', { category: 'TYPE' });
      sum += num;
    }
    if (fn === 'SUM') return Math.round(sum * 10000) / 10000;
    if (fn === 'AVG') return Math.round((sum / nonNull.length) * 10000) / 10000;
    throw DBRef.sql.sqlError('دالة غير مدعومة: ' + fn, node.tok, '', { category: 'UNSUPPORTED' });
  }

  function evalExpr(node, scopeRow, groupRows) {
    if (!node) return null;
    if (node.type === 'LIT') return node.value;
    if (node.type === 'COL') return resolveColumn(scopeRow, node.table, node.name, node.tok);

    if (node.type === 'NEG') {
      var nv = evalExpr(node.expr, scopeRow, groupRows);
      return nv == null ? null : -Number(nv);
    }

    if (node.type === 'ARITH') {
      var lv = evalExpr(node.left, scopeRow, groupRows);
      var rv = evalExpr(node.right, scopeRow, groupRows);
      if (lv == null || rv == null) return null;
      var a = Number(lv);
      var b = Number(rv);
      if (isNaN(a) || isNaN(b)) return null;
      if (node.op === '+') return Math.round((a + b) * 10000) / 10000;
      if (node.op === '-') return Math.round((a - b) * 10000) / 10000;
      if (node.op === '*') return Math.round((a * b) * 10000) / 10000;
      if (node.op === '/') {
        if (b === 0) throw DBRef.sql.sqlError('خطأ قسمة على صفر', node.tok, 'تحقق من أن المقام لا يساوي 0', { category: 'RUNTIME' });
        return Math.round((a / b) * 10000) / 10000;
      }
    }

    if (node.type === 'NOT') {
      var inner = evalExpr(node.expr, scopeRow, groupRows);
      return inner == null ? null : !inner;
    }

    if (node.type === 'BIN') {
      var lBool = evalExpr(node.left, scopeRow, groupRows);
      var rBool = evalExpr(node.right, scopeRow, groupRows);
      if (node.op === 'AND') {
        if (lBool === false || rBool === false) return false;
        if (lBool === true && rBool === true) return true;
        return null;
      }
      if (lBool === true || rBool === true) return true;
      if (lBool === false && rBool === false) return false;
      return null;
    }

    if (node.type === 'IS_NULL') {
      var iv = evalExpr(node.expr, scopeRow, groupRows);
      return node.negated ? iv != null : iv == null;
    }

    if (node.type === 'CMP') {
      var cl = evalExpr(node.left, scopeRow, groupRows);
      var cr = evalExpr(node.right, scopeRow, groupRows);
      var c = compareValues(cl, cr);
      if (c === null) return null;
      if (node.op === '=') return c === 0;
      if (node.op === '<>') return c !== 0;
      if (node.op === '<') return c < 0;
      if (node.op === '<=') return c <= 0;
      if (node.op === '>') return c > 0;
      if (node.op === '>=') return c >= 0;
    }

    if (node.type === 'BETWEEN') {
      var bv = evalExpr(node.expr, scopeRow, groupRows);
      var lo = evalExpr(node.low, scopeRow, groupRows);
      var hi = evalExpr(node.high, scopeRow, groupRows);
      if (bv == null || lo == null || hi == null) return null;
      var inRange = compareValues(bv, lo) >= 0 && compareValues(bv, hi) <= 0;
      return node.negated ? !inRange : inRange;
    }

    if (node.type === 'IN') {
      var target = evalExpr(node.expr, scopeRow, groupRows);
      if (target == null) return null;
      var hasNull = false;
      for (var i = 0; i < node.list.length; i++) {
        var item = evalExpr(node.list[i], scopeRow, groupRows);
        if (item == null) { hasNull = true; continue; }
        if (compareValues(target, item) === 0) return !node.negated;
      }
      if (hasNull) return null;
      return Boolean(node.negated);
    }

    if (node.type === 'LIKE') {
      var tv = evalExpr(node.expr, scopeRow, groupRows);
      var pat = evalExpr(node.pattern, scopeRow, groupRows);
      var matched = matchLike(tv, pat);
      if (matched === null) return null;
      return node.negated ? !matched : matched;
    }

    if (node.type === 'CALL') {
      if (AGG_FUNCS.has(node.name)) {
        if (!groupRows) {
          throw DBRef.sql.sqlError('لا يمكن استخدام التابع الجامع ' + node.name + ' مباشرة داخل WHERE',
            node.tok, 'استخدم HAVING لتصفية نتائج التوابع الجامعة بعد GROUP BY.', { category: 'AGGREGATE' });
        }
        return evalAggregate(node, groupRows);
      }
      throw DBRef.sql.sqlError('الدالة "' + node.name + '" غير مدعومة في المحاكي المحلي',
        node.tok, 'التوابع المدعومة: AVG, MAX, MIN, SUM, COUNT.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    throw DBRef.sql.sqlError('تعذر تقييم تعبير SQL', node.tok, '', { category: 'RUNTIME' });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.AGG_FUNCS = AGG_FUNCS;
  DBRef.sql.parseIsoDate = parseIsoDate;
  DBRef.sql.matchLike = matchLike;
  DBRef.sql.compareValues = compareValues;
  DBRef.sql.resolveColumn = resolveColumn;
  DBRef.sql.containsAggregate = containsAggregate;
  DBRef.sql.exprToLabel = exprToLabel;
  DBRef.sql.exprKey = exprKey;
  DBRef.sql.evalExpr = evalExpr;
})(window.DBRef);
