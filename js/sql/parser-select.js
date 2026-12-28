/* Recursive-descent SQL Expression & SELECT Parser (typo guard, depth cap, AST tokens) */
(function (DBRef) {
  'use strict';

  var MAX_DEPTH = 64;
  var CLAUSE_STOP_KWS = new Set([
    'FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'JOIN', 'INNER',
    'LEFT', 'RIGHT', 'FULL', 'OUTER', 'ON', 'UNION', 'INTERSECT', 'EXCEPT', 'SET', 'VALUES'
  ]);
  var TABLE_NEXT_CLAUSES = ['WHERE', 'GROUP', 'HAVING', 'ORDER', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'JOIN'];

  function err(msg, tok, tip, extras) {
    return DBRef.sql.sqlError(msg, tok, tip, extras);
  }

  function checkDepth(depth, tok) {
    if (depth > MAX_DEPTH) {
      throw err('تجاوز عمق التداخل المسموح في تعبير SQL', tok, 'بسّط الأقواس المتداخلة في الشرط.', { category: 'LIMIT' });
    }
  }

  function parseOr(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    var left = parseAnd(cur, d + 1);
    while (cur.matchKw('OR')) {
      left = { type: 'BIN', op: 'OR', left: left, right: parseAnd(cur, d + 1), tok: left.tok };
    }
    return left;
  }

  function parseAnd(cur, depth) {
    var d = depth || 0;
    var left = parseNot(cur, d + 1);
    while (cur.matchKw('AND')) {
      left = { type: 'BIN', op: 'AND', left: left, right: parseNot(cur, d + 1), tok: left.tok };
    }
    return left;
  }

  function parseNot(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    if (cur.matchKw('NOT')) return { type: 'NOT', expr: parseNot(cur, d + 1), tok: cur.peek() };
    return parsePredicate(cur, d + 1);
  }

  function parsePredicate(cur, depth) {
    var d = depth || 0;
    var left = parseAdd(cur, d + 1);

    if (cur.matchKw('IS')) {
      var negatedIs = cur.matchKw('NOT');
      cur.expectKw('NULL', 'استخدم IS NULL أو IS NOT NULL');
      return { type: 'IS_NULL', expr: left, negated: negatedIs, tok: left.tok };
    }

    var negated = false;
    if (cur.isKw('NOT') && (cur.isKw('IN', 1) || cur.isKw('BETWEEN', 1) || cur.isKw('LIKE', 1))) {
      cur.next();
      negated = true;
    }

    if (cur.matchKw('BETWEEN')) {
      var low = parseAdd(cur, d + 1);
      cur.expectKw('AND', 'صيغة المجال: BETWEEN value1 AND value2');
      var high = parseAdd(cur, d + 1);
      return { type: 'BETWEEN', expr: left, low: low, high: high, negated: negated, tok: left.tok };
    }

    if (cur.matchKw('IN')) {
      var inTok = cur.peek();
      cur.expectPunct('(', 'ضع قائمة القيم داخل (...) بعد IN');
      if (cur.isKw('SELECT')) {
        throw err('الاستعلامات الفرعية داخل IN غير مدعومة محلياً.', cur.peek(),
          'استخدم قائمة قيم مثل IN (10, 30) أو ربط JOIN.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      var list = [];
      do { list.push(parseAdd(cur, d + 1)); } while (cur.matchPunct(','));
      cur.expectPunct(')', 'أغلق قائمة IN بقوس )');
      return { type: 'IN', expr: left, list: list, negated: negated, tok: inTok };
    }

    if (cur.matchKw('LIKE')) {
      var pattern = parseAdd(cur, d + 1);
      return { type: 'LIKE', expr: left, pattern: pattern, negated: negated, tok: left.tok };
    }

    if (negated) throw err('استخدام غير متوقع لكلمة NOT', cur.peek(), 'استخدم NOT IN أو NOT LIKE أو NOT BETWEEN', { category: 'CONDITION' });

    var tok = cur.peek();
    if (tok.type === 'OP' && ['=', '<>', '<', '<=', '>', '>='].indexOf(tok.value) >= 0) {
      cur.next();
      return { type: 'CMP', op: tok.value, left: left, right: parseAdd(cur, d + 1), tok: tok };
    }
    return left;
  }

  function parseAdd(cur, depth) {
    var d = depth || 0;
    var left = parseMul(cur, d + 1);
    while (cur.isOp('+') || cur.isOp('-')) {
      var opTok = cur.next();
      left = { type: 'ARITH', op: opTok.value, left: left, right: parseMul(cur, d + 1), tok: opTok };
    }
    return left;
  }

  function parseMul(cur, depth) {
    var d = depth || 0;
    var left = parseUnary(cur, d + 1);
    while (cur.isOp('*') || cur.isOp('/')) {
      var opTok = cur.next();
      left = { type: 'ARITH', op: opTok.value, left: left, right: parseUnary(cur, d + 1), tok: opTok };
    }
    return left;
  }

  function parseUnary(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    if (cur.isOp('-')) { var m = cur.next(); return { type: 'NEG', expr: parseUnary(cur, d + 1), tok: m }; }
    if (cur.isOp('+')) { cur.next(); return parseUnary(cur, d + 1); }
    return parsePrimary(cur, d + 1);
  }

  function parsePrimary(cur, depth) {
    var d = depth || 0;
    checkDepth(d, cur.peek());
    var t = cur.peek();
    if (t.type === 'NUMBER' || t.type === 'STRING') { cur.next(); return { type: 'LIT', value: t.value, tok: t }; }
    if (t.type === 'KW' && t.upper === 'NULL') { cur.next(); return { type: 'LIT', value: null, tok: t }; }
    if (t.type === 'OP' && t.value === '*') { cur.next(); return { type: 'STAR', tok: t }; }

    if (cur.matchPunct('(')) {
      if (cur.isKw('SELECT')) {
        throw err('الاستعلامات الفرعية (Subqueries) خارج نطاق المحاكي المحلي.', cur.peek(),
          'استبدلها بربط JOIN عند الإمكان.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      var inner = parseOr(cur, d + 1);
      cur.expectPunct(')', 'أغلق القوس )');
      return inner;
    }

    if (t.type === 'IDENT' || t.type === 'KW') {
      if (t.type === 'KW' && (t.upper === 'CASE' || t.upper === 'EXISTS')) {
        throw err('التعبير ' + t.upper + ' غير مدعوم في المحاكي المحلي.', t,
          'استخدم شروط WHERE البسيطة.', { unsupported: true, category: 'UNSUPPORTED' });
      }
      cur.next();
      if (cur.matchPunct('(')) {
        var distinct = cur.matchKw('DISTINCT');
        var args = [];
        if (!cur.isPunct(')')) {
          do { args.push(parseOr(cur, d + 1)); } while (cur.matchPunct(','));
        }
        cur.expectPunct(')', 'أغلق أقواس الدالة ' + t.upper);
        return { type: 'CALL', name: t.upper, distinct: distinct, args: args, tok: t };
      }
      if (cur.matchPunct('.')) {
        if (cur.isOp('*')) { cur.next(); return { type: 'TABLE_STAR', table: t.value, tok: t }; }
        var colTok = cur.next();
        if (colTok.type !== 'IDENT' && colTok.type !== 'KW') {
          throw err('متوقع اسم عمود بعد النقطة', colTok, 'مثال: e.FirstName', { category: 'COLUMN' });
        }
        return { type: 'COL', table: t.value, name: colTok.value, tok: colTok };
      }
      return { type: 'COL', table: null, name: t.value, tok: t };
    }

    throw err('تعبير SQL غير مكتمل عند "' + (t.value || 'نهاية الأمر') + '"', t,
      'تحقق من اكتمال الشرط أو القائمة', { category: 'MISSING' });
  }

  function detectSelectAliasTypo(cur) {
    var next = cur.peek();
    var after = cur.peek(1);
    if (!DBRef.sql.diag || next.type !== 'IDENT') return;
    if (after && (after.type === 'IDENT' || (after.type === 'OP' && after.value === '*'))) {
      var guess = DBRef.sql.diag.suggestKeyword(next.value, ['FROM']);
      if (guess === 'FROM') {
        throw err('الكلمة "' + next.value + '" غير صحيحة؛ هل تقصد FROM؟', next,
          'استخدم FROM قبل اسم الجدول.', { category: 'KEYWORD', wrongWord: next.value, rightWord: 'FROM' });
      }
    }
  }

  function detectTableAliasTypo(cur) {
    var next = cur.peek();
    var after = cur.peek(1);
    if (!DBRef.sql.diag || next.type !== 'IDENT' || next.value.length < 4) return;
    if (after && (after.type === 'IDENT' || after.type === 'KW' || after.type === 'NUMBER')) {
      if (after.type === 'KW' && (after.upper === 'ON' || after.upper === 'INNER' || after.upper === 'LEFT' || after.upper === 'RIGHT' || after.upper === 'FULL' || after.upper === 'JOIN' || after.upper === 'WHERE')) return;
      var guess = DBRef.sql.diag.suggestKeyword(next.value, TABLE_NEXT_CLAUSES);
      if (guess) {
        throw err('الكلمة "' + next.value + '" تبدو خطأً إملائياً؛ هل تقصد ' + guess + '؟', next,
          'راجع إملاء الكلمة المحجوزة قبل متابعة الاستعلام.', { category: 'KEYWORD', wrongWord: next.value, rightWord: guess });
      }
    }
  }

  function parseOptionalAlias(cur, mode) {
    if (cur.matchKw('AS')) return cur.expectIdent('الاسم المستعار');
    if (mode === 'select') detectSelectAliasTypo(cur);
    if (mode === 'table') detectTableAliasTypo(cur);
    var next = cur.peek();
    if (next.type === 'IDENT') return cur.next().value;
    if (next.type === 'KW' && !CLAUSE_STOP_KWS.has(next.upper)) return null;
    return null;
  }

  function parseTableRef(cur) {
    var tok = cur.peek();
    var table = cur.expectIdent('اسم الجدول');
    var alias = parseOptionalAlias(cur, 'table');
    return { table: table, alias: alias || table, tok: tok };
  }

  function parseSelectList(cur) {
    var items = [];
    do {
      var expr = parseOr(cur, 0);
      var alias = (expr.type !== 'STAR' && expr.type !== 'TABLE_STAR') ? parseOptionalAlias(cur, 'select') : null;
      items.push({ expr: expr, alias: alias });
    } while (cur.matchPunct(','));
    return items;
  }

  function parseJoinType(cur) {
    if (cur.matchKw('INNER')) { cur.expectKw('JOIN'); return 'INNER'; }
    if (cur.matchKw('LEFT')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'LEFT'; }
    if (cur.matchKw('RIGHT')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'RIGHT'; }
    if (cur.matchKw('FULL')) { cur.matchKw('OUTER'); cur.expectKw('JOIN'); return 'FULL'; }
    if (cur.matchKw('CROSS') || cur.matchKw('NATURAL')) {
      throw err('هذا النوع من JOIN غير مدعوم في المحاكي المحلي.', cur.peek(),
        'الأنواع المدعومة: INNER / LEFT / RIGHT / FULL / SELF JOIN.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    if (cur.matchKw('JOIN')) return 'INNER';
    return null;
  }

  function parseSelect(cur) {
    cur.expectKw('SELECT');
    if (cur.isKw('TOP')) {
      throw err('معامل TOP غير مدعوم محلياً.', cur.peek(),
        'استخدم ORDER BY مع شروط WHERE لتقليل الصفوف.', { unsupported: true, category: 'UNSUPPORTED' });
    }
    var distinct = cur.matchKw('DISTINCT');
    var columns = parseSelectList(cur);
    cur.expectKw('FROM', 'أضف عبارة FROM TableName');
    var from = parseTableRef(cur);

    var joins = [];
    while (true) {
      var jType = parseJoinType(cur);
      if (!jType) break;
      var ref = parseTableRef(cur);
      var onTok = cur.peek();
      cur.expectKw('ON', 'حدد شرط الربط باستخدام ON بعد اسم الجدول');
      var onExpr = parseOr(cur, 0);
      joins.push({ type: jType, table: ref.table, alias: ref.alias, tok: ref.tok, onTok: onTok, on: onExpr });
    }

    if (cur.isPunct(',')) {
      throw err('الربط بالفاصلة غير مدعوم محلياً؛ استخدم JOIN ... ON صراحةً.', cur.peek(),
        'مثال: FROM Employee e INNER JOIN Department d ON e.DeptID = d.DeptID', { category: 'JOIN' });
    }

    var where = cur.matchKw('WHERE') ? parseOr(cur, 0) : null;
    var groupBy = [];
    if (cur.matchKw('GROUP')) {
      cur.expectKw('BY', 'اكتب GROUP BY متبوعاً بأسماء الأعمدة');
      do { groupBy.push(parseAdd(cur, 0)); } while (cur.matchPunct(','));
    }
    var having = cur.matchKw('HAVING') ? parseOr(cur, 0) : null;
    var orderBy = [];
    if (cur.matchKw('ORDER')) {
      cur.expectKw('BY', 'اكتب ORDER BY متبوعاً بعمود الترتيب');
      do {
        var oExpr = parseAdd(cur, 0);
        var dir = 'ASC';
        if (cur.matchKw('DESC')) dir = 'DESC';
        else cur.matchKw('ASC');
        orderBy.push({ expr: oExpr, dir: dir });
      } while (cur.matchPunct(','));
    }

    if (cur.isKw('UNION') || cur.isKw('INTERSECT') || cur.isKw('EXCEPT') || cur.isKw('LIMIT') || cur.isKw('OFFSET')) {
      throw err('العبارة ' + cur.peek().upper + ' خارج نطاق المحاكي المحلي.', cur.peek(),
        'نفّذ كل استعلام SELECT بشكل مستقل.', { unsupported: true, category: 'UNSUPPORTED' });
    }

    return { kind: 'SELECT', distinct: distinct, columns: columns, from: from, joins: joins, where: where, groupBy: groupBy, having: having, orderBy: orderBy };
  }

  function parse(tokens) {
    var cur = DBRef.sql.createCursor(tokens);
    var first = cur.peek();
    if (first.type === 'EOF') {
      throw err('المحرر فارغ؛ اكتب استعلام SQL أولاً.', first, 'مثال: SELECT * FROM Employee;', { category: 'MISSING' });
    }
    if (first.type === 'KW' && (first.upper === 'CREATE' || first.upper === 'DROP' || first.upper === 'ALTER' || first.upper === 'RESTORE')) {
      var ddlAst = DBRef.sql.parseDdl(cur);
      while (cur.matchPunct(';')) { /* trailing */ }
      if (cur.peek().type !== 'EOF') {
        throw err('رمز زائد غير متوقع: "' + cur.peek().value + '"', cur.peek(), '', { category: 'SYNTAX' });
      }
      return ddlAst;
    }
    if (first.type === 'KW' && DBRef.sql.UNSUPPORTED_CMDS[first.upper]) {
      var info = DBRef.sql.UNSUPPORTED_CMDS[first.upper];
      throw err(info.msg, first, info.tip, { unsupported: true, category: 'UNSUPPORTED' });
    }

    var ast;
    if (cur.isKw('SELECT')) ast = parseSelect(cur);
    else if (cur.isKw('INSERT')) ast = DBRef.sql.parseInsert(cur, parseOr);
    else if (cur.isKw('UPDATE')) ast = DBRef.sql.parseUpdate(cur, parseOr);
    else if (cur.isKw('DELETE')) ast = DBRef.sql.parseDelete(cur, parseOr);
    else {
      var guess = DBRef.sql.diag ? DBRef.sql.diag.suggestKeyword(first.value, ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP', 'RESTORE']) : null;
      var tip = guess ? ('هل تقصد ' + guess + ' بدلاً من "' + first.value + '"؟') : 'الأوامر المدعومة: SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, DROP TABLE.';
      throw err('بداية غير مفهومة للاستعلام: "' + first.value + '"', first, tip,
        { category: guess ? 'KEYWORD' : 'SYNTAX', wrongWord: guess ? first.value : null, rightWord: guess || null });
    }

    while (cur.matchPunct(';')) { /* allow trailing semicolon */ }
    if (cur.peek().type !== 'EOF') {
      if (cur.isKw('SELECT') || cur.isKw('INSERT') || cur.isKw('UPDATE') || cur.isKw('DELETE') || cur.isKw('CREATE') || cur.isKw('DROP')) {
        throw err('افصل الاستعلامات المتعددة بفاصلة منقوطة ;', cur.peek(), 'أضف ; بين كل استعلام وآخر.', { category: 'SYNTAX' });
      }
      var extraGuess = DBRef.sql.diag ? DBRef.sql.diag.suggestKeyword(cur.peek().value, TABLE_NEXT_CLAUSES) : null;
      throw err('كلمة أو رمز زائد غير متوقع: "' + cur.peek().value + '"', cur.peek(),
        extraGuess ? ('هل تقصد ' + extraGuess + '؟') : 'تحقق من ترتيب: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY',
        { category: extraGuess ? 'KEYWORD' : 'SYNTAX', wrongWord: extraGuess ? cur.peek().value : null, rightWord: extraGuess || null });
    }
    return ast;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.parse = parse;
  DBRef.sql.parseExpr = parseOr;
})(window.DBRef);
