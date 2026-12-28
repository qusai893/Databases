/* SQL DML Parser (INSERT, UPDATE, DELETE) with structured categories & token spans */
(function (DBRef) {
  'use strict';

  var UNSUPPORTED_CMDS = {
    USE: { kind: 'UNSUPPORTED', msg: 'أمر USE غير مطلوب محلياً؛ قاعدة التدريب مفعّلة تلقائياً.', tip: 'ابدأ مباشرة بـ SELECT أو INSERT أو UPDATE أو DELETE.' },
    GRANT: { kind: 'UNSUPPORTED', msg: 'أوامر الصلاحيات (DCL) غير مدعومة في المحاكي المحلي.', tip: 'راجع تصنيفات SQL في الجلسة الرابعة.' },
    REVOKE: { kind: 'UNSUPPORTED', msg: 'أوامر سحب الصلاحيات (DCL) غير مدعومة في المحاكي المحلي.', tip: 'راجع تصنيفات SQL في الجلسة الرابعة.' },
    COMMIT: { kind: 'UNSUPPORTED', msg: 'أوامر المعاملات (TCL) غير مطلوبة محلياً؛ التغييرات تُحفظ فوراً مع سجل تراجع.', tip: 'استخدم زر «تراجع» في شريط المختبر.' },
    ROLLBACK: { kind: 'UNSUPPORTED', msg: 'استخدم زر «تراجع» لاستعادة آخر حالة مسجلة بدلاً من ROLLBACK.', tip: 'سجل التراجع محفوظ حتى بعد تحديث الصفحة.' },
    TRUNCATE: { kind: 'UNSUPPORTED', msg: 'أمر TRUNCATE غير مدعوم محلياً حفاظاً على البيانات.', tip: 'استخدم DELETE FROM مع سلة الاستعادة.' },
    WITH: { kind: 'UNSUPPORTED', msg: 'الاستعلامات الشائعة (CTE / WITH) خارج نطاق المحاكي المحلي.', tip: 'قسّم الفكرة إلى SELECT مع JOIN.' },
    MERGE: { kind: 'UNSUPPORTED', msg: 'أمر MERGE خارج نطاق المحاكي المحلي.', tip: 'استخدم INSERT أو UPDATE منفصلَين.' }
  };

  function sqlError(message, token, suggestion, extras) {
    var err = new Error(message);
    err.isSqlError = true;
    err.category = (extras && extras.category) || 'SYNTAX';
    err.line = token && token.line ? token.line : 1;
    err.col = token && token.col ? token.col : 1;
    err.suggestion = suggestion || '';
    if (extras) {
      Object.keys(extras).forEach(function (k) { err[k] = extras[k]; });
    }
    return err;
  }

  function createCursor(tokens) {
    var pos = 0;
    return {
      peek: function (offset) { return tokens[pos + (offset || 0)] || tokens[tokens.length - 1]; },
      next: function () { return tokens[pos++] || tokens[tokens.length - 1]; },
      isKw: function (kw, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'KW' && t.upper === kw);
      },
      isPunct: function (ch, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'PUNCT' && t.value === ch);
      },
      isOp: function (op, offset) {
        var t = tokens[pos + (offset || 0)];
        return Boolean(t && t.type === 'OP' && t.value === op);
      },
      matchKw: function (kw) {
        if (this.isKw(kw)) { pos++; return true; }
        return false;
      },
      matchPunct: function (ch) {
        if (this.isPunct(ch)) { pos++; return true; }
        return false;
      },
      expectKw: function (kw, tip) {
        var t = this.peek();
        if (t.type === 'KW' && t.upper === kw) { pos++; return t; }
        var extra = { category: 'KEYWORD' };
        if (t.type === 'IDENT' && DBRef.sql.diag) {
          var guess = DBRef.sql.diag.suggestKeyword(t.value, [kw]);
          if (guess) {
            extra.wrongWord = t.value;
            extra.rightWord = kw;
            tip = 'هل تقصد ' + kw + ' بدلاً من "' + t.value + '"؟ ' + (tip || '');
          }
        }
        throw sqlError('متوقع الكلمة المحجوزة ' + kw + ' بدلاً من "' + (t.value || 'نهاية الأمر') + '"', t, tip, extra);
      },
      expectPunct: function (ch, tip) {
        var t = this.peek();
        if (t.type === 'PUNCT' && t.value === ch) { pos++; return t; }
        throw sqlError('متوقع الرمز "' + ch + '"', t, tip || 'تحقق من الأقواس والفواصل', { category: 'SYNTAX' });
      },
      expectIdent: function (label) {
        var t = this.peek();
        if (t.type === 'IDENT' || t.type === 'KW') {
          if (t.type === 'KW' && ['FROM', 'WHERE', 'SET', 'VALUES', 'INTO', 'JOIN', 'ON', 'GROUP', 'HAVING', 'ORDER', 'TABLE', 'DATABASE'].indexOf(t.upper) >= 0) {
            throw sqlError('متوقع ' + (label || 'اسم') + ' بدلاً من الكلمة المحجوزة ' + t.upper, t,
              'تحقق من اكتمال الجملة قبل الكلمة ' + t.upper, { category: 'SYNTAX' });
          }
          pos++;
          return t.value;
        }
        throw sqlError('متوقع ' + (label || 'اسم جدول أو عمود'), t, '', { category: 'MISSING' });
      }
    };
  }

  function parseInsert(cur, parseExpr) {
    var startTok = cur.expectKw('INSERT');
    cur.expectKw('INTO', 'الصيغة: INSERT INTO TableName VALUES (...)');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var columns = null;
    var colToks = null;

    if (cur.matchPunct('(')) {
      columns = [];
      colToks = [];
      do {
        colToks.push(cur.peek());
        columns.push(cur.expectIdent('اسم العمود'));
      } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قائمة أسماء الأعمدة بقوس )');
    }

    cur.expectKw('VALUES', 'أضف الكلمة VALUES قبل القيم');
    var rows = [];
    do {
      cur.expectPunct('(', 'ضع قيم الصف داخل قوسين (...)');
      var vals = [];
      do { vals.push(parseExpr(cur)); } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قيم الصف بقوس )');
      rows.push(vals);
    } while (cur.matchPunct(','));

    return { kind: 'INSERT', table: table, tableTok: tableTok, columns: columns, colToks: colToks, rows: rows, tok: startTok };
  }

  function parseUpdate(cur, parseExpr) {
    var startTok = cur.expectKw('UPDATE');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    cur.expectKw('SET', 'الصيغة: UPDATE Table SET col = value WHERE ...');
    var assignments = [];
    do {
      var colTok = cur.peek();
      var col = cur.expectIdent('اسم العمود');
      var eqTok = cur.peek();
      if (!cur.isOp('=')) {
        throw sqlError('متوقع = بعد اسم العمود ' + col, eqTok, 'مثال: SET Salary = 5000', { category: 'SYNTAX' });
      }
      cur.next();
      assignments.push({ column: col, colTok: colTok, value: parseExpr(cur) });
    } while (cur.matchPunct(','));

    var where = null;
    if (cur.matchKw('WHERE')) where = parseExpr(cur);
    return { kind: 'UPDATE', table: table, tableTok: tableTok, assignments: assignments, where: where, hasWhere: Boolean(where), tok: startTok };
  }

  function parseDelete(cur, parseExpr) {
    var startTok = cur.expectKw('DELETE');
    cur.expectKw('FROM', 'الصيغة: DELETE FROM TableName WHERE ...');
    var tableTok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var where = null;
    if (cur.matchKw('WHERE')) where = parseExpr(cur);
    return { kind: 'DELETE', table: table, tableTok: tableTok, where: where, hasWhere: Boolean(where), tok: startTok };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.UNSUPPORTED_CMDS = UNSUPPORTED_CMDS;
  DBRef.sql.sqlError = sqlError;
  DBRef.sql.createCursor = createCursor;
  DBRef.sql.parseInsert = parseInsert;
  DBRef.sql.parseUpdate = parseUpdate;
  DBRef.sql.parseDelete = parseDelete;
})(window.DBRef);
