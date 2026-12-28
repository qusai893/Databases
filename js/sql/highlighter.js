/* XSS-safe single-pass SQL syntax highlighter for editor overlay & code cards */
(function (DBRef) {
  'use strict';

  var FN_SET = new Set(['AVG', 'MAX', 'MIN', 'SUM', 'COUNT']);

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

  function highlight(input) {
    var src = String(input == null ? '' : input);
    var keywords = (DBRef.sql && DBRef.sql.KEYWORDS) ? DBRef.sql.KEYWORDS : new Set();
    var esc = DBRef.escapeHtml;
    var out = '';
    var i = 0;
    var len = src.length;

    while (i < len) {
      var ch = src[i];

      if (ch === '-' && src[i + 1] === '-') {
        var endLine = src.indexOf('\n', i);
        var cmt = endLine === -1 ? src.slice(i) : src.slice(i, endLine);
        out += '<span class="tok-comment">' + esc(cmt) + '</span>';
        i += cmt.length;
        continue;
      }

      if (ch === '/' && src[i + 1] === '*') {
        var endBlk = src.indexOf('*/', i + 2);
        var blk = endBlk === -1 ? src.slice(i) : src.slice(i, endBlk + 2);
        out += '<span class="tok-comment">' + esc(blk) + '</span>';
        i += blk.length;
        continue;
      }

      if (ch === "'") {
        var j = i + 1;
        while (j < len) {
          if (src[j] === "'" && src[j + 1] === "'") { j += 2; continue; }
          if (src[j] === "'") { j++; break; }
          j++;
        }
        out += '<span class="tok-str">' + esc(src.slice(i, j)) + '</span>';
        i = j;
        continue;
      }

      if (isDigit(ch)) {
        var d = i;
        while (d < len && (isDigit(src[d]) || src[d] === '.')) d++;
        out += '<span class="tok-num">' + esc(src.slice(i, d)) + '</span>';
        i = d;
        continue;
      }

      if (isIdentStart(ch)) {
        var w = i;
        while (w < len && isIdentPart(src[w])) w++;
        var word = src.slice(i, w);
        var upper = word.toUpperCase();
        if (FN_SET.has(upper)) out += '<span class="tok-fn">' + esc(word) + '</span>';
        else if (keywords.has(upper)) out += '<span class="tok-kw">' + esc(word) + '</span>';
        else out += esc(word);
        i = w;
        continue;
      }

      if ('=<>+-*/'.indexOf(ch) >= 0) {
        out += '<span class="tok-op">' + esc(ch) + '</span>';
        i++;
        continue;
      }

      out += esc(ch);
      i++;
    }

    return out;
  }

  DBRef.sql = DBRef.sql || {};
  DBRef.sql.highlight = highlight;
})(window.DBRef);
