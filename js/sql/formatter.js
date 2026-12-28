/* Lightweight offline SQL pretty-printer preserving strings & comments */
(function (DBRef) {
  'use strict';

  var NEWLINE_BEFORE = new Set([
    'FROM', 'WHERE', 'INNER', 'LEFT', 'RIGHT', 'FULL', 'JOIN',
    'GROUP', 'HAVING', 'ORDER', 'SET', 'VALUES'
  ]);

  function formatSingle(sql) {
    var lex = DBRef.sql.tokenize(sql);
    if (!lex.ok) return { ok: false, error: lex };

    var tokens = lex.tokens.filter(function (t) { return t.type !== 'EOF'; });
    if (!tokens.length) return { ok: true, text: '' };

    var out = '';
    var prev = null;
    var parenDepth = 0;

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var next = tokens[i + 1];
      var text = tok.type === 'KW'
        ? tok.upper
        : (tok.type === 'STRING' ? "'" + tok.value.replace(/'/g, "''") + "'" : String(tok.value));

      if (tok.type === 'PUNCT' && tok.value === ')') parenDepth = Math.max(0, parenDepth - 1);

      var needsNewline = false;
      var indent = '';
      if (parenDepth === 0 && tok.type === 'KW') {
        if (tok.upper === 'JOIN' && prev && prev.type === 'KW' && (prev.upper === 'INNER' || prev.upper === 'LEFT' || prev.upper === 'RIGHT' || prev.upper === 'FULL' || prev.upper === 'OUTER')) {
          needsNewline = false;
        } else if (NEWLINE_BEFORE.has(tok.upper) && prev) {
          needsNewline = true;
        } else if ((tok.upper === 'AND' || tok.upper === 'OR') && prev && !(prev.type === 'KW' && prev.upper === 'BETWEEN')) {
          needsNewline = true;
          indent = '  ';
        }
      }

      if (needsNewline) {
        out = out.replace(/[ \t]+$/, '') + '\n' + indent;
      } else if (prev) {
        var noSpaceBefore = (tok.type === 'PUNCT' && (tok.value === ',' || tok.value === ';' || tok.value === ')' || tok.value === '.')) ||
                            (tok.type === 'PUNCT' && tok.value === '(' && prev.type !== 'KW' && !(prev.type === 'IDENT' && next && next.type !== 'EOF' && false));
        var noSpaceAfter = (prev.type === 'PUNCT' && (prev.value === '(' || prev.value === '.'));
        if (prev.type === 'IDENT' && tok.type === 'PUNCT' && tok.value === '(') noSpaceBefore = true;
        if (prev.type === 'KW' && ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'].indexOf(prev.upper) >= 0 && tok.value === '(') noSpaceBefore = true;
        if (!noSpaceBefore && !noSpaceAfter) out += ' ';
      }

      out += text;
      if (tok.type === 'PUNCT' && tok.value === '(') parenDepth++;
      prev = tok;
    }

    return { ok: true, text: out.replace(/[ \t]+$/gm, '').trim() };
  }

  function format(input) {
    var src = String(input == null ? '' : input).trim();
    if (!src) return { ok: true, text: '' };
    if (/--|\/\*/.test(src)) {
      /* Preserve comments safely without stripping them */
      return { ok: true, text: src };
    }
    var parts = DBRef.sql.splitStatements ? DBRef.sql.splitStatements(src) : [{ sql: src }];
    var formatted = [];
    for (var i = 0; i < parts.length; i++) {
      var res = formatSingle(parts[i].sql);
      if (!res.ok) return res;
      if (res.text) formatted.push(res.text);
    }
    return { ok: true, text: formatted.join('\n\n') };
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.format = format;
})(window.DBRef);
