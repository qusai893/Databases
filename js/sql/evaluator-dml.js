/* SQL DML & DDL Executor: Soft-Delete, Soft-DROP, CREATE/RESTORE, Type/UNIQUE/FK checks & Confirm Gates */
(function (DBRef) {
  'use strict';

  function shouldPersist(opts) {
    return Boolean(!opts || (!opts.db && !opts.sandbox));
  }

  function findTableOrThrow(db, name, tok, persist) {
    if (persist && DBRef.tx && DBRef.tx.isDbDropped()) {
      throw DBRef.sql.sqlError('القاعدة النشطة مخفية مؤقتاً.', tok,
        'نفّذ RESTORE DATABASE; لإظهارها.', { category: 'HIDDEN' });
    }
    var real = DBRef.db.resolveTableName(name, false);
    if (!real || !Array.isArray(db[real])) {
      var hidden = persist ? DBRef.db.resolveTableName(name, true) : null;
      if (hidden && DBRef.tx && DBRef.tx.isTableDropped(hidden)) {
        throw DBRef.sql.sqlError('الجدول "' + hidden + '" مخفي في سلة الاستعادة.', tok,
          'نفّذ RESTORE TABLE ' + hidden + '; لاستعادته.', { category: 'HIDDEN' });
      }
      var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestTable(name) : null;
      throw DBRef.sql.sqlError('الجدول "' + name + '" غير موجود', tok,
        guess ? ('هل تقصد "' + guess + '"؟') : ('الجداول المتاحة: ' + Object.keys(DBRef.db.SCHEMA).join(', ')),
        { category: 'TABLE', wrongWord: guess ? name : null, rightWord: guess || null });
    }
    return real;
  }

  function findColMeta(tableName, colName) {
    var list = DBRef.db.SCHEMA[tableName] || [];
    var lower = colName.toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (list[i].name.toLowerCase() === lower) return list[i];
    }
    return null;
  }

  function coerceAndValidateType(col, val, tok) {
    if (val == null) return null;
    var base = String(col.type || '').toUpperCase().split('(')[0];
    if (base === 'INT' || base === 'INTEGER' || base === 'SMALLINT' || base === 'BIGINT') {
      var n = Number(val);
      if (val === '' || isNaN(n) || Math.floor(n) !== n) {
        throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للعمود ' + col.name + ' من النوع ' + col.type,
          tok, 'أدخل عدداً صحيحاً دون كسور مثل 10 أو 500.', { category: 'TYPE' });
      }
      return n;
    }
    if (base === 'DECIMAL' || base === 'NUMERIC' || base === 'FLOAT' || base === 'DOUBLE') {
      var d = Number(val);
      if (val === '' || isNaN(d)) {
        throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للعمود ' + col.name + ' من النوع ' + col.type,
          tok, 'أدخل قيمة رقمية مثل 4500 أو 99.5.', { category: 'TYPE' });
      }
      return d;
    }
    if (base === 'DATE' || base === 'DATETIME' || base === 'DATETIME2') {
      if (!DBRef.sql.parseIsoDate(String(val))) {
        throw DBRef.sql.sqlError('التاريخ "' + val + '" غير صالح للعمود ' + col.name,
          tok, "استخدم صيغة التاريخ 'YYYY-MM-DD' مثل '2026-10-05'.", { category: 'TYPE' });
      }
      return String(val).trim();
    }
    if (base === 'BIT' || base === 'BOOLEAN') {
      if (val === 0 || val === 1 || val === '0' || val === '1' || val === true || val === false) {
        return (val === 1 || val === '1' || val === true) ? 1 : 0;
      }
      throw DBRef.sql.sqlError('القيمة "' + val + '" غير صالحة للنوع BIT',
        tok, 'استخدم القيمة 0 أو 1.', { category: 'TYPE' });
    }
    return String(val);
  }

  function validateRowConstraints(db, tableName, newRow, ignoreRowIndex, tok) {
    var meta = DBRef.db.SCHEMA[tableName];
    var tableRows = db[tableName];
    var pkCols = meta.filter(function (c) { return c.pk; }).map(function (c) { return c.name; });

    meta.forEach(function (col) {
      var val = newRow[col.name];
      if (!col.nullable && val == null) {
        throw DBRef.sql.sqlError('العمود "' + col.name + '" لا يقبل NULL (قيد NOT NULL)',
          tok, 'أدخل قيمة صالحة لهذا العمود.', { category: 'CONSTRAINT' });
      }
      if (col.unique && val != null) {
        var dupU = tableRows.some(function (existing, idx) {
          if (idx === ignoreRowIndex) return false;
          return DBRef.sql.compareValues(existing[col.name], val) === 0;
        });
        if (dupU) {
          throw DBRef.sql.sqlError('انتهاك قيد UNIQUE: القيمة "' + val + '" مكررة في عمود ' + col.name,
            tok, 'اختر قيمة فريدة غير مستخدمة مسبقاً.', { category: 'CONSTRAINT' });
        }
      }
      if (col.fk && val != null) {
        var parts = col.fk.split('.');
        var pTable = parts[0];
        var pCol = parts[1];
        if (!Array.isArray(db[pTable])) {
          throw DBRef.sql.sqlError('الجدول الأب "' + pTable + '" غير متاح في البيئة النشطة.',
            tok, 'استعد الجدول ' + pTable + ' أولاً أو استخدم NULL.', { category: 'HIDDEN' });
        }
        var exists = db[pTable].some(function (pRow) {
          return DBRef.sql.compareValues(pRow[pCol], val) === 0;
        });
        if (!exists) {
          throw DBRef.sql.sqlError('قيمة المفتاح الأجنبي ' + col.name + '=' + val + ' غير موجودة في ' + pTable,
            tok, 'أدخل قيمة موجودة مسبقاً في ' + pTable + '.' + pCol + ' أو استخدم NULL.', { category: 'CONSTRAINT' });
        }
      }
    });

    if (pkCols.length > 0) {
      var dup = tableRows.some(function (existing, idx) {
        if (idx === ignoreRowIndex) return false;
        return pkCols.every(function (pk) {
          return DBRef.sql.compareValues(existing[pk], newRow[pk]) === 0;
        });
      });
      if (dup) {
        throw DBRef.sql.sqlError('انتهاك قيد PRIMARY KEY: السجل مكرر في ' + tableName,
          tok, 'اختر قيمة فريدة لـ ' + pkCols.join(', '), { category: 'CONSTRAINT' });
      }
    }
  }

  function findReferencingChild(db, tableName, targetRow) {
    var schema = DBRef.db.SCHEMA;
    var allTables = Object.keys(schema);
    for (var t = 0; t < allTables.length; t++) {
      var childTable = allTables[t];
      if (!Array.isArray(db[childTable])) continue;
      var cols = schema[childTable];
      for (var c = 0; c < cols.length; c++) {
        var col = cols[c];
        if (!col.fk) continue;
        var parts = col.fk.split('.');
        if (parts[0] !== tableName) continue;
        var pVal = targetRow[parts[1]];
        if (pVal == null) continue;
        var hit = db[childTable].some(function (childRow) {
          if (childTable === tableName && childRow === targetRow) return false;
          return DBRef.sql.compareValues(childRow[col.name], pVal) === 0;
        });
        if (hit) return { table: childTable, col: col.name, val: pVal };
      }
    }
    return null;
  }

  function findTableReferencers(db, tableName) {
    var schema = DBRef.db.SCHEMA;
    var refs = [];
    Object.keys(schema).forEach(function (other) {
      if (other === tableName || !Array.isArray(db[other])) return;
      (schema[other] || []).forEach(function (col) {
        if (col.fk && col.fk.split('.')[0] === tableName) refs.push(other + '.' + col.name);
      });
    });
    return refs;
  }

  function execInsert(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var meta = DBRef.db.SCHEMA[tableName];
    var targetCols = ast.columns ? ast.columns.map(function (c, i) {
      var m = findColMeta(tableName, c);
      if (!m) {
        var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestColumn(c, [tableName]) : null;
        throw DBRef.sql.sqlError('العمود "' + c + '" غير موجود في ' + tableName, ast.colToks[i],
          guess ? ('هل تقصد "' + guess + '"؟') : '', { category: 'COLUMN', wrongWord: guess ? c : null, rightWord: guess || null });
      }
      return m;
    }) : meta;

    var toInsert = [];
    ast.rows.forEach(function (valExprs) {
      if (valExprs.length !== targetCols.length) {
        throw DBRef.sql.sqlError('عدد القيم (' + valExprs.length + ') لا يطابق عدد الأعمدة (' + targetCols.length + ')',
          ast.tok, 'الأعمدة المطلوبة: ' + targetCols.map(function (c) { return c.name; }).join(', '), { category: 'MISSING' });
      }
      var row = {};
      meta.forEach(function (c) { row[c.name] = null; });
      targetCols.forEach(function (colMeta, idx) {
        var rawVal = DBRef.sql.evalExpr(valExprs[idx], {}, null);
        row[colMeta.name] = coerceAndValidateType(colMeta, rawVal, valExprs[idx].tok || ast.tok);
      });
      toInsert.push(row);
    });

    var staged = DBRef.cloneDeep(db);
    toInsert.forEach(function (row) {
      validateRowConstraints(staged, tableName, row, -1, ast.tok);
      staged[tableName].push(row);
    });

    db[tableName] = staged[tableName];
    if (persist && DBRef.tx) {
      DBRef.tx.recordInsert(tableName, toInsert, 'INSERT ' + tableName + ' (' + toInsert.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true,
      kind: 'INSERT',
      table: tableName,
      affected: toInsert.length,
      message: 'تم إدراج ' + toInsert.length + ' صف في جدول ' + tableName + '.'
    };
  }

  function execUpdate(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var confirmed = Boolean(opts && opts.confirmed);
    if (!ast.hasWhere && !confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'UPDATE',
        confirmKey: 'updateNoWhereWarn', confirmTable: tableName,
        confirmCount: db[tableName].length,
        confirmMeta: { op: DBRef.t('opUpdate'), target: tableName, scope: DBRef.t('scopeAllRows', { n: db[tableName].length }) }
      };
    }

    var staged = DBRef.cloneDeep(db);
    var matchedIndices = [];
    staged[tableName].forEach(function (row, idx) {
      var scope = {}; scope[tableName] = row;
      if (!ast.where || DBRef.sql.evalExpr(ast.where, scope, null) === true) matchedIndices.push(idx);
    });

    if (matchedIndices.length === 0) {
      return {
        ok: true, noChange: true, kind: 'UPDATE', table: tableName, affected: 0,
        message: 'لم يتطابق أي صف مع الشرط؛ لم يُعدَّل شيء.'
      };
    }

    var pkCols = DBRef.db.SCHEMA[tableName].filter(function (c) { return c.pk; }).map(function (c) { return c.name; });
    var changes = [];
    matchedIndices.forEach(function (idx) {
      var origRow = db[tableName][idx];
      var row = staged[tableName][idx];
      var scope = {}; scope[tableName] = row;
      ast.assignments.forEach(function (assign) {
        var meta = findColMeta(tableName, assign.column);
        if (!meta) {
          var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestColumn(assign.column, [tableName]) : null;
          throw DBRef.sql.sqlError('العمود "' + assign.column + '" غير موجود في ' + tableName, assign.colTok,
            guess ? ('هل تقصد "' + guess + '"؟') : '', { category: 'COLUMN', wrongWord: guess ? assign.column : null, rightWord: guess || null });
        }
        var rawVal = DBRef.sql.evalExpr(assign.value, scope, null);
        row[meta.name] = coerceAndValidateType(meta, rawVal, assign.value.tok || assign.colTok);
      });

      /* Protect FK integrity when updating a PK value referenced by children */
      var pkChanged = pkCols.some(function (pk) { return DBRef.sql.compareValues(origRow[pk], row[pk]) !== 0; });
      if (pkChanged) {
        var ref = findReferencingChild(db, tableName, origRow);
        if (ref) {
          throw DBRef.sql.sqlError('تعذر تعديل المفتاح الأساسي لأنه مرتبط بجدول ' + ref.table + ' (' + ref.col + '=' + ref.val + ')',
            ast.tok, 'حدّث أو احذف السجلات التابعة أولاً.', { category: 'CONSTRAINT' });
        }
      }
      changes.push({ index: idx, prevRow: DBRef.cloneDeep(origRow) });
    });

    matchedIndices.forEach(function (idx) {
      validateRowConstraints(staged, tableName, staged[tableName][idx], idx, ast.tok);
    });

    db[tableName] = staged[tableName];
    if (persist && DBRef.tx) {
      DBRef.tx.recordUpdate(tableName, changes, 'UPDATE ' + tableName + ' (' + changes.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'UPDATE', table: tableName, affected: changes.length,
      message: 'تم تعديل ' + changes.length + ' صف في جدول ' + tableName + '.'
    };
  }

  function execDelete(ast, db, opts) {
    var persist = shouldPersist(opts);
    var tableName = findTableOrThrow(db, ast.table, ast.tableTok, persist);
    var confirmed = Boolean(opts && opts.confirmed);
    var staged = DBRef.cloneDeep(db);
    var toDelete = [];
    staged[tableName].forEach(function (row) {
      var scope = {}; scope[tableName] = row;
      if (!ast.where || DBRef.sql.evalExpr(ast.where, scope, null) === true) toDelete.push(row);
    });

    if (toDelete.length === 0) {
      return {
        ok: true, noChange: true, kind: 'DELETE', table: tableName, affected: 0,
        message: 'لم يتطابق أي صف مع الشرط؛ لم يُخفَ شيء.'
      };
    }

    if (!confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DELETE',
        confirmKey: ast.hasWhere ? 'deleteWhereWarn' : 'deleteNoWhereWarn',
        confirmTable: tableName, confirmCount: toDelete.length,
        confirmMeta: {
          op: DBRef.t('opDelete'),
          target: tableName,
          scope: ast.hasWhere ? DBRef.t('scopeRows', { n: toDelete.length }) : DBRef.t('scopeAllRows', { n: toDelete.length })
        }
      };
    }

    var delSet = new Set(toDelete);
    var kept = staged[tableName].filter(function (r) { return !delSet.has(r); });
    toDelete.forEach(function (row) {
      var probeDb = Object.assign({}, staged); probeDb[tableName] = kept;
      var ref = findReferencingChild(probeDb, tableName, row);
      if (ref) {
        throw DBRef.sql.sqlError('تعذر إخفاء السجل لارتباطه بسجلات في ' + ref.table + ' (' + ref.col + '=' + ref.val + ')',
          ast.tok, 'احذف أو عدّل السجلات المرتبطة في ' + ref.table + ' أولاً.', { category: 'CONSTRAINT' });
      }
    });

    db[tableName] = kept;
    if (persist && DBRef.tx) {
      DBRef.tx.softDelete(tableName, toDelete, 'DELETE ' + tableName + ' (' + toDelete.length + ')');
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'DELETE', table: tableName, affected: toDelete.length,
      message: 'تم إخفاء ' + toDelete.length + ' صف من ' + tableName + ' (محفوظة في سلة الاستعادة).'
    };
  }

  function execCreateTable(ast, db, opts) {
    var persist = shouldPersist(opts);
    var existing = DBRef.db.resolveTableName(ast.table, true);
    if (existing) {
      if (persist && DBRef.tx && DBRef.tx.isTableDropped(existing)) {
        throw DBRef.sql.sqlError('الجدول "' + existing + '" موجود ومخفي في سلة الاستعادة.',
          ast.tableTok, 'استخدم RESTORE TABLE ' + existing + '; بدلاً من إنشائه مجدداً.', { category: 'HIDDEN' });
      }
      if (ast.ifNotExists) {
        return { ok: true, noChange: true, kind: 'CREATE_TABLE', table: existing, message: 'الجدول ' + existing + ' موجود مسبقاً.' };
      }
      throw DBRef.sql.sqlError('الجدول "' + existing + '" موجود بالفعل.', ast.tableTok,
        'اختر اسماً جديداً أو أضف IF NOT EXISTS.', { category: 'CONSTRAINT' });
    }
    ast.columns.forEach(function (c) {
      if (c.fk) {
        var pTbl = c.fk.split('.')[0];
        if (!DBRef.db.resolveTableName(pTbl, false)) {
          throw DBRef.sql.sqlError('الجدول الأب للمفتاح الأجنبي "' + pTbl + '" غير موجود.',
            c.tok, 'أنشئ الجدول الأب أولاً أو تحقق من اسمه.', { category: 'TABLE' });
        }
      }
    });
    var cleanCols = ast.columns.map(function (c) {
      return { name: c.name, type: c.type, pk: c.pk, unique: c.unique, nullable: c.nullable, fk: c.fk || null };
    });
    db[ast.table] = [];
    if (persist) {
      DBRef.db.registerCustomSchema(ast.table, cleanCols);
      if (DBRef.tx) DBRef.tx.recordCreateTable(ast.table, 'CREATE TABLE ' + ast.table);
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'CREATE_TABLE', table: ast.table, affected: 0, notice: ast.notice || '',
      message: 'تم إنشاء الجدول "' + ast.table + '" (' + cleanCols.length + ' أعمدة).'
    };
  }

  function execDropTable(ast, db, opts) {
    var persist = shouldPersist(opts);
    var real = DBRef.db.resolveTableName(ast.table, false);
    if (!real || !Array.isArray(db[real])) {
      if (ast.ifExists) {
        return { ok: true, noChange: true, kind: 'DROP_TABLE', table: ast.table, message: 'الجدول غير موجود (IF EXISTS).' };
      }
      return findTableOrThrow(db, ast.table, ast.tableTok, persist);
    }
    if (!opts || !opts.confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DROP_TABLE',
        confirmKey: 'dropTableWarn', confirmTable: real, confirmCount: db[real].length,
        confirmMeta: { op: DBRef.t('opDropTable'), target: real, scope: DBRef.t('scopeTable') + ' (' + db[real].length + ')' }
      };
    }
    var refs = findTableReferencers(db, real);
    if (refs.length) {
      throw DBRef.sql.sqlError('لا يمكن إخفاء الجدول "' + real + '" لوجود مفاتيح أجنبية تشير إليه: ' + refs.join(', '),
        ast.tableTok, 'أخفِ الجداول التابعة أولاً أو جرّب جدولاً أنشأته بـ CREATE TABLE.', { category: 'CONSTRAINT' });
    }
    var rowsSnap = DBRef.cloneDeep(db[real]);
    var schemaSnap = DBRef.cloneDeep(DBRef.db.SCHEMA[real] || []);
    var isCustom = DBRef.db.isCustomTable(real);
    delete db[real];
    if (persist && DBRef.tx) {
      DBRef.tx.softDropTable(real, rowsSnap, schemaSnap, isCustom, 'DROP TABLE ' + real);
      DBRef.db.rebuildActiveSchema();
      DBRef.db.save();
    }
    return {
      ok: true, kind: 'DROP_TABLE', table: real, affected: rowsSnap.length,
      message: 'تم إخفاء الجدول "' + real + '" عن البيئة النشطة (قابل للاستعادة من السلة).'
    };
  }

  function execDropDatabase(ast, opts) {
    var persist = shouldPersist(opts);
    if (!opts || !opts.confirmed) {
      return {
        ok: false, needsConfirm: true, kind: 'DROP_DATABASE',
        confirmKey: 'dropDbWarn', confirmTable: ast.database,
        confirmMeta: { op: DBRef.t('opDropDb'), target: ast.database, scope: DBRef.t('scopeDb') }
      };
    }
    if (persist && DBRef.tx) DBRef.tx.softDropDatabase('DROP DATABASE ' + ast.database);
    return {
      ok: true, kind: 'DROP_DATABASE', table: ast.database,
      message: 'تم إخفاء القاعدة النشطة مؤقتاً (يمكن استعادتها من السلة أو بأمر RESTORE DATABASE;).'
    };
  }

  function execRestore(ast, opts) {
    var persist = shouldPersist(opts);
    if (!persist || !DBRef.tx) {
      return { ok: true, noChange: true, kind: ast.kind, message: 'لا يوجد عنصر مخفي في الوضع المعزول.' };
    }
    if (ast.kind === 'RESTORE_DATABASE') {
      var okDb = DBRef.tx.restoreDatabase();
      return { ok: true, noChange: !okDb, kind: 'RESTORE_DATABASE', message: okDb ? 'تمت استعادة القاعدة النشطة بنجاح.' : 'القاعدة النشطة ليست مخفية.' };
    }
    var hidden = DBRef.db.resolveTableName(ast.table, true);
    if (!hidden || !DBRef.tx.isTableDropped(hidden)) {
      return { ok: true, noChange: true, kind: 'RESTORE_TABLE', message: 'الجدول "' + ast.table + '" غير موجود في سلة الاستعادة.' };
    }
    DBRef.tx.restoreTable(hidden, DBRef.db);
    return { ok: true, kind: 'RESTORE_TABLE', table: hidden, message: 'تمت استعادة الجدول "' + hidden + '" مع بياناته بنجاح.' };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.ddlReady = true;
  DBRef.sql.execInsert = execInsert;
  DBRef.sql.execUpdate = execUpdate;
  DBRef.sql.execDelete = execDelete;
  DBRef.sql.execCreateTable = execCreateTable;
  DBRef.sql.execDropTable = execDropTable;
  DBRef.sql.execDropDatabase = execDropDatabase;
  DBRef.sql.execRestore = execRestore;
})(window.DBRef);
