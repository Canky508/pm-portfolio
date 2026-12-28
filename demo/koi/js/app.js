(function () {
  'use strict';

  /* ================= 静态数据（data.js 由原兴趣卡服务端 data/*.json 固化） ================= */
  var DATA = window.__KOI_DATA__ || { cards: [], questions: [], personas: [] };
  var CARDS = DATA.cards || [];
  var QUESTIONS = DATA.questions || [];
  var PERSONAS = DATA.personas || [];

  var QUIZ_COUNT = 5;
  var QUIZ_TIME_LIMIT = 10.0;

  var KOI_KEY = {
    card_ssr_oc: 'koi01',
    card_sr_mentor: 'koi02',
    card_real_water: 'koi03',
    card_real_karma: 'koi03',
    card_r_resume: 'koi04',
    card_r_anti_cake: 'koi04',
    card_trap_pool: 'koi05',
    card_trap_kpi: 'koi05'
  };
  var KOI_IMG = {
    card_ssr_oc: './assets/koi01_ssr.webp',
    card_sr_mentor: './assets/koi02_sr.webp',
    card_real_water: './assets/koi03_real.webp',
    card_real_karma: './assets/koi03_real.webp',
    card_r_resume: './assets/koi04_r.webp',
    card_r_anti_cake: './assets/koi04_r.webp',
    card_trap_pool: './assets/koi05_trap.webp',
    card_trap_kpi: './assets/koi05_trap.webp'
  };
  var KOI_HOLO = {
    welcome: 'linear-gradient(135deg, rgba(243,210,133,.42) 0%, rgba(192,108,255,.28) 50%, rgba(79,227,232,.3) 100%)',
    koi01: 'linear-gradient(135deg, rgba(255,241,184,.55) 0%, rgba(243,210,133,.36) 45%, rgba(255,92,141,.28) 100%)',
    koi02: 'linear-gradient(135deg, rgba(243,210,133,.45) 0%, rgba(192,108,255,.32) 55%, rgba(79,227,232,.28) 100%)',
    koi03: 'linear-gradient(135deg, rgba(79,227,232,.4) 0%, rgba(192,108,255,.28) 55%, rgba(243,210,133,.28) 100%)',
    koi04: 'linear-gradient(135deg, rgba(192,108,255,.4) 0%, rgba(243,210,133,.3) 55%, rgba(79,227,232,.28) 100%)',
    koi05: 'linear-gradient(135deg, rgba(255,92,141,.38) 0%, rgba(192,108,255,.3) 55%, rgba(243,210,133,.24) 100%)'
  };
  var KOI_STAR_COLORS = {
    welcome: ['#FFF1B8', '#F3D285', '#C06CFF', '#4FE3E8'],
    koi01: ['#FFE08A', '#FFF1B8', '#FF5C8D', '#F3D285', '#FFD1DC'],
    koi02: ['#F3D285', '#C06CFF', '#4FE3E8', '#FFF1B8'],
    koi03: ['#4FE3E8', '#9BF7FA', '#F3D285', '#C06CFF', '#FFFFFF'],
    koi04: ['#C06CFF', '#F3D285', '#4FE3E8', '#FFF1B8'],
    koi05: ['#FF5C8D', '#C06CFF', '#F3D285', '#FFA8C2', '#4FE3E8']
  };
  var PERSONA_KEY = {
    persona_mind_reader: 'mind_reader',
    persona_trap_breaker: 'trap_breaker',
    persona_mouthpiece: 'mouthpiece',
    persona_survivor: 'survivor',
    persona_charity: 'charity',
    persona_cpu_burn: 'cpu_burn'
  };
  var CONFETTI_COLORS = ['#F3D285', '#C06CFF', '#4FE3E8', '#FF5C8D', '#FFF1B8'];
  var POKO_WORDS = ['上岸', '暴富', 'Offer', '锦鲤', '加薪', '顺遂', '欧气', '回血', '不加班'];
  var POKO_TONES = ['t1', 't2', 't3', 't4'];

  var SFX_SRC = {
    tap: './assets/sfx_tap.wav',
    reveal: './assets/sfx_reveal.wav',
    shua: './assets/sfx_shua.wav'
  };
  var VOICE_SRC = './assets/koi_voice.mp3';
  var VOICE_PLAYBACK_RATE = 1.2;

  /* ================= 容器能力（版本适配 + 渐进增强，失败静默降级） ================= */
  function getXhs() {
    return window.xhs;
  }

  function readBuildVersion(launchOptions) {
    var env = launchOptions && launchOptions.miniToolEnv;
    var value = env && env.buildVersion;
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
    var version = Number(value);
    return Number.isSafeInteger(version) ? version : null;
  }

  var buildVersionPromise = null;
  function getBuildVersion() {
    var xhs = getXhs();
    var syncVersion = readBuildVersion(xhs && xhs.launchOptions);
    if (syncVersion !== null) return Promise.resolve(syncVersion);
    if (buildVersionPromise) return buildVersionPromise;
    buildVersionPromise = new Promise(function (resolve) {
      var miniTool = xhs && xhs.miniTool;
      if (!miniTool || typeof miniTool.getLaunchOptions !== 'function') {
        resolve(null);
        return;
      }
      try {
        Promise.resolve(miniTool.getLaunchOptions()).then(function (opts) {
          resolve(readBuildVersion(opts));
        }, function () {
          resolve(null);
        });
      } catch (e) {
        resolve(null);
      }
    });
    return buildVersionPromise;
  }

  function getClientVersion(buildVersion) {
    return (typeof buildVersion === 'number' && buildVersion > 0) ? Math.floor(buildVersion / 1000) : null;
  }

  function isClientVersionAtLeast(buildVersion, minimum) {
    var client = getClientVersion(buildVersion);
    return client !== null && client >= minimum;
  }

  function getMiniToolForClient(minimum, methods) {
    return getBuildVersion().then(function (bv) {
      if (!isClientVersionAtLeast(bv, minimum)) return null;
      var miniTool = getXhs() && getXhs().miniTool;
      if (!miniTool) return null;
      for (var i = 0; i < methods.length; i++) {
        if (typeof miniTool[methods[i]] !== 'function') return null;
      }
      return miniTool;
    });
  }

  function vibrate(type) {
    getMiniToolForClient(9500, ['vibrateShort']).then(function (mt) {
      if (!mt) return;
      try {
        Promise.resolve(mt.vibrateShort({ type: type || 'light' })).catch(function () {});
      } catch (e) { /* ignore */ }
    }, function () {});
  }

  function probeEnvTop() {
    var value = 0;
    try {
      var probe = document.createElement('div');
      probe.style.position = 'fixed';
      probe.style.left = '0';
      probe.style.top = '0';
      probe.style.width = '0';
      probe.style.height = '0';
      probe.style.visibility = 'hidden';
      probe.style.pointerEvents = 'none';
      probe.style.paddingTop = 'var(--safe-area-inset-top, env(safe-area-inset-top, 0px))';
      document.body.appendChild(probe);
      var computed = window.getComputedStyle(probe).paddingTop;
      document.body.removeChild(probe);
      value = parseFloat(computed) || 0;
    } catch (e) {
      value = 0;
    }
    return value > 0 ? value : 0;
  }

  function computeContentTop(info) {
    var top = 0;
    var envTop = probeEnvTop();
    if (envTop > top) top = envTop;
    if (info && info.safeArea && typeof info.safeArea.top === 'number' && info.safeArea.top > top) {
      top = info.safeArea.top;
    }
    if (info && typeof info.statusBarHeight === 'number' && info.statusBarHeight > top) {
      top = info.statusBarHeight;
    }
    var measured = 0;
    var btns = (info && info.menuButtons) || {};
    var keys = ['capsule', 'back', 'me', 'share'];
    for (var i = 0; i < keys.length; i++) {
      var rect = btns[keys[i]];
      if (rect && rect.width > 0 && rect.height > 0 && typeof rect.bottom === 'number' && rect.bottom > measured) {
        measured = rect.bottom;
      }
    }
    if (measured > 0) {
      if (measured > top) top = measured;
    } else {
      // 未拿到可见顶部按钮（旧客户端 / 胶囊尚未布局 / 接口不可用）时，按导航胶囊高度保守预留一行
      top += 44;
    }
    if (!(top >= 0)) top = 0;
    if (top > 160) top = 160;
    return Math.ceil(top);
  }

  function applyContentTop(px) {
    if (!(px >= 0)) return;
    if (px > 160) px = 160;
    document.documentElement.style.setProperty('--content-top', Math.ceil(px) + 'px');
  }

  function applyWindowMetrics() {
    var xhs = getXhs();
    var syncInfo = xhs && xhs.launchOptions && xhs.launchOptions.miniToolEnv && xhs.launchOptions.miniToolEnv.windowInfo;
    if (syncInfo) applyContentTop(computeContentTop(syncInfo));
    else applyContentTop(computeContentTop(null));

    function readFromApi() {
      getMiniToolForClient(9490, ['getWindowInfo']).then(function (mt) {
        if (!mt) return null;
        var info;
        try {
          info = mt.getWindowInfo();
        } catch (e) {
          return null;
        }
        return Promise.resolve(info).then(function (res) {
          if (res) applyContentTop(computeContentTop(res));
        }, function () {});
      }, function () {}).then(function () {}, function () {});
    }

    readFromApi();
    setTimeout(readFromApi, 300);
    setTimeout(readFromApi, 900);
    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(readFromApi, 120);
    });
    window.addEventListener('orientationchange', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(readFromApi, 300);
    });
  }

  /* ================= 小工具 DOM 基础 ================= */
  function byId(id) {
    return document.getElementById(id);
  }

  var toastTimer = null;
  function toast(text) {
    var el = byId('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2200);
  }

  /* ================= 音频（离线本地资源） ================= */
  function playSfx(kind, volume) {
    var src = SFX_SRC[kind] || SFX_SRC.tap;
    try {
      var a = new Audio(src);
      a.volume = typeof volume === 'number' ? volume : 1;
      var p = a.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) { /* ignore */ }
  }

  var voicePlayed = false;
  var voiceAudio = null;
  function tryPlayVoice() {
    if (voicePlayed) return;
    voicePlayed = true;
    try {
      if (!voiceAudio) {
        voiceAudio = new Audio(VOICE_SRC);
        voiceAudio.preload = 'auto';
      }
      voiceAudio.playbackRate = VOICE_PLAYBACK_RATE;
      voiceAudio.volume = 1;
      var p = voiceAudio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () { voicePlayed = false; });
      }
    } catch (e) {
      voicePlayed = false;
    }
  }

  /* ================= 画布工具与卡片合成（移植自原 card-composer.ts） ================= */
  var CARD_W = 1080;
  var CARD_H = 1440;
  var STAR_COLORS = ['#F3D285', '#C06CFF', '#4FE3E8', '#FFF1B8', '#FFFFFF'];

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var timer = setTimeout(function () { reject(new Error('image timeout')); }, 8000);
      img.onload = function () { clearTimeout(timer); resolve(img); };
      img.onerror = function () { clearTimeout(timer); reject(new Error('image error')); };
      img.src = src;
    });
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapTextLines(ctx, text, maxWidth, maxLines) {
    var lines = [];
    var cur = '';
    var chars = String(text || '').split('');
    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      if (ch === '\n') {
        lines.push(cur);
        cur = '';
        continue;
      }
      var test = cur + ch;
      if (cur !== '' && ctx.measureText(test).width > maxWidth) {
        if (lines.length === maxLines - 1) {
          var line = cur;
          while (line.length > 0 && ctx.measureText(line + '…').width > maxWidth) {
            line = line.slice(0, -1);
          }
          lines.push(line + '…');
          return lines;
        }
        lines.push(cur);
        cur = ch;
      } else {
        cur = test;
      }
    }
    if (cur !== '' || lines.length === 0) lines.push(cur);
    return lines.slice(0, maxLines);
  }

  function drawContainImage(ctx, img, cx, cy, maxW, maxH) {
    if (!img) return;
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    var scale = Math.min(maxW / iw, maxH / ih);
    var w = iw * scale;
    var h = ih * scale;
    ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);
  }

  function drawTextCentered(ctx, text, cx, y, color, font, maxWidth) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (maxWidth) ctx.fillText(text, cx, y, maxWidth);
    else ctx.fillText(text, cx, y);
    ctx.restore();
  }

  function drawCardBase(ctx, glowRGB) {
    ctx.fillStyle = '#06070D';
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    var glow = ctx.createRadialGradient(540, 620, 80, 540, 620, 620);
    glow.addColorStop(0, 'rgba(' + glowRGB + ',0.18)');
    glow.addColorStop(1, 'rgba(' + glowRGB + ',0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    var rnd = mulberry32(20261210);
    for (var i = 0; i < 22; i++) {
      var x = 70 + rnd() * (CARD_W - 140);
      var y = 60 + rnd() * (CARD_H - 140);
      var r = 2 + rnd() * 6;
      var alpha = 0.22 + rnd() * 0.5;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = STAR_COLORS[i % STAR_COLORS.length];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawHoloSheen(ctx, bandRGB) {
    var g = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    g.addColorStop(0.28, 'rgba(255,255,255,0)');
    g.addColorStop(0.44, 'rgba(' + bandRGB + ',0.1)');
    g.addColorStop(0.52, 'rgba(243,210,133,0.12)');
    g.addColorStop(0.62, 'rgba(255,255,255,0)');
    ctx.save();
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CARD_W, CARD_H);
    ctx.restore();
  }

  function drawFrame(ctx) {
    roundRectPath(ctx, 40, 40, CARD_W - 80, CARD_H - 80, 44);
    ctx.strokeStyle = 'rgba(243,210,133,0.8)';
    ctx.lineWidth = 3;
    ctx.stroke();
    roundRectPath(ctx, 58, 58, CARD_W - 116, CARD_H - 116, 34);
    ctx.strokeStyle = 'rgba(243,210,133,0.26)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // 人格卡（1080×1440）
  function composePersonaCard(opts) {
    return loadImage(opts.img).then(function (img) {
      var canvas = document.createElement('canvas');
      canvas.width = CARD_W;
      canvas.height = CARD_H;
      var ctx = canvas.getContext('2d');

      drawCardBase(ctx, opts.glowRGB);
      drawContainImage(ctx, img, 540, 660, 660, 520);
      drawHoloSheen(ctx, opts.bandRGB);
      drawFrame(ctx);

      drawTextCentered(ctx, '求职人格鉴定卡', 540, 122, '#F6D98F', '700 34px sans-serif');

      ctx.font = '700 32px sans-serif';
      var bw = Math.min(620, ctx.measureText(opts.badge).width + 84);
      var bx = (CARD_W - bw) / 2;
      roundRectPath(ctx, bx, 156, bw, 56, 28);
      ctx.fillStyle = 'rgba(243,210,133,0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(243,210,133,0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
      drawTextCentered(ctx, opts.badge, 540, 186, '#FFE9AD', '700 32px sans-serif', 560);

      drawTextCentered(ctx, opts.title, 540, 292, '#FFF6DE', '800 62px sans-serif', 920);
      drawTextCentered(ctx, opts.subtitle, 540, 352, '#F3D285', '700 36px sans-serif', 920);

      var divG = ctx.createLinearGradient(200, 0, 880, 0);
      divG.addColorStop(0, 'rgba(243,210,133,0)');
      divG.addColorStop(0.5, 'rgba(243,210,133,0.85)');
      divG.addColorStop(1, 'rgba(243,210,133,0)');
      ctx.fillStyle = divG;
      ctx.fillRect(200, 1006, 680, 2.5);

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      var vy = 1058;
      ctx.font = '700 36px sans-serif';
      ctx.fillStyle = '#FFF6DE';
      var vLines = wrapTextLines(ctx, opts.verdict, 880, 3);
      for (var i = 0; i < vLines.length; i++) {
        ctx.fillText(vLines[i], 100, vy);
        vy += 54;
      }
      vy += 10;
      ctx.font = '700 30px sans-serif';
      ctx.fillStyle = '#4FE3E8';
      ctx.fillText('学长解药', 100, vy);
      vy += 50;
      ctx.font = '400 32px sans-serif';
      ctx.fillStyle = '#D8FBFF';
      var aLines = wrapTextLines(ctx, opts.advice, 880, 2);
      for (var j = 0; j < aLines.length; j++) {
        ctx.fillText(aLines[j], 100, vy);
        vy += 46;
      }

      drawTextCentered(ctx, '避坑通关 ' + opts.surviveCount + '/5 · 直觉手速 ' + opts.avgReactionSec + 's · 今日锦鲤 ' + opts.rarity, 540, 1370, 'rgba(246,242,234,0.62)', '700 28px sans-serif', 940);
      return canvas.toDataURL('image/png');
    });
  }

  function drawTipRow(ctx, x, y, tag, text, rowBg, rowBorder, badgeBg, tagColor, textColor) {
    var w = 880;
    var h = 96;
    roundRectPath(ctx, x, y, w, h, 20);
    ctx.fillStyle = rowBg;
    ctx.fill();
    ctx.strokeStyle = rowBorder;
    ctx.lineWidth = 2;
    ctx.stroke();
    roundRectPath(ctx, x + 26, y + 22, 52, 52, 12);
    ctx.fillStyle = badgeBg;
    ctx.fill();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = tagColor;
    ctx.font = '700 34px sans-serif';
    ctx.fillText(tag, x + 52, y + 49);
    ctx.textAlign = 'left';
    ctx.fillStyle = textColor;
    ctx.font = '700 34px sans-serif';
    var tx = text;
    while (tx.length > 1 && ctx.measureText(tx).width > 720) {
      tx = tx.slice(0, -1);
    }
    ctx.fillText(tx, x + 104, y + 49);
  }

  // 锦鲤签（1080×1440）
  function composeKoiCard(opts) {
    return loadImage(opts.img).then(function (img) {
      var canvas = document.createElement('canvas');
      canvas.width = CARD_W;
      canvas.height = CARD_H;
      var ctx = canvas.getContext('2d');

      drawCardBase(ctx, '243,210,133');
      drawContainImage(ctx, img, 540, 490, 700, 500);
      drawHoloSheen(ctx, '243,210,133');
      drawFrame(ctx);

      drawTextCentered(ctx, '今日求职锦鲤', 540, 122, '#F3D285', '700 34px sans-serif');

      ctx.font = '700 30px sans-serif';
      var pillW = Math.max(96, ctx.measureText(opts.rarity).width + 56);
      var pillX = 986 - pillW;
      roundRectPath(ctx, pillX, 88, pillW, 54, 27);
      ctx.fillStyle = 'rgba(243,210,133,0.16)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(243,210,133,0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFE9AD';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(opts.rarity, pillX + pillW / 2, 116);

      drawTextCentered(ctx, opts.name, 540, 830, '#FFF6DE', '800 60px sans-serif', 900);
      drawTextCentered(ctx, opts.tag, 540, 894, '#F3D285', '700 36px sans-serif', 900);

      drawTipRow(ctx, 100, 952, '宜', opts.doText, 'rgba(79,227,232,0.14)', 'rgba(79,227,232,0.5)', 'rgba(79,227,232,0.28)', '#9BF7FA', '#EAFBFF');
      drawTipRow(ctx, 100, 1072, '忌', opts.dontText, 'rgba(255,92,141,0.14)', 'rgba(255,92,141,0.45)', 'rgba(255,92,141,0.28)', '#FFA8C2', '#FFE3EC');

      ctx.font = '700 34px sans-serif';
      var pw = Math.min(880, ctx.measureText(opts.punchline).width + 72);
      var px = (CARD_W - pw) / 2;
      roundRectPath(ctx, px, 1188, pw, 72, 36);
      ctx.fillStyle = 'rgba(243,210,133,0.15)';
      ctx.fill();
      drawTextCentered(ctx, opts.punchline, 540, 1225, '#FFE9AD', '700 34px sans-serif', 840);

      var q = '「' + opts.shareQuote + '」';
      var qSize = 30;
      ctx.font = '400 ' + qSize + 'px sans-serif';
      while (qSize > 20 && ctx.measureText(q).width > 900) {
        qSize -= 2;
        ctx.font = '400 ' + qSize + 'px sans-serif';
      }
      drawTextCentered(ctx, q, 540, 1326, 'rgba(246,242,234,0.75)', '400 ' + qSize + 'px sans-serif', 920);
      drawTextCentered(ctx, '投简历前先抽条锦鲤', 540, 1376, 'rgba(243,210,133,0.55)', '700 26px sans-serif');
      return canvas.toDataURL('image/png');
    });
  }

  /* ================= 保存 / 分享 / 发笔记 ================= */
  var saveBusy = null;
  var postBusy = false;

  function updateResultButtons() {
    var b1 = byId('save-persona-btn');
    var b2 = byId('save-koi-btn');
    var b3 = byId('post-note-btn');
    if (b1) {
      b1.textContent = saveBusy === 'persona' ? '合成中…' : '保存人格卡';
      b1.classList.toggle('busy', !!saveBusy || postBusy);
    }
    if (b2) {
      b2.textContent = saveBusy === 'koi' ? '合成中…' : '保存锦鲤签';
      b2.classList.toggle('busy', !!saveBusy || postBusy);
    }
    if (b3) {
      b3.textContent = postBusy ? '准备中…' : '发笔记晒一晒';
      b3.classList.toggle('busy', !!saveBusy || postBusy);
    }
  }

  // 9420+：writeTempFile（若存在）→ saveImageToPhotosAlbum
  function saveDataUrlRaw(dataUrl, okText) {
    return getMiniToolForClient(9420, ['saveImageToPhotosAlbum']).then(function (mt) {
      if (!mt) {
        toast('当前客户端版本过低，请升级小红书后再保存');
        return;
      }
      var filePathPromise;
      if (typeof mt.writeTempFile === 'function') {
        try {
          filePathPromise = Promise.resolve(mt.writeTempFile({ data: dataUrl })).then(function (res) {
            return (res && res.filePath) ? res.filePath : dataUrl;
          }, function () {
            return dataUrl;
          });
        } catch (e) {
          filePathPromise = Promise.resolve(dataUrl);
        }
      } else {
        filePathPromise = Promise.resolve(dataUrl);
      }
      return filePathPromise.then(function (filePath) {
        return Promise.resolve(mt.saveImageToPhotosAlbum({ filePath: filePath })).then(function () {
          toast(okText || '已保存到相册');
        });
      });
    }).catch(function (err) {
      var msg = String((err && (err.errMsg || err.message)) || err || '');
      var lower = msg.toLowerCase();
      if (lower.indexOf('cancel') >= 0 || msg.indexOf('取消') >= 0) {
        toast('已取消保存');
      } else if (lower.indexOf('auth') >= 0 || lower.indexOf('permission') >= 0 || lower.indexOf('deny') >= 0 || msg.indexOf('权限') >= 0) {
        toast('未获得相册权限，请在系统设置中允许后重试');
      } else {
        toast('保存失败，请稍后重试');
      }
    });
  }

  // 9530+：share({ type: 'card' })
  function shareCard() {
    getMiniToolForClient(9530, ['share']).then(function (mt) {
      if (!mt) {
        toast('当前版本暂不支持一键分享，可保存图片后分享');
        return null;
      }
      return Promise.resolve(mt.share({ type: 'card' })).then(function () {
        toast('已唤起分享面板');
      });
    }).catch(function (err) {
      var code = err && err.errCode;
      var msg = String((err && (err.errMsg || err.message)) || '');
      if (code === 15503) toast('今日分享次数已达上限，可保存图片后分享');
      else if (code === 15502) toast('当前环境暂不支持分享面板，请在真机全屏容器中体验');
      else if (code === 10001) toast('分享参数异常，请稍后重试');
      else if (code === 15501) toast('分享图片校验失败，请稍后重试');
      else if (msg.toLowerCase().indexOf('cancel') >= 0) toast('已取消分享');
      else toast('分享未完成，请稍后重试');
    });
  }

  // 9430+：writeTempFile → postNote({ pageType: 'photo_publish', mediaInfo.image_resources })
  function postNoteForResult() {
    if (saveBusy || postBusy || !state.result) return;
    getMiniToolForClient(9430, ['postNote', 'writeTempFile']).then(function (mt) {
      if (!mt) {
        toast('当前版本暂不支持发笔记，请升级小红书后重试');
        return null;
      }
      postBusy = true;
      updateResultButtons();
      var r = state.result;
      var p = r.persona;
      var arch = r.archetype;
      var bandRGB = arch === 'rebel' ? '255,92,141' : (arch === 'pure' ? '79,227,232' : '192,108,255');
      return composePersonaCard({
        img: personaImg(p.id, state.gender),
        glowRGB: bandRGB,
        bandRGB: bandRGB,
        badge: p.shareBadge,
        title: p.title,
        subtitle: p.subtitle,
        verdict: p.verdict,
        advice: p.antiAnxietyAdvice,
        surviveCount: r.surviveCount,
        avgReactionSec: r.avgReactionSec,
        rarity: r.card.rarity
      }).then(function (dataUrl) {
        return Promise.resolve(mt.writeTempFile({ data: dataUrl })).then(function (res) {
          var filePath = res && res.filePath;
          if (!filePath) throw new Error('writeTempFile failed');
          var title = '我的求职人格：' + p.title;
          if (title.length > 20) title = title.slice(0, 19) + '…';
          var content = '投递前抽到「' + r.card.name + '」（' + r.card.rarity + '），5 关求职防坑测试结果——' + p.title + '：' + p.subtitle + '。' + p.antiAnxietyAdvice + ' 避坑通关 ' + r.surviveCount + '/5，直觉手速 ' + r.avgReactionSec + 's，今日锦鲤 ' + r.card.rarity + '。快来测测你的求职人格！';
          if (content.length > 1000) content = content.slice(0, 998) + '…';
          return Promise.resolve(mt.postNote({
            title: title,
            content: content,
            pageType: 'photo_publish',
            mediaInfo: { image_resources: [{ url: filePath }] }
          }));
        });
      }).then(function () {
        postBusy = false;
        updateResultButtons();
        toast('已打开笔记发布页');
      }, function (err) {
        postBusy = false;
        updateResultButtons();
        var code = err && err.errCode;
        var msg = String((err && (err.errMsg || err.message)) || '');
        if (code === 15502) toast('当前环境不支持发笔记，请在真机全屏容器中体验');
        else if (msg.toLowerCase().indexOf('cancel') >= 0 || msg.indexOf('取消') >= 0) toast('已取消发笔记');
        else toast('发笔记未完成，请稍后重试');
      });
    }, function () {
      postBusy = false;
      updateResultButtons();
      toast('发笔记未完成，请稍后重试');
    });
  }

  /* ================= 状态 ================= */
  var state = {
    screen: 'draw',
    card: null,
    drawing: false,
    isFlipping: false,
    showBack: false,
    // quiz
    questions: [],
    qIndex: 0,
    selectedKey: null,
    timedOut: false,
    answering: false,
    reactionTimes: [],
    surviveCount: 0,
    mouthpieceHit: false,
    usedQuestionIds: [],
    timeLeft: QUIZ_TIME_LIMIT,
    // result
    result: null,
    gender: 'female',
    typeDone: false,
    showBurst: false,
    typedText: ''
  };

  var drawTimers = { swap: null, stopFlip: null, burstOff: null, back: null };
  var quizTimer = null;
  var typeTimer = null;
  var burstTimer = null;

  /* ================= 工具 ================= */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function personaImg(personaId, gender) {
    var key = PERSONA_KEY[personaId] || 'cpu_burn';
    return './assets/persona_' + key + '_' + (gender === 'male' ? 'm' : 'f') + '.webp';
  }

  function archetypeOf(personaId) {
    if (personaId === 'persona_trap_breaker' || personaId === 'persona_mouthpiece') return 'rebel';
    if (personaId === 'persona_charity' || personaId === 'persona_cpu_burn') return 'pure';
    return 'mind_reader';
  }

  function switchScreen(name) {
    state.screen = name;
    var names = ['draw', 'quiz', 'result'];
    for (var i = 0; i < names.length; i++) {
      var el = byId('screen-' + names[i]);
      if (el) el.classList.toggle('active', names[i] === name);
    }
  }

  /* ================= 抽签页 ================= */
  function pickWeightedCard() {
    var total = 0;
    var i;
    for (i = 0; i < CARDS.length; i++) total += (CARDS[i].probability || 0.1);
    var r = Math.random() * total;
    for (i = 0; i < CARDS.length; i++) {
      r -= (CARDS[i].probability || 0.1);
      if (r <= 0) return CARDS[i];
    }
    return CARDS[0];
  }

  function patchDrawnCardDom(card) {
    var key = KOI_KEY[card.id] || (card.category === 'trap' ? 'koi05' : 'koi01');
    var wrap = byId('koi-card-wrap');
    if (wrap) wrap.setAttribute('data-koi', key);
    var img = byId('koi-img');
    if (img) img.src = KOI_IMG[card.id] || './assets/koi01_ssr.webp';
    var sheen = byId('koi-sheen');
    if (sheen) sheen.style.background = KOI_HOLO[key] || KOI_HOLO.welcome;

    var hook = byId('draw-hook');
    if (hook) hook.classList.add('hidden');
    var row = byId('draw-title-row');
    if (row) row.classList.remove('hidden');
    var nameEl = byId('draw-card-name');
    if (nameEl) nameEl.textContent = card.name;
    var rarEl = byId('draw-rarity');
    if (rarEl) {
      rarEl.textContent = card.rarity;
      rarEl.className = 'koi-rarity-pill' + (card.category === 'trap' ? ' trap' : '');
    }
    var subEl = byId('draw-subtitle');
    if (subEl) {
      subEl.textContent = card.tag;
      subEl.classList.remove('hidden');
    }
    var backDo = byId('koi-back-do');
    if (backDo) backDo.textContent = card.do;
    var backDont = byId('koi-back-dont');
    if (backDont) backDont.textContent = card.dont;
    var pl = byId('draw-punchline');
    if (pl) {
      pl.textContent = card.punchline;
      pl.classList.remove('hidden');
      pl.classList.remove('show');
      void pl.offsetWidth;
      pl.classList.add('show');
    }
  }

  function renderPokoGrid() {
    var grid = byId('poko-grid');
    if (!grid) return;
    var html = '';
    for (var i = 0; i < POKO_WORDS.length; i++) {
      var tone = POKO_TONES[i % POKO_TONES.length];
      var delay = (-(i * 0.23).toFixed(2)) + 's';
      html += '<button type="button" class="poko-cell" style="animation-delay:' + delay + '" data-action="poke" data-idx="' + i + '">' +
        '<span class="poko-dome ' + tone + '">' +
        '<span class="poko-shine"></span>' +
        '<span class="poko-word">' + POKO_WORDS[i] + '</span>' +
        '<span class="poko-num">' + (i + 1) + '</span>' +
        '</span>' +
        '</button>';
    }
    grid.innerHTML = html;
  }

  function renderDraw() {
    var card = state.card;
    var board = byId('draw-board');
    var clip = byId('koi-stage-clip');
    var hook = byId('draw-hook');
    var row = byId('draw-title-row');
    var sub = byId('draw-subtitle');
    var pl = byId('draw-punchline');
    var wrap = byId('koi-card-wrap');
    var cardEl = byId('koi-card');
    if (!hook || !row || !sub || !pl || !wrap || !cardEl || !board || !clip) return;
    if (!card) {
      board.classList.remove('hidden');
      clip.classList.add('hidden');
      renderPokoGrid();
      hook.classList.remove('hidden');
      row.classList.add('hidden');
      sub.classList.add('hidden');
      pl.classList.add('hidden');
      pl.classList.remove('show');
      cardEl.classList.remove('show-back');
      wrap.removeAttribute('data-koi');
      wrap.className = 'koi-card-wrap';
    } else {
      board.classList.add('hidden');
      clip.classList.remove('hidden');
      patchDrawnCardDom(card);
      cardEl.classList.toggle('show-back', !!state.showBack);
      if (!state.drawing) wrap.className = 'koi-card-wrap';
    }
    renderDrawFooter();
  }

  function renderDrawFooter() {
    var footer = byId('draw-footer');
    if (!footer) return;
    var html;
    if (!state.card) {
      html = '<p class="draw-wait-hint">戳上面任意一个泡泡，或让锦鲤帮你随机挑一个</p>' +
        '<button type="button" class="btn btn-gold btn-block" data-action="draw">手气随机 · 帮我戳一个</button>';
    } else {
      html = '<div class="footer-row">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-action="draw">重抽一签</button>' +
        '<button type="button" class="btn btn-gold btn-sm" data-action="start-quiz">接住星运 · 闯 5 关</button>' +
        '</div>';
    }
    footer.innerHTML = html;
    footer.classList.toggle('busy', !!state.drawing);
  }

  function showDrawBurst(card) {
    var layer = byId('draw-burst');
    if (!layer) return;
    var key = KOI_KEY[card.id] || 'welcome';
    var colors = KOI_STAR_COLORS[key] || KOI_STAR_COLORS.welcome;
    var parts = ['<span class="reveal-ring"></span><span class="reveal-ring ring-2"></span>'];
    for (var i = 0; i < 16; i++) {
      var star = (i === 4 || i === 7 || i === 10 || i === 13 || i === 15);
      var angle = (Math.PI * 2 * i) / 16 + (i % 2 ? 0.16 : 0);
      var radius = 150 + (i % 4) * 34;
      var dx = Math.round(Math.cos(angle) * radius);
      var dy = Math.round(Math.sin(angle) * radius * 0.9) - 20;
      var rot = (i % 2 ? 1 : -1) * (140 + i * 22);
      var color = colors[i % colors.length];
      var delay = (i % 5) * 25;
      parts.push('<span class="cf-item ' + (star ? 'cf-star' : 'cf-ribbon') + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--rot:' + rot + 'deg;--cf-color:' + color + ';animation-delay:' + delay + 'ms"></span>');
    }
    layer.innerHTML = parts.join('');
    layer.classList.remove('hidden');
  }

  function hideDrawBurst() {
    var layer = byId('draw-burst');
    if (layer) {
      layer.classList.add('hidden');
      layer.innerHTML = '';
    }
  }

  function clearDrawTimers() {
    clearTimeout(drawTimers.swap);
    clearTimeout(drawTimers.stopFlip);
    clearTimeout(drawTimers.burstOff);
    clearTimeout(drawTimers.back);
  }

  function handleDrawAction() {
    if (state.screen !== 'draw' || state.drawing) return;
    if (state.card) {
      resetDraw();
      return;
    }
    pokeCell(Math.floor(Math.random() * POKO_WORDS.length));
  }

  function resetDraw() {
    if (state.screen !== 'draw' || state.drawing) return;
    clearDrawTimers();
    hideDrawBurst();
    state.card = null;
    state.showBack = false;
    state.isFlipping = false;
    state.drawing = false;
    playSfx('tap', 0.5);
    renderDraw();
  }

  // 戳破一个洞洞乐泡泡 → 爆出今日锦鲤签
  function pokeCell(idx) {
    if (state.screen !== 'draw' || state.drawing || state.card || !CARDS.length) return;
    if (typeof idx !== 'number' || idx < 0 || idx >= POKO_WORDS.length) return;
    tryPlayVoice();
    playSfx('shua', 0.45);
    vibrate('light');
    state.drawing = true;
    state.showBack = false;
    var grid = byId('poko-grid');
    var cell = grid ? grid.querySelector('.poko-cell[data-idx="' + idx + '"]') : null;
    if (cell) cell.classList.add('popping');
    var footer = byId('draw-footer');
    if (footer) footer.classList.add('busy');

    var picked = pickWeightedCard();
    clearDrawTimers();

    drawTimers.swap = setTimeout(function () {
      if (state.screen !== 'draw') return;
      state.card = picked;
      state.isFlipping = true;
      renderDraw();
      var wrap = byId('koi-card-wrap');
      if (wrap) wrap.className = 'koi-card-wrap card-enter';
      showDrawBurst(picked);
      playSfx('reveal', 0.55);
      vibrate('medium');
    }, 420);

    drawTimers.stopFlip = setTimeout(function () {
      state.isFlipping = false;
    }, 950);

    drawTimers.burstOff = setTimeout(function () {
      hideDrawBurst();
    }, 1550);

    drawTimers.back = setTimeout(function () {
      if (state.screen !== 'draw') return;
      state.drawing = false;
      state.showBack = true;
      var cardEl = byId('koi-card');
      if (cardEl) cardEl.classList.add('show-back');
      playSfx('tap', 0.5);
      renderDrawFooter();
    }, 1500);
  }

  function handleFlipCard() {
    if (state.screen !== 'draw' || !state.card || state.drawing || state.isFlipping) return;
    tryPlayVoice();
    state.showBack = !state.showBack;
    var cardEl = byId('koi-card');
    if (cardEl) cardEl.classList.toggle('show-back', state.showBack);
    playSfx('tap', 0.6);
  }

  /* ================= 闯关页 ================= */
  function selectQuestions() {
    var exclude = {};
    var i;
    for (i = 0; i < state.usedQuestionIds.length; i++) exclude[state.usedQuestionIds[i]] = 1;
    var byStage = {};
    var stages = [];
    for (i = 0; i < QUESTIONS.length; i++) {
      var q = QUESTIONS[i];
      if (exclude[q.id]) continue;
      if (!byStage[q.stage]) {
        byStage[q.stage] = [];
        stages.push(q.stage);
      }
      byStage[q.stage].push(q);
    }
    stages.sort(function (a, b) { return a - b; });
    var selected = [];
    for (i = 0; i < stages.length; i++) {
      var arr = byStage[stages[i]];
      selected.push(arr[Math.floor(Math.random() * arr.length)]);
    }
    if (selected.length < QUIZ_COUNT) {
      var chosen = {};
      for (i = 0; i < selected.length; i++) chosen[selected[i].id] = 1;
      var rest = QUESTIONS.filter(function (qq) { return !chosen[qq.id] && !exclude[qq.id]; });
      var need = QUIZ_COUNT - selected.length;
      var fallbackPool = rest.length >= need ? rest : QUESTIONS.filter(function (qq) { return !chosen[qq.id]; });
      var shuffled = shuffle(fallbackPool);
      for (i = 0; i < need && i < shuffled.length; i++) selected.push(shuffled[i]);
    }
    return selected.slice(0, QUIZ_COUNT);
  }

  function markQuestionUsed(q) {
    if (q && state.usedQuestionIds.indexOf(q.id) < 0) state.usedQuestionIds.push(q.id);
  }

  function startQuiz() {
    if (state.screen !== 'draw' || !state.card || state.drawing) return;
    if (!QUESTIONS.length) {
      toast('题库加载异常，请重新打开小工具');
      return;
    }
    state.usedQuestionIds = [];
    state.questions = selectQuestions();
    state.qIndex = 0;
    state.surviveCount = 0;
    state.mouthpieceHit = false;
    state.reactionTimes = [];
    state.selectedKey = null;
    state.timedOut = false;
    state.answering = true;
    state.timeLeft = QUIZ_TIME_LIMIT;
    state.result = null;
    state.typeDone = false;
    state.showBurst = false;
    hideDrawBurst();
    playSfx('tap', 0.6);
    switchScreen('quiz');
    renderQuiz();
    startQuizTimer();
  }

  function stopQuizTimer() {
    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }
  }

  function startQuizTimer() {
    stopQuizTimer();
    quizTimer = setInterval(function () {
      if (state.screen !== 'quiz' || !state.answering) return;
      if (document.hidden) return;
      state.timeLeft = Math.max(0, Math.round((state.timeLeft - 0.1) * 10) / 10);
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        handleTimeout();
        return;
      }
      updateQuizTimerDom();
      var tenth = Math.round(state.timeLeft * 10);
      if (state.timeLeft <= 3 && tenth % 10 === 0) {
        playSfx('tap', 0.45);
      }
    }, 100);
  }

  function updateQuizTimerDom() {
    var el = byId('quiz-timer-text');
    var bar = byId('quiz-progress-bar');
    var low = state.timeLeft <= 3;
    if (el) {
      var label;
      if (state.timedOut) label = '已超时';
      else if (state.selectedKey) label = '已作答';
      else label = state.timeLeft.toFixed(1) + 's';
      el.textContent = label;
      el.className = 'quiz-timer' + (low ? ' low' : '');
    }
    if (bar) {
      var pct = Math.max(0, Math.min(100, (state.timeLeft / QUIZ_TIME_LIMIT) * 100));
      bar.style.width = pct + '%';
      bar.className = 'quiz-progress-bar' + (low ? ' low' : '');
    }
  }

  function handleTimeout() {
    if (state.screen !== 'quiz' || !state.answering) return;
    stopQuizTimer();
    var q = state.questions[state.qIndex];
    state.timedOut = true;
    state.selectedKey = null;
    state.answering = false;
    state.reactionTimes.push(QUIZ_TIME_LIMIT);
    markQuestionUsed(q);
    vibrate('light');
    renderQuiz();
  }

  function handleSelectOption(key) {
    if (state.screen !== 'quiz' || !state.answering) return;
    var q = state.questions[state.qIndex];
    if (!q) return;
    var opt = null;
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].key === key) {
        opt = q.options[i];
        break;
      }
    }
    if (!opt) return;
    stopQuizTimer();
    state.answering = false;
    state.timedOut = false;
    state.selectedKey = key;
    var spent = Math.max(0.4, Math.round((QUIZ_TIME_LIMIT - state.timeLeft) * 10) / 10);
    state.reactionTimes.push(spent);
    if (opt.outcome === 'survive' || opt.outcome === 'mouthpiece') state.surviveCount += 1;
    if (opt.outcome === 'mouthpiece') state.mouthpieceHit = true;
    markQuestionUsed(q);
    playSfx('tap', 0.6);
    renderQuiz();
  }

  function handleNextQuestion() {
    if (state.screen !== 'quiz') return;
    if (state.answering) return;
    if (state.qIndex >= state.questions.length - 1) {
      finishQuiz();
      return;
    }
    state.qIndex += 1;
    state.selectedKey = null;
    state.timedOut = false;
    state.timeLeft = QUIZ_TIME_LIMIT;
    state.answering = true;
    playSfx('tap', 0.5);
    renderQuiz();
    startQuizTimer();
  }

  function renderQuiz() {
    var scroll = byId('quiz-scroll');
    if (!scroll) return;
    var q = state.questions[state.qIndex];
    if (!q) return;
    var answered = !state.answering;
    var html = '<div class="quiz-inner">';
    if (state.card) {
      html += '<div class="carry-bar">' +
        '<span class="carry-rarity' + (state.card.category === 'trap' ? ' trap' : '') + '">' + state.card.rarity + '</span>' +
        '<span class="carry-name">手持「' + state.card.name + '」· ' + state.card.tag + '</span>' +
        '</div>';
    }
    html += '<div class="quiz-meta-row">' +
      '<span class="quiz-step">第 ' + (state.qIndex + 1) + ' / ' + state.questions.length + ' 关 · ' + q.stageName + '</span>' +
      '<span class="quiz-timer" id="quiz-timer-text"></span>' +
      '</div>';
    html += '<div class="quiz-progress"><div class="quiz-progress-bar" id="quiz-progress-bar"></div></div>';
    html += '<div class="quiz-main">';
    html += '<span class="quiz-scene">' + q.sceneTag + '</span>';
    html += '<div class="quiz-question">' + q.hrQuestion + '</div>';
    html += '<div class="quiz-options">';
    for (var i = 0; i < q.options.length; i++) {
      var o = q.options[i];
      var cls = 'quiz-opt';
      if (answered) {
        cls += ' locked';
        if (state.selectedKey === o.key) cls += ' picked';
        else if (state.selectedKey) cls += ' dim';
      }
      html += '<button type="button" class="' + cls + '" data-action="select-opt" data-key="' + o.key + '">' +
        '<span class="quiz-opt-key">' + o.key + '</span>' +
        '<span class="quiz-opt-text">' + o.text + '</span>' +
        '</button>';
    }
    html += '</div>';
    if (answered) {
      html += '<div class="quiz-explain">';
      if (state.timedOut) {
        html += '<div class="explain-row explain-timeout"><span class="explain-badge">超时</span><span class="explain-text">' + q.timeoutOS + '</span></div>';
      } else {
        var picked = null;
        for (var k = 0; k < q.options.length; k++) {
          if (q.options[k].key === state.selectedKey) {
            picked = q.options[k];
            break;
          }
        }
        if (picked) {
          html += '<div class="explain-row explain-inner"><span class="explain-badge">潜台词</span><span class="explain-text">' + picked.hrInnerOS + '</span></div>';
          html += '<div class="explain-row explain-tip"><span class="explain-badge">防坑</span><span class="explain-text">' + picked.seniorTip + '</span></div>';
        }
      }
      html += '</div>';
      var isLast = state.qIndex >= state.questions.length - 1;
      html += '<div class="quiz-foot"><button type="button" class="btn btn-next btn-block" data-action="next-question">' + (isLast ? '揭晓我的求职人格' : '下一关') + '</button></div>';
    }
    html += '</div>';
    html += '</div>';
    scroll.innerHTML = html;
    scroll.scrollTop = 0;
    updateQuizTimerDom();
  }

  /* ================= 结果页 ================= */
  function evaluateResult() {
    var card = state.card;
    var isTrap = !!(card && card.category === 'trap');
    var survive = Math.max(0, Math.min(QUIZ_COUNT, state.surviveCount));
    var total = 0;
    for (var t = 0; t < state.reactionTimes.length; t++) total += state.reactionTimes[t];
    var avg = state.reactionTimes.length ? total / state.reactionTimes.length : 4.0;
    var avgSec = Number(avg.toFixed(1));
    var matched = PERSONAS[PERSONAS.length - 1];
    for (var i = 0; i < PERSONAS.length; i++) {
      var p = PERSONAS[i];
      var r = p.matchRule || {};
      if (survive < r.minSurvive || survive > r.maxSurvive) continue;
      if (typeof r.maxAvgSec === 'number' && avgSec > r.maxAvgSec) continue;
      if (r.requireMouthpiece && !state.mouthpieceHit) continue;
      if (r.requireTrapCard && !isTrap) continue;
      matched = p;
      break;
    }
    return {
      persona: matched,
      card: card,
      archetype: archetypeOf(matched.id),
      surviveCount: survive,
      avgReactionSec: avgSec,
      gender: state.gender
    };
  }

  function buildPersonaBurst() {
    var parts = ['<div class="persona-burst" id="persona-burst" aria-hidden="true"><span class="reveal-ring"></span><span class="reveal-ring ring-2"></span>'];
    for (var i = 0; i < 14; i++) {
      var star = (i === 3 || i === 6 || i === 8 || i === 11);
      var angle = (Math.PI * 2 * i) / 14;
      var radius = 150 + (i % 3) * 30;
      var dx = Math.round(Math.cos(angle) * radius);
      var dy = Math.round(Math.sin(angle) * radius);
      var rot = (i % 2 ? 1 : -1) * (160 + i * 20);
      var delay = (i % 4) * 30;
      parts.push('<span class="cf-item ' + (star ? 'cf-star' : 'cf-ribbon') + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--rot:' + rot + 'deg;--cf-color:' + CONFETTI_COLORS[i % CONFETTI_COLORS.length] + ';animation-delay:' + delay + 'ms"></span>');
    }
    parts.push('</div>');
    return parts.join('');
  }

  function removePersonaBurst() {
    var el = byId('persona-burst');
    if (el && el.parentNode) el.parentNode.removeChild(el);
    var pc = byId('persona-card');
    if (pc) pc.classList.remove('reveal-enter');
  }

  function stopTypewriter() {
    if (typeTimer) {
      clearInterval(typeTimer);
      typeTimer = null;
    }
  }

  function completeTypewriter() {
    stopTypewriter();
    if (!state.result) return;
    var el = byId('typed-verdict');
    if (el) el.textContent = state.result.persona.verdict;
    var cur = byId('typed-cursor');
    if (cur) cur.classList.add('hidden');
    var advice = byId('advice-wrap');
    if (advice) advice.classList.add('show');
    state.typeDone = true;
  }

  function startTypewriter() {
    stopTypewriter();
    var full = state.result ? state.result.persona.verdict : '';
    var i = 0;
    var el = byId('typed-verdict');
    var cur = byId('typed-cursor');
    var advice = byId('advice-wrap');
    if (advice) advice.classList.remove('show');
    if (el) el.textContent = '';
    if (cur) cur.classList.remove('hidden');
    state.typeDone = false;
    typeTimer = setInterval(function () {
      i += 2;
      if (i >= full.length) {
        completeTypewriter();
        return;
      }
      if (el) el.textContent = full.slice(0, i);
    }, 28);
  }

  function skipTyping() {
    if (!state.result || state.typeDone) return;
    completeTypewriter();
  }

  function renderResult() {
    var scroll = byId('result-scroll');
    if (!scroll || !state.result) return;
    var r = state.result;
    var p = r.persona;
    var card = r.card;
    var gender = state.gender || 'female';
    var html = '';
    html += '<div class="result-head-row">' +
      '<span class="result-label">求职人格鉴定卡</span>' +
      '<div class="gender-toggle">' +
      '<button type="button" class="gender-opt' + (gender === 'female' ? ' on' : '') + '" data-action="set-gender" data-gender="female">女</button>' +
      '<button type="button" class="gender-opt' + (gender === 'male' ? ' on' : '') + '" data-action="set-gender" data-gender="male">男</button>' +
      '</div>' +
      '</div>';
    html += '<div class="result-body">';
    html += '<span class="persona-badge">' + p.shareBadge + '</span>';
    html += '<div class="persona-title">' + p.title + '</div>';
    html += '<div class="persona-sub">' + p.subtitle + '</div>';
    html += '<div class="holo-stage" id="holo-stage">';
    if (state.showBurst) html += buildPersonaBurst();
    html += '<div class="persona-card archetype-' + r.archetype + (state.showBurst ? ' reveal-enter' : '') + '" id="persona-card">' +
      '<img id="persona-img" class="persona-img" src="' + personaImg(p.id, gender) + '" alt="' + p.title + '" />' +
      '<span class="persona-sheen"></span>' +
      '</div>' +
      '</div>';
    html += '<div class="result-hud">';
    html += '<div class="stats-row">' +
      '<div class="stat-col"><div class="stat-value stat-gold">' + r.surviveCount + '/' + QUIZ_COUNT + '</div><div class="stat-label">避坑通关</div></div>' +
      '<div class="stat-divider"></div>' +
      '<div class="stat-col"><div class="stat-value stat-cyan">' + r.avgReactionSec + 's</div><div class="stat-label">直觉手速</div></div>' +
      '<div class="stat-divider"></div>' +
      '<div class="stat-col"><div class="stat-value stat-purple">' + card.rarity + '</div><div class="stat-label">今日锦鲤</div></div>' +
      '</div>';
    html += '<div class="verdict-box" data-action="skip-typing">' +
      '<span id="typed-verdict">' + (state.typeDone ? p.verdict : '') + '</span>' +
      '<span id="typed-cursor" class="typing-cursor' + (state.typeDone ? ' hidden' : '') + '">▌</span>' +
      '</div>';
    html += '<div class="advice-wrap' + (state.typeDone ? ' show' : '') + '" id="advice-wrap">' +
      '<div class="advice-label">学长解药</div>' +
      '<div class="advice-text">' + p.antiAnxietyAdvice + '</div>' +
      '</div>';
    html += '</div>';
    html += '</div>';
    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-gold btn-sm" id="save-persona-btn" data-action="save-persona">保存人格卡</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="save-koi-btn" data-action="save-koi">保存锦鲤签</button>' +
      '</div>';
    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-pink btn-sm" id="post-note-btn" data-action="post-note">发笔记晒一晒</button>' +
      '<button type="button" class="btn btn-gold-outline btn-sm" data-action="share">分享给好友</button>' +
      '</div>';
    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="replay">再抽一签 · 重新测一次</button>' +
      '</div>';
    html += '<p class="result-footnote">结果仅供娱乐与求职防坑参考，愿你拿到心仪 Offer ～</p>';
    scroll.innerHTML = html;
    scroll.scrollTop = 0;
    updateResultButtons();
  }

  function finishQuiz() {
    if (state.screen !== 'quiz') return;
    stopQuizTimer();
    state.result = evaluateResult();
    state.typeDone = false;
    state.showBurst = true;
    switchScreen('result');
    renderResult();
    playSfx('reveal', 0.8);
    vibrate('medium');
    clearTimeout(burstTimer);
    burstTimer = setTimeout(function () {
      state.showBurst = false;
      removePersonaBurst();
    }, 1400);
    startTypewriter();
  }

  function switchGender(g) {
    if (!state.result || (g !== 'female' && g !== 'male') || state.gender === g) return;
    state.gender = g;
    state.result.gender = g;
    var img = byId('persona-img');
    if (img) img.src = personaImg(state.result.persona.id, g);
    var opts = document.querySelectorAll('.gender-opt');
    for (var i = 0; i < opts.length; i++) {
      opts[i].classList.toggle('on', opts[i].getAttribute('data-gender') === g);
    }
    playSfx('tap', 0.5);
  }

  /* ================= 保存动作 ================= */
  function savePersonaCard() {
    if (saveBusy || postBusy || !state.result) return;
    var r = state.result;
    var p = r.persona;
    var arch = r.archetype;
    var bandRGB = arch === 'rebel' ? '255,92,141' : (arch === 'pure' ? '79,227,232' : '192,108,255');
    saveBusy = 'persona';
    updateResultButtons();
    composePersonaCard({
      img: personaImg(p.id, state.gender),
      glowRGB: bandRGB,
      bandRGB: bandRGB,
      badge: p.shareBadge,
      title: p.title,
      subtitle: p.subtitle,
      verdict: p.verdict,
      advice: p.antiAnxietyAdvice,
      surviveCount: r.surviveCount,
      avgReactionSec: r.avgReactionSec,
      rarity: r.card.rarity
    }).then(function (dataUrl) {
      return saveDataUrlRaw(dataUrl, '人格卡已保存到相册');
    }, function () {
      toast('合成人格卡失败，请稍后重试');
    }).then(function () {
      saveBusy = null;
      updateResultButtons();
    }, function () {
      saveBusy = null;
      updateResultButtons();
    });
  }

  function saveKoiCard() {
    if (saveBusy || postBusy || !state.result) return;
    var card = state.result.card;
    saveBusy = 'koi';
    updateResultButtons();
    composeKoiCard({
      img: KOI_IMG[card.id] || './assets/koi01_ssr.webp',
      rarity: card.rarity,
      name: card.name,
      tag: card.tag,
      doText: card.do,
      dontText: card.dont,
      punchline: card.punchline,
      shareQuote: card.shareQuote
    }).then(function (dataUrl) {
      return saveDataUrlRaw(dataUrl, '锦鲤签已保存到相册');
    }, function () {
      toast('合成锦鲤签失败，请稍后重试');
    }).then(function () {
      saveBusy = null;
      updateResultButtons();
    }, function () {
      saveBusy = null;
      updateResultButtons();
    });
  }

  /* ================= 重玩 ================= */
  function replay() {
    if (saveBusy || postBusy) return;
    stopTypewriter();
    stopQuizTimer();
    clearTimeout(burstTimer);
    clearTimeout(drawTimers.swap);
    clearTimeout(drawTimers.stopFlip);
    clearTimeout(drawTimers.burstOff);
    clearTimeout(drawTimers.back);
    state.card = null;
    state.drawing = false;
    state.isFlipping = false;
    state.showBack = false;
    state.result = null;
    state.typeDone = false;
    state.showBurst = false;
    state.questions = [];
    state.qIndex = 0;
    state.selectedKey = null;
    state.timedOut = false;
    state.answering = false;
    state.timeLeft = QUIZ_TIME_LIMIT;
    hideDrawBurst();
    switchScreen('draw');
    renderDraw();
    playSfx('tap', 0.5);
  }

  /* ================= 事件分发 ================= */
  function handleAction(action, el, e) {
    switch (action) {
      case 'draw':
        handleDrawAction();
        break;
      case 'poke':
        pokeCell(parseInt(el.getAttribute('data-idx'), 10));
        break;
      case 'flip-card':
        handleFlipCard();
        break;
      case 'start-quiz':
        startQuiz();
        break;
      case 'select-opt':
        handleSelectOption(el.getAttribute('data-key'));
        break;
      case 'next-question':
        handleNextQuestion();
        break;
      case 'skip-typing':
        skipTyping();
        break;
      case 'set-gender':
        switchGender(el.getAttribute('data-gender'));
        break;
      case 'save-persona':
        savePersonaCard();
        break;
      case 'save-koi':
        saveKoiCard();
        break;
      case 'post-note':
        postNoteForResult();
        break;
      case 'share':
        shareCard();
        break;
      case 'replay':
        replay();
        break;
      default:
        break;
    }
  }

  function onDocumentClick(e) {
    tryPlayVoice();
    var target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    var el = target.closest('[data-action]');
    if (!el) return;
    handleAction(el.getAttribute('data-action'), el, e);
  }

  function updateAppHeight() {
    document.documentElement.style.setProperty('--app-height', window.innerHeight + 'px');
  }

  function preloadImages(list) {
    for (var i = 0; i < list.length; i++) {
      try {
        var im = new Image();
        im.src = list[i];
      } catch (e) { /* ignore */ }
    }
  }

  function init() {
    updateAppHeight();
    applyWindowMetrics();
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) tryPlayVoice();
    });
    window.addEventListener('resize', function () {
      updateAppHeight();
    });
    preloadImages([
      './assets/koi01_ssr.webp',
      './assets/koi02_sr.webp',
      './assets/koi03_real.webp',
      './assets/koi04_r.webp',
      './assets/koi05_trap.webp'
    ]);
    switchScreen('draw');
    renderDraw();
    tryPlayVoice();
  }

  init();
})();
