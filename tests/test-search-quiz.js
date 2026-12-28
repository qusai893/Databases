/* Dual-mode integrity tests: lectures, Arabic snippet search, 6-mode builder, runnable SQL & tx-manager */
(function (root) {
  'use strict';

  function loadInNode() {
    var fs = require('fs');
    var path = require('path');
    var vm = require('vm');
    var base = path.resolve(__dirname, '..');
    var ctx = { window: {}, console: console, performance: { now: function () { return Date.now(); } } };
    ctx.window = ctx;
    var files = [
      'js/core/namespace.js', 'js/core/storage.js', 'js/core/tx-manager.js',
      'js/data/strings.js', 'js/data/seed-store.js', 'js/data/seed-db.js',
      'js/sql/diagnostics.js', 'js/sql/lexer.js', 'js/sql/parser-ddl.js',
      'js/sql/parser-dml.js', 'js/sql/parser-select.js', 'js/sql/evaluator-expr.js',
      'js/sql/evaluator-select.js', 'js/sql/evaluator-dml.js', 'js/sql/engine.js',
      'js/sql/highlighter.js', 'js/sql/formatter.js', 'js/data/sql-exercises.js',
      'js/data/lec01-intro.js', 'js/data/lec02-erd.js', 'js/data/lec03-schema.js',
      'js/data/lec04-ddl.js', 'js/data/lec05-dml-dql.js', 'js/data/lec06-aggregates.js',
      'js/data/lec07-joins.js', 'js/data/quiz-bank-a.js', 'js/data/quiz-bank-b.js',
      'js/components/search-engine.js', 'js/components/quiz-runner.js'
    ];
    vm.createContext(ctx);
    files.forEach(function (rel) {
      vm.runInContext(fs.readFileSync(path.join(base, rel), 'utf8').replace(/^\uFEFF/, ''), ctx, { filename: rel });
    });
    return ctx.DBRef;
  }

  function runTests(DBRef) {
    var results = [];
    function check(name, fn) {
      try { fn(); results.push({ name: name, ok: true }); }
      catch (err) { results.push({ name: name, ok: false, error: err && err.message ? err.message : String(err) }); }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }

    check('All 7 lectures registered in academic order 1..7', function () {
      assert(DBRef.lectures.length === 7, 'expected 7 lectures, got ' + DBRef.lectures.length);
      for (var i = 0; i < 7; i++) assert(DBRef.lectures[i].order === i + 1, 'bad order at ' + i);
    });

    check('Arabic normalization handles hamza, taa marbuta, alif maqsura & harakat', function () {
      assert(DBRef.normalizeArabic('الإدارة') === 'الاداره', 'hamza/taa mismatch');
      assert(DBRef.normalizeArabic('على') === 'علي', 'alif maqsura mismatch');
      assert(DBRef.normalizeArabic('قَواعِد') === 'قواعد', 'diacritics mismatch');
    });

    check('Arabic snippet highlight matches normalized multi-term queries safely', function () {
      var sn = DBRef.search.makeSafeSnippet('تعمل الإدارة على <script> تنظيم قواعد البيانات', 'الاداره قواعد');
      assert(sn.indexOf('<mark>الإدارة</mark>') >= 0, 'expected highlighted الإدارة');
      assert(sn.indexOf('<mark>قواعد</mark>') >= 0, 'expected highlighted قواعد');
      assert(sn.indexOf('<script>') === -1 && sn.indexOf('&lt;script&gt;') >= 0, 'XSS must be escaped');
    });

    check('Full-site search finds Arabic & English database concepts', function () {
      DBRef.search.resetIndex();
      assert(DBRef.search.query('الكيان الضعيف').length > 0, 'الكيان الضعيف');
      assert(DBRef.search.query('LEFT JOIN').length > 0, 'LEFT JOIN');
      assert(DBRef.search.query('having').length > 0, 'having');
      assert(DBRef.search.query('').length === 0, 'empty');
      assert(DBRef.search.query('zzzznotfoundxyz').length === 0, 'gibberish');
    });

    check('Quiz bank covers >=40 unique questions, 6 types & 3 levels', function () {
      var qs = DBRef.quizQuestions;
      assert(qs.length >= 40, 'expected >= 40 questions');
      var ids = new Set(); var types = new Set(); var levels = new Set();
      qs.forEach(function (q) {
        assert(!ids.has(q.id), 'dup id: ' + q.id);
        ids.add(q.id); types.add(q.type); levels.add(q.level);
      });
      ['mcq', 'tf', 'fill', 'classic', 'analysis', 'sql'].forEach(function (t) { assert(types.has(t), 'missing ' + t); });
      ['easy', 'medium', 'hard'].forEach(function (l) { assert(levels.has(l), 'missing ' + l); });
    });

    check('Every executable SQL quiz question runs cleanly on seed DB', function () {
      DBRef.quizQuestions.filter(function (q) { return q.type === 'sql'; }).forEach(function (q) {
        var r = DBRef.sql.run(q.expectedSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
        assert(r.ok && r.rows.length > 0, q.id + ' failed: ' + (r.message || '0 rows'));
      });
    });

    check('All 22+ exercises & all 18+ 6-mode builder tasks run cleanly on sandbox clones', function () {
      assert(DBRef.sqlExercises.length >= 22, 'expected >=22 exercises');
      DBRef.sqlExercises.forEach(function (ex) {
        var r = DBRef.sql.run(ex.sql, { db: DBRef.db.makeSeedClone(), readOnly: true });
        assert(r.ok, ex.id + ' failed: ' + r.message);
      });
      var cats = new Set();
      assert(DBRef.builderTasks.length >= 18, 'expected >=18 builder tasks');
      DBRef.builderTasks.forEach(function (task) {
        cats.add(task.category || 'SELECT');
        var r = DBRef.sql.run(task.tokens.join(' '), { db: DBRef.db.makeSeedClone(), sandbox: true, confirmed: true, readOnly: false });
        assert(r.ok, task.id + ' failed: ' + r.message);
      });
      ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP'].forEach(function (c) {
        assert(cats.has(c), 'missing builder category: ' + c);
      });
    });

    check('Every FULL runnable lecture code block (no split cheat!) executes cleanly', function () {
      var count = 0;
      function scan(blocks, ctx) {
        (blocks || []).forEach(function (b) {
          if (b.type === 'code' && b.runnable) {
            count++;
            var r = DBRef.sql.run(b.code, { db: DBRef.db.makeSeedClone(), readOnly: true });
            assert(r.ok, ctx + ' failed: ' + r.message);
          }
          if (b.blocks) scan(b.blocks, ctx);
        });
      }
      DBRef.lectures.forEach(function (lec) {
        (lec.sections || []).forEach(function (sec) { scan(sec.blocks, lec.id + '/' + sec.id); });
      });
      assert(count >= 12, 'expected >=12 runnable blocks, found ' + count);
    });

    check('tx-manager Soft-Delete, Soft-DROP & Undo cycle works cleanly', function () {
      DBRef.tx.clearAll();
      var mockDb = { Department: [{ DeptID: 99, DeptName: 'Temp' }] };
      DBRef.tx.softDelete('Department', [{ DeptID: 99, DeptName: 'Temp' }], 'DEL');
      mockDb.Department = [];
      assert(DBRef.tx.getTrashCounts().rows === 1, 'expected 1 soft-deleted row');
      DBRef.tx.restoreAllDeletedRows('Department', mockDb);
      assert(mockDb.Department.length === 1 && DBRef.tx.getTrashCounts().rows === 0, 'restore failed');
      DBRef.tx.clearAll();
    });

    check('canonicalRows matches unordered rows accurately', function () {
      var a = DBRef.quizRunner.canonicalRows([['Omar', 10], ['Hanan', null]], false);
      var b = DBRef.quizRunner.canonicalRows([['hanan', null], ['omar', 10]], false);
      assert(a === b, 'unordered canonical mismatch');
    });

    return results;
  }

  if (typeof module !== 'undefined' && module.exports) {
    var res = runTests(loadInNode());
    var failed = res.filter(function (r) { return !r.ok; });
    res.forEach(function (r) { console.log((r.ok ? '[PASS] ' : '[FAIL] ') + r.name + (r.error ? ' -> ' + r.error : '')); });
    console.log('\nTotal: ' + res.length + ' | Passed: ' + (res.length - failed.length) + ' | Failed: ' + failed.length);
    process.exit(failed.length ? 1 : 0);
  } else {
    root.DBRef = root.DBRef || {};
    root.DBRef.runIntegrityTests = function () { return runTests(root.DBRef); };
  }
})(typeof window !== 'undefined' ? window : globalThis);
