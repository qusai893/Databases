/* Unified offline-safe global namespace, Copy/Download, Bidi & Modal Focus Trap */
(function (global) {
  'use strict';

  var DBRef = global.DBRef || {};
  DBRef.lectures = DBRef.lectures || [];
  DBRef.quizQuestions = DBRef.quizQuestions || [];
  DBRef.sqlExercises = DBRef.sqlExercises || [];
  DBRef.builderTasks = DBRef.builderTasks || [];
  DBRef.diagrams = DBRef.diagrams || {};
  DBRef.strings = DBRef.strings || {};

  var openDialogsCount = 0;

  DBRef.registerLecture = function (lecture) {
    if (!lecture || !lecture.id) return;
    var idx = DBRef.lectures.findIndex(function (item) { return item.id === lecture.id; });
    if (idx >= 0) DBRef.lectures[idx] = lecture;
    else DBRef.lectures.push(lecture);
    DBRef.lectures.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  };

  DBRef.registerQuestions = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.quizQuestions.map(function (q) { return q.id; }));
    items.forEach(function (q) {
      if (q && q.id && !seen.has(q.id)) {
        seen.add(q.id);
        DBRef.quizQuestions.push(q);
      }
    });
  };

  DBRef.registerExercises = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.sqlExercises.map(function (e) { return e.id; }));
    items.forEach(function (e) {
      if (e && e.id && !seen.has(e.id)) {
        seen.add(e.id);
        DBRef.sqlExercises.push(e);
      }
    });
  };

  DBRef.registerBuilderTasks = function (items) {
    if (!Array.isArray(items)) return;
    var seen = new Set(DBRef.builderTasks.map(function (t) { return t.id; }));
    items.forEach(function (t) {
      if (t && t.id && !seen.has(t.id)) {
        seen.add(t.id);
        DBRef.builderTasks.push(t);
      }
    });
  };

  DBRef.registerDiagram = function (name, renderer) {
    if (name && typeof renderer === 'function') DBRef.diagrams[name] = renderer;
  };

  DBRef.t = function (key, params) {
    var tpl = Object.prototype.hasOwnProperty.call(DBRef.strings, key) ? DBRef.strings[key] : key;
    if (!params) return tpl;
    return String(tpl).replace(/\{(\w+)\}/g, function (_, name) {
      return Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : '';
    });
  };

  DBRef.hydrateStrings = function (root) {
    var scope = root || document;
    scope.querySelectorAll('[data-str]').forEach(function (node) {
      node.textContent = DBRef.t(node.getAttribute('data-str'));
    });
    scope.querySelectorAll('[data-str-aria]').forEach(function (node) {
      node.setAttribute('aria-label', DBRef.t(node.getAttribute('data-str-aria')));
    });
    scope.querySelectorAll('[data-str-title]').forEach(function (node) {
      node.setAttribute('title', DBRef.t(node.getAttribute('data-str-title')));
    });
    scope.querySelectorAll('[data-str-placeholder]').forEach(function (node) {
      node.setAttribute('placeholder', DBRef.t(node.getAttribute('data-str-placeholder')));
    });
  };

  DBRef.escapeHtml = function (value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  DBRef.normalizeArabic = function (text) {
    return String(text == null ? '' : text)
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0649/g, '\u064A')
      .toLowerCase()
      .trim();
  };

  DBRef.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var val = attrs[key];
        if (val == null || val === false) return;
        if (key === 'className') node.className = val;
        else if (key === 'text') node.textContent = val;
        else if (key === 'dataset' && typeof val === 'object') {
          Object.keys(val).forEach(function (dk) { node.dataset[dk] = String(val[dk]); });
        } else if (key.indexOf('on') === 0 && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else if (val === true) {
          node.setAttribute(key, '');
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    if (children != null) {
      var list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child == null || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else if (child.nodeType) {
          node.appendChild(child);
        }
      });
    }
    return node;
  };

  DBRef.appendBidiText = function (container, rawText) {
    var text = String(rawText == null ? '' : rawText);
    var re = /`([^`]+)`|([A-Za-z_][A-Za-z0-9_.*]*(?:\s*(?:=|<>|<=|>=|<|>)\s*[A-Za-z0-9_'%.?*]+)+)/g;
    var last = 0;
    var m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) {
        container.appendChild(document.createTextNode(text.slice(last, m.index)));
      }
      var bdi = document.createElement('bdi');
      bdi.className = 'sql-bdi';
      bdi.setAttribute('dir', 'ltr');
      bdi.textContent = m[1] || m[2];
      container.appendChild(bdi);
      last = m.index + m[0].length;
    }
    if (last < text.length) {
      container.appendChild(document.createTextNode(text.slice(last)));
    }
    return container;
  };

  DBRef.debounce = function (fn, waitMs) {
    var timer = null;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () { fn.apply(ctx, args); }, waitMs);
    };
  };

  DBRef.cloneDeep = function (obj) {
    return obj == null ? obj : JSON.parse(JSON.stringify(obj));
  };

  DBRef.showToast = function (message, type) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    while (region.children.length >= 3) region.removeChild(region.firstChild);

    var dismissed = false;
    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      if (toast.parentNode === region) region.removeChild(toast);
    }

    var toast = DBRef.el('div', {
      className: 'toast toast-' + (type || 'info'),
      role: 'status'
    }, [
      DBRef.el('span', { text: message }),
      DBRef.el('button', {
        type: 'button',
        className: 'toast-close',
        text: '×',
        'aria-label': DBRef.t('toastCloseAria'),
        onClick: dismiss
      })
    ]);
    region.appendChild(toast);
    setTimeout(dismiss, 3800);
  };

  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.className = 'copy-sandbox';
      ta.setAttribute('readonly', '');
      ta.value = String(text == null ? '' : text);
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      DBRef.showToast(DBRef.t(ok ? 'copied' : 'copyFailed'), ok ? 'success' : 'warning');
      return ok;
    } catch (e) {
      DBRef.showToast(DBRef.t('copyFailed'), 'warning');
      return false;
    }
  }

  DBRef.copyText = function (text) {
    var payload = String(text == null ? '' : text);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(function () {
        DBRef.showToast(DBRef.t('copied'), 'success');
      }).catch(function () { fallbackCopy(payload); });
      return;
    }
    fallbackCopy(payload);
  };

  DBRef.downloadSql = function (code, rawName) {
    try {
      var base = String(rawName || 'query')
        .replace(/[^\w\u0600-\u06FF-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48) || 'query';
      var filename = base.toLowerCase().endsWith('.sql') ? base : base + '.sql';
      var cleanSql = String(code == null ? '' : code).replace(/\r\n/g, '\n');
      var blob = new Blob(['\uFEFF' + cleanSql], { type: 'text/sql;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      link.className = 'copy-sandbox';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      DBRef.showToast(DBRef.t('downloaded'), 'success');
      return true;
    } catch (err) {
      DBRef.showToast(DBRef.t('downloadFailed'), 'warning');
      return false;
    }
  };

  DBRef.focusTrap = function (container) {
    openDialogsCount++;
    document.body.classList.add('has-dialog-open');

    function getFocusable() {
      return Array.prototype.slice.call(
        container.querySelectorAll('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return !el.hidden && el.offsetParent !== null; });
    }

    function onKey(ev) {
      if (ev.code !== 'Tab') return;
      var list = getFocusable();
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      }
    }

    container.addEventListener('keydown', onKey);
    return function release() {
      container.removeEventListener('keydown', onKey);
      openDialogsCount = Math.max(0, openDialogsCount - 1);
      if (openDialogsCount === 0) document.body.classList.remove('has-dialog-open');
    };
  };

  DBRef.confirmDialog = function (message, okLabel, meta) {
    return new Promise(function (resolve) {
      var backdrop = document.getElementById('confirm-dialog');
      var titleEl = document.getElementById('confirm-dialog-title');
      var body = document.getElementById('confirm-dialog-desc');
      var impactBox = document.getElementById('confirm-impact');
      var btnOk = document.getElementById('btn-confirm-ok');
      var btnCancel = document.getElementById('btn-confirm-cancel');
      var btnClose = document.getElementById('btn-confirm-close');
      if (!backdrop || !body || !btnOk || !btnCancel) {
        resolve(true);
        return;
      }

      var prevFocus = document.activeElement;
      var origOkText = btnOk.textContent;
      var origTitle = titleEl ? titleEl.textContent : '';
      var done = false;

      if (titleEl && meta && meta.title) titleEl.textContent = meta.title;
      body.textContent = message;
      btnOk.textContent = okLabel || DBRef.t('confirmAction');

      if (impactBox) {
        impactBox.innerHTML = '';
        if (meta && (meta.op || meta.target || meta.scope)) {
          [
            { key: 'impactOp', val: meta.op },
            { key: 'impactTarget', val: meta.target },
            { key: 'impactScope', val: meta.scope }
          ].forEach(function (item) {
            if (!item.val) return;
            impactBox.appendChild(DBRef.el('div', { className: 'dialog-impact-item' }, [
              DBRef.el('span', { className: 'dialog-impact-label', text: DBRef.t(item.key) }),
              DBRef.el('span', { className: 'dialog-impact-value', text: item.val })
            ]));
          });
          impactBox.hidden = false;
        } else {
          impactBox.hidden = true;
        }
      }

      backdrop.hidden = false;
      var releaseTrap = DBRef.focusTrap(backdrop);
      btnCancel.focus();

      function cleanup(result) {
        if (done) return;
        done = true;
        releaseTrap();
        backdrop.hidden = true;
        if (impactBox) { impactBox.hidden = true; impactBox.innerHTML = ''; }
        if (titleEl) titleEl.textContent = origTitle;
        btnOk.textContent = origOkText;
        btnOk.removeEventListener('click', onOk);
        btnCancel.removeEventListener('click', onCancel);
        if (btnClose) btnClose.removeEventListener('click', onCancel);
        backdrop.removeEventListener('click', onBackdrop);
        document.removeEventListener('keydown', onKey, true);
        if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
        resolve(result);
      }

      function onOk() { cleanup(true); }
      function onCancel() { cleanup(false); }
      function onBackdrop(ev) { if (ev.target === backdrop) cleanup(false); }
      function onKey(ev) {
        if (ev.code === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          cleanup(false);
        }
      }

      btnOk.addEventListener('click', onOk);
      btnCancel.addEventListener('click', onCancel);
      if (btnClose) btnClose.addEventListener('click', onCancel);
      backdrop.addEventListener('click', onBackdrop);
      document.addEventListener('keydown', onKey, true);
    });
  };

  global.DBRef = DBRef;
})(window);
