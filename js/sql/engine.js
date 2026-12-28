/* Public SQL Engine Facade: single & sequential multi-statement execution + diagnostics */
(function (DBRef) {
  'use strict';

  function nowMs() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function runSingle(stmtSql, options, lineOffset) {
    var start = nowMs();
    var targetDb = options.db || DBRef.db.get();
    try {
      var lex = DBRef.sql.tokenize(stmtSql);
      if (!lex.ok) {
        var lexFail = {
          ok: false,
          category: lex.category || 'SYNTAX',
          message: lex.message,
          line: (lex.line || 1) + lineOffset,
          col: lex.col || 1,
          suggestion: lex.suggestion || '',
          wrongWord: lex.wrongWord || null,
          rightWord: lex.rightWord || null,
          durationMs: Math.round((nowMs() - start) * 10) / 10
        };
        return lexFail;
      }

      var ast = DBRef.sql.parse(lex.tokens);
      var res;
      if (ast.kind === 'SELECT') {
        res = DBRef.sql.execSelect(ast, targetDb, options);
      } else {
        if (options.readOnly) {
          return {
            ok: false,
            unsupported: true,
            category: 'UNSUPPORTED',
            message: 'هذا الموضع مخصص لاستعلامات SELECT للقراءة فقط.',
            suggestion: 'لتجربة INSERT/UPDATE/DELETE/CREATE/DROP استخدم مختبر SQL.',
            durationMs: Math.round((nowMs() - start) * 10) / 10
          };
        }
        if (ast.kind === 'INSERT') res = DBRef.sql.execInsert(ast, targetDb, options);
        else if (ast.kind === 'UPDATE') res = DBRef.sql.execUpdate(ast, targetDb, options);
        else if (ast.kind === 'DELETE') res = DBRef.sql.execDelete(ast, targetDb, options);
        else if (ast.kind === 'CREATE_TABLE') res = DBRef.sql.execCreateTable(ast, targetDb, options);
        else if (ast.kind === 'DROP_TABLE') res = DBRef.sql.execDropTable(ast, targetDb, options);
        else if (ast.kind === 'DROP_DATABASE') res = DBRef.sql.execDropDatabase(ast, options);
        else if (ast.kind === 'RESTORE_TABLE' || ast.kind === 'RESTORE_DATABASE') res = DBRef.sql.execRestore(ast, options);
        else throw DBRef.sql.sqlError('أمر SQL غير مدعوم.', ast.tok, '', { unsupported: true, category: 'UNSUPPORTED' });
      }
      res.durationMs = Math.round((nowMs() - start) * 10) / 10;
      return res;
    } catch (err) {
      return {
        ok: false,
        unsupported: Boolean(err && err.unsupported),
        category: (err && err.category) || 'RUNTIME',
        code: (err && err.code) || 'SQL_ERROR',
        message: (err && err.message) ? err.message : 'خطأ غير متوقع أثناء تنفيذ الاستعلام',
        line: err && err.line ? err.line + lineOffset : null,
        col: err && err.col ? err.col : null,
        suggestion: (err && err.suggestion) || '',
        wrongWord: (err && err.wrongWord) || null,
        rightWord: (err && err.rightWord) || null,
        durationMs: Math.round((nowMs() - start) * 10) / 10
      };
    }
  }

  function run(sqlText, opts) {
    var options = opts || {};
    var fullSql = String(sqlText == null ? '' : sqlText);
    var parts = (DBRef.sql.splitStatements ? DBRef.sql.splitStatements(fullSql) : []);
    if (parts.length <= 1) {
      var offset = parts.length === 1 ? (parts[0].startLine - 1) : 0;
      var one = runSingle(parts.length === 1 ? parts[0].sql : fullSql, options, offset);
      if (!one.ok && DBRef.sql.diag) DBRef.sql.diag.attachCorrection(one, fullSql);
      return one;
    }

    var results = [];
    var totalMs = 0;
    for (var i = 0; i < parts.length; i++) {
      var step = runSingle(parts[i].sql, options, parts[i].startLine - 1);
      step.statementIndex = i + 1;
      step.sql = parts[i].sql;
      totalMs += step.durationMs || 0;
      if (!step.ok) {
        if (DBRef.sql.diag) DBRef.sql.diag.attachCorrection(step, fullSql);
        if (step.needsConfirm) return Object.assign({}, step, { multi: true, results: results });
        return Object.assign({}, step, { multi: true, results: results, durationMs: Math.round(totalMs * 10) / 10 });
      }
      results.push(step);
    }

    var last = results[results.length - 1];
    return Object.assign({}, last, {
      multi: true,
      results: results,
      durationMs: Math.round(totalMs * 10) / 10
    });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.run = run;
})(window.DBRef);
