/* SQL Diagnostics: error categories, Damerau-Levenshtein typo suggestions & preview */
(function (DBRef) {
  'use strict';

  var CATEGORIES = {
    SYNTAX: 'errCatSyntax',
    KEYWORD: 'errCatKeyword',
    TABLE: 'errCatTable',
    COLUMN: 'errCatColumn',
    TYPE: 'errCatType',
    CONSTRAINT: 'errCatConstraint',
    MISSING: 'errCatMissing',
    CONDITION: 'errCatCondition',
    JOIN: 'errCatJoin',
    AMBIGUOUS: 'errCatAmbiguous',
    GROUP_BY: 'errCatGroupBy',
    AGGREGATE: 'errCatAggregate',
    UNSUPPORTED: 'errCatUnsupported',
    RUNTIME: 'errCatRuntime',
    STORAGE: 'errCatStorage',
    LIMIT: 'errCatLimit',
    HIDDEN: 'errCatHidden'
  };

  var CORE_KEYWORDS = [
    'SELECT', 'DISTINCT', 'FROM', 'WHERE', 'INNER', 'LEFT', 'RIGHT', 'FULL',
    'OUTER', 'JOIN', 'ON', 'AS', 'AND', 'OR', 'NOT', 'IS', 'NULL', 'BETWEEN',
    'IN', 'LIKE', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
    'CREATE', 'TABLE', 'DROP', 'DATABASE', 'ALTER', 'COLUMN', 'RESTORE'
  ];

  var CLAUSE_KEYWORDS = [
    'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'JOIN', 'INNER', 'LEFT',
    'RIGHT', 'FULL', 'VALUES', 'INTO', 'SET', 'ON', 'TABLE', 'DATABASE'
  ];

  function editDistance(a, b) {
    var s = String(a || '').toUpperCase();
    var t = String(b || '').toUpperCase();
    var m = s.length;
    var n = t.length;
    if (!m) return n;
    if (!n) return m;
    var d = [];
    var i, j;
    for (i = 0; i <= m; i++) {
      d[i] = new Array(n + 1).fill(0);
      d[i][0] = i;
    }
    for (j = 0; j <= n; j++) d[0][j] = j;

    for (i = 1; i <= m; i++) {
      for (j = 1; j <= n; j++) {
        var cost = s[i - 1] === t[j - 1] ? 0 : 1;
        var val = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && s[i - 1] === t[j - 2] && s[i - 2] === t[j - 1]) {
          val = Math.min(val, d[i - 2][j - 2] + 1);
        }
        d[i][j] = val;
      }
    }
    return d[m][n];
  }

  function findClosest(word, candidates, maxDist) {
    var raw = String(word || '');
    if (!raw || raw.length < 3) return null;
    var best = null;
    var bestD = typeof maxDist === 'number' ? maxDist : (raw.length <= 4 ? 1 : 2);
    for (var i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      if (cand.toUpperCase() === raw.toUpperCase()) return null;
      var dist = editDistance(raw, cand);
      if (dist <= bestD && (best === null || dist < bestD)) {
        bestD = dist;
        best = cand;
      }
    }
    return best;
  }

  function suggestKeyword(word, subset) {
    var list = subset || CORE_KEYWORDS;
    var up = String(word || '').toUpperCase();
    var maxD = up.length <= 4 ? 1 : 2;
    return findClosest(up, list, maxD);
  }

  function suggestTable(word) {
    if (!DBRef.db || !DBRef.db.SCHEMA) return null;
    var names = Object.keys(DBRef.db.SCHEMA);
    return findClosest(word, names, 2);
  }

  function suggestColumn(word, tableNames) {
    if (!DBRef.db) return null;
    var cols = [];
    var seen = new Set();
    var tables = (tableNames && tableNames.length) ? tableNames : Object.keys(DBRef.db.SCHEMA || {});
    tables.forEach(function (t) {
      (DBRef.db.getColumns(t) || []).forEach(function (c) {
        var low = c.toLowerCase();
        if (!seen.has(low)) { seen.add(low); cols.push(c); }
      });
    });
    return findClosest(word, cols, 2);
  }

  function replaceWordAt(sqlText, line, col, oldWord, newWord) {
    if (!sqlText || !oldWord || !newWord || !line || !col) return '';
    var lines = String(sqlText).split('\n');
    if (line < 1 || line > lines.length) return '';
    var row = lines[line - 1];
    var idx = col - 1;
    var slice = row.slice(idx, idx + oldWord.length);
    if (slice.toLowerCase() !== String(oldWord).toLowerCase()) {
      var fallbackIdx = row.toLowerCase().indexOf(String(oldWord).toLowerCase());
      if (fallbackIdx < 0) return '';
      idx = fallbackIdx;
    }
    lines[line - 1] = row.slice(0, idx) + newWord + row.slice(idx + oldWord.length);
    return lines.join('\n');
  }

  function attachCorrection(result, sqlText) {
    if (!result || result.ok || result.correctedSql) return result;
    if (result.wrongWord && result.rightWord && result.line && result.col) {
      var patched = replaceWordAt(sqlText, result.line, result.col, result.wrongWord, result.rightWord);
      if (patched && patched !== sqlText) result.correctedSql = patched;
    }
    return result;
  }

  function categoryLabel(catKey) {
    var strKey = CATEGORIES[catKey] || CATEGORIES.RUNTIME;
    return DBRef.t ? DBRef.t(strKey) : catKey;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.diag = {
    CATEGORIES: CATEGORIES,
    CLAUSE_KEYWORDS: CLAUSE_KEYWORDS,
    editDistance: editDistance,
    findClosest: findClosest,
    suggestKeyword: suggestKeyword,
    suggestTable: suggestTable,
    suggestColumn: suggestColumn,
    replaceWordAt: replaceWordAt,
    attachCorrection: attachCorrection,
    categoryLabel: categoryLabel
  };
})(window.DBRef);
