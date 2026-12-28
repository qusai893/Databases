/* Dual-mode SQL engine unit tests (Node.js AND Browser verify-all.html) */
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
      'js/core/namespace.js',
      'js/core/storage.js',
      'js/core/tx-manager.js',
      'js/data/strings.js',
      'js/data/seed-store.js',
      'js/data/seed-db.js',
      'js/sql/diagnostics.js',
      'js/sql/lexer.js',
      'js/sql/parser-ddl.js',
      'js/sql/parser-dml.js',
      'js/sql/parser-select.js',
      'js/sql/evaluator-expr.js',
      'js/sql/evaluator-select.js',
      'js/sql/evaluator-dml.js',
      'js/sql/engine.js',
      'js/sql/highlighter.js',
      'js/sql/formatter.js'
    ];
    vm.createContext(ctx);
    files.forEach(function (rel) {
      vm.runInContext(fs.readFileSync(path.join(base, rel), 'utf8').replace(/^\uFEFF/, ''), ctx, { filename: rel });
    });
    return ctx.DBRef;
  }

  function runTests(DBRef) {
    var results = [];
    function freshDb() { return DBRef.db.makeSeedClone(); }
    function exec(sql, opts) { return DBRef.sql.run(sql, Object.assign({ db: freshDb() }, opts || {})); }
    function check(name, fn) {
      try { fn(); results.push({ name: name, ok: true }); }
      catch (err) { results.push({ name: name, ok: false, error: err && err.message ? err.message : String(err) }); }
    }
    function assert(cond, msg) { if (!cond) throw new Error(msg || 'Assertion failed'); }

    check('Lexer handles escaped quotes & comments', function () {
      var r = DBRef.sql.tokenize("SELECT 'Ali''s DB' -- comment\nFROM Employee;");
      assert(r.ok && r.tokens[1].value === "Ali's DB", 'expected unescaped single quote');
    });

    check('Lexer detects Arabic semicolon & unclosed string', function () {
      var r1 = DBRef.sql.tokenize('SELECT * FROM Employee\u061B');
      var r2 = DBRef.sql.tokenize("SELECT * FROM Employee\nWHERE FirstName = 'Omar");
      assert(!r1.ok && r1.rightWord === ';', 'expected Arabic semicolon hint');
      assert(!r2.ok && r2.line === 2, 'expected error on line 2');
    });

    check('SELECT * Employee & store tables load accurately', function () {
      assert(exec('SELECT * FROM Employee;').rows.length === 6, 'expected 6 employees');
      assert(exec('SELECT * FROM Products;').rows.length === 7, 'expected 7 products');
      assert(exec('SELECT * FROM Orders;').rows.length === 6, 'expected 6 orders');
    });

    check('compareValues fixes numeric strings & ISO dates', function () {
      assert(exec("SELECT FirstName FROM Employee WHERE Salary > '900';").rows.length === 6, 'numeric string compare failed');
      assert(DBRef.sql.compareValues('1990-3-8', '1990-09-26') < 0, 'ISO date compare failed');
    });

    check('3VL: = NULL, IS NULL, <> 10, NOT IN with NULL', function () {
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID = NULL;').rows.length === 0, 'expected 0');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID IS NULL;').rows[0][0] === 'Hanan', 'expected Hanan');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID <> 10;').rows.length === 4, 'expected 4');
      assert(exec('SELECT FirstName FROM Employee WHERE DeptID NOT IN (10, NULL);').rows.length === 0, 'expected 0');
    });

    check('LIKE %a, _a%, numeric 4__0', function () {
      assert(exec("SELECT FirstName FROM Employee WHERE FirstName LIKE '%a';").rows[0][0] === 'Somia', 'expected Somia');
      assert(exec("SELECT FirstName FROM Employee WHERE FirstName LIKE '_a%';").rows.length === 2, 'expected 2');
      assert(exec("SELECT FirstName FROM Employee WHERE Salary LIKE '4__0';").rows[0][0] === 'Omar', 'expected Omar');
    });

    check('GROUP BY sums, violation & strict alias scoping', function () {
      var r = exec('SELECT DeptID, SUM(Salary) AS total_salary FROM Employee GROUP BY DeptID ORDER BY DeptID;');
      assert(r.ok && r.rows.length === 4 && r.rows[0][1] === 10000, 'GROUP BY sums failed');
      var bad = exec('SELECT DeptID, FirstName, COUNT(*) FROM Employee GROUP BY DeptID;');
      assert(!bad.ok && bad.category === 'GROUP_BY', 'GROUP BY violation expected');
      var leak = exec('SELECT e.DeptID, m.DeptID FROM Employee e LEFT JOIN Employee m ON e.ManagerID = m.EmpID GROUP BY e.DeptID;');
      assert(!leak.ok && leak.category === 'GROUP_BY', 'qualified alias leak must fail');
    });

    check('All JOIN types + SELF JOIN + 3-table store/PDF JOINs', function () {
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e INNER JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 5, 'INNER');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e LEFT JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 6, 'LEFT');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e RIGHT JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 6, 'RIGHT');
      assert(exec('SELECT e.FirstName, d.DeptName FROM Employee e FULL JOIN Department d ON e.DeptID = d.DeptID;').rows.length === 7, 'FULL');
      assert(exec("SELECT ChildName FROM Department d INNER JOIN Employee e ON e.DeptID = d.DeptID INNER JOIN Children c ON e.EmpID = c.EmpID WHERE c.Sex = 'male' AND Deptname = 'marketing';").rows.length === 2, '3-table');
      var sj = exec('SELECT Emp.FirstName, mgr.FirstName FROM Employee Emp LEFT JOIN Employee mgr ON Emp.ManagerID = mgr.EmpID ORDER BY Emp.EmpID;');
      assert(sj.ok && sj.rows[5][1] === 'Joly' && Boolean(sj.notice), 'SELF JOIN');
      assert(exec('SELECT p.ProductName, c.CategoryName FROM Products p LEFT JOIN Categories c ON p.CategoryID = c.CategoryID;').rows.length === 7, 'Store LEFT JOIN');
    });

    check('JOIN ON validates column even when table is empty', function () {
      var db = freshDb();
      db.Department = [];
      var r = DBRef.sql.run('SELECT * FROM Employee e INNER JOIN Department d ON e.DeptID = d.BadCol;', { db: db });
      assert(!r.ok && r.category === 'COLUMN', 'expected COLUMN error on empty right table');
    });

    check('Typo diagnostics detect FORM->FROM & generate correctedSql', function () {
      var r = exec('SELECT FirstName FORM Employee;');
      assert(!r.ok && r.category === 'KEYWORD' && r.rightWord === 'FROM', 'expected FROM suggestion');
      assert(r.correctedSql && r.correctedSql.indexOf('FROM') >= 0, 'expected correctedSql');
    });

    check('ALTER TABLE parens gives teaching syntax error', function () {
      var r = exec('ALTER TABLE Emp (ALTER COLUMN Phone VARCHAR(50));');
      assert(!r.ok && r.category === 'SYNTAX' && r.message.indexOf('أقواس') >= 0, 'expected parens teaching error');
    });

    check('DML confirm gates, noChange honesty, type/UNIQUE & PK-update FK guards', function () {
      var db = freshDb();
      assert(DBRef.sql.run('DELETE FROM Employee WHERE EmpID = 6;', { db: db }).needsConfirm === true, 'DELETE with WHERE must confirm');
      var zero = DBRef.sql.run('UPDATE Employee SET Salary = 100 WHERE EmpID = 999;', { db: db });
      assert(zero.ok && zero.noChange === true && zero.affected === 0, '0 rows must flag noChange');
      var badType = DBRef.sql.run("INSERT INTO Department VALUES ('abc', 'Bad');", { db: db });
      assert(!badType.ok && badType.category === 'TYPE', 'type validation must reject abc for INT');
      var pkFk = DBRef.sql.run('UPDATE Department SET DeptID = 99 WHERE DeptID = 10;', { db: db });
      assert(!pkFk.ok && pkFk.category === 'CONSTRAINT', 'PK update referenced by FK must fail');
      var ins = DBRef.sql.run("INSERT INTO Department VALUES (50, 'IT');", { db: db });
      assert(ins.ok && db.Department.length === 5, 'insert failed');
      var dup = DBRef.sql.run("INSERT INTO Department VALUES (10, 'Dup');", { db: db });
      assert(!dup.ok, 'dup PK must fail');
      var okDel = DBRef.sql.run('DELETE FROM Department WHERE DeptID = 50;', { db: db, confirmed: true });
      assert(okDel.ok && db.Department.length === 4, 'confirmed delete failed');
    });

    check('DDL CREATE TABLE, DROP TABLE (confirm + FK guard) & RESTORE flow', function () {
      var db = freshDb();
      var cr = DBRef.sql.run('CREATE TABLE Notes (NoteID INT PRIMARY KEY, Body VARCHAR(50));', { db: db });
      assert(cr.ok && Array.isArray(db.Notes), 'CREATE TABLE failed');
      var drGate = DBRef.sql.run('DROP TABLE Department;', { db: db });
      assert(!drGate.ok && drGate.needsConfirm === true, 'DROP TABLE must confirm');
      var drFk = DBRef.sql.run('DROP TABLE Department;', { db: db, confirmed: true });
      assert(!drFk.ok && drFk.category === 'CONSTRAINT', 'DROP referenced table must fail');
    });

    check('Multi-statement sequential execution runs Lecture 5 block cleanly', function () {
      var sql = "SELECT FirstName AS name, Salary FROM Employee;\n-- comment\nSELECT DISTINCT DeptID FROM Employee;";
      var r = exec(sql);
      assert(r.ok && r.multi === true && r.results.length === 2 && r.results[1].rows.length === 4, 'multi-stmt failed');
    });

    check('SQL formatter formats clauses cleanly & preserves strings', function () {
      var f = DBRef.sql.format("select FirstName from Employee where FirstName='a;b' and DeptID=40");
      assert(f.ok && f.text.indexOf('SELECT FirstName\nFROM Employee\nWHERE') === 0, 'formatter failed');
    });

    check('Highlighter escapes HTML safely against XSS', function () {
      var h = DBRef.sql.highlight("SELECT '<img src=x onerror=alert(1)>' FROM Employee;");
      assert(h.indexOf('<img') === -1 && h.indexOf('&lt;img') >= 0, 'XSS not escaped');
    });

    check('Unsupported statements report honest unsupported flag', function () {
      assert(exec('SELECT * FROM Employee WHERE DeptID IN (SELECT DeptID FROM Department);').unsupported, 'subquery');
      assert(exec('SELECT FirstName FROM Employee UNION SELECT DeptName FROM Department;').unsupported, 'UNION');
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
    root.DBRef.runSqlUnitTests = function () { return runTests(root.DBRef); };
  }
})(typeof window !== 'undefined' ? window : globalThis);
