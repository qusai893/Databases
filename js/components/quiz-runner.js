/* Interactive Quiz Runner: incremental card updates, per-question retry, balanced comprehensive & SQL lab link */
(function (DBRef) {
  'use strict';

  var filters = { lec: 'all', level: 'all', type: 'all' };
  var state = {};
  var mounted = false;

  function loadState() {
    state = DBRef.storage.getJSON(DBRef.storage.KEYS.QUIZ, {}) || {};
  }

  function saveState() {
    DBRef.storage.setJSON(DBRef.storage.KEYS.QUIZ, state);
  }

  function typeLabel(type) {
    var map = { mcq: 'typeMcq', tf: 'typeTf', fill: 'typeFill', classic: 'typeClassic', analysis: 'typeAnalysis', sql: 'typeSql' };
    return DBRef.t(map[type] || 'typeMcq');
  }

  function levelLabel(lvl) {
    var map = { easy: 'levelEasy', medium: 'levelMedium', hard: 'levelHard' };
    return DBRef.t(map[lvl] || 'levelEasy');
  }

  function canonicalRows(rows, checkOrder) {
    var mapped = rows.map(function (r) {
      return r.map(function (v) {
        if (v == null) return '__NULL__';
        if (typeof v === 'number') return 'N:' + Math.round(v * 100) / 100;
        return 'S:' + String(v).toLowerCase().trim();
      }).join('|');
    });
    if (!checkOrder) mapped.sort();
    return mapped.join('\n');
  }

  function gradeSql(q, studentSql) {
    var stu = DBRef.sql.run(studentSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
    if (!stu.ok) return { correct: false, msg: stu.message + (stu.suggestion ? ' — ' + stu.suggestion : '') };
    var ref = DBRef.sql.run(q.expectedSql, { db: DBRef.db.makeSeedClone(), readOnly: true });
    if (!ref.ok) return { correct: false, msg: ref.message };
    var ok = canonicalRows(stu.rows, q.checkOrder) === canonicalRows(ref.rows, q.checkOrder);
    if (ok) return { correct: true, msg: DBRef.t('correctLabel') + ' — ' + q.explanation };
    var diffMsg = (stu.rows.length !== ref.rows.length)
      ? DBRef.t('sqlRowsDiff', { s: stu.rows.length, r: ref.rows.length })
      : DBRef.t('sqlValuesDiff');
    return { correct: false, msg: DBRef.t('wrongLabel') + ': ' + diffMsg + '. ' + q.explanation };
  }

  function buildComprehensiveSet(all) {
    var byLec = {};
    all.forEach(function (q) {
      if (!byLec[q.lec]) byLec[q.lec] = [];
      byLec[q.lec].push(q);
    });
    var picked = [];
    Object.keys(byLec).sort().forEach(function (lecId) {
      var arr = byLec[lecId].slice();
      /* Deterministic interleaved pick across difficulty levels */
      var order = { easy: 0, medium: 1, hard: 2 };
      arr.sort(function (a, b) { return (order[a.level] || 0) - (order[b.level] || 0); });
      var quota = Math.min(3, arr.length);
      for (var i = 0; i < quota; i++) picked.push(arr[Math.floor(i * arr.length / quota)]);
    });
    /* Light deterministic shuffle so exams feel varied across lectures */
    var seed = 1337;
    for (var j = picked.length - 1; j > 0; j--) {
      seed = (seed * 16807) % 2147483647;
      var k = seed % (j + 1);
      var tmp = picked[j]; picked[j] = picked[k]; picked[k] = tmp;
    }
    return picked;
  }

  function filteredList() {
    var base = filters.lec === 'comprehensive'
      ? buildComprehensiveSet(DBRef.quizQuestions)
      : DBRef.quizQuestions;
    return base.filter(function (q) {
      var lecOk = filters.lec === 'all' || filters.lec === 'comprehensive' || q.lec === filters.lec;
      var lvlOk = filters.level === 'all' || q.level === filters.level;
      var typOk = filters.type === 'all' || q.type === filters.type;
      return lecOk && lvlOk && typOk;
    });
  }

  function renderStatsInto(list, host) {
    host.innerHTML = '';
    var answered = 0;
    var right = 0;
    list.forEach(function (q) {
      var rec = state[q.id];
      if (rec && typeof rec.correct === 'boolean') { answered++; if (rec.correct) right++; }
    });
    var acc = answered ? Math.round((right / answered) * 100) : 0;
    var fill = DBRef.el('div', { className: 'meter-fill' });
    fill.style.width = acc + '%';
    host.appendChild(DBRef.el('div', { className: 'quiz-stats' }, [
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statTotal') }), DBRef.el('div', { className: 'stat-value', text: String(list.length) })]),
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statAnswered') }), DBRef.el('div', { className: 'stat-value', text: String(answered) })]),
      DBRef.el('div', { className: 'stat-card' }, [DBRef.el('div', { className: 'stat-label', text: DBRef.t('statCorrect') }), DBRef.el('div', { className: 'stat-value', text: String(right) })]),
      DBRef.el('div', { className: 'stat-card' }, [
        DBRef.el('div', { className: 'stat-label', text: DBRef.t('statAccuracy') }),
        DBRef.el('div', { className: 'stat-value', text: acc + '%' }),
        DBRef.el('div', { className: 'meter-rail' }, [fill])
      ])
    ]));
  }

  function updateSingleCard(q, listRef) {
    var oldCard = document.getElementById('q-card-' + q.id);
    if (oldCard && oldCard.parentNode) {
      var nextCard = renderQuestionCard(q, listRef);
      oldCard.parentNode.replaceChild(nextCard, oldCard);
    }
    var statsHost = document.getElementById('quiz-stats-host');
    if (statsHost) renderStatsInto(listRef, statsHost);
  }

  function renderQuestionCard(q, listRef) {
    var rec = state[q.id] || {};
    var cardCls = 'q-card' + (rec.correct === true ? ' q-card-ok' : (rec.correct === false ? ' q-card-bad' : ''));
    var card = DBRef.el('article', { id: 'q-card-' + q.id, className: cardCls });

    var metaRow = DBRef.el('div', { className: 'q-meta' }, [
      DBRef.el('span', { className: 'badge badge-source', text: q.topic }),
      DBRef.el('span', { className: 'badge badge-info', text: typeLabel(q.type) }),
      DBRef.el('span', { className: 'badge ' + (q.level === 'hard' ? 'badge-correction' : (q.level === 'medium' ? 'badge-extra' : 'badge-success')), text: levelLabel(q.level) })
    ]);
    if (rec.answered) {
      metaRow.appendChild(DBRef.el('button', {
        type: 'button', className: 'btn btn-ghost btn-sm q-retry-btn', text: DBRef.t('retryQuestion'),
        onClick: function () { delete state[q.id]; saveState(); updateSingleCard(q, listRef); }
      }));
    }
    card.appendChild(metaRow);

    var stemEl = DBRef.el('div', { className: 'q-stem' });
    if (DBRef.appendBidiText) DBRef.appendBidiText(stemEl, q.stem);
    else stemEl.textContent = q.stem;
    card.appendChild(stemEl);

    if (q.type === 'mcq' || q.type === 'analysis') {
      var opts = DBRef.el('div', { className: 'q-options' });
      var letters = [DBRef.t('letterA'), DBRef.t('letterB'), DBRef.t('letterC'), DBRef.t('letterD')];
      q.options.forEach(function (optText, idx) {
        var cls = 'q-option';
        if (rec.answered) {
          if (idx === q.answer) cls += ' is-correct';
          else if (idx === rec.value) cls += ' is-wrong';
        }
        opts.appendChild(DBRef.el('button', {
          type: 'button', className: cls, disabled: Boolean(rec.answered),
          onClick: function () {
            state[q.id] = { answered: true, value: idx, correct: idx === q.answer };
            saveState(); updateSingleCard(q, listRef);
          }
        }, [
          DBRef.el('span', { className: 'q-option-mark', text: (letters[idx] || String(idx + 1)) + '.' }),
          DBRef.el('span', { text: optText })
        ]));
      });
      card.appendChild(opts);
    } else if (q.type === 'tf') {
      var tfOpts = DBRef.el('div', { className: 'q-options' });
      [{ val: true, key: 'trueLabel' }, { val: false, key: 'falseLabel' }].forEach(function (pair) {
        var cls = 'q-option';
        if (rec.answered) {
          if (pair.val === q.answer) cls += ' is-correct';
          else if (pair.val === rec.value) cls += ' is-wrong';
        }
        tfOpts.appendChild(DBRef.el('button', {
          type: 'button', className: cls, disabled: Boolean(rec.answered), text: DBRef.t(pair.key),
          onClick: function () {
            state[q.id] = { answered: true, value: pair.val, correct: pair.val === q.answer };
            saveState(); updateSingleCard(q, listRef);
          }
        }));
      });
      card.appendChild(tfOpts);
    } else if (q.type === 'fill') {
      var inp = DBRef.el('input', { type: 'text', className: 'text-input q-fill-input', value: rec.value || '', placeholder: DBRef.t('fillPlaceholder') });
      card.appendChild(inp);
      card.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('checkAnswer'),
          onClick: function () {
            var norm = DBRef.normalizeArabic(inp.value);
            if (!norm) { DBRef.showToast(DBRef.t('enterAnswerWarn'), 'warning'); return; }
            var ok = (q.accepted || []).some(function (a) { return DBRef.normalizeArabic(a) === norm; });
            state[q.id] = { answered: true, value: inp.value, correct: ok };
            saveState(); updateSingleCard(q, listRef);
          }
        })
      ]));
    } else if (q.type === 'classic') {
      var ta = DBRef.el('textarea', { className: 'q-textarea', placeholder: DBRef.t('classicPlaceholder') });
      ta.value = rec.value || '';
      card.appendChild(ta);
      var cActs = DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('revealModel'),
          onClick: function () { state[q.id] = Object.assign({}, rec, { value: ta.value, revealed: true }); saveState(); updateSingleCard(q, listRef); }
        })
      ]);
      if (rec.revealed) {
        cActs.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('selfRight'),
          onClick: function () { state[q.id] = { answered: true, revealed: true, value: ta.value, correct: true }; saveState(); updateSingleCard(q, listRef); }
        }));
        cActs.appendChild(DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('selfWrong'),
          onClick: function () { state[q.id] = { answered: true, revealed: true, value: ta.value, correct: false }; saveState(); updateSingleCard(q, listRef); }
        }));
      }
      card.appendChild(cActs);
      if (rec.revealed) card.appendChild(DBRef.el('div', { className: 'q-feedback', text: q.modelAnswer }));
    } else if (q.type === 'sql') {
      var sq = DBRef.el('textarea', { className: 'q-sql-input', placeholder: DBRef.t('sqlAnswerPlaceholder') });
      sq.value = rec.value || '';
      card.appendChild(sq);
      card.appendChild(DBRef.el('div', { className: 'q-actions' }, [
        DBRef.el('button', {
          type: 'button', className: 'btn btn-primary btn-sm', text: DBRef.t('runQuizSql'),
          onClick: function () {
            if (!sq.value.trim()) { DBRef.showToast(DBRef.t('enterAnswerWarn'), 'warning'); return; }
            var graded = gradeSql(q, sq.value);
            state[q.id] = { answered: true, value: sq.value, correct: graded.correct, msg: graded.msg };
            saveState(); updateSingleCard(q, listRef);
          }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('revealModel'),
          onClick: function () { state[q.id] = Object.assign({}, rec, { value: sq.value, revealed: true }); saveState(); updateSingleCard(q, listRef); }
        }),
        DBRef.el('button', {
          type: 'button', className: 'btn btn-sm', text: DBRef.t('tryInLab'),
          onClick: function () { if (DBRef.nav && DBRef.nav.openLab) DBRef.nav.openLab(sq.value.trim() || q.expectedSql, 'editor'); }
        })
      ]));
      if (rec.revealed) {
        var modelCard = DBRef.el('div', { className: 'code-card' }, [
          DBRef.el('div', { className: 'code-card-head' }, [
            DBRef.el('span', { className: 'code-card-label', text: DBRef.t('sqlModelTitle') }),
            DBRef.el('div', { className: 'code-card-actions' }, [
              DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('copyCode'), onClick: function () { DBRef.copyText(q.expectedSql); } }),
              DBRef.el('button', { type: 'button', className: 'btn btn-sm', text: DBRef.t('downloadSql'), onClick: function () { DBRef.downloadSql(q.expectedSql, 'quiz-' + q.id); } })
            ])
          ])
        ]);
        var pre = DBRef.el('pre', { className: 'sql-model-pre' });
        var codeEl = DBRef.el('code');
        codeEl.innerHTML = DBRef.sql && DBRef.sql.highlight ? DBRef.sql.highlight(q.expectedSql) : DBRef.escapeHtml(q.expectedSql);
        pre.appendChild(codeEl);
        modelCard.appendChild(pre);
        card.appendChild(modelCard);
      }
    }

    if (rec.answered && typeof rec.correct === 'boolean' && q.type !== 'classic') {
      var icon = rec.correct ? '✓ ' : '✗ ';
      var txt = q.type === 'sql' ? (rec.msg || q.explanation) : ((rec.correct ? DBRef.t('correctLabel') : DBRef.t('wrongLabel')) + ' — ' + q.explanation);
      card.appendChild(DBRef.el('div', { className: 'q-feedback ' + (rec.correct ? 'q-feedback-ok' : 'q-feedback-bad'), text: icon + txt }));
    }

    return card;
  }

  function render(focusQuestionId) {
    var root = document.getElementById('quiz-root');
    if (!root) return;
    root.innerHTML = '';

    root.appendChild(DBRef.el('div', { className: 'quiz-header' }, [
      DBRef.el('div', null, [
        DBRef.el('h1', { text: DBRef.t('quizTitle') }),
        DBRef.el('p', { className: 'dialog-desc', text: DBRef.t('quizSubtitle') })
      ]),
      DBRef.el('button', {
        type: 'button', className: 'btn btn-sm', text: DBRef.t('retryQuiz'),
        onClick: function () {
          DBRef.confirmDialog(DBRef.t('retryQuizConfirm'), DBRef.t('retryQuiz'), {
            op: DBRef.t('opReset'), target: DBRef.t('navQuiz'), scope: DBRef.t('statAnswered')
          }).then(function (ok) {
            if (!ok) return;
            resetAll();
            DBRef.showToast(DBRef.t('retryDone'), 'info');
          });
        }
      })
    ]));

    function makeSelect(labelKey, val, options, onChange) {
      var id = 'qf-' + labelKey;
      var ctrl = DBRef.customSelect
        ? DBRef.customSelect({
            id: id,
            title: DBRef.t(labelKey),
            ariaLabel: DBRef.t(labelKey),
            compact: true,
            value: val,
            options: options.map(function (o) { return { value: o.v, label: o.t }; }),
            onChange: onChange
          })
        : (function () {
            var sel = DBRef.el('select', { id: id, className: 'filter-select', onChange: function () { onChange(sel.value); } });
            options.forEach(function (o) {
              var opt = DBRef.el('option', { value: o.v, text: o.t });
              if (o.v === val) opt.selected = true;
              sel.appendChild(opt);
            });
            return sel;
          })();
      return DBRef.el('div', { className: 'filter-field' }, [DBRef.el('label', { for: id, text: DBRef.t(labelKey) }), ctrl]);
    }

    var lecOpts = [{ v: 'all', t: DBRef.t('filterAll') }, { v: 'comprehensive', t: DBRef.t('filterComprehensive') }];
    DBRef.lectures.forEach(function (l) { lecOpts.push({ v: l.id, t: l.shortTitle }); });

    root.appendChild(DBRef.el('div', { className: 'quiz-filters' }, [
      makeSelect('filterLecture', filters.lec, lecOpts, function (v) { filters.lec = v; render(); }),
      makeSelect('filterLevel', filters.level, [
        { v: 'all', t: DBRef.t('filterAll') }, { v: 'easy', t: DBRef.t('levelEasy') },
        { v: 'medium', t: DBRef.t('levelMedium') }, { v: 'hard', t: DBRef.t('levelHard') }
      ], function (v) { filters.level = v; render(); }),
      makeSelect('filterType', filters.type, [
        { v: 'all', t: DBRef.t('filterAll') }, { v: 'mcq', t: DBRef.t('typeMcq') }, { v: 'tf', t: DBRef.t('typeTf') },
        { v: 'fill', t: DBRef.t('typeFill') }, { v: 'classic', t: DBRef.t('typeClassic') },
        { v: 'analysis', t: DBRef.t('typeAnalysis') }, { v: 'sql', t: DBRef.t('typeSql') }
      ], function (v) { filters.type = v; render(); })
    ]));

    if (filters.lec === 'comprehensive') {
      root.appendChild(DBRef.el('div', { className: 'callout callout-info' }, [
        DBRef.el('p', { text: 'ℹ ' + DBRef.t('comprehensiveNote') })
      ]));
    }

    var list = filteredList();
    var statsHost = DBRef.el('div', { id: 'quiz-stats-host' });
    renderStatsInto(list, statsHost);
    root.appendChild(statsHost);

    if (!list.length) {
      root.appendChild(DBRef.el('div', { className: 'state-box', text: DBRef.t('noQuestionsMatch') }));
      return;
    }
    list.forEach(function (q) { root.appendChild(renderQuestionCard(q, list)); });

    if (focusQuestionId) {
      setTimeout(function () {
        var el = document.getElementById('q-card-' + focusQuestionId);
        if (!el) return;
        el.classList.add('is-search-target');
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { el.classList.remove('is-search-target'); }, 2200);
      }, 60);
    }
  }

  function resetAll() { state = {}; saveState(); render(); }

  function mount(lecFilter, focusQuestionId) {
    if (!mounted) { loadState(); mounted = true; }
    if (lecFilter) filters.lec = lecFilter;
    render(focusQuestionId);
  }

  DBRef.quizRunner = { mount: mount, render: render, resetAll: resetAll, canonicalRows: canonicalRows };
})(window.DBRef);
