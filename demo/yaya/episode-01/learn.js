'use strict';
// Depends on the reader's modal/transport controls, never writes the production learning store.
const lesson = (() => {
  let bank, state;
  const day = 86400000,
    days = [1, 3, 7],
    grades = ['认识', '模糊', '不认识'];
  const count = (list, fn) => list.filter(fn).length;
  const done = q => Object.hasOwn(state.first, q.uid);
  const source = id => pages.findIndex(p => p.key === bank.source[id]);
  const summary = qs => `${count(qs, q => state.first[q.uid] === true)} 对 · ${count(qs, done)}/${qs.length} 已做`;
  function queue(uid) {
    if (!state.queue[uid] || state.queue[uid].stage >= 3) state.queue[uid] = { since: Date.now(), stage: 0 };
  }
  function init() {
    bank = exercises.build(quiz, terms, core, pages);
    state = mem.lesson2;
    if (!state) {
      state = mem.lesson2 = { first: {}, queue: {}, cards: {}, fix: {}, viewed: {}, saved: {}, spell: 'pieces' };
      // Map only answers with an identical original question, never a whole word or a new skill.
      const first = Array.isArray(mem.last) ? mem.last : mem.answers;
      quiz.forEach((q, n) => {
        if (typeof first?.[n] !== 'boolean') return;
        const uid = exercises.id(q.word, q.kind);
        state.first[uid] = first[n];
        if (!first[n]) state.queue[uid] = { ...(mem.missed?.[q.word] ?? { since: Date.now(), stage: 0 }) };
      });
      save();
    }
  }
  function looked(key) {
    state.viewed[key] = true;
    save();
  }
  function listen(id) {
    wordAudio.pause();
    wordAudio.src = id + '.mp3';
    wordAudio.play().catch(() => note('词音暂时不可用'));
  }
  function backToStory(id) {
    dismiss();
    jump(source(id));
    note('点「巩固」继续学习，已答题目会保留。');
  }
  function row(label, detail, go) {
    let b = action(label, go);
    b.className = 'option';
    let s = document.createElement('small');
    s.textContent = detail;
    b.append(s);
    article.append(b);
    return b;
  }
  function home() {
    if (blind) leaveBlind();
    const all = bank.groups.flat(),
      seen = Object.keys(state.cards).length,
      total = count(all, done);
    modal('第一话 · 一句话', '本话巩固');
    add('p', `核心词 ${total} / ${all.length} 题　·　语境词 ${seen} / ${bank.context.length} 个`, 'sub');
    const prog = add('progress', '', 'meter');
    prog.max = all.length + bank.context.length;
    prog.value = total + seen;
    const next = bank.groups.findIndex(qs => qs.some(q => !done(q)));
    bank.groups.forEach((qs, i) => {
      const finished = qs.every(done);
      const el = row(
        ['词义辨认', '单词拼写', '固定搭配'][i],
        finished ? summary(qs) : `${count(qs, done)} / 8　${qs.some(done) ? '继续' : '开始'}`,
        () => (finished ? result(i) : round(i))
      );
      if (i === next) el.classList.add('current');
    });
    row('语境词快认', `${seen} / 18　${seen === 18 ? '回顾' : '翻卡'}`, () => cards());
    actions(
      action('学习报告', () => result()),
      action('错项复习', reviews)
    );
    add('p', '可以分几次完成。每答一题自动保存，不影响继续读漫画。', 'sub');
    if (Array.isArray(mem.answers) && mem.answers.length) add('div', '旧版短练的首次作答已按原题保留。', 'sub');
  }
  function round(i) {
    const qs = bank.groups[i],
      q = qs.find(q => !done(q));
    if (!q) return result(i);
    ask(q, `${bank.kinds[i]} · ${count(qs, done) + 1} / 8`, ok => {
      if (done(q)) return;
      state.first[q.uid] = ok;
      if (!ok) queue(q.uid);
      save();
      const end = qs.every(done);
      feedback(q, ok, end ? '本轮结果' : '下一题', () => round(i));
    });
  }
  function ask(q, label, check) {
    modal(label);
    add('p', q.prompt, 'prompt');
    let used = false;
    function answer(v) {
      if (used || !v.trim()) return;
      used = true;
      check(v.trim().toLowerCase() === q.answer.toLowerCase());
    }
    if (q.kind !== '拼写') {
      const shuffled = [...q.options];
      for (let n = shuffled.length - 1; n > 0; n--) {
        let j = Math.floor(Math.random() * (n + 1));
        [shuffled[n], shuffled[j]] = [shuffled[j], shuffled[n]];
      }
      for (let v of shuffled) row(v, '', () => answer(v));
    } else {
      const pieces = state.spell === 'pieces';
      const toggle = action(pieces ? '改用键盘' : '改用拼组', () => {
        state.spell = pieces ? 'input' : 'pieces';
        save();
        ask(q, label, check);
      });
      if (pieces) {
        const word = add('div', '点击下面的字母块', 'assembled'),
          chips = add('div', '', 'chips'),
          chosen = [];
        const submit = action('提交', () => answer(chosen.map(t => t.textContent).join('')), true);
        const undo = action('撤回', () => {
          const t = chosen.pop();
          if (t) t.disabled = false;
          refresh();
        });
        const refresh = () => {
          word.textContent = chosen.map(t => t.textContent).join('') || '点击下面的字母块';
          submit.disabled = chosen.length !== chips.children.length;
          undo.disabled = !chosen.length;
        };
        for (let text of terms[q.word].spelling.tokens) {
          const b = action(text, () => {
            chosen.push(b);
            b.disabled = true;
            refresh();
          });
          chips.append(b);
        }
        refresh();
        actions(toggle, undo, submit);
      } else {
        const form = add('form'),
          input = document.createElement('input');
        Object.assign(input, {
          required: true,
          maxLength: 32,
          autocomplete: 'off',
          spellcheck: false,
          placeholder: '输入英文单词'
        });
        input.autocapitalize = 'none';
        input.setAttribute('aria-label', '拼写');
        form.append(
          input,
          action('提交', () => {}, true)
        );
        form.onsubmit = e => {
          e.preventDefault();
          answer(input.value);
        };
        actions(toggle);
        input.focus();
      }
    }
    actions(action('稍后继续', home));
  }
  function result(i) {
    const group = i === undefined ? bank.groups.flat() : bank.groups[i],
      wrong = group.filter(q => state.first[q.uid] === false),
      pending = wrong.filter(q => !state.fix[q.uid] && state.queue[q.uid]?.stage !== 3);
    modal(i === undefined ? '第一话 · 学习报告' : `第一话 · ${bank.kinds[i]}训练`, summary(group));
    add('div', '首次作答 · 补练不覆盖原成绩，未测不判错。', 'sub');
    if (i === undefined) {
      bank.groups.forEach((qs, j) => row(bank.kinds[j], summary(qs), () => (qs.every(done) ? result(j) : round(j))));
      const gradesText = grades.map(g => g + ' ' + count(Object.values(state.cards), v => v === g)).join(' · ');
      add('h2', '语境词快认　' + Object.keys(state.cards).length + ' / 18');
      add('div', gradesText, 'sub');
      add(
        'p',
        `长句拆解已看 ${Object.keys(state.viewed).length} / ${pages.filter(p => p.hard).length}　·　考场阅读未解锁`,
        'sub'
      );
    }
    if (pending.length) actions(action(`补练 ${pending.length} 个错项`, () => fix(pending, 0, () => result(i)), true));
    const next = bank.groups.findIndex(qs => qs.some(q => !done(q)));
    const btn =
      next >= 0
        ? action('继续' + bank.kinds[next], () => round(next), true)
        : Object.keys(state.cards).length < 18
          ? action('语境词快认', () => cards(), true)
          : action('回到漫画', dismiss, true);
    actions(action('巩固目录', home), btn);
    if (i === undefined) {
      add('h2', '核心词明细');
      add('div', '✓ 答对　× 答错　— 未测　·　点词回看原画', 'sub');
      const list = add('div', '', 'matrix');
      for (const text of ['核心词', ...bank.kinds]) {
        let el = document.createElement('strong');
        el.textContent = text;
        list.append(el);
      }
      for (const id of core) {
        list.append(action(id, () => backToStory(id)));
        for (const k of bank.kinds) {
          let cell = document.createElement('span');
          const value = state.first[exercises.id(id, k)];
          cell.textContent = value === undefined ? '—' : value ? '✓' : '×';
          cell.className = value === undefined ? 'sub' : value ? 'ok' : 'miss';
          list.append(cell);
        }
      }
      actions(action('生词本', saved), action('复习安排', reviews));
    } else
      actions(
        action('学习报告', () => result()),
        action('稍后继续', dismiss)
      );
  }
  function fix(list, n, back) {
    const q = list[n];
    ask(q, `针对性补练 · ${n + 1} / ${list.length}`, ok => {
      state.fix[q.uid] = ok;
      save();
      feedback(q, ok, n === list.length - 1 ? '看结果' : '下一项', () =>
        n + 1 === list.length ? back() : fix(list, n + 1, back)
      );
    });
  }
  function cards(list = bank.context, n = -1, review = null) {
    if (n < 0) n = list.findIndex(id => !state.cards[id]);
    if (n < 0 || n >= list.length) {
      modal('第一话 · 语境词', '快认记录');
      for (const grade of grades) {
        const ids = bank.context.filter(id => state.cards[id] === grade);
        if (ids.length) row(grade, `${ids.length} 个 · 再看`, () => cards(ids, 0));
      }
      actions(
        action('生词本', saved),
        action('学习报告', () => result(), true)
      );
      actions(action('巩固目录', home));
      return;
    }
    const id = list[n],
      t = terms[id];
    modal(review ? '语境词复习' : `语境词快认 · ${n + 1} / ${list.length}`, id);
    add('div', t.ipa, 'sub');
    add('p', t.example, 'en');
    const flip = action(
      '翻面看释义',
      () => {
        flip.parentElement.remove();
        add('h2', t.meaning);
        add('p', t.structure, 'sub');
        actions(
          ...grades.map((grade, j) =>
            action(
              grade,
              () => {
                if (review) {
                  review(grade);
                  return;
                }
                state.cards[id] = grade;
                if (j > 0) queue(id + ':快认');
                if (j === 2) state.saved[id] = true;
                save();
                if (list === bank.context) cards();
                else cards(list, n + 1);
              },
              j === 0
            )
          )
        );
        actions(
          action('听发音', () => listen(id)),
          action('回看原画', () => backToStory(id))
        );
      },
      true
    );
    actions(
      action('听发音', () => listen(id)),
      flip
    );
  }
  function saved() {
    modal('第一话 · 语境词', '我的生词本');
    const ids = Object.keys(state.saved);
    if (!ids.length) add('p', '翻卡选「不认识」的词会保存在这里。');
    for (let id of ids) row(id, terms[id].meaning, () => cards([id], 0));
    actions(action('巩固目录', home));
  }
  function feedback(q, ok, label, go) {
    modal(ok ? '答对了' : '这次没答对', q.answer);
    add('p', q.why);
    actions(
      action('回看原画', () => backToStory(q.word)),
      action(label, go, true)
    );
  }
  function reviews() {
    modal('第一话 · 第 1、3、7 天', '错项复习');
    const queue = Object.entries(state.queue);
    if (!queue.length) add('p', '暂时没有需要复习的词。');
    const due = r => (r.stage >= 3 ? Infinity : Math.max(r.since + days[r.stage] * day, r.retry || 0));
    for (const [uid, r] of queue.sort((a, b) => due(a[1]) - due(b[1]))) {
      let [id, kind] = uid.split(':');
      let when = due(r),
        ready = Date.now() >= when;
      let title =
        kind === '拼写' || kind === '快认'
          ? kind + ' · ' + (queue.findIndex(x => x[0] === uid) + 1)
          : id + ' · ' + kind;
      let el = row(
        title,
        r.stage === 3
          ? '已完成'
          : ready
            ? '现在复习'
            : new Date(when).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric' }) + ' · 预习',
        () => {
          const finish = ok => {
            if (ready) {
              if (ok) {
                r.stage++;
                r.retry = 0;
                state.fix[uid] = true;
              } else {
                r.retry = Date.now() + day;
                state.fix[uid] = false;
              }
              save();
            }
          };
          if (kind === '快认')
            return cards([id], 0, grade => {
              if (ready) {
                state.cards[id] = grade;
                if (grade === '不认识') state.saved[id] = true;
              }
              finish(grade === '认识');
              reviews();
            });
          let q = bank.deck[uid];
          if (kind === '词义') {
            let t = terms[id].review[r.stage];
            q = { ...q, prompt: t.prompt, answer: t.answer, options: t.options, why: t.explain };
          }
          ask(q, ready ? '第 ' + days[r.stage] + ' 天 · ' + kind : '预习 · 不改变复习时间', ok => {
            finish(ok);
            feedback(q, ok, '返回复习', reviews);
          });
        }
      );
      el.disabled = r.stage === 3;
    }
    actions(action('生词本', saved), action('巩固目录', home));
  }
  return { init, home, reviews, looked };
})();
