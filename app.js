const $ = (s, r = document) => r.querySelector(s);
const all = (s, r = document) => Array.from(r.querySelectorAll(s));
const num = (i) => String(i + 1).padStart(2, '0');
const arrow = '<svg class="ne" aria-hidden="true"><use href="#arrow"/></svg>';
const back = '<svg class="rev" aria-hidden="true"><use href="#arrow"/></svg>';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const body = document.body;
const dialog = $('dialog');
const reader = $('#reader');
const stage = $('.stage');
const actor = $('#actor');
const figs = $('#figs');
const bio = $('#bio');
const facesBox = $('.faces');
const workList = projects;

let state = 0;
let current = -1;
let restoreFocus = null;
let restoreScroll = 0;
let trackPending = false;
let closeTimer = 0;

const aspects = [
  ['行动派', '用户洞察 × 增长思维', '我喜欢从一句「为什么」开始。把想法做成产品，再回到用户身边，听听他们怎么说。'],
  ['故事编织者', '想象力 × 叙事感', '我喜欢摄影和漫画。做漫芽时，我先写下一个悬念，再把英语练习藏进剧情里。'],
  ['田野观察者', '好奇心 × 共情力', '调研柑普茶时，除了问「买过吗」，我还想知道：最早是谁向你推荐了柑普茶？'],
  ['产品造梦师', '结构感 × 执行力', '我爱把想法画成能点的原型，再把场景化 AI 智能体融进使用流程。在哒乐星 StarFun AI，我把「先聊聊」和「确定参加」拆成两步，并加上了能帮大家选局和破冰的校园智能体。'],
  ['增长探路者', '商业直觉 × 数据判断', '回访挪啦用户时，42 人提到 AI 推荐。我顺着这条线索，调整了内容获客方向。']
];

// Keep the outgoing frame still on the reverse side until the mirror settles.
const play = $('#play');
const mirror = $('.mirror', figs);
const panes = all('.pane', mirror);
const ASSET_V = '20261216i';
const MOTION_V = '20261217a';
const HOLD = 5.6;
const take = i => `assets/studio/take-${i + 1}`;
const smallScreen = matchMedia('(max-width:760px)');
const takeFor = i => (smallScreen.matches ? `${take(i)}-m` : take(i));
const videoUrl = i => `${takeFor(i)}.mp4?v=${ASSET_V}`;
const posterUrl = i => `${take(i)}.webp?v=${ASSET_V}`;
const motionUrl = i => `assets/studio/motion-${i + 1}.webp?v=${MOTION_V}`;
// The markup ships the first take with its own <source> picks so the browser can start it as early as possible.
const leadVideo = $('video', panes[0]);
if (leadVideo && !leadVideo.querySelector('source')) leadVideo.dataset.src = videoUrl(0);
let clip, turn, swipe;
let side = 0;
let inView = false;
let blocked = false;
let unlockBound = false;
let wxKicks = 0;
let wxTimer = 0;
const posterCache = [];
let userPaused = Boolean(motion.matches);
let playRetries = 0;
let retryTimer = 0;
let playCheckTimer = 0;
let dwellTimer = 0;
let dwellSecs = 0;
let clipRate = 1;
const isWeixin = /MicroMessenger/i.test(navigator.userAgent);
function updatePlay() {
  const paused = userPaused || blocked;
  actor.classList.toggle('paused', paused);
  actor.classList.toggle('user-paused', userPaused);
  play.title = paused ? '播放并自动翻面' : '暂停播放和自动翻面';
  play.setAttribute('aria-label', play.title);
  play.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${paused ? 'M6 4v16l14-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'}"/></svg>`;
}
function resumePlayback(force = false) {
  if (!force && !blocked) return;
  blocked = false;
  updatePlay();
  syncPlayback();
}
function clearBridgeTimer() {
  clearTimeout(wxTimer);
  wxTimer = 0;
}
function wxInvoke(callback) {
  if (!window.WeixinJSBridge || typeof window.WeixinJSBridge.invoke !== 'function') return false;
  try {
    window.WeixinJSBridge.invoke('getNetworkType', {}, callback);
    return true;
  } catch (e) { return false; }
}
// XWEB only lets muted video start from inside a bridge callback while the page has no gesture yet.
function bridgeAttempt() {
  if (userPaused) return;
  const video = clip;
  if (!video || video.error) return;
  if (!inView || document.hidden || current >= 0 || dialog.open || swipe) return;
  if (!video.paused && video.currentTime > 0) return;
  const run = () => {
    if (video !== clip || userPaused) return;
    if (!video.paused && video.currentTime > 0) return;
    blocked = false;
    updatePlay();
    syncPlayback();
  };
  if (!wxInvoke(run)) run();
}
function scheduleBridgeRetry(video, delay = 500) {
  if (!isWeixin || wxKicks >= 12) return false;
  clearBridgeTimer();
  wxTimer = setTimeout(() => {
    wxTimer = 0;
    if (video !== clip || userPaused) return;
    wxKicks++;
    bridgeAttempt();
  }, delay);
  return true;
}
function bindUnlock() {
  if (unlockBound) return;
  unlockBound = true;
  const retry = event => {
    if (!blocked) return;
    if (event.target instanceof Element && event.target.closest('#play')) return;
    wxKicks = 0;
    playRetries = 0;
    resumePlayback(true);
  };
  for (const type of ['pointerdown', 'touchstart', 'touchend', 'pointerup', 'keydown', 'click']) {
    addEventListener(type, retry, {capture: true, passive: true});
  }
  if (!isWeixin) return;
  const ready = () => {
    clearBridgeTimer();
    wxKicks = 0;
    bridgeAttempt();
  };
  // Listen on both targets and always keep the hook: an early WeixinJSBridge can exist before the first clip does.
  if (window.__wxReady) ready();
  if (Array.isArray(window.__wxHooks)) window.__wxHooks.push(ready);
  document.addEventListener('WeixinJSBridgeReady', ready, false);
  window.addEventListener('WeixinJSBridgeReady', ready, false);
}
bindUnlock();
function clearPlayTimers() {
  clearTimeout(retryTimer);
  clearTimeout(playCheckTimer);
  retryTimer = playCheckTimer = 0;
}
function applyRate(video, i) {
  clipRate = video.duration > 1 ? Math.max(.7, Math.min(1, video.duration / HOLD)) : (i ? .8 : 1);
  video.defaultPlaybackRate = video.playbackRate = clipRate;
}
// A pooled take left part-way through would otherwise resume near its end and flip straight past this persona.
function rewind(video) {
  if (!video.ended && !(video.currentTime > .25)) return;
  try { video.currentTime = 0; } catch (e) {}
}
// The carousel keeps turning on its own clock, so a take that cannot start still hands the stage to the next persona.
function stopDwell() {
  clearTimeout(dwellTimer);
  dwellTimer = dwellSecs = 0;
}
function armDwell() {
  if (!clip || userPaused || motion.matches) return;
  const dur = clip.duration > 1 ? clip.duration : HOLD;
  const secs = Math.round((dur / clipRate + 1.4) * 10) / 10;
  if (dwellTimer && dwellSecs === secs) return;
  stopDwell();
  dwellSecs = secs;
  dwellTimer = setTimeout(() => {
    stopDwell();
    if (turn && turn.playState === 'running') return armDwell();
    applyPersona(state + 1);
  }, secs * 1000);
}
function schedulePlayRetry(video, delay) {
  clearTimeout(retryTimer);
  retryTimer = setTimeout(() => {
    if (video !== clip || userPaused || blocked || clip.error) return;
    syncPlayback();
  }, delay);
}
function watchPlayback(video) {
  clearTimeout(playCheckTimer);
  playCheckTimer = setTimeout(() => {
    if (video !== clip || userPaused || blocked || clip.error) return;
    if (!inView || document.hidden || current >= 0 || dialog.open || swipe) return;
    if (!video.paused && video.currentTime > 0) {
      playRetries = 0;
      return;
    }
    if (video.readyState < 2) {
      if (isWeixin) scheduleBridgeRetry(video, 600);
      return;
    }
    if (isWeixin && scheduleBridgeRetry(video, 150)) return;
    if (playRetries < 4) {
      playRetries++;
      schedulePlayRetry(video, 420 * playRetries);
      return;
    }
    blocked = true;
    updatePlay();
  }, 700);
}
function syncPlayback() {
  if (!clip || clip.error) return;
  if (!inView || document.hidden || current >= 0 || dialog.open || userPaused || swipe) {
    stopDwell();
    clip.pause();
    return;
  }
  if (clip.ended) return applyPersona(state + 1);
  armDwell();
  if (blocked) { updatePlay(); return; }
  const video = clip;
  if (!video.hasAttribute('src') && !video.querySelector('source')) video.src = video.dataset.src;
  video.muted = true;
  video.autoplay = true;
  video.setAttribute('autoplay', '');
  applyRate(video, state);
  watchPlayback(video);
  let promise;
  try {
    promise = video.play();
  } catch (error) {
    promise = Promise.reject(error);
  }
  if (promise && promise.then) promise.then(() => {
    if (video === clip) playRetries = 0;
  }).catch(error => {
    if (video !== clip || !error || error.name === 'AbortError') return;
    if (error.name === 'NotAllowedError') {
      if (!scheduleBridgeRetry(video, 450)) {
        blocked = true;
        updatePlay();
      }
      return;
    }
    if (video.readyState < 2) return;
    if (playRetries < 4) {
      playRetries++;
      schedulePlayRetry(video, 300 * playRetries);
      return;
    }
    if (!scheduleBridgeRetry(video, 500)) {
      blocked = true;
      updatePlay();
    }
  });
}
function makeVideo(url, i) {
  const video = document.createElement('video');
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', 'true');
  video.setAttribute('x5-video-player-type', 'h5-page');
  video.setAttribute('x5-video-player-fullscreen', 'false');
  video.setAttribute('disablepictureinpicture', '');
  video.setAttribute('preload', 'auto');
  video.setAttribute('aria-label', `${aspects[i][0]} · 虚拟形象短片`);
  video.dataset.src = url;
  return video;
}
function releasePane(pane) {
  clearTimeout(pane._fbTimer);
  pane._fbTimer = 0;
  for (const v of all('video', pane)) {
    v.onloadeddata = v.oncanplay = v.onplaying = v.onended = v.ontimeupdate = v.onerror = null;
    v.pause();
    v.removeAttribute('src');
    try { v.load(); } catch (e) {}
  }
  pane.classList.remove('ready', 'live', 'fallback');
  pane.replaceChildren();
  delete pane.dataset.persona;
}
// Some WeChat builds reject every scripted play() and only start a clip on a real tap; a looping image keeps the stage moving meanwhile.
function showMotionFallback(pane, i) {
  if (!pane.isConnected) return;
  let img = $('.motion', pane);
  if (!img) {
    img = document.createElement('img');
    img.className = 'motion';
    img.alt = '';
    img.decoding = 'async';
    img.src = motionUrl(i);
    pane.appendChild(img);
  }
  pane.classList.add('fallback');
}
function scheduleMotionFallback(pane, video, i) {
  clearTimeout(pane._fbTimer);
  pane._fbTimer = 0;
  if (!(smallScreen.matches || isWeixin) || userPaused) return;
  pane._fbTimer = setTimeout(() => {
    pane._fbTimer = 0;
    if (video !== clip || video !== $('video', pane) || userPaused) return;
    if (!video.paused) return;
    showMotionFallback(pane, i);
  }, 900);
}
function preparePane(pane, i) {
  const url = videoUrl(i);
  const existing = $('video', pane);
  if (pane.dataset.persona === String(i) && existing && !existing.error && (existing.querySelector('source') || existing.dataset.src === url)) {
    if (!existing.querySelector('source') && existing.getAttribute('src') !== url) existing.src = url;
    return;
  }
  pane.classList.remove('ready', 'live', 'fallback');
  releasePane(pane);
  // XWEB will not start a <video> that was built off-screen and then moved in, so each persona gets a fresh element inside its own pane.
  const video = makeVideo(url, i);
  const poster = document.createElement('img');
  poster.className = 'poster';
  poster.src = posterUrl(i);
  poster.alt = '';
  poster.decoding = 'async';
  pane.dataset.persona = String(i);
  pane.replaceChildren(poster, video);
  video.src = url;
  const markReady = () => {
    if (video.parentNode === pane) pane.classList.add('ready');
  };
  video.onloadeddata = video.onplaying = markReady;
  if (video.readyState >= 2) markReady();
}
function prefetchPosters() {
  aspects.forEach((_, i) => {
    if (i === state) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = posterUrl(i);
    posterCache.push(img);
  });
}
function warmNext() {
  if (state >= 0 && inView && !document.hidden && current < 0 && !dialog.open && !swipe && !(turn && turn.playState === 'running')) {
    preparePane(panes[1 - side], (state + 1) % aspects.length);
  }
}
function loadMotion(i, direction) {
  turn?.cancel();
  const old = panes[side];
  const from = side * 180;
  clearPlayTimers();
  stopDwell();
  if (clip) {
    clip.onended = clip.ontimeupdate = null;
    clip.autoplay = false;
    clip.removeAttribute('autoplay');
    clip.pause();
    side = 1 - side;
  }
  const pane = panes[side];
  old.setAttribute('aria-hidden', 'true');
  pane.removeAttribute('aria-hidden');
  preparePane(pane, i);
  clip = $('video', pane);
  if (!clip) {
    play.hidden = true;
    return;
  }
  blocked = false;
  playRetries = 0;
  wxKicks = 0;
  clearBridgeTimer();
  clip.muted = true;
  rewind(clip);
  // Normal-takes play a touch slower so every persona gets the same reading time.
  applyRate(clip, i);
  delete clip.dataset.retrying;
  clip.onloadeddata = clip.oncanplay = function () {
    if (this !== clip) return;
    applyRate(this, state);
    if (clip.parentNode === pane) pane.classList.add('ready');
    if (this.paused && !blocked && !userPaused) syncPlayback();
  };
  clip.onplaying = function () {
    if (this !== clip) return;
    blocked = false;
    playRetries = 0;
    wxKicks = 0;
    clearBridgeTimer();
    clearPlayTimers();
    pane.classList.add('ready', 'live');
    updatePlay();
  };
  clip.onended = syncPlayback;
  clip.ontimeupdate = function () {
    if (!this.duration) return;
    facesBox.style.setProperty('--progress', `${360 * this.currentTime / this.duration}deg`);
    if (this === clip && this.duration - this.currentTime < 1.4) warmNext();
  };
  clip.onerror = function () {
    if (this !== clip) return;
    pane.classList.remove('ready');
    blocked = false;
    playRetries = 0;
    clearPlayTimers();
    updatePlay();
    if (this.dataset.retrying) return;
    this.dataset.retrying = '1';
    setTimeout(() => {
      if (this !== clip || !clip.error) return;
      try {
        clip.load();
        if (!userPaused) syncPlayback();
      } catch (e) {}
    }, 1500);
  };
  mirror.style.transform = `rotateX(${side * 180}deg)`;
  if (old !== pane) {
    if (motion.matches) releasePane(old);
    else {
      const angle = from + direction * 180;
      turn = mirror.animate([
        {transform:`rotateX(${from + tilt}deg)`},
        {transform:`rotateX(${angle + direction * 6}deg)`, offset:.76},
        {transform:`rotateX(${angle}deg)`}
      ], {duration:820, easing:'cubic-bezier(.42,0,.27,1)'});
      turn.onfinish = () => { if (old !== panes[side]) releasePane(old); };
    }
  }
  tilt = 0;
  facesBox.style.setProperty('--progress', '0deg');
  play.hidden = false;
  updatePlay();
  syncPlayback();
  scheduleMotionFallback(pane, clip, i);
}
play.onclick = () => {
  const stop = userPaused || blocked;
  if (stop) {
    blocked = false;
    userPaused = false;
    playRetries = 0;
    wxKicks = 0;
  } else {
    userPaused = true;
  }
  clearBridgeTimer();
  if (clip && clip.error) {
    delete clip.dataset.retrying;
    try { clip.load(); } catch (e) {}
  }
  updatePlay();
  syncPlayback();
};
function computeInView() {
  const r = figs.getBoundingClientRect();
  const vh = innerHeight || document.documentElement.clientHeight;
  const visible = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  return r.height > 0 && visible >= r.height * .1;
}
inView = computeInView();
new IntersectionObserver(([entry]) => { inView = entry.intersectionRatio >= .1; syncPlayback(); }, {threshold:.1}).observe(figs);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    wxKicks = 0;
    clearBridgeTimer();
  }
  syncPlayback();
  if (!document.hidden && isWeixin && blocked && !userPaused) bridgeAttempt();
});
addEventListener('pageshow', () => {
  wxKicks = 0;
  clearBridgeTimer();
  syncPlayback();
  if (isWeixin && blocked && !userPaused) bridgeAttempt();
});
motion.addEventListener('change', () => {
  userPaused = motion.matches || Boolean(navigator.connection?.saveData);
  turn?.finish();
  wxKicks = 0;
  clearBridgeTimer();
  updatePlay();
  syncPlayback();
});
facesBox.innerHTML = aspects.map(([name], i) => `
  <button title="${name}" aria-label="切换至${name}" aria-pressed="${i === 0}">
    <img alt="" src="assets/studio/face-${i + 1}.webp">
  </button>`).join('');
const faceBtns = all('.faces button');


function applyPersona(i) {
  const direction = i < state ? -1 : 1;
  if (clip && i === state && !clip.error) {
    blocked = false;
    playRetries = 0;
    wxKicks = 0;
    clearBridgeTimer();
    rewind(clip);
    scheduleMotionFallback(panes[side], clip, state);
    return syncPlayback();
  }
  state = (i + aspects.length) % aspects.length;
  actor.dataset.i = String(state);
  faceBtns.forEach((el, n) => el.setAttribute('aria-pressed', String(n === state)));
  $('#serial').textContent = num(state);
  $('#aspect').textContent = aspects[state][0];
  $('#traits').textContent = aspects[state][1];
  bio.textContent = aspects[state][2];
  if (clip && !motion.matches) {
    for (const el of [$('#traits'), bio]) el.animate([{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}], {duration:480,easing:'ease-out'});
  }
  loadMotion(state, direction);
}

faceBtns.forEach((el, i) => { el.onclick = () => applyPersona(i); });
$('.switcher .prev').onclick = () => applyPersona(state - 1);
$('.switcher .next').onclick = () => applyPersona(state + 1);

let tilt = 0;
figs.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  turn?.finish();
  swipe = {id:e.pointerId, x:e.clientX, y:e.clientY};
  figs.setPointerCapture(e.pointerId);
  syncPlayback();
});
figs.addEventListener('pointermove', e => {
  if (swipe?.id !== e.pointerId || motion.matches) return;
  tilt = Math.max(-54, Math.min(54, (swipe.y - e.clientY) * 155 / figs.clientHeight));
  mirror.style.transform = `rotateX(${side * 180 + tilt}deg)`;
});
function release(e) {
  if (swipe?.id !== e.pointerId) return;
  const dx = swipe.x - e.clientX, dy = swipe.y - e.clientY;
  swipe = null;
  if (e.type === 'pointerup' && Math.max(Math.abs(dx), Math.abs(dy)) > 32) {
    applyPersona(state + Math.sign(Math.abs(dy) >= Math.abs(dx) ? dy : dx));
  } else {
    const rest = `rotateX(${side * 180}deg)`;
    if (tilt && !motion.matches) turn = mirror.animate([{transform:mirror.style.transform},{transform:rest}], {duration:320,easing:'ease-out'});
    mirror.style.transform = rest;
    tilt = 0;
    syncPlayback();
  }
}
for (const event of ['pointerup','pointercancel','lostpointercapture']) figs.addEventListener(event, release);

function resetDialogClasses() {
  dialog.classList.remove('zoom', 'proto-modal');
}

function popup(title, html) {
  resetDialogClasses();
  $('#popup').innerHTML = `<div class="kicker">CANKY / PORTFOLIO</div><h2>${title}</h2>${html}`;
  dialog.showModal();
  syncPlayback();
}

let lightboxItems = [];
let lightboxIdx = 0;

function openLightbox(items, idx) {
  lightboxItems = items;
  lightboxIdx = idx;
  resetDialogClasses();
  dialog.classList.add('zoom');
  renderLightbox();
  dialog.showModal();
}

function renderLightbox() {
  const item = lightboxItems[lightboxIdx];
  if (!item) return;
  const multi = lightboxItems.length > 1;
  $('#popup').innerHTML = `
    <div class="zoom-stage">
      ${multi ? `<button class="zoom-nav prev" aria-label="上一张">${back}</button>` : ''}
      <img src="${item.src}" alt="${item.alt}">
      ${multi ? `<button class="zoom-nav next" aria-label="下一张"><svg aria-hidden="true"><use href="#arrow"/></svg></button>` : ''}
    </div>
    <div class="zoom-meta">${item.alt}${multi ? `　·　${lightboxIdx + 1} / ${lightboxItems.length}` : ''}</div>`;
  const prevBtn = $('.zoom-nav.prev', dialog);
  const nextBtn = $('.zoom-nav.next', dialog);
  if (prevBtn) prevBtn.onclick = () => { lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length; renderLightbox(); };
  if (nextBtn) nextBtn.onclick = () => { lightboxIdx = (lightboxIdx + 1) % lightboxItems.length; renderLightbox(); };
}

function openProtoModal(title, url) {
  resetDialogClasses();
  const isYaya = url.startsWith('demo/yaya/first-episode.html');
  const isYilianqiu = url.startsWith('demo/yilianqiu/');
  const isMobileProto = isYaya || isYilianqiu || url.startsWith('demo/koi/') || url.startsWith('demo/gift/');
  dialog.classList.add('proto-modal');
  if (isMobileProto) dialog.classList.add('is-mobile');
  $('#popup').innerHTML = `
    <div class="proto-bar">
      <strong>${title} · 站内交互预览</strong>
      ${title.startsWith('哒乐星') ? '<small>拖动 2.5D 浮岛 · 体验双 IP 场景 AI 智能体</small>' : title.startsWith('团子') ? '<small>脱敏示例数据 · 含本地 GPT-SoVITS 预制音轨示范</small>' : title === '金灵酒鬼' ? '<small>示例数据</small>' : isYilianqiu ? '<small>点击起跳 · 空中再点横扫 · 拖动左右换线（本机试玩）</small>' : isYaya ? '<small>第一话网页版 · 与微信小程序进度不互通</small>' : isMobileProto ? '<small>小红书小工具新版首页预览</small>' : ''}
    </div>
    <iframe class="proto-frame" src="${url}" title="${title} 交互原型"></iframe>`;
  dialog.showModal();
}

addEventListener('message', e => {
  if (e.data === 'close-demo' && e.source === $('.proto-frame')?.contentWindow) dialog.close();
});
$('.close').onclick = () => dialog.close();
dialog.onclick = (e) => { if (e.target === dialog) dialog.close(); };
dialog.onclose = () => {
  resetDialogClasses();
  $('#popup').replaceChildren();
  syncPlayback();
};

all('.contact').forEach((btn) => {
  btn.onclick = () => popup('一起聊聊？', '<p>欢迎交流产品、用户研究和商业化运营。<br>联系邮箱见我的简历。</p>');
});
$('.brand').onclick = $('.about').onclick = () => popup(
  '谭倩琪 · Canky',
  '<p>南京大学企业管理硕士在读，2028 届。<br>ESTP · 双子座<br>我想做既懂用户、也能把产品带到市场的人。</p><p>碰到新问题，我习惯先和人聊聊，再用原型、内容或数据验证想法。</p><p><b>工作之外</b><br>摄影、漫画、电影、游泳、唱歌、书法和手工。</p>'
);
$('.mode').onclick = (e) => {
  e.currentTarget.setAttribute('aria-pressed', String(body.classList.toggle('night')));
};

$('#count').textContent = String(workList.length).padStart(2, '0');
$('#work-nav').innerHTML = workList.map((p, i) => `
  <article class="work ${p.key}">
    <div class="art">${cover(p.key)}</div>
    <div class="copy">
      <div class="label"><b>${num(i)}</b>　${p.category}</div>
      <h3>${p.title}</h3><strong>${p.headline}</strong><p>${p.lead}</p>
      <div class="evidence"><span>${p.proof}</span><button class="work-item" aria-label="查看${p.title}案例" data-i="${i}">看案例 ${arrow}</button></div>
    </div>
  </article>`).join('');
all('.work-item').forEach((btn, i) => { btn.onclick = () => openReader(i, btn); });
$('.jump').onclick = () => {
  $('#works-title').focus({preventScroll:true});
  $('#works').scrollIntoView({ behavior: motion.matches ? 'auto' : 'smooth' });
};

const galleries = {
  '先看全貌，再挑重点': ['研迹 · 分析总览 / 主题聚类 / 研究趋势与方法', ['yanji-overview','yanji-topics','yanji-trends']],
  产品定位: ['挪啦 · 应用商店展示', ['nuola-2', 'nuola-3', 'nuola-4']],
  '机制与原型': ['哒乐星 · 地图 / 邀约 / 打招呼', ['sf-map', 'sf-event', 'sf-chat']],
  '一岗一策与本地工作台': ['团子 · AI 求职 Agent：岗位看板 / 5×4 A4 简历换肤 / 语音模拟对练', ['tuanzi-home', 'tuanzi-resume', 'tuanzi-voice']],
  '六关设计与收成归仓': ['刀个大瓜 · 封面 / 六关画面 / 实时切面', ['yilianqiu-cover', 'yilianqiu-fields', 'yilianqiu-cut']],
  两种开场: ['双平台兴趣卡 · 求职与圣诞宣传海报', ['card-koi', 'card-gift']],
  从酒标到邀请卡: ['金灵酒鬼 · 首页 / 识酒 / 配菜 / 邀请卡', ['jl-home', 'jl-wine', 'jl-food', 'jl-share']],
  学习设计: ['漫芽 · 第一话首页 / 条漫听读 / 语境词卡', ['yaya-home', 'yaya-comic', 'yaya-meaning']]
};

function renderSectionVisual(key) {
  if (key === '付费体系优化') {
    return `
      <div class="compare-wrap">
        <div class="compare-box" style="--split:50%" role="slider" aria-label="拖动对比现行价格页与重构设计稿" aria-valuemin="5" aria-valuemax="95" aria-valuenow="50" tabindex="0">
          <img src="assets/nuola-price-before.webp" alt="挪啦现行价格页">
          <img class="compare-after" src="assets/nuola-price-after.webp" alt="挪啦重构设计稿">
          <span class="compare-tag left">现行价格页</span>
          <span class="compare-tag right">重构设计稿</span>
          <div class="compare-line"><span class="compare-knob">⇄</span></div>
        </div>
        <div class="compare-actions">
          <button type="button" data-zoom="0">放大看现行版</button>
          <button type="button" data-zoom="1">放大看重构设计稿</button>
        </div>
      </div>
      <small>现行价格页 / 重构设计稿 · 左右拖动滑块对比，或点击放大</small>`;
  }
  if (key === '内容矩阵') {
    return `<div class="note-link"><b>小红书 · 内容样例</b><span>《星爷你都敢撞，胆子真肥》</span><a href="xhsdiscover://item/6a1fc0990000000021017c35">在小红书 App 打开笔记 ${arrow}</a></div>`;
  }
  if (key === '同一周的反差') {
    return `<figure class="rates"><figcaption>页面点击率 · 12 月 6 日至 12 日</figcaption>
      <div>求职卡<meter value="1.82" max="6" aria-label="求职卡点击率"></meter>1.82%</div>
      <div>圣诞卡<meter value="5.54" max="6" aria-label="圣诞卡点击率"></meter>5.54%</div></figure>`;
  }
  if (!galleries[key]) return '';
  const [caption, images] = galleries[key];
  return `
    <div class="gallery" data-key="${key}">
      ${images.map((name, i) => `<button type="button" aria-label="放大${key}第${i + 1}张"><img loading="lazy" decoding="async" src="assets/${name}.webp${name.startsWith('yaya-') ? '?v=20261229a' : name.startsWith('yilianqiu-') ? '?v=20270103b' : ''}" alt="${caption} ${i + 1}"></button>`).join('')}
    </div>
    <small>${caption} · 点图放大（支持左右切换）</small>`;
}

function renderLinks(p) {
  if (!p.links.length) return '';
  const shortcut = p.key === 'nuola' ? '<button class="proto-btn price-jump">对比价格页 ↓</button>' : '';
  return `<div class="links">${shortcut}${p.links.map(([name, url]) => {
    const isLocalDemo = url.startsWith('demo/');
    if (isLocalDemo) {
      return `<button type="button" class="proto-btn" data-proto="${url}" data-title="${p.key === 'cards' ? name : p.title}">${name}${arrow}</button>`;
    }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${name}${arrow}</a>`;
  }).join('')}</div>`;
}

function renderStats(p) {
  return `<div class="stats">${p.stats.map(([n, label]) => `<div><b>${n}</b><span>${label}</span></div>`).join('')}</div>`;
}

function bindCompareSlider(root) {
  const box = $('.compare-box', root);
  if (!box) return;
  let dragging = false;
  const setSplit = (pct) => {
    const clamped = Math.max(5, Math.min(95, pct));
    box.style.setProperty('--split', `${clamped}%`);
    box.setAttribute('aria-valuenow', String(Math.round(clamped)));
  };
  const updateFromClientX = (clientX) => {
    const rect = box.getBoundingClientRect();
    setSplit(((clientX - rect.left) / Math.max(1, rect.width)) * 100);
  };
  box.addEventListener('pointerdown', (e) => {
    dragging = true;
    box.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  box.addEventListener('pointermove', (e) => { if (dragging) updateFromClientX(e.clientX); });
  const end = () => { dragging = false; };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);
  box.addEventListener('keydown', (e) => {
    const cur = Number(box.getAttribute('aria-valuenow')) || 50;
    if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(cur - 5); }
    if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(cur + 5); }
  });
  const items = [
    { src: 'assets/nuola-price-before.webp', alt: '挪啦 · 现行价格页' },
    { src: 'assets/nuola-price-after.webp', alt: '挪啦 · 重构设计稿' }
  ];
  all('.compare-actions button', root).forEach((btn) => {
    btn.onclick = () => openLightbox(items, Number(btn.dataset.zoom));
  });
}

function caseTabs(active) {
  return `<nav class="case-tabs" aria-label="切换作品">${workList.map((p, i) => `
    <button data-case="${i}" aria-current="${i === active ? 'page' : 'false'}"><small>${num(i)}</small>${p.title}</button>`).join('')}</nav>`;
}

function openReader(i, src) {
  clearTimeout(closeTimer);
  if (current === -1) {
    restoreFocus = src || document.activeElement;
    restoreScroll = scrollY;
  }
  current = i;
  const p = workList[i];
  const next = (i + 1) % workList.length;
  reader.dataset.project = p.key;
  syncPlayback();
  reader.innerHTML = `
    <div class="readbar">
      <button class="exit">${back}返回作品</button>
      ${caseTabs(i)}
      <button class="nextCase">下一项目 ${arrow}</button>
      <div class="progress"></div>
    </div>
    <div class="layout">
      <aside class="toc">
        <div class="kicker">${num(i)} / PROJECT</div>
        ${p.paragraphs.map(([k], j) => `<a href="#item-${j}">${num(j)}　${k}</a>`).join('')}
      </aside>
      <article class="paper">
        <span class="kicker">SELECTED WORKS　/　${num(i)}</span>
        <h1 tabindex="-1">${p.title}</h1>
        <div>${p.subtitle}</div>
        <div class="byline">${[p.role, p.time].filter(Boolean).join('　/　')}</div>
        ${p.key === 'tea' ? '<p class="publication">第一作者 · 《统计与管理》2022 年第 7 期，34–40 页<br>《疫情背景下传统茶企如何把握发展机遇？——基于江门市“新会柑普茶”调研数据的实证分析》</p>' : ''}
        ${renderLinks(p)}
        ${renderStats(p)}
        ${p.paragraphs.map(([key, copy], j) => `<section class="block" id="item-${j}"><h2><small>${num(j)}</small>${key}</h2><p>${copy}</p>${renderSectionVisual(key)}</section>`).join('')}
        <div class="endnav">
          <button class="exit">返回作品</button>
          <button class="nextCase">${workList[next].title} ${arrow}</button>
        </div>
      </article>
    </div>`;

  reader.hidden = false;
  body.classList.add('reading');
  $('main').inert = true;
  const tabs = $('.case-tabs', reader);
  const active = $('[aria-current="page"]', tabs);
  tabs.scrollLeft = active.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - active.clientWidth) / 2;
  reader.scrollTop = 0;
  requestAnimationFrame(() => { if (current >= 0) reader.classList.add('open'); });
  $('.readbar .exit', reader).focus({ preventScroll: true });
  all('.exit', reader).forEach((b) => { b.onclick = closeReader; });
  all('.nextCase', reader).forEach((b) => { b.onclick = () => openReader(next); });
  all('[data-case]', reader).forEach((b) => { b.onclick = () => openReader(Number(b.dataset.case)); });
  all('.toc a', reader).forEach((a) => {
    a.onclick = (e) => {
      e.preventDefault();
      $(a.hash, reader)?.scrollIntoView({ behavior: motion.matches ? 'auto' : 'smooth', block: 'start' });
    };
  });
  all('.gallery', reader).forEach((gal) => {
    const btns = all('button', gal);
    const items = btns.map((b) => ({
      src: b.firstElementChild.getAttribute('src'),
      alt: b.firstElementChild.getAttribute('alt')
    }));
    btns.forEach((b, idx) => { b.onclick = () => openLightbox(items, idx); });
  });
  all('.price-jump', reader).forEach(btn => { btn.onclick = showPrice; });
  all('[data-proto]', reader).forEach((btn) => {
    btn.onclick = () => openProtoModal(btn.dataset.title, btn.dataset.proto);
  });
  bindCompareSlider(reader);
  trackScroll();
}

function showPrice() {
  const price = $('.compare-box', reader);
  price.closest('.block').scrollIntoView({block:'start'});
  price.focus({preventScroll:true});
}

function closeReader() {
  current = -1;
  reader.classList.remove('open');
  body.classList.remove('reading');
  $('main').inert = false;
  syncPlayback();
  closeTimer = setTimeout(() => {
    if (current < 0) reader.hidden = true;
  }, motion.matches ? 0 : 340);
  restoreFocus?.focus({ preventScroll: true });
  scrollTo(0, restoreScroll);
}

function trackScroll() {
  if (trackPending || current < 0) return;
  trackPending = true;
  requestAnimationFrame(() => {
    trackPending = false;
    if (current < 0) return;
    const ratio = reader.scrollTop / Math.max(1, reader.scrollHeight - reader.clientHeight);
    const bar = $('.progress', reader);
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
    let selected = 0;
    const blocks = all('.block', reader);
    const threshold = reader.getBoundingClientRect().top + reader.clientHeight * .32;
    blocks.forEach((b, j) => { if (b.getBoundingClientRect().top < threshold) selected = j; });
    if (ratio > .98) selected = Math.max(0, blocks.length - 1);
    all('.toc a', reader).forEach((a, j) => a.classList.toggle('current', j === selected));
  });
}

reader.addEventListener('scroll', trackScroll, { passive: true });
addEventListener('resize', trackScroll);

addEventListener('keydown', (e) => {
  if (dialog.open) {
    if (dialog.classList.contains('zoom') && lightboxItems.length > 1) {
      if (e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
        renderLightbox();
      }
    }
    return;
  }
  if (current >= 0) {
    if (e.key === 'Escape') closeReader();
    if (e.key === 'Tab') {
      const focusable = all('button, a[href], [tabindex="0"]', reader).filter((el) => el.getClientRects().length);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    }
    return;
  }
  const r = stage.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const vertical = e.target === figs && ['ArrowUp', 'ArrowDown'].includes(e.key);
  if ((vertical || ['ArrowRight', 'ArrowLeft'].includes(e.key)) && !e.altKey && !e.metaKey) {
    e.preventDefault();
    applyPersona(state + (e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : -1));
  }
});

applyPersona(0);
bindUnlock();
setTimeout(prefetchPosters, 250);

// Preserve earlier résumé / local preview anchors without routing normal taps away.
const requested = location.hash.slice(1);
const initial = workList.findIndex(p => p.key === (requested === 'nuola-price' ? 'nuola' : requested));
if (initial >= 0) {
  const origin = all('.work-item')[initial];
  origin.closest('article').scrollIntoView({block:'center'});
  openReader(initial, origin);
  if (requested === 'nuola-price') requestAnimationFrame(showPrice);
}
