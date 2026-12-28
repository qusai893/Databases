/* Accessible theme-aware Custom Dropdown (smart desktop popover + mobile bottom sheet) */
(function (DBRef) {
  'use strict';

  var activeCloser = null;
  var uidCounter = 0;

  function closeAnyOpen(restoreFocus) {
    if (typeof activeCloser === 'function') {
      var fn = activeCloser;
      activeCloser = null;
      fn(restoreFocus);
    }
  }

  function makeBadge(opt) {
    if (!opt || !opt.badge) return null;
    var cls = 'badge cselect-badge ' + (opt.badgeCls || 'badge-info');
    return DBRef.el('span', { className: cls, text: opt.badge });
  }

  function makeNum(opt) {
    if (!opt || opt.num == null || opt.num === '') return null;
    return DBRef.el('span', { className: 'cselect-num', text: String(opt.num) });
  }

  function createCustomSelect(opts) {
    var options = Array.isArray(opts.options) ? opts.options : [];
    var currentVal = opts.value;
    var uid = ++uidCounter;
    var menuId = 'cselect-menu-' + uid;
    var isOpen = false;
    var activeIdx = 0;
    var menuNode = null;
    var backdropNode = null;
    var listNode = null;
    var releaseTrap = null;

    var selectedOpt = options.find(function (o) { return String(o.value) === String(currentVal); }) || options[0] || { value: '', label: '' };

    var host = DBRef.el('div', { className: 'cselect-host' + (opts.compact ? ' is-compact' : '') });
    var triggerMain = DBRef.el('span', { className: 'cselect-trigger-main' }, [
      makeNum(selectedOpt),
      makeBadge(selectedOpt),
      DBRef.el('span', { className: 'cselect-trigger-text', text: selectedOpt.label || '' })
    ]);

    var trigger = DBRef.el('button', {
      type: 'button',
      id: opts.id || ('cselect-btn-' + uid),
      className: 'cselect-trigger',
      'aria-haspopup': 'listbox',
      'aria-expanded': 'false',
      'aria-controls': menuId,
      'aria-label': opts.ariaLabel || null
    }, [
      triggerMain,
      DBRef.el('span', { className: 'cselect-chevron', 'aria-hidden': 'true' })
    ]);

    function updatePosition() {
      if (!menuNode || !isOpen || menuNode.classList.contains('is-sheet')) return;
      var rect = trigger.getBoundingClientRect();
      var strip = document.getElementById('lesson-strip');
      var topBound = strip ? Math.max(8, strip.getBoundingClientRect().bottom + 8) : 8;
      var bottomBound = window.innerHeight - 12;
      var spaceBelow = bottomBound - (rect.bottom + 6);
      var spaceAbove = (rect.top - 6) - topBound;

      var openUp = spaceBelow < 220 && spaceAbove > spaceBelow;
      var maxAvail = Math.max(150, Math.min(360, openUp ? spaceAbove : spaceBelow));
      var desiredWidth = Math.min(window.innerWidth - 20, Math.max(rect.width, opts.minMenuWidth || 0));

      menuNode.style.width = desiredWidth + 'px';
      menuNode.style.maxHeight = maxAvail + 'px';

      var isRtl = document.documentElement.getAttribute('dir') !== 'ltr';
      var left = isRtl ? (rect.right - desiredWidth) : rect.left;
      left = Math.max(10, Math.min(left, window.innerWidth - desiredWidth - 10));
      menuNode.style.left = left + 'px';

      var actualH = Math.min(maxAvail, menuNode.scrollHeight || maxAvail);
      if (openUp) {
        menuNode.style.top = Math.max(topBound, rect.top - 6 - actualH) + 'px';
      } else {
        menuNode.style.top = Math.min(bottomBound - 120, rect.bottom + 6) + 'px';
      }
    }

    function highlightActive() {
      if (!listNode) return;
      var rows = listNode.querySelectorAll('.cselect-option');
      rows.forEach(function (r, idx) {
        r.classList.toggle('is-active', idx === activeIdx);
      });
      if (rows[activeIdx]) rows[activeIdx].scrollIntoView({ block: 'nearest' });
    }

    function onDocPointerDown(ev) {
      if (!isOpen) return;
      if (trigger.contains(ev.target)) return;
      if (menuNode && menuNode.contains(ev.target)) return;
      if (backdropNode && ev.target !== backdropNode) return;
      close(false);
    }

    function onOuterScroll(ev) {
      if (!isOpen) return;
      if (menuNode && (ev.target === menuNode || menuNode.contains(ev.target))) return;
      if (menuNode && menuNode.classList.contains('is-sheet')) return;
      close(false);
    }

    function onKey(ev) {
      if (!isOpen) return;
      if (ev.code === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        close(true);
        return;
      }
      if (ev.code === 'ArrowDown') {
        ev.preventDefault();
        activeIdx = (activeIdx + 1) % options.length;
        highlightActive();
        return;
      }
      if (ev.code === 'ArrowUp') {
        ev.preventDefault();
        activeIdx = (activeIdx - 1 + options.length) % options.length;
        highlightActive();
        return;
      }
      if (ev.code === 'Home') {
        ev.preventDefault();
        activeIdx = 0;
        highlightActive();
        return;
      }
      if (ev.code === 'End') {
        ev.preventDefault();
        activeIdx = Math.max(0, options.length - 1);
        highlightActive();
        return;
      }
      if (ev.code === 'Enter' || ev.code === 'Space') {
        if (options[activeIdx]) {
          ev.preventDefault();
          choose(options[activeIdx].value);
        }
      }
    }

    function cleanupDom() {
      if (releaseTrap) { releaseTrap(); releaseTrap = null; }
      document.removeEventListener('pointerdown', onDocPointerDown, true);
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('scroll', onOuterScroll, true);
      window.removeEventListener('resize', onResize);
      if (backdropNode && backdropNode.parentNode) backdropNode.parentNode.removeChild(backdropNode);
      else if (menuNode && menuNode.parentNode) menuNode.parentNode.removeChild(menuNode);
      backdropNode = null;
      menuNode = null;
      listNode = null;
    }

    function onResize() {
      if (!isOpen) return;
      if (window.innerWidth <= 600 !== (menuNode && menuNode.classList.contains('is-sheet'))) {
        close(false);
        return;
      }
      updatePosition();
    }

    function close(restoreFocus) {
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute('aria-expanded', 'false');
      if (activeCloser === close) activeCloser = null;
      cleanupDom();
      if (restoreFocus && trigger && trigger.focus) trigger.focus();
    }

    function choose(val) {
      /* Close and clean up locks BEFORE invoking onChange (caller may re-render host!) */
      close(false);
      if (typeof opts.onChange === 'function') opts.onChange(String(val));
    }

    function open() {
      if (isOpen || !options.length) return;
      closeAnyOpen(false);
      isOpen = true;
      activeCloser = close;
      trigger.setAttribute('aria-expanded', 'true');

      activeIdx = Math.max(0, options.findIndex(function (o) { return String(o.value) === String(currentVal); }));
      var useSheet = window.innerWidth <= 600;

      menuNode = DBRef.el('div', {
        id: menuId,
        className: 'cselect-menu' + (useSheet ? ' is-sheet' : ''),
        role: useSheet ? 'dialog' : null,
        'aria-modal': useSheet ? 'true' : null
      });

      if (useSheet) {
        menuNode.appendChild(DBRef.el('div', { className: 'cselect-sheet-head' }, [
          DBRef.el('h3', { className: 'cselect-sheet-title', text: opts.title || DBRef.t('qbSelectTask') }),
          DBRef.el('button', {
            type: 'button', className: 'btn btn-ghost btn-icon', text: '×',
            'aria-label': DBRef.t('closeDialogAria'),
            onClick: function () { close(true); }
          })
        ]));
      }

      listNode = DBRef.el('div', { className: 'cselect-list', role: 'listbox', 'aria-label': opts.title || opts.ariaLabel || '' });
      options.forEach(function (opt, idx) {
        var isSel = String(opt.value) === String(currentVal);
        var labelNode = DBRef.el('span', { className: 'cselect-option-label' });
        if (DBRef.appendBidiText) DBRef.appendBidiText(labelNode, opt.label);
        else labelNode.textContent = opt.label;

        var leadChildren = [makeNum(opt), makeBadge(opt)].filter(Boolean);
        var btn = DBRef.el('button', {
          type: 'button',
          role: 'option',
          'aria-selected': String(isSel),
          className: 'cselect-option' + (isSel ? ' is-selected' : '') + (idx === activeIdx ? ' is-active' : ''),
          onClick: function () { choose(opt.value); },
          onMouseenter: function () { activeIdx = idx; highlightActive(); }
        }, [
          leadChildren.length ? DBRef.el('span', { className: 'cselect-option-lead' }, leadChildren) : DBRef.el('span'),
          labelNode,
          DBRef.el('span', { className: 'cselect-option-check', text: '✓', 'aria-hidden': 'true' })
        ]);
        listNode.appendChild(btn);
      });

      menuNode.appendChild(listNode);

      if (useSheet) {
        backdropNode = DBRef.el('div', { className: 'cselect-backdrop' }, [menuNode]);
        document.body.appendChild(backdropNode);
        if (DBRef.focusTrap) releaseTrap = DBRef.focusTrap(backdropNode);
      } else {
        document.body.appendChild(menuNode);
        updatePosition();
      }

      highlightActive();
      document.addEventListener('pointerdown', onDocPointerDown, true);
      document.addEventListener('keydown', onKey, true);
      window.addEventListener('scroll', onOuterScroll, true);
      window.addEventListener('resize', onResize);
    }

    trigger.addEventListener('click', function () {
      if (isOpen) close(true);
      else open();
    });

    trigger.addEventListener('keydown', function (ev) {
      if (isOpen) return;
      if (ev.code === 'ArrowDown' || ev.code === 'ArrowUp') {
        ev.preventDefault();
        open();
      }
    });

    host.appendChild(trigger);
    return host;
  }

  DBRef.customSelect = createCustomSelect;
  DBRef.closeAllSelects = closeAnyOpen;
})(window.DBRef);
