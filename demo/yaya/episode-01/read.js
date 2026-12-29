'use strict';
const $ = id => document.getElementById(id),
  rail = $('rail'),
  strip = $('strip'),
  sheet = $('sheet'),
  article = sheet.querySelector('article');
const store = 'manya.e01.immersive.7a067f.v1',
  audio = new Audio(),
  effect = new Audio(),
  wordAudio = new Audio(),
  nextAudio = new Audio();
const names = ['秋夜', '王宫', '来客', '字条', '金匠'],
  starts = [0, 6, 15, 20, 24],
  sounds = {
    'S1-04': ['snap', 335, 1],

    'S4-01': ['lid', 235, 0.69],
    'S5-10': ['door', 385, 0.62]
  };
let mem = {};
try {
  mem = JSON.parse(localStorage.getItem(store) || '{}') || {};
} catch {}
let pages,
  terms,
  quiz,
  core,
  i = 0,
  blind = false,
  fx = mem.fx !== false,
  playing = false,
  phase = 'idle',
  seq = 0,
  timer = 0,
  raf = 0,
  scrollTimer = 0,
  manual = false,
  loaded = -1,
  solo = false,
  peek = false,
  touch = false;
const shown = [],
  frames = [],
  nodes = [],
  historyLog = [];
const log = kind => {
  historyLog.push([pages[i].key, kind, performance.now()]);
  if (historyLog.length > 600) historyLog.shift();
};
const note = t => ($('note').textContent = t),
  save = () => {
    try {
      localStorage.setItem(store, JSON.stringify(mem));
    } catch {
      note('无法保存进度，本次仍可继续。');
    }
  };
const scene = () => Number(pages[i].key[1]) - 1,
  target = n => Math.min(frames[n].offsetTop - strip.offsetTop, Math.max(0, rail.scrollHeight - rail.clientHeight));
function remember() {
  if (!blind) {
    mem.index = i;
    save();
  }
}
function ui() {
  let p = pages[i];
  $('prog').value = i + 1;
  $('loc').textContent = `${names[scene()]}　${i + 1} / 35${blind ? ' · 盲听' : ''}`;
  $('mode').textContent = blind ? '跳过盲听' : '看图盲听';
  $('mode').setAttribute('aria-pressed', String(blind));
  $('fx').textContent = fx ? '音效开' : '音效关';
  $('fx').setAttribute('aria-pressed', String(fx));
  $('play').textContent = playing
    ? '暂停'
    : phase === 'end'
      ? '读完了'
      : phase === 'idle' && i === 0 && !blind
        ? '开始听读'
        : '继续播放';
  $('peek').hidden = !blind;
  $('peek').textContent = peek ? '收起' : '看这句';
  $('syntax').hidden = blind || !p.hard || shown[i] !== p.parts.length;
  $('back').disabled = i === 0;
  $('next').textContent = i === 34 ? '读完' : '下一屏';
}
function positioned(el, [x, y, w, h]) {
  el.style.cssText = `left:${x / 10.8}%;top:${y / 24}%;width:${w / 10.8}%;height:${h / 24}%`;
  return el;
}
function hot(n, box, cls, name, click) {
  let b = positioned(document.createElement('button'), box);
  b.className = cls;
  b.setAttribute('aria-label', name);
  b.onclick = click;
  frames[n].append(b);
  return b;
}
function refresh(n) {
  const p = pages[n];
  nodes[n].forEach(({ img, buttons }, a) => {
    const visible = a < shown[n] && (!blind || (peek && i === n && a === shown[n] - 1));
    img.hidden = !visible;
    buttons.forEach(b => (b.hidden = blind || !visible));
  });
}
function show(n, num) {
  if (shown[n] === num) return;
  shown[n] = num;
  refresh(n);
  if (i === n) ui();
}
function switchBlind(value) {
  blind = value;
  peek = false;
  frames.forEach((f, n) => refresh(n));
  ui();
}
function make(p, n) {
  let f = document.createElement('div');
  f.className = 'frame';
  frames.push(f);
  strip.append(f);
  let base = document.createElement('img');
  base.alt = '第 ' + (n + 1) + ' 屏';
  base.decoding = 'async';
  base.loading = n < 3 ? 'eager' : 'lazy';
  base.src = p.base;
  f.append(base);
  nodes[n] = [];
  shown[n] = 0;
  function fail(img) {
    let btn = document.createElement('button');
    btn.className = 'imageError';
    btn.textContent = '画面未载入 · 重试';
    btn.onclick = () => {
      btn.remove();
      img.src = img.src.split('?')[0] + '?r=' + Date.now();
    };
    f.append(btn);
    if (i === n) {
      halt();
      note('网络不稳，点画面重试。');
    }
  }
  base.onerror = () => fail(base);
  p.parts.forEach((b, a) => {
    let img = positioned(document.createElement('img'), b.layer.box);
    img.alt = '';
    img.className = 'layer';
    img.onerror = () => fail(img);
    img.src = b.layer.src;
    img.hidden = true;
    f.append(img);
    let buttons = [hot(n, b.box, 'hit', b.en, () => translation(n, a))];
    for (let w of b.words || []) {
      const [x, y, width, height] = w.box;
      let t = hot(n, [b.box[0] + x, b.box[1] + y, width, height], 'term', w.id, () => word(n, w.id));
      t.dataset.word = w.id;
      t.classList.add(core.includes(w.id) ? 'core' : 'context');
      buttons.push(t);
    }
    nodes[n].push({ img, buttons });
  });
  refresh(n);
}
function halt() {
  clearTranslation();
  seq++;
  effect.onended = effect.onerror = null;
  clearTimeout(timer);
  clearTimeout(scrollTimer);
  cancelAnimationFrame(raf);
  playing = false;
  audio.onended = null;
  audio.onerror = null;
  audio.pause();
  effect.pause();
  wordAudio.pause();
  if (phase !== 'end' && phase !== 'idle') phase = 'paused';
  if (pages) ui();
}
function takeover() {
  if (!pages || sheet.open) return;
  halt();
  manual = true;
  note('已暂停 · 选好画面后点继续播放。');
}
function findPage() {
  if (!manual) return;
  let n = Math.max(
    0,
    Math.min(
      34,
      Math.floor(
        (rail.scrollTop + Math.min(rail.clientHeight * 0.46, frames[0].clientHeight * 0.5)) / frames[0].clientHeight
      )
    )
  );
  if (n !== i) {
    let old = i;
    i = n;
    peek = false;
    refresh(old);
    if (phase === 'end') phase = 'paused';
    remember();
    ui();
  }
  if (!blind) {
    show(i, pages[i].parts.length);
    if (i < 34 && target(i + 1) < rail.scrollTop + rail.clientHeight) show(i + 1, pages[i + 1].parts.length);
  }
}
rail.addEventListener(
  'pointerdown',
  () => {
    touch = true;
    if (playing) takeover();
  },
  { passive: true }
);
window.addEventListener('pointerup', () => (touch = false), { passive: true });
rail.addEventListener(
  'touchmove',
  () => {
    if (!manual) takeover();
  },
  { passive: true }
);
rail.addEventListener('wheel', takeover, { passive: true });
rail.addEventListener(
  'scroll',
  () => {
    if (!manual && touch && !playing) takeover();
    if (manual) {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(findPage, 80);
    }
  },
  { passive: true }
);
rail.addEventListener('keydown', e => {
  if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End'].includes(e.key)) takeover();
});
function jump(n, open = true) {
  halt();
  manual = false;
  let last = i;
  i = Math.max(0, Math.min(34, n));
  phase = 'paused';
  loaded = -1;
  peek = false;
  refresh(last);
  rail.scrollTop = target(i);
  if (open && !blind) show(i, pages[i].parts.length);
  remember();
  ui();
}
function draw() {
  const parts = pages[i].parts;
  let a = parts.filter(b => audio.currentTime >= b.cue).length;
  show(i, a);
}
function speak(token, resume) {
  if (token !== seq) return;
  const p = pages[i];
  phase = 'voice';
  if (!resume) {
    audio.src = p.audio;
    loaded = i;
  }
  const error = () => {
    if (token !== seq) return;
    halt();
    loaded = -1;
    if (!blind) show(i, p.parts.length);
    note('人声未载入 · 可重听，或手动翻阅。');
  };
  audio.onerror = error;
  audio.onended = () => {
    if (token !== seq) return;
    log('end');
    cancelAnimationFrame(raf);
    show(i, p.parts.length);
    loaded = -1;
    peek = false;
    refresh(i);
    const advance = () => {
      if (token !== seq) return;
      if (solo) {
        halt();
        note('已重听这一屏。');
        return;
      }
      if (i === 34) {
        phase = 'end';
        halt();
        finish();
        return;
      }
      phase = 'hold';
      timer = setTimeout(() => {
        if (token !== seq) return;
        i++;
        peek = false;
        show(i, 0);
        refresh(i);
        ui();
        glide(token, false);
      }, 220);
    };
    if (fx && p.key === 'S3-01') playKnock(token, advance);
    else advance();
  };
  audio
    .play()
    .then(() => {
      if (token !== seq) return;
      log('play');
      const tick = () => {
        if (token !== seq || phase !== 'voice') return;
        draw();
        raf = requestAnimationFrame(tick);
      };
      tick();
      if (i < 34) {
        nextAudio.preload = 'auto';
        nextAudio.src = pages[i + 1].audio;
        frames[i + 1].firstChild.loading = 'eager';
      }
    })
    .catch(error);
}
function playKnock(token, advance) {
  phase = 'knock';
  const done = () => {
    if (token !== seq || phase !== 'knock') return;
    clearTimeout(timer);
    effect.onended = effect.onerror = null;
    effect.pause();
    log('knock-end');
    advance();
  };
  effect.src = 'knock.mp3';
  effect.volume = 0.74;
  effect.onended = effect.onerror = done;
  timer = setTimeout(done, 2400);
  log('fx');
  effect.play().catch(done);
}
function landed(token, resume) {
  if (token !== seq) return;
  let img = frames[i].firstChild;
  if (!img.complete || !img.naturalWidth) {
    phase = 'loading';
    img.loading = 'eager';
    img
      .decode()
      .then(() => {
        if (img.naturalWidth) landed(token, resume);
      })
      .catch(() => {
        if (token === seq) {
          halt();
          note('画面未就绪，请点画面重试。');
        }
      });
    return;
  }
  remember();
  log('land');
  let cue = sounds[pages[i].key];
  if (fx && cue && !resume) {
    phase = 'fx';
    effect.src = cue[0] + '.mp3';
    effect.volume = cue[2];
    log('fx');
    effect.play().catch(() => {});
    timer = setTimeout(() => speak(token, false), cue[1]);
  } else speak(token, resume);
}
function glide(token, resume) {
  phase = 'slide';
  let start = performance.now();
  if (Math.abs(target(i) - rail.scrollTop) > 2) log('slide');
  const step = () => {
    if (token !== seq) return;
    let dy = target(i) - rail.scrollTop;
    if (
      Math.abs(dy) <= 2 ||
      performance.now() - start > 5000 ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      rail.scrollTop = target(i);
      raf = requestAnimationFrame(() => landed(token, resume));
      return;
    }
    rail.scrollTop += Math.sign(dy) * Math.max(1, Math.round(Math.abs(dy) * (Math.abs(dy) > 800 ? 0.2 : 0.12)));
    timer = setTimeout(step, 50);
  };
  step();
}
function begin(replay = false) {
  findPage();
  manual = false;
  halt();
  let resume = !replay && loaded === i && !audio.ended && audio.currentTime > 0;
  playing = true;
  solo = replay;
  peek = false;
  if (!resume) show(i, 0);
  for (let n = i + 1; n < pages.length; n++) show(n, 0);
  refresh(i);
  phase = 'slide';
  ui();
  note(blind ? '只看画面听声音 · 看这句可临时显示英文。' : '点气泡看中文，点标记词查词。手动滑动会暂停。');
  glide(seq, resume);
}
function action(label, fn, primary = false) {
  let b = document.createElement('button');
  b.textContent = label;
  b.className = primary ? 'primary' : '';
  b.onclick = fn;
  return b;
}
function modal(label, heading) {
  halt();
  article.replaceChildren();
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  add('small', label);
  if (heading) add('h1', heading);
}
function add(tag, t = '', cls = '') {
  let el = document.createElement(tag);
  el.className = cls;
  el.textContent = t;
  article.append(el);
  return el;
}
function actions(...items) {
  add('div', '', 'actions').append(...items);
}
function dismiss() {
  sheet.close();
  wordAudio.pause();
}
function continueBtn() {
  return action(
    '继续听读',
    () => {
      dismiss();
      begin();
    },
    true
  );
}
function focusPage(n) {
  if (n !== i) jump(n, false);
  manual = false;
}
let translated = null;
function clearTranslation() {
  if (!translated) return;
  translated.removeAttribute('aria-describedby');
  $('bubbleZh')?.remove();
  translated = null;
}
function translation(n, a) {
  if (blind) return;
  const hit = nodes[n][a].buttons[0];
  const closing = translated === hit;
  halt();
  if (closing) return;
  manual = false;
  if (i !== n) {
    i = n;
    loaded = -1;
    phase = 'paused';
    remember();
    ui();
  }
  translated = hit;
  const tip = document.createElement('div');
  tip.id = 'bubbleZh';
  tip.setAttribute('role', 'status');
  tip.textContent = pages[n].parts[a].zh;
  frames[n].append(tip);
  hit.setAttribute('aria-describedby', tip.id);
  const center = hit.offsetLeft + hit.offsetWidth / 2;
  const left = Math.max(8, Math.min(center - tip.offsetWidth / 2, frames[n].clientWidth - tip.offsetWidth - 8));
  let top = hit.offsetTop + hit.offsetHeight + 5;
  // Keep the next visible bubble clickable when two are stacked tightly.
  for (const {
    buttons: [other]
  } of nodes[n]) {
    if (other.hidden || other === hit || other.offsetTop < hit.offsetTop) continue;
    if (
      left < other.offsetLeft + other.offsetWidth &&
      left + tip.offsetWidth > other.offsetLeft &&
      top < other.offsetTop + other.offsetHeight &&
      top + tip.offsetHeight > other.offsetTop
    ) {
      top = other.offsetTop + other.offsetHeight + 5;
    }
  }
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
  const overflow = tip.getBoundingClientRect().bottom - rail.getBoundingClientRect().bottom;
  if (overflow > 0) rail.scrollTop += overflow + 6;
}
rail.addEventListener('click', e => {
  if (!e.target.closest('.hit')) clearTranslation();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') clearTranslation();
});
function word(n, id) {
  if (blind) return;
  focusPage(n);
  let t = terms[id];
  modal((core.includes(id) ? '核心词' : '语境词') + ' · ' + t.ipa, t.word);
  add('h2', t.meaning);
  add('p', t.structure);
  add('p', t.example, 'en');
  actions(
    action('听发音', () => {
      wordAudio.src = id + '.mp3';
      wordAudio.play().catch(() => note('发音不可用'));
    }),
    continueBtn()
  );
}
function dissect() {
  if (blind || !pages[i].hard) return;
  lesson.looked(pages[i].key);
  let h = pages[i].hard;
  modal('长句拆解 · ' + pages[i].speaker);
  for (const clause of h.clauses) {
    add('div', clause.text, 'en');
    add('div', clause.role, 'sub');
  }
  add('p', h.note);
  actions(continueBtn());
}
function startBlind() {
  dismiss();
  switchBlind(true);
  jump(0, false);
  begin();
}
function leaveBlind() {
  let n = mem.index ?? 0;
  switchBlind(false);
  jump(n, true);
  note('已返回听读进度，跳过盲听不影响成绩。');
}
function finish() {
  if (!blind) {
    mem.read = true;
    save();
  }
  modal('第一话 · 一句话', blind ? '盲听到这里' : '他为什么没问？');
  add('p', blind ? '听不清的地方可以回到原画，再听一遍。' : '他只求珠宝别落到旁人手里。下一话，去金匠巷看看。');
  if (!blind) {
    add('div', '第二遍可只看图听声音。跳过不影响进度。', 'sub');
    actions(action('看图盲听', startBlind), action('本话巩固', lesson.home, true));
  } else
    actions(
      action('回到听读', () => {
        dismiss();
        leaveBlind();
      }),
      action('本话巩固', lesson.home, true)
    );
}
function menu() {
  modal('斯居戴里小姐 · 第一话', '一句话');
  for (let s = 0; s < 5; s++) {
    const n = starts[s];
    let btn = action(`0${s + 1}　${['王都秋夜', '宫中一句话', '深夜来客', '盒里的字条', '国王的金匠'][s]}`, () => {
      dismiss();
      jump(n);
      begin();
    });
    btn.className = 'option';
    let pos = document.createElement('small');
    pos.textContent = n + 1 + ' / 35';
    btn.append(pos);
    article.append(btn);
  }
  actions(action('本话巩固', lesson.home), action('错项复习', lesson.reviews));
  add('p', '本机试读版 · 进度保存在当前浏览器。', 'sub');
}
// Archived eight-question pilot for isolated regression, inaccessible in the new flow.
function practice() {
  if (blind) leaveBlind();
  mem.answers ??= [];
  let n = mem.answers.length;
  if (n >= quiz.length) return results();
  let q = quiz[n];
  modal(`第一话短练　${n + 1} / 8　·　${q.kind}`);
  add('p', q.prompt, 'prompt');
  function check(ans) {
    if (mem.answers.length !== n) return;
    let ok = ans.toLowerCase().trim() === q.answer.toLowerCase();
    mem.answers.push(ok);
    if (!ok) {
      mem.missed ??= {};
      mem.missed[q.word] ??= { since: Date.now(), stage: 0 };
    }
    save();
    feedback(q, ok, n === 7 ? '看结果' : '下一题', practice);
  }
  if (q.options.length) options(q.options, check);
  else {
    let form = add('form'),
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
      if (input.value.trim()) check(input.value);
    };
    input.focus();
  }
}
function options(values, choose) {
  for (let v of values) {
    let b = action(v, () => choose(v));
    b.className = 'option';
    article.append(b);
  }
}
function feedback(q, ok, label, go) {
  modal(ok ? '答对了' : '这次没答对', q.answer);
  add('p', q.why);
  actions(
    action('回看原画', () => {
      dismiss();
      jump(pages.findIndex(p => p.key === q.key));
      note('点短练可返回刚才的进度。');
    }),
    action(label, go, true)
  );
}
function results() {
  let count = mem.answers.filter(Boolean).length;
  modal(
    mem.last ? `第一话 · 再练　首次 ${mem.last.filter(Boolean).length} / 8` : '第一话 · 首次作答',
    `${count} / 8 题答对`
  );
  add('p', count === 8 ? '这次短练全部答对。' : '答错的词会在第 1、3、7 天安排复习。');
  for (let label of ['词义', '拼写', '搭配']) {
    let qs = quiz.map((q, n) => (q.kind === label ? mem.answers[n] : null)).filter(a => a !== null);
    add('div', label + '　' + qs.filter(Boolean).length + ' / ' + qs.length, 'stage');
  }
  add('p', '每词只测了一个方面，成绩不代表全面掌握。', 'sub');
  actions(action('回到漫画', dismiss), action('错项复习', reviews, true));
  actions(
    action('再练一遍', () => {
      mem.last ??= mem.answers;
      mem.answers = [];
      save();
      practice();
    })
  );
}
function reviews() {
  modal('第一话 · 错项复习', '回到故事里');
  let wrong = Object.entries(mem.missed || {});
  if (!wrong.length) add('p', '暂时没有需要复习的词。');
  for (let [id, r] of wrong) {
    let el = add('div', id, 'stage');
    if (r.stage >= 3) {
      el.append('已复习三次');
      continue;
    }
    let due = Math.max(r.since + [1, 3, 7][r.stage] * 86400000, r.retry || 0);
    let late = Date.now() >= due;
    el.append(
      action(
        late ? '现在复习' : new Date(due).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }) + ' · 预习',
        () => {
          let q = terms[id].review[r.stage];
          modal(late ? '错项复习' : '预习 · 不改变复习时间');
          add('p', q.prompt, 'prompt');
          options(q.options, a => {
            let ok = a === q.answer;
            if (late) {
              if (ok) {
                r.stage++;
                r.retry = 0;
              } else r.retry = Date.now() + 86400000;
              save();
            }
            feedback({ ...q, key: quiz.find(v => v.word === id).key, why: q.explain }, ok, '返回词单', reviews);
          });
        }
      )
    );
  }
  actions(action('回到漫画', dismiss));
}
function init(data) {
  ({ pages, terms, quiz, core } = data);
  lesson.init();
  for (const p of pages) {
    const take = letterTakes[p.key];
    if (!take || new URLSearchParams(location.search).get('voice') === 'original') continue;
    p.audio = take.audio;
    p.seconds = take.seconds;
    p.parts.forEach((b, a) => (b.cue = take.cues[a]));
  }
  pages.forEach(make);
  i = Math.min(34, mem.index || 0);
  frames.slice(0, i).forEach((_, n) => show(n, pages[n].parts.length));
  rail.scrollTop = target(i);
  $('play').disabled = false;
  ui();
  if (i > 0) {
    show(i, pages[i].parts.length);
    note('已回到上次的位置 · 点继续播放。');
  }
  $('play').onclick = () => (playing ? halt() : phase === 'end' ? finish() : begin());
  $('again').onclick = () => begin(true);
  $('back').onclick = () => {
    jump(i - 1);
    begin();
  };
  $('next').onclick = () => {
    if (i === 34) {
      phase = 'end';
      finish();
    } else {
      jump(i + 1);
      begin();
    }
  };
  $('mode').onclick = () => (blind ? leaveBlind() : startBlind());
  $('peek').onclick = () => {
    peek = !peek;
    refresh(i);
    ui();
  };
  $('fx').onclick = () => {
    fx = !fx;
    mem.fx = fx;
    save();
    if (!fx) {
      effect.pause();
      if (phase === 'knock') effect.onended?.();
    }
    ui();
  };
  $('syntax').onclick = dissect;
  $('practice').onclick = lesson.home;
  if (location.hash === '#learn') lesson.home();
  if (location.hash === '#letter') {
    jump(21, false);
    note('第 22 屏 · 点继续播放，听女仆发现纸条和斯居戴里读信。');
  }
  $('chap').onclick = menu;
  sheet.querySelector('.x').onclick = dismiss;
  sheet.onclose = () => wordAudio.pause();
  sheet.onclick = e => {
    if (e.target === sheet) {
      let box = sheet.getBoundingClientRect();
      if (e.clientY < box.top || e.clientX < box.left || e.clientX > box.right || e.clientY > box.bottom) dismiss();
    }
  };
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) halt();
  });
  window.addEventListener('pagehide', halt);
  window.addEventListener('resize', () => {
    clearTranslation();
    if (!manual && !sheet.open) rail.scrollTop = target(i);
  });
}
fetch('story.json', { cache: 'no-store' })
  .then(r => r.json())
  .then(init)
  .catch(e => {
    console.error(e);
    $('loc').textContent = '载入失败';
    note('刷新页面重新连接本机预览。');
  });
