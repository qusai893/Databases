/* SQL DDL Parser: CREATE TABLE, DROP TABLE/DATABASE, RESTORE + ALTER parens hint */
(function (DBRef) {
  'use strict';

  var DATA_TYPES = new Set([
    'INT', 'INTEGER', 'SMALLINT', 'BIGINT', 'VARCHAR', 'NVARCHAR', 'CHAR',
    'DECIMAL', 'NUMERIC', 'FLOAT', 'DOUBLE', 'DATE', 'DATETIME', 'DATETIME2',
    'BIT', 'BOOLEAN', 'TEXT'
  ]);

  function ddlErr(msg, tok, tip, extras) {
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function parseTypeSpec(cur) {
    var tok = cur.peek();
    if (tok.type !== 'IDENT' && tok.type !== 'KW') {
      throw ddlErr('متوقع نوع بيانات العمود', tok, 'أمثلة: INT, VARCHAR(50), DECIMAL(10,2), DATE, BIT', { category: 'TYPE' });
    }
    var base = tok.upper;
    if (!DATA_TYPES.has(base)) {
      throw ddlErr('نوع البيانات "' + tok.value + '" غير معروف', tok,
        'الأنواع المدعومة: INT, VARCHAR(n), CHAR(n), DECIMAL(p,s), DATE, BIT', { category: 'TYPE' });
    }
    cur.next();
    var notice = '';
    if (base === 'BOOLEAN') {
      notice = 'ملاحظة SQL Server: تم التعامل مع BOOLEAN كـ BIT لأن SQL Server لا يدعم الاسم BOOLEAN مباشرة.';
      base = 'BIT';
    }
    var spec = base;
    if (cur.matchPunct('(')) {
      var args = [];
      do {
        var numTok = cur.peek();
        if (numTok.type !== 'NUMBER' && !(numTok.type === 'IDENT' && numTok.upper === 'MAX')) {
          throw ddlErr('حجم نوع البيانات غير صحيح', numTok, 'مثال: VARCHAR(50) أو DECIMAL(10,2)', { category: 'TYPE' });
        }
        args.push(cur.next().value);
      } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قوس حجم نوع البيانات');
      spec += '(' + args.join(',') + ')';
    }
    return { spec: spec, base: base, notice: notice };
  }

  function parseCreateTable(cur) {
    var startTok = cur.expectKw('CREATE');
    if (cur.isKw('DATABASE')) {
      throw ddlErr('إنشاء قاعدة جديدة (CREATE DATABASE) خارج نطاق القاعدة المحلية الوحيدة.', cur.peek(),
        'جرّب CREATE TABLE لإنشاء جدول داخل القاعدة النشطة.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    cur.expectKw('TABLE', 'الصيغة: CREATE TABLE TableName (col INT PRIMARY KEY, ...);');
    var ifNotExists = false;
    if (cur.matchKw('IF')) {
      cur.expectKw('NOT');
      cur.expectKw('EXISTS');
      ifNotExists = true;
    }
    var tableTok = cur.peek();
    var tableName = cur.expectIdent('اسم الجدول');
    cur.expectPunct('(', 'افتح قائمة الأعمدة بقوس ( بعد اسم الجدول');

    var columns = [];
    var tablePk = [];
    var tableFks = [];
    var notices = [];

    do {
      if (cur.isKw('PRIMARY')) {
        cur.next();
        cur.expectKw('KEY');
        cur.expectPunct('(');
        do { tablePk.push(cur.expectIdent('اسم عمود المفتاح الأساسي')); } while (cur.matchPunct(','));
        cur.expectPunct(')');
      } else if (cur.isKw('FOREIGN')) {
        cur.next();
        cur.expectKw('KEY');
        cur.expectPunct('(');
        var fkCol = cur.expectIdent('عمود المفتاح الأجنبي');
        cur.expectPunct(')');
        cur.expectKw('REFERENCES', 'أضف REFERENCES ParentTable(ParentCol)');
        var refTable = cur.expectIdent('الجدول الأب');
        cur.expectPunct('(');
        var refCol = cur.expectIdent('عمود المرجع');
        cur.expectPunct(')');
        tableFks.push({ col: fkCol, refTable: refTable, refCol: refCol });
      } else {
        var colTok = cur.peek();
        var colName = cur.expectIdent('اسم العمود');
        var typeInfo = parseTypeSpec(cur);
        if (typeInfo.notice) notices.push(typeInfo.notice);
        var def = { name: colName, type: typeInfo.spec, pk: false, unique: false, nullable: true, fk: null, tok: colTok };

        while (!cur.isPunct(',') && !cur.isPunct(')') && cur.peek().type !== 'EOF') {
          if (cur.matchKw('NOT')) {
            cur.expectKw('NULL', 'استخدم NOT NULL');
            def.nullable = false;
          } else if (cur.matchKw('NULL')) {
            def.nullable = true;
          } else if (cur.matchKw('UNIQUE')) {
            def.unique = true;
          } else if (cur.matchKw('PRIMARY')) {
            cur.expectKw('KEY');
            def.pk = true;
            def.nullable = false;
          } else if (cur.matchKw('REFERENCES')) {
            var pTbl = cur.expectIdent('الجدول الأب');
            cur.expectPunct('(');
            var pCol = cur.expectIdent('عمود المرجع');
            cur.expectPunct(')');
            def.fk = pTbl + '.' + pCol;
          } else {
            throw ddlErr('قيد غير معروف أو غير مدعوم: "' + cur.peek().value + '"', cur.peek(),
              'القيود المدعومة: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY ... REFERENCES', { category: 'CONSTRAINT' });
          }
        }
        columns.push(def);
      }
    } while (cur.matchPunct(','));

    cur.expectPunct(')', 'أغلق تعريف أعمدة الجدول بقوس )');

    tablePk.forEach(function (pkName) {
      var found = columns.find(function (c) { return c.name.toLowerCase() === pkName.toLowerCase(); });
      if (!found) throw ddlErr('عمود المفتاح الأساسي "' + pkName + '" غير معرّف بالجدول', tableTok, '', { category: 'COLUMN' });
      found.pk = true;
      found.nullable = false;
    });

    tableFks.forEach(function (fk) {
      var found = columns.find(function (c) { return c.name.toLowerCase() === fk.col.toLowerCase(); });
      if (!found) throw ddlErr('عمود المفتاح الأجنبي "' + fk.col + '" غير معرّف بالجدول', tableTok, '', { category: 'COLUMN' });
      found.fk = fk.refTable + '.' + fk.refCol;
    });

    return {
      kind: 'CREATE_TABLE',
      table: tableName,
      tableTok: tableTok,
      tok: startTok,
      ifNotExists: ifNotExists,
      columns: columns,
      notice: notices.join(' ')
    };
  }

  function parseDrop(cur) {
    var startTok = cur.expectKw('DROP');
    if (cur.matchKw('DATABASE')) {
      var dbTok = cur.peek();
      var dbName = cur.expectIdent('اسم قاعدة البيانات');
      return { kind: 'DROP_DATABASE', database: dbName, tok: startTok, targetTok: dbTok };
    }
    cur.expectKw('TABLE', 'الصيغة: DROP TABLE TableName; أو DROP DATABASE Name;');
    var ifExists = false;
    if (cur.matchKw('IF')) {
      cur.expectKw('EXISTS');
      ifExists = true;
    }
    var tTok = cur.peek();
    var tbl = cur.expectIdent('اسم الجدول');
    return { kind: 'DROP_TABLE', table: tbl, ifExists: ifExists, tok: startTok, tableTok: tTok };
  }

  function parseRestore(cur) {
    var startTok = cur.expectKw('RESTORE');
    if (cur.matchKw('DATABASE')) {
      return { kind: 'RESTORE_DATABASE', tok: startTok };
    }
    cur.expectKw('TABLE', 'الصيغة: RESTORE TABLE TableName; أو RESTORE DATABASE;');
    var tTok = cur.peek();
    var tbl = cur.expectIdent('اسم الجدول');
    return { kind: 'RESTORE_TABLE', table: tbl, tok: startTok, tableTok: tTok };
  }

  function parseDdl(cur) {
    var first = cur.peek();
    if (first.upper === 'ALTER') {
      var hasParens = cur.isKw('TABLE', 1) && cur.isPunct('(', 3);
      var msg = hasParens
        ? 'خطأ صياغة SQL Server: لا تُكتب أقواس ( ) بعد ALTER TABLE (كما نُبّه عليه في الجلسة الرابعة ص10).'
        : 'أوامر تعديل البنية (ALTER TABLE) خارج نطاق المحاكي المحلي حالياً.';
      throw ddlErr(msg, first, 'الصيغة الصحيحة في SQL Server: ALTER TABLE Emp ALTER COLUMN Phone VARCHAR(50);',
        { unsupported: !hasParens, category: hasParens ? 'SYNTAX' : 'UNSUPPORTED' });
    }

    if (!DBRef.sql.ddlReady) {
      throw ddlErr('تم التعرف على أمر ' + first.upper + '؛ سيُفعّل التنفيذ الآمن بعد تطبيق الدفعة 4.', first,
        'راجع الجلسة الرابعة (DDL) مؤقتاً.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    if (first.upper === 'CREATE') return parseCreateTable(cur);
    if (first.upper === 'DROP') return parseDrop(cur);
    if (first.upper === 'RESTORE') return parseRestore(cur);
    throw ddlErr('أمر DDL غير مدعوم', first, '', { unsupported: true, category: 'UNSUPPORTED' });
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.DATA_TYPES = DATA_TYPES;
  DBRef.sql.parseDdl = parseDdl;
})(window.DBRef);
