/* SQL Lexer (Tokenizer) + Arabic keyboard hints + safe multi-statement splitter */
(function (DBRef) {
  'use strict';

  var KEYWORDS = new Set([
    'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'OUTER',
    'CROSS', 'NATURAL', 'ON', 'AS', 'AND', 'OR', 'NOT', 'IS', 'NULL', 'BETWEEN',
    'IN', 'LIKE', 'DISTINCT', 'GROUP', 'BY', 'HAVING', 'ORDER', 'ASC', 'DESC',
    'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'ALTER',
    'DROP', 'USE', 'TABLE', 'DATABASE', 'COLUMN', 'ADD', 'CONSTRAINT', 'PRIMARY',
    'FOREIGN', 'KEY', 'REFERENCES', 'UNIQUE', 'UNION', 'INTERSECT', 'EXCEPT',
    'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'EXISTS', 'TOP', 'LIMIT', 'OFFSET',
    'GRANT', 'REVOKE', 'COMMIT', 'ROLLBACK', 'TRUNCATE', 'WITH', 'MERGE',
    'RESTORE', 'IF'
  ]);

  var ARABIC_DIGITS = '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669';

  function isIdentStart(ch) {
    return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') ||
           ch === '_' || (ch >= '\u0600' && ch <= '\u06FF');
  }

  function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= '0' && ch <= '9');
  }

  function isDigit(ch) {
    return ch >= '0' && ch <= '9';
  }

  function charHint(ch) {
    if (ch === '\u061B') {
      return { msg: 'استخدمت الفاصلة المنقوطة العربية (؛)', tip: 'بدّل لوحة المفاتيح إلى الإنجليزية واستخدم ;', right: ';' };
    }
    if (ch === '\u060C') {
      return { msg: 'استخدمت الفاصلة العربية (،)', tip: 'بدّل لوحة المفاتيح إلى الإنجليزية واستخدم ,', right: ',' };
    }
    if (ch === '\u2018' || ch === '\u2019' || ch === '\u201C' || ch === '\u201D') {
      return { msg: 'استخدمت علامة اقتباس ذكية (' + ch + ')', tip: "استخدم علامة الاقتباس المفردة القياسية '", right: "'" };
    }
    var arIdx = ARABIC_DIGITS.indexOf(ch);
    if (arIdx >= 0) {
      return { msg: 'استخدمت رقماً عربياً (' + ch + ')', tip: 'استخدم الأرقام الإنجليزية القياسية (0-9)', right: String(arIdx) };
    }
    return null;
  }

  function tokenize(input) {
    var src = String(input == null ? '' : input);
    var tokens = [];
    var i = 0;
    var line = 1;
    var col = 1;
    var len = src.length;

    function advance(count) {
      var n = count || 1;
      for (var k = 0; k < n && i < len; k++) {
        if (src[i] === '\n') { line++; col = 1; } else { col++; }
        i++;
      }
    }

    function fail(message, errLine, errCol, suggestion, extras) {
      var out = {
        ok: false,
        category: (extras && extras.category) || 'SYNTAX',
        message: message,
        line: errLine,
        col: errCol,
        suggestion: suggestion || ''
      };
      if (extras) Object.keys(extras).forEach(function (k) { out[k] = extras[k]; });
      return out;
    }

    while (i < len) {
      var ch = src[i];
      var startLine = line;
      var startCol = col;

      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
        advance(1);
        continue;
      }

      if (ch === '-' && src[i + 1] === '-') {
        while (i < len && src[i] !== '\n') advance(1);
        continue;
      }

      if (ch === '/' && src[i + 1] === '*') {
        advance(2);
        var closed = false;
        while (i < len) {
          if (src[i] === '*' && src[i + 1] === '/') { advance(2); closed = true; break; }
          advance(1);
        }
        if (!closed) return fail('تعليق /* غير مغلق', startLine, startCol, 'أغلق التعليق بالرمز */');
        continue;
      }

      if (ch === "'") {
        advance(1);
        var strVal = '';
        var strClosed = false;
        while (i < len) {
          if (src[i] === "'") {
            if (src[i + 1] === "'") { strVal += "'"; advance(2); }
            else { advance(1); strClosed = true; break; }
          } else {
            strVal += src[i];
            advance(1);
          }
        }
        if (!strClosed) {
          return fail('نص غير مغلق بعلامة اقتباس مفردة', startLine, startCol, "أغلق النص بعلامة ' في نهايته");
        }
        tokens.push({ type: 'STRING', value: strVal, upper: strVal.toUpperCase(), line: startLine, col: startCol });
        continue;
      }

      if (ch === '[') {
        advance(1);
        var bVal = '';
        var bClosed = false;
        while (i < len) {
          if (src[i] === ']') { advance(1); bClosed = true; break; }
          bVal += src[i];
          advance(1);
        }
        if (!bClosed || !bVal) {
          return fail('معرّف غير مغلق بين [ ]', startLine, startCol, 'أغلق المعرّف بالقوس ]');
        }
        tokens.push({ type: 'IDENT', value: bVal, upper: bVal.toUpperCase(), line: startLine, col: startCol });
        continue;
      }

      if (isDigit(ch)) {
        var numStr = '';
        var dots = 0;
        while (i < len && (isDigit(src[i]) || src[i] === '.')) {
          if (src[i] === '.') dots++;
          numStr += src[i];
          advance(1);
        }
        if (dots > 1 || numStr.charAt(numStr.length - 1) === '.') {
          return fail('صيغة رقم غير صحيحة: ' + numStr, startLine, startCol, 'تحقق من الفاصلة العشرية مثل 10.5');
        }
        tokens.push({ type: 'NUMBER', value: Number(numStr), raw: numStr, upper: numStr, line: startLine, col: startCol });
        continue;
      }

      var two = src.slice(i, i + 2);
      if (two === '<>' || two === '!=' || two === '<=' || two === '>=') {
        tokens.push({ type: 'OP', value: two === '!=' ? '<>' : two, upper: two, line: startLine, col: startCol });
        advance(2);
        continue;
      }

      if ('=<>+-*/'.indexOf(ch) >= 0) {
        tokens.push({ type: 'OP', value: ch, upper: ch, line: startLine, col: startCol });
        advance(1);
        continue;
      }

      if ('(),.;'.indexOf(ch) >= 0) {
        tokens.push({ type: 'PUNCT', value: ch, upper: ch, line: startLine, col: startCol });
        advance(1);
        continue;
      }

      var hint = charHint(ch);
      if (hint) {
        return fail(hint.msg, startLine, startCol, hint.tip, {
          category: 'SYNTAX',
          wrongWord: ch,
          rightWord: hint.right
        });
      }

      if (isIdentStart(ch)) {
        var word = '';
        while (i < len && isIdentPart(src[i])) {
          word += src[i];
          advance(1);
        }
        var upper = word.toUpperCase();
        tokens.push({
          type: KEYWORDS.has(upper) ? 'KW' : 'IDENT',
          value: word,
          upper: upper,
          line: startLine,
          col: startCol
        });
        continue;
      }

      return fail('رمز غير معروف: ' + ch, startLine, startCol, 'احذف الرمز أو تحقق من علامات الاقتباس');
    }

    tokens.push({ type: 'EOF', value: '', upper: '', line: line, col: col });
    return { ok: true, tokens: tokens };
  }

  function splitStatements(input) {
    var src = String(input == null ? '' : input);
    var out = [];
    var buf = '';
    var i = 0;
    var len = src.length;
    var line = 1;
    var stmtStart = 1;
    var inStr = false;
    var inLineCmt = false;
    var inBlkCmt = false;

    while (i < len) {
      var ch = src[i];
      var next = src[i + 1];

      if (inLineCmt) {
        buf += ch;
        if (ch === '\n') { inLineCmt = false; line++; }
        i++;
        continue;
      }
      if (inBlkCmt) {
        buf += ch;
        if (ch === '\n') line++;
        if (ch === '*' && next === '/') { buf += '/'; inBlkCmt = false; i += 2; continue; }
        i++;
        continue;
      }
      if (inStr) {
        buf += ch;
        if (ch === '\n') line++;
        if (ch === "'") {
          if (next === "'") { buf += "'"; i += 2; continue; }
          inStr = false;
        }
        i++;
        continue;
      }

      if (ch === '-' && next === '-') { buf += '--'; inLineCmt = true; i += 2; continue; }
      if (ch === '/' && next === '*') { buf += '/*'; inBlkCmt = true; i += 2; continue; }
      if (ch === "'") { buf += "'"; inStr = true; i++; continue; }
      if (ch === ';') {
        var cleaned = buf.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
        if (cleaned) out.push({ sql: buf.trim() + ';', startLine: stmtStart });
        buf = '';
        i++;
        stmtStart = line;
        continue;
      }
      if (!buf.trim() && (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n')) {
        if (ch === '\n') { line++; stmtStart = line; }
        i++;
        continue;
      }
      if (ch === '\n') line++;
      buf += ch;
      i++;
    }

    var tail = buf.replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '').trim();
    if (tail) out.push({ sql: buf.trim(), startLine: stmtStart });
    return out;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.KEYWORDS = KEYWORDS;
  DBRef.sql.tokenize = tokenize;
  DBRef.sql.splitStatements = splitStatements;
})(window.DBRef);
