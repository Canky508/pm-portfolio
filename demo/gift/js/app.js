(function () {
  'use strict';

  /* ================= 静态数据（来自原兴趣卡 server/src/gifts/gifts.constants.ts） ================= */
  var RARITY_LABEL = { common: '普通', rare: '稀有', legendary: '传说' };
  var BOX = {
    box1: './assets/box_1.webp',
    box2: './assets/box_2.webp',
    box3: './assets/box_3.webp',
    box4: './assets/box_4.webp'
  };

  var GIFTS = [
    {
      id: 'coal_sock', name: '圣诞老人的欠条煤炭袜', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_coal_sock.webp', boxImage: BOX.box1,
      tagline: '叮！圣诞老人今年预算超支，先给你塞块热乎煤炭，剩下的明年画饼补发！',
      description: '红白圣诞袜里探出一块眼神无辜的呆萌小煤炭，虽然略显寒酸，但冬天烤火还挺暖和。'
    },
    {
      id: 'boss_pie', name: '老板画的 3D 超级大饼', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_boss_pie.webp', boxImage: BOX.box2,
      tagline: '热气腾腾的年终画饼！色泽金黄香气扑鼻，唯一缺点是——咬下去全是空气！',
      description: '顶着迷你金皇冠的 3D 立体脆皮大饼，附赠无限遐想，建议仅供观赏切勿当真。'
    },
    {
      id: 'snowman', name: '会讲冷笑话的雪人', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_snowman.webp', boxImage: BOX.box1,
      tagline: '它一开口室温直降十度，但答应承包你整个冬天的尴尬冷场！',
      description: '自带脱口秀技能的折纸小雪人，冷到极致就是暖。'
    },
    {
      id: 'cookie', name: '越吃越瘦姜饼小人', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_cookie.webp', boxImage: BOX.box2,
      tagline: '咬掉它的头它也不会生气，热量自动转移到讨厌的人身上（仅限今晚）。',
      description: '肉桂蜂蜜味低多边形姜饼人，零卡路里奇迹甜点。'
    },
    {
      id: 'gloves', name: '偷走懒觉的魔法手套', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_gloves.webp', boxImage: BOX.box1,
      tagline: '戴上它打字翻倍、抢红包必中最大，就是不太适合用来写年终总结。',
      description: '冬日暖手又加手速的圣诞魔法针织手套。'
    },
    {
      id: 'boots', name: '踩屎感雪地小靴子', rarity: 'common', rarityLabel: RARITY_LABEL.common,
      image: './assets/gift_boots.webp', boxImage: BOX.box2,
      tagline: '踩进雪里会发出咯吱咯吱解压神音，走一步好运加一格！',
      description: '雪花雕纹圣诞红靴，防滑保暖还自带彩虹步态特效。'
    },
    {
      id: 'coriander_cookie', name: '香菜味圣诞姜饼人', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_coriander_cookie.webp', boxImage: BOX.box3,
      tagline: '警告！前方高能翠绿暴击！爱它的人狂喜，恨它的人已连夜退订圣诞节！',
      description: '头顶豪华新鲜香菜王冠的神秘姜饼人，甜咸脆香一步到位。'
    },
    {
      id: 'shield_headphones', name: '防催婚结界降噪耳机', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_shield_headphones.webp', boxImage: BOX.box3,
      tagline: '一键开启物理静音结界：亲戚问对象、问工资、问年终奖，全部自动转成圣诞颂歌！',
      description: '圣诞红金配色能量护盾耳机，过节回家必备保命神器。'
    },
    {
      id: 'clown', name: '午夜神秘小丑玩偶', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_clown.webp', boxImage: BOX.box3,
      tagline: '礼盒刚开它就对你咧嘴一笑……别怕，它只是来提醒你：今年的小丑竟是你自己？',
      description: '彩色爆炸头低多边形小丑玩偶，自带喜剧人光环。'
    },
    {
      id: 'console', name: '复古掌上摸鱼游戏机', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_console.webp', boxImage: BOX.box3,
      tagline: '自带老板雷达感应！脚步声靠近 3 米内自动切屏成 Excel 表格！',
      description: '复古星光掌机，上班摸鱼与下班解压双修神物。'
    },
    {
      id: 'stopwatch', name: '时间暂停黄金秒表', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_stopwatch.webp', boxImage: BOX.box3,
      tagline: '按下它，周末就能延长 48 小时！副作用是周一早高峰还是逃不掉。',
      description: '精雕细琢的黄金时间怀表，专门用来偷走最快乐的周末时光。'
    },
    {
      id: 'mask', name: '剧场幻影假面', rarity: 'rare', rarityLabel: RARITY_LABEL.rare,
      image: './assets/gift_mask.webp', boxImage: BOX.box3,
      tagline: '戴上它，社恐秒变社交悍匪！摘下来后请自行承担社死后果。',
      description: '华丽金边节日假面，派对全场焦点制造机。'
    },
    {
      id: 'monday_remote', name: '周一消失魔法遥控器', rarity: 'legendary', rarityLabel: RARITY_LABEL.legendary,
      image: './assets/gift_monday_remote.webp', boxImage: BOX.box4,
      tagline: '【传说神迹】轻轻一按，地球日历直接跳过星期一！全人类打工人为你起立鼓掌！',
      description: '镶嵌发光虹彩水晶大红叉按钮的传说级遥控器，堪称本年度最强许愿神器。'
    },
    {
      id: 'hair_potion', name: '永不秃头极光生发魔药', rarity: 'legendary', rarityLabel: RARITY_LABEL.legendary,
      image: './assets/gift_hair_potion.webp', boxImage: BOX.box4,
      tagline: '【传说神迹】熬夜再狠发际线也纹丝不动！发量多到理发师看见你就叹气！',
      description: '装满北极极光液体的四角星水晶魔药瓶，守护当代年轻人的最后尊严。'
    },
    {
      id: 'gpu', name: '圣诞限定 RGB 神级显卡', rarity: 'legendary', rarityLabel: RARITY_LABEL.legendary,
      image: './assets/gift_gpu.webp', boxImage: BOX.box4,
      tagline: '【传说神迹】圣诞老人亲自翻遍北极矿场挖出来的梦幻神卡，帧率拉满直冲云霄！',
      description: '双风扇发光圣诞冬青限定版显卡，游戏玩家梦寐以求的终极战利品。'
    },
    {
      id: 'castle', name: '极光水晶冰雪城堡', rarity: 'legendary', rarityLabel: RARITY_LABEL.legendary,
      image: './assets/gift_castle.webp', boxImage: BOX.box4,
      tagline: '【传说神迹】恭喜喜提北极海景独栋城堡一座！物业费全免，就是取暖全靠抖。',
      description: '晶莹剔透的低多边形童话城堡，自带 360 度北极极光景观。'
    }
  ];

  var SCARE_IDS = { coal_sock: 1, boss_pie: 1, coriander_cookie: 1, clown: 1, mask: 1 };

  // 首页房间里的 6 个可见礼盒：每次进房随机散落在房间里，大小不一、悬浮漂浮
  var BOX_COUNT = 6;
  var BOX_SIZE_POOL = [46, 54, 62, 72, 80, 88];
  var BOX_ZONES = [
    { x: 15, y: 31, jx: 5, jy: 5 },
    { x: 50, y: 27, jx: 6, jy: 5 },
    { x: 63, y: 21, jx: 4, jy: 4 },
    { x: 33, y: 50, jx: 5, jy: 4 },
    { x: 13, y: 68, jx: 4, jy: 4 },
    { x: 38, y: 68, jx: 5, jy: 4 },
    { x: 24, y: 44, jx: 4, jy: 4 },
    { x: 80, y: 74, jx: 4, jy: 2 }
  ];
  var boxSpots = [];

  // 首页里的 3 个隐藏闪光点
  var HIDDEN_SPOTS = [
    { x: 17, y: 52, label: '壁炉圣诞袜' },
    { x: 76, y: 32, label: '圣诞树顶大金星' },
    { x: 91, y: 26, label: '书架暖光灯笼' }
  ];

  var SFX_SRC = {
    charge: './assets/sfx_charge.mp3',
    surprise: './assets/sfx_surprise.mp3',
    scare: './assets/sfx_scare.mp3',
    legendary: './assets/sfx_legendary.mp3'
  };
  var MUSIC_SRC = './assets/jingle_bells.mp3';
  var SANTA_VOICE_SRC = './assets/santa_voice.mp3';
  var SANTA_BLESSING_SRCS = [
    './assets/blessing_01.mp3',
    './assets/blessing_02.mp3',
    './assets/blessing_03.mp3',
    './assets/blessing_04.mp3',
    './assets/blessing_05.mp3',
    './assets/blessing_06.mp3',
    './assets/blessing_07.mp3',
    './assets/blessing_08.mp3',
    './assets/blessing_09.mp3',
    './assets/blessing_10.mp3',
    './assets/blessing_11.mp3',
    './assets/blessing_12.mp3',
    './assets/blessing_13.mp3',
    './assets/blessing_14.mp3',
    './assets/blessing_15.mp3',
    './assets/blessing_16.mp3',
    './assets/blessing_17.mp3'
  ];
  /* 点圣诞老人随机弹出一句年轻人心愿祝福语（不连续重复），并播放该句对应的语音 */
  var SANTA_BLESSINGS = [
    '祝你暴富不秃头，余额天天多一位！',
    '愿你原相机直出也美到发光，P图软件失业！',
    '祝你体检报告全绿，熬夜也能满血复活！',
    '愿你发量惊人，发际线稳如泰山！',
    '祝你奶茶自由还不长胖，称体重像开盲盒！',
    '愿你情绪稳定，甲方改稿只改第一版！',
    '祝你花呗白条自动还清，钱包自己会膨胀！',
    '愿你今年存的钱，比焦虑还多一点！',
    '祝你睡到自然醒，工资照发奖金照拿！',
    '愿你喜欢的人刚好也喜欢你，还抢着买单！',
    '祝你皮肤自带美颜滤镜，素颜也能打！',
    '愿你上班不吃饼，下班不加班，快乐不打卡！',
    '愿你烦恼清零，快乐加倍，体重减半！',
    '祝你灵感像年终奖一样，说发就发！',
    '愿你睡眠质量好到闹钟都替你着急！',
    '祝你走路带风，财神追着你跑！',
    '愿你焦虑退退退，好运来来来！'
  ];
  // 每条祝福语语音的时长（毫秒），用于控制气泡展示时长与语音同步
  var SANTA_BLESSING_MS = [3840, 4632, 4440, 3696, 4224, 4176, 4464, 3720, 4008, 4464, 3936, 4464, 4248, 3576, 3912, 3648, 3432];
  var MUSIC_VOLUME = 0.62;
  var MUSIC_DUCK_VOLUME = 0.22;
  var HUNTED_STORAGE_KEY = 'xmas-hunted-ids';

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

  // 容器 Storage（9460+）：仅用容器能力，不读写浏览器本地存储
  function storageGet(key) {
    return getMiniToolForClient(9460, ['getStorage']).then(function (mt) {
      if (!mt) return { ok: false, data: null };
      return Promise.resolve(mt.getStorage({ key: key })).then(function (res) {
        var raw = res && res.data;
        if (raw === null || raw === undefined || raw === '') return { ok: true, data: null };
        try {
          return { ok: true, data: JSON.parse(raw) };
        } catch (e) {
          return { ok: false, data: null };
        }
      }, function () {
        return { ok: false, data: null };
      });
    });
  }

  function storageSet(key, value) {
    return getMiniToolForClient(9460, ['setStorage']).then(function (mt) {
      if (!mt) return false;
      return Promise.resolve(mt.setStorage({ key: key, data: JSON.stringify(value) })).then(function (res) {
        return !!(res && res.errMsg === 'setStorage:ok');
      }, function () {
        return false;
      });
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
    var src = SFX_SRC[kind] || SFX_SRC.surprise;
    try {
      var a = new Audio(src);
      a.volume = typeof volume === 'number' ? volume : 1;
      var p = a.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) { /* ignore */ }
  }

  // 背景音乐：铃儿响叮当铃声版，首次点击后循环播放
  var musicOn = true;
  var musicAudio = null;
  var musicDucked = false;
  function ensureMusicAudio() {
    if (musicAudio) return musicAudio;
    try {
      musicAudio = new Audio(MUSIC_SRC);
      musicAudio.loop = true;
      musicAudio.volume = musicDucked ? MUSIC_DUCK_VOLUME : MUSIC_VOLUME;
    } catch (e) {
      musicAudio = null;
    }
    return musicAudio;
  }

  function applyMusicVolume() {
    if (!musicAudio) return;
    try {
      musicAudio.volume = musicDucked ? MUSIC_DUCK_VOLUME : MUSIC_VOLUME;
    } catch (e) { /* ignore */ }
  }

  function startMusic() {
    if (!musicOn) return;
    var a = ensureMusicAudio();
    if (!a) return;
    applyMusicVolume();
    try {
      var p = a.play();
      if (p && typeof p.catch === 'function') p.catch(function () {});
    } catch (e) { /* ignore */ }
  }

  function pauseMusic() {
    if (!musicAudio) return;
    try { musicAudio.pause(); } catch (e) { /* ignore */ }
  }

  function updateMusicBtn() {
    var btn = byId('music-btn');
    if (!btn) return;
    btn.textContent = musicOn ? '音乐 开' : '音乐 关';
    btn.classList.toggle('off', !musicOn);
  }

  function toggleMusic() {
    musicOn = !musicOn;
    if (musicOn) startMusic();
    else pauseMusic();
    updateMusicBtn();
  }

  // 圣诞老人语音：开场尝试自动播放，被拦截时在首次点击补播；播放期间压低 BGM
  var santaVoiceAudio = null;
  var santaVoicePlayed = false;
  var santaVoicePlaying = false;
  var santaGreetTimer = null;
  var santaBlessingTimer = null;
  var lastSantaBlessing = -1;

  function ensureSantaVoiceAudio() {
    if (santaVoiceAudio) return santaVoiceAudio;
    try {
      santaVoiceAudio = new Audio(SANTA_VOICE_SRC);
      santaVoiceAudio.preload = 'auto';
      santaVoiceAudio.volume = 1;
      santaVoiceAudio.addEventListener('ended', function () {
        santaVoicePlaying = false;
        musicDucked = false;
        applyMusicVolume();
      });
      santaVoiceAudio.addEventListener('error', function () {
        santaVoicePlaying = false;
        musicDucked = false;
        applyMusicVolume();
      });
    } catch (e) {
      santaVoiceAudio = null;
    }
    return santaVoiceAudio;
  }

  function playSantaVoice(force) {
    if (santaVoicePlaying && !force) return;
    if (!force && santaVoicePlayed) return;
    var a = ensureSantaVoiceAudio();
    if (!a) return;
    try {
      santaVoicePlayed = true;
      santaVoicePlaying = true;
      try { a.currentTime = 0; } catch (e2) { /* ignore */ }
      musicDucked = true;
      applyMusicVolume();
      var p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {
          santaVoicePlaying = false;
          musicDucked = false;
          applyMusicVolume();
          if (!force) santaVoicePlayed = false;
        });
      }
    } catch (e) {
      santaVoicePlaying = false;
      musicDucked = false;
      applyMusicVolume();
      if (!force) santaVoicePlayed = false;
    }
  }

  function stopSantaVoice() {
    if (santaVoiceAudio) {
      try { santaVoiceAudio.pause(); } catch (e) { /* ignore */ }
      try { santaVoiceAudio.currentTime = 0; } catch (e2) { /* ignore */ }
    }
    if (santaVoicePlaying) {
      santaVoicePlaying = false;
      musicDucked = false;
      applyMusicVolume();
    }
    santaVoicePlayed = true;
    stopBlessingVoice();
  }

  // 祝福语音频：每条随机祝福语都有一段对应的圣诞老人语音
  var blessingAudio = null;
  var blessingAudioIdx = -1;

  function stopBlessingVoice() {
    if (blessingAudio) {
      try { blessingAudio.pause(); } catch (e) { /* ignore */ }
      try { blessingAudio.currentTime = 0; } catch (e2) { /* ignore */ }
    }
    blessingAudio = null;
    blessingAudioIdx = -1;
    if (!santaVoicePlaying && musicDucked) {
      musicDucked = false;
      applyMusicVolume();
    }
  }

  function playBlessingVoice(idx) {
    if (santaVoiceAudio) {
      try { santaVoiceAudio.pause(); } catch (e0) { /* ignore */ }
      try { santaVoiceAudio.currentTime = 0; } catch (e1) { /* ignore */ }
    }
    santaVoicePlaying = false;
    stopBlessingVoice();
    if (idx < 0 || idx >= SANTA_BLESSINGS.length) return;
    try {
      var a = new Audio(SANTA_BLESSING_SRCS[idx]);
      a.preload = 'auto';
      a.volume = 1;
      blessingAudio = a;
      blessingAudioIdx = idx;
      musicDucked = true;
      applyMusicVolume();
      var cleanup = function () {
        if (blessingAudio !== a) return;
        blessingAudio = null;
        blessingAudioIdx = -1;
        musicDucked = false;
        applyMusicVolume();
      };
      a.addEventListener('ended', cleanup);
      a.addEventListener('error', cleanup);
      var p = a.play();
      if (p && typeof p.catch === 'function') p.catch(cleanup);
    } catch (e) {
      blessingAudio = null;
      blessingAudioIdx = -1;
      musicDucked = false;
      applyMusicVolume();
    }
  }

  var BLESSING_BASE_MS = 3200;

  function hideSantaBlessing() {
    var bubble = byId('santa-bubble');
    if (!bubble) return;
    bubble.classList.remove('blessing');
    bubble.style.animationDuration = '';
    bubble.textContent = '点我听祝福';
  }

  function showSantaBlessing() {
    var bubble = byId('santa-bubble');
    if (!bubble) return;
    var idx = Math.floor(Math.random() * SANTA_BLESSINGS.length);
    if (SANTA_BLESSINGS.length > 1 && idx === lastSantaBlessing) {
      idx = (idx + 1) % SANTA_BLESSINGS.length;
    }
    lastSantaBlessing = idx;
    var voiceMs = SANTA_BLESSING_MS[idx] || 3600;
    var showMs = Math.max(BLESSING_BASE_MS, voiceMs + 450);
    clearTimeout(santaBlessingTimer);
    bubble.textContent = SANTA_BLESSINGS[idx];
    bubble.style.animationDuration = showMs + 'ms';
    bubble.classList.remove('blessing');
    void bubble.offsetWidth;
    bubble.classList.add('blessing');
    playBlessingVoice(idx);
    santaBlessingTimer = setTimeout(hideSantaBlessing, showMs);
  }

  function resetSantaBubble() {
    clearTimeout(santaBlessingTimer);
    stopBlessingVoice();
    hideSantaBlessing();
  }

  function cheerSanta() {
    var el = byId('santa-spot');
    if (!el) return;
    el.classList.remove('greet');
    void el.offsetWidth;
    el.classList.add('greet');
    clearTimeout(santaGreetTimer);
    santaGreetTimer = setTimeout(function () {
      el.classList.remove('greet');
    }, 700);
  }

  function playRevealSfx(gift) {
    if (SCARE_IDS[gift.id] && gift.rarity !== 'legendary') {
      playSfx('scare');
      vibrate('medium');
    } else if (gift.rarity === 'legendary') {
      playSfx('legendary');
      vibrate('heavy');
    } else if (gift.rarity === 'rare') {
      playSfx('surprise');
      vibrate('medium');
    } else {
      playSfx('surprise');
      vibrate('light');
    }
  }

  /* ================= 画布 / 保存 / 分享 ================= */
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

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function drawStarDust(ctx, W, H, seed) {
    var rnd = mulberry32(seed);
    for (var s = 0; s < 26; s++) {
      var sx = 30 + rnd() * (W - 60);
      var sy = 30 + rnd() * (H - 60);
      var sr = 1 + rnd() * 2.4;
      ctx.globalAlpha = 0.22 + rnd() * 0.5;
      ctx.fillStyle = s % 3 === 0 ? '#fff8dc' : (s % 3 === 1 ? '#ffd86b' : '#9fd8ff');
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawNightBackground(ctx, W, H) {
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#2a1a66');
    bg.addColorStop(0.5, '#131138');
    bg.addColorStop(1, '#080a1f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
  }

  // 单张彩虹礼物卡（600×840）
  function composeGiftCard(gift) {
    return loadImage(gift.image).then(function (img) {
      var W = 600;
      var H = 840;
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');
      drawNightBackground(ctx, W, H);
      var glowRGB = gift.rarity === 'legendary' ? '255,216,107' : (gift.rarity === 'rare' ? '96,232,255' : '154,118,255');
      var rg = ctx.createRadialGradient(300, 280, 30, 300, 280, 260);
      rg.addColorStop(0, 'rgba(' + glowRGB + ',0.32)');
      rg.addColorStop(1, 'rgba(' + glowRGB + ',0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
      drawStarDust(ctx, W, H, 20261225);

      roundRectPath(ctx, 14, 14, W - 28, H - 28, 24);
      ctx.strokeStyle = 'rgba(255,216,107,0.7)';
      ctx.lineWidth = 3;
      ctx.stroke();

      drawTextCentered(ctx, '2026 奇幻圣诞手气鉴定卡', 300, 68, '#ffd86b', '700 28px sans-serif', 520);

      ctx.save();
      roundRectPath(ctx, 130, 110, 340, 340, 28);
      ctx.clip();
      drawContainImage(ctx, img, 300, 280, 320, 320);
      ctx.restore();
      roundRectPath(ctx, 130, 110, 340, 340, 28);
      ctx.strokeStyle = 'rgba(255,216,107,0.42)';
      ctx.lineWidth = 2;
      ctx.stroke();

      drawTextCentered(ctx, gift.rarityLabel, 300, 502, '#ffe9a8', '700 24px sans-serif');

      var nameSize = 42;
      ctx.font = '700 ' + nameSize + 'px sans-serif';
      while (nameSize > 26 && ctx.measureText(gift.name).width > 520) {
        nameSize -= 2;
        ctx.font = '700 ' + nameSize + 'px sans-serif';
      }
      drawTextCentered(ctx, gift.name, 300, 562, '#fff8dc', '700 ' + nameSize + 'px sans-serif', 540);

      ctx.save();
      ctx.font = '400 26px sans-serif';
      ctx.fillStyle = 'rgba(255,246,229,0.95)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var lines = wrapTextLines(ctx, gift.tagline, 500, 4);
      var ty = 630;
      for (var l = 0; l < lines.length; l++) {
        ctx.fillText(lines[l], 300, ty);
        ty += 40;
      }
      ctx.restore();

      drawTextCentered(ctx, '抽象圣诞盲盒屋 · 点礼盒拆礼物', 300, 800, 'rgba(255,216,107,0.65)', '700 22px sans-serif');
      return canvas.toDataURL('image/png');
    });
  }

  // 战利品卡（600×840，最多展示最近 9 份礼物）
  function composeBattlePoster() {
    var items = state.collected;
    var verdict = computeVerdict(items);
    var legCount = 0;
    var rareCount = 0;
    var i;
    for (i = 0; i < items.length; i++) {
      if (items[i].rarity === 'legendary') legCount++;
      else if (items[i].rarity === 'rare') rareCount++;
    }
    var shown = items.slice(-9);
    var loads = [];
    for (i = 0; i < shown.length; i++) {
      loads.push(loadImage(shown[i].image).then(function (img) { return img; }, function () { return null; }));
    }
    return Promise.all(loads).then(function (imgs) {
      var W = 600;
      var H = 840;
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');
      drawNightBackground(ctx, W, H);
      var rg = ctx.createRadialGradient(300, 220, 30, 300, 220, 320);
      rg.addColorStop(0, 'rgba(255,216,107,0.26)');
      rg.addColorStop(1, 'rgba(255,216,107,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
      drawStarDust(ctx, W, H, 20261225);

      roundRectPath(ctx, 14, 14, W - 28, H - 28, 24);
      ctx.strokeStyle = 'rgba(255,216,107,0.7)';
      ctx.lineWidth = 3;
      ctx.stroke();

      drawTextCentered(ctx, '2026 奇幻圣诞手气鉴定卡', 300, 62, '#ffd86b', '700 26px sans-serif', 520);
      drawTextCentered(ctx, verdict.title, 300, 116, '#fff8dc', '800 40px sans-serif', 530);

      var statText = items.length ? ('共拆获 ' + items.length + ' 份 · 传说 ' + legCount + ' · 稀有 ' + rareCount) : '还没有拆到礼物哦～';
      ctx.font = '700 22px sans-serif';
      var pw = Math.min(520, ctx.measureText(statText).width + 56);
      var px = (W - pw) / 2;
      roundRectPath(ctx, px, 144, pw, 38, 19);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      ctx.fill();
      drawTextCentered(ctx, statText, 300, 163, '#ffe9a8', '700 22px sans-serif', 500);

      if (shown.length === 0) {
        drawTextCentered(ctx, '回小屋点礼盒、找闪光角落，', 300, 400, 'rgba(255,246,229,0.88)', '400 24px sans-serif', 480);
        drawTextCentered(ctx, '抽中后就能单独保存彩虹礼物卡！', 300, 440, 'rgba(255,246,229,0.88)', '400 24px sans-serif', 480);
      } else {
        var cellW = 152;
        var cellH = 140;
        var gapX = 20;
        var gapY = 10;
        var startX = 52;
        var startY = 196;
        for (i = 0; i < shown.length; i++) {
          var g = shown[i];
          var col = i % 3;
          var row = Math.floor(i / 3);
          var x = startX + col * (cellW + gapX);
          var y = startY + row * (cellH + gapY);
          roundRectPath(ctx, x, y, cellW, cellH, 16);
          ctx.fillStyle = 'rgba(255,255,255,0.05)';
          ctx.fill();
          ctx.strokeStyle = g.rarity === 'legendary' ? 'rgba(255,224,107,0.85)' : (g.rarity === 'rare' ? 'rgba(96,200,255,0.7)' : 'rgba(255,216,107,0.4)');
          ctx.lineWidth = 2;
          ctx.stroke();
          drawContainImage(ctx, imgs[i], x + cellW / 2, y + 50, 92, 80);
          drawTextCentered(ctx, g.rarityLabel, x + cellW / 2, y + 104, '#ffd86b', '700 17px sans-serif', cellW - 16);
          drawTextCentered(ctx, g.name, x + cellW / 2, y + 126, '#fff6e5', '400 17px sans-serif', cellW - 16);
        }
      }

      var quoteTop = 664;
      drawTextCentered(ctx, '圣诞老人亲笔判词', 300, quoteTop, '#ffd86b', '700 22px sans-serif', 400);
      ctx.save();
      ctx.font = '400 21px sans-serif';
      ctx.fillStyle = 'rgba(255,246,229,0.92)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      var qLines = wrapTextLines(ctx, verdict.quote, 500, 2);
      for (i = 0; i < qLines.length; i++) {
        ctx.fillText(qLines[i], 300, quoteTop + 34 + i * 30);
      }
      ctx.restore();
      drawTextCentered(ctx, '抽象圣诞盲盒屋 · 点礼盒拆礼物', 300, 802, 'rgba(255,216,107,0.65)', '700 22px sans-serif');
      return canvas.toDataURL('image/png');
    });
  }

  var savingKind = null;

  function updateSaveButtons() {
    var b = byId('save-battle-btn');
    if (b) {
      b.textContent = savingKind === 'battle' ? '保存中…' : '保存战利品卡';
      b.classList.toggle('busy', savingKind === 'battle');
    }
    var g = byId('save-gift-btn');
    if (g) {
      g.textContent = savingKind === 'gift' ? '保存中…' : '保存礼物卡';
      g.classList.toggle('busy', savingKind === 'gift');
    }
  }

  // 9420+：writeTempFile（若存在）→ saveImageToPhotosAlbum；失败给出明确提示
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

  /* ================= 状态 ================= */
  var state = {
    screen: 'home',
    opened: [],
    boxGifts: [],
    hiddenGifts: [],
    collected: [],
    huntedIds: [],
    burstPhase: 'none',
    burstGift: null,
    burstSource: '',
    burstHidden: false,
    modalGift: null,
    modalCanSave: false
  };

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

  /* 礼盒随机散落在整个房间里：随机区域 + 抖动 + 随机尺寸 + 随机悬浮节奏，避开顶栏、底栏、圣诞老人和隐藏闪光点 */
  function computeBoxSpots() {
    var W = window.innerWidth || 390;
    var H = window.innerHeight || 780;
    var sizes = shuffle(BOX_SIZE_POOL);
    var santaSize = Math.min(H * 0.32, 290);
    var santaCx = W * 0.67;
    var santaCy = H * 0.63;
    var santaRect = {
      x1: santaCx - santaSize * 0.43,
      y1: santaCy - santaSize * 0.45,
      x2: santaCx + santaSize * 0.43,
      y2: santaCy + santaSize * 0.45
    };
    var topLimit = H * 0.15;
    var bottomLimit = H * 0.8;
    var sideLimit = 6;
    var hiddenRects = [];
    var hi;
    for (hi = 0; hi < HIDDEN_SPOTS.length; hi++) {
      var hx = HIDDEN_SPOTS[hi].x / 100 * W;
      var hy = HIDDEN_SPOTS[hi].y / 100 * H;
      hiddenRects.push({ x1: hx - 38, y1: hy - 34, x2: hx + 38, y2: hy + 44 });
    }
    function overlaps(a, b, pad) {
      return !(a.x2 + pad < b.x1 || a.x1 - pad > b.x2 || a.y2 + pad < b.y1 || a.y1 - pad > b.y2);
    }
    var placed = [];
    function fits(cx, cy, half) {
      var box = { x1: cx - half, y1: cy - half, x2: cx + half, y2: cy + half + 10 };
      if (box.x1 < sideLimit || box.x2 > W - sideLimit) return false;
      if (box.y1 < topLimit || box.y2 > bottomLimit) return false;
      if (overlaps(box, santaRect, 6)) return false;
      for (var k = 0; k < hiddenRects.length; k++) {
        if (overlaps(box, hiddenRects[k], 8)) return false;
      }
      for (var p = 0; p < placed.length; p++) {
        if (overlaps(box, placed[p].rect, 8)) return false;
      }
      return true;
    }
    boxSpots = [];
    var zones = shuffle(BOX_ZONES);
    var i, t;
    for (i = 0; i < BOX_COUNT; i++) {
      var size = sizes[i % sizes.length];
      var half = size * 0.5;
      var pick = null;
      var attempt;
      for (attempt = 0; attempt < 2 && !pick; attempt++) {
        for (t = 0; t < 90; t++) {
          var cx, cy;
          if (t < 45) {
            var z = zones[i % zones.length];
            cx = (z.x + (Math.random() * 2 - 1) * z.jx) / 100 * W;
            cy = (z.y + (Math.random() * 2 - 1) * z.jy) / 100 * H;
          } else {
            cx = (10 + Math.random() * 80) / 100 * W;
            cy = (18 + Math.random() * 58) / 100 * H;
          }
          if (fits(cx, cy, half)) {
            pick = { x: cx, y: cy, half: half };
            break;
          }
        }
        if (!pick) {
          size = Math.max(44, Math.round(size * 0.82));
          half = size * 0.5;
        }
      }
      if (!pick) {
        pick = {
          x: (11 + (i % 3) * 12) / 100 * W,
          y: (23 + Math.floor(i / 3) * 22) / 100 * H,
          half: half
        };
      }
      placed.push({ rect: { x1: pick.x - pick.half, y1: pick.y - pick.half, x2: pick.x + pick.half, y2: pick.y + pick.half + 10 } });
      boxSpots.push({
        x: Math.round(pick.x / W * 1000) / 10,
        y: Math.round(pick.y / H * 1000) / 10,
        size: size,
        box: i % 4,
        floatDur: (2.2 + Math.random() * 1.6).toFixed(2),
        floatDelay: (-(Math.random() * 3)).toFixed(2)
      });
    }
  }

  function findGift(id) {
    for (var i = 0; i < GIFTS.length; i++) {
      if (GIFTS[i].id === id) return GIFTS[i];
    }
    return null;
  }

  function computeVerdict(items) {
    var legCount = 0;
    for (var i = 0; i < items.length; i++) {
      if (items[i].rarity === 'legendary') legCount++;
    }
    if (!items.length) {
      return { title: '佛系拆盒观察员', quote: '圣诞老人等你好久啦，快回小屋点礼盒开拆吧！' };
    }
    if (legCount >= 2) {
      return { title: '彩虹瀑布天选主理人', quote: '北极极光都为你亮起！今年你的好运已经严重超标！' };
    }
    if (items.length >= 6) {
      return { title: '圣诞老人破产元凶', quote: '连圣诞老人身上都被你摸空了，手速堪称人类奇迹！' };
    }
    if (legCount >= 1) {
      return { title: '欧皇附体 · 星光幸运儿', quote: '成功召唤彩虹瀑布传说礼！快把这份欧气转发给好友吧！' };
    }
    return { title: '暖冬奇幻圣诞寻宝家', quote: '每一份奇奇怪怪的礼物，都是今年冬天最特别的回忆！' };
  }

  function collectGift(gift) {
    if (!gift) return;
    state.collected.push(gift);
    if (state.huntedIds.indexOf(gift.id) < 0) {
      state.huntedIds.push(gift.id);
      persistHuntedIds();
    }
  }

  function persistHuntedIds() {
    storageSet(HUNTED_STORAGE_KEY, state.huntedIds.slice(-GIFTS.length));
  }

  function loadHuntedIds() {
    storageGet(HUNTED_STORAGE_KEY).then(function (res) {
      if (!res.ok || !Array.isArray(res.data)) return;
      var list = [];
      for (var i = 0; i < res.data.length; i++) {
        if (typeof res.data[i] === 'string' && list.indexOf(res.data[i]) < 0) list.push(res.data[i]);
      }
      state.huntedIds = list;
      if (state.screen === 'home' && state.opened.length === 0) {
        buildRound();
        renderHome();
      }
    });
  }

  /* ================= 首页：一屋 9 个礼盒（6 个可见 + 3 个隐藏） ================= */
  function buildRound() {
    computeBoxSpots();
    var hunted = state.huntedIds;
    var fresh = [];
    var used = [];
    var i;
    for (i = 0; i < GIFTS.length; i++) {
      if (hunted.indexOf(GIFTS[i].id) >= 0) used.push(GIFTS[i]);
      else fresh.push(GIFTS[i]);
    }
    var remaining = shuffle(fresh).concat(shuffle(used));

    function pickFromRemaining(rarity, freshOnly) {
      var pool = [];
      for (var j = 0; j < remaining.length; j++) {
        if (remaining[j].rarity !== rarity) continue;
        if (freshOnly && hunted.indexOf(remaining[j].id) >= 0) continue;
        pool.push(remaining[j]);
      }
      if (!pool.length) return null;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    function takeGift(boost) {
      var r = Math.random();
      var legCut = boost ? 0.24 : 0.13;
      var rareCut = boost ? 0.66 : 0.45;
      var target = r < legCut ? 'legendary' : (r < rareCut ? 'rare' : 'common');
      var pick = pickFromRemaining(target, true);
      if (!pick) pick = pickFromRemaining(target, false);
      if (!pick && remaining.length) pick = remaining[0];
      if (!pick) return null;
      for (var k = 0; k < remaining.length; k++) {
        if (remaining[k].id === pick.id) {
          remaining.splice(k, 1);
          break;
        }
      }
      return pick;
    }

    state.boxGifts = [];
    state.hiddenGifts = [];
    for (i = 0; i < BOX_COUNT; i++) state.boxGifts.push(takeGift(false));
    for (i = 0; i < HIDDEN_SPOTS.length; i++) state.hiddenGifts.push(takeGift(true));
    state.opened = [];
  }

  function onTapSpot(kind, idx) {
    if (state.screen !== 'home' || state.burstPhase !== 'none') return;
    var key = (kind === 'hidden' ? 'h' : 'b') + idx;
    if (state.opened.indexOf(key) >= 0) return;
    var gift = kind === 'hidden' ? state.hiddenGifts[idx] : state.boxGifts[idx];
    if (!gift) return;
    stopSantaVoice();
    state.opened.push(key);
    var srcLabel = kind === 'hidden' ? (HIDDEN_SPOTS[idx] ? HIDDEN_SPOTS[idx].label : '隐藏角落') : '圣诞礼盒';
    collectGift(gift);
    state.burstGift = gift;
    state.burstSource = srcLabel;
    state.burstHidden = (kind === 'hidden');
    state.burstPhase = 'splitting';
    playSfx('charge');
    vibrate('light');
    renderHome();
    renderBurstOverlay();
    clearTimeout(burstTimer);
    burstTimer = setTimeout(function () {
      if (state.screen !== 'home' || !state.burstGift) return;
      state.burstPhase = 'revealed';
      renderBurstOverlay();
      playRevealSfx(state.burstGift);
    }, 480);
  }

  function closeBurst() {
    clearTimeout(burstTimer);
    if (state.burstPhase === 'none') return;
    state.burstPhase = 'none';
    state.burstGift = null;
    state.burstSource = '';
    state.burstHidden = false;
    renderBurstOverlay();
    if (state.screen === 'home') renderHome();
  }

  function resetHome() {
    clearTimeout(burstTimer);
    resetSantaBubble();
    state.burstPhase = 'none';
    state.burstGift = null;
    state.burstSource = '';
    state.burstHidden = false;
    state.modalGift = null;
    state.modalCanSave = false;
    buildRound();
    state.screen = 'home';
    render();
  }

  function backHome() {
    clearTimeout(burstTimer);
    resetSantaBubble();
    state.burstPhase = 'none';
    state.burstGift = null;
    state.burstSource = '';
    state.burstHidden = false;
    state.modalGift = null;
    state.modalCanSave = false;
    state.screen = 'home';
    render();
  }

  function finishScene() {
    if (state.screen !== 'home') return;
    clearTimeout(burstTimer);
    state.burstPhase = 'none';
    state.burstGift = null;
    state.burstSource = '';
    state.burstHidden = false;
    state.modalGift = null;
    state.screen = 'result';
    playSfx('surprise', 0.6);
    render();
  }

  /* ================= 渲染 ================= */
  function render() {
    var names = ['home', 'result'];
    for (var i = 0; i < names.length; i++) {
      var el = byId('screen-' + names[i]);
      if (el) el.classList.toggle('active', names[i] === state.screen);
    }
    if (state.screen === 'home') renderHome();
    else if (state.screen === 'result') renderResult();
    renderBurstOverlay();
    renderGiftModal();
  }

  function renderHome() {
    var spots = byId('home-spots');
    var footer = byId('home-footer');
    var countEl = byId('home-count');
    if (!spots || !footer) return;
    var total = BOX_COUNT + HIDDEN_SPOTS.length;
    var done = state.opened.length;
    if (countEl) countEl.textContent = '已拆 ' + done + '/' + total;

    var html = '';
    var i;
    for (i = 0; i < boxSpots.length; i++) {
      var b = boxSpots[i];
      var bKey = 'b' + i;
      var bOpened = state.opened.indexOf(bKey) >= 0;
      html += '<button type="button" class="spot spot-box' + (bOpened ? ' opened' : '') + '" style="left:' + b.x + '%;top:' + b.y + '%;--s:' + b.size + 'px" data-action="tap-spot" data-kind="box" data-idx="' + i + '">';
      if (bOpened) {
        html += '<span class="spot-opened">✓</span>';
      } else {
        html += '<span class="box-inner" style="animation-duration:' + b.floatDur + 's;animation-delay:' + b.floatDelay + 's">' +
          '<span class="box-halo"></span>' +
          '<img class="box-img" src="' + BOX['box' + (b.box + 1)] + '" alt="圣诞礼盒" />' +
          '<span class="box-tag">拆</span>' +
          '</span>';
      }
      html += '</button>';
    }
    for (i = 0; i < HIDDEN_SPOTS.length; i++) {
      var h = HIDDEN_SPOTS[i];
      var hKey = 'h' + i;
      var hOpened = state.opened.indexOf(hKey) >= 0;
      html += '<button type="button" class="spot spot-hidden' + (hOpened ? ' opened' : '') + '" style="left:' + h.x + '%;top:' + h.y + '%" data-action="tap-spot" data-kind="hidden" data-idx="' + i + '">';
      if (hOpened) {
        html += '<span class="spot-opened">✓</span>';
      } else {
        html += '<span class="hidden-glow"></span>' +
          '<span class="hidden-star" style="animation-delay:-' + (i * 0.33).toFixed(2) + 's">★</span>' +
          '<span class="hidden-tag">找惊喜</span>';
      }
      html += '</button>';
    }
    spots.innerHTML = html;

    var remaining = total - done;
    var note;
    if (done === 0) note = '点礼盒直接拆 · 发光的小星星里还藏着隐藏礼盒';
    else if (remaining > 0) note = '已拆 ' + done + ' 份 · 还有 ' + remaining + ' 个礼盒等你拆';
    else note = '整屋礼盒全部拆完！';
    var btnText = remaining > 0 ? '合成我的战利品卡' : '全部拆完 · 看战利品卡';
    footer.innerHTML = '<p class="footer-note">' + note + '</p>' +
      '<button type="button" class="btn btn-gold btn-big" data-action="finish">' + btnText + '</button>';
  }

  function burstBadgeText(gift, hidden) {
    if (gift.rarity === 'legendary') return '隐藏传说降临！';
    if (hidden) return '隐藏角落挖到宝！';
    if (SCARE_IDS[gift.id]) return '抽象整活款';
    if (gift.rarity === 'rare') return '稀有惊喜';
    return '圣诞盲盒';
  }

  function buildConfetti(rarity) {
    var colors;
    if (rarity === 'legendary') colors = ['#ffe66d', '#ff8fb0', '#7ef3ff', '#b49bff', '#fff6c9'];
    else if (rarity === 'rare') colors = ['#7ef3ff', '#b49bff', '#ff9ee6', '#ffe66d'];
    else colors = ['#ffe66d', '#ff8f6b', '#8cf0a4', '#fff2c4'];
    var parts = [];
    for (var i = 0; i < 18; i++) {
      var star = (i % 3 === 0);
      var angle = (Math.PI * 2 * i) / 18 + (i % 2 ? 0.18 : 0);
      var radius = 128 + (i % 4) * 36;
      var dx = Math.round(Math.cos(angle) * radius);
      var dy = Math.round(Math.sin(angle) * radius * 0.86) - 10;
      var rot = (i % 2 ? 1 : -1) * (150 + i * 22);
      var color = colors[i % colors.length];
      var delay = (i % 5) * 28;
      parts.push('<span class="cf-piece ' + (star ? 'cf-star' : 'cf-bit') + '" style="--dx:' + dx + 'px;--dy:' + dy + 'px;--rot:' + rot + 'deg;--c:' + color + ';animation-delay:' + delay + 'ms">' + (star ? '★' : '') + '</span>');
    }
    return '<div class="burst-confetti" aria-hidden="true">' + parts.join('') + '</div>';
  }

  function renderBurstOverlay() {
    var overlay = byId('burst-overlay');
    var inner = byId('burst-inner');
    if (!overlay || !inner) return;
    if (state.burstPhase === 'none' || !state.burstGift) {
      overlay.classList.add('hidden');
      inner.innerHTML = '';
      inner.removeAttribute('data-rarity');
      return;
    }
    var g = state.burstGift;
    overlay.classList.remove('hidden');
    if (state.burstPhase === 'splitting') {
      inner.setAttribute('data-rarity', 'common');
      inner.innerHTML = '<div class="burst-box-wrap">' +
        '<img class="burst-box anim-box-shake" src="' + g.boxImage + '" alt="圣诞礼盒" />' +
        '<div class="burst-tip">礼盒正在疯狂抖动…</div>' +
        '</div>';
    } else {
      inner.setAttribute('data-rarity', g.rarity);
      inner.innerHTML = '<div class="burst-vfx" aria-hidden="true">' +
        '<div class="burst-rays"></div>' +
        '<div class="burst-halo"></div>' +
        '</div>' +
        buildConfetti(g.rarity) +
        '<div class="burst-sticker">' + burstBadgeText(g, state.burstHidden) + '</div>' +
        '<div class="burst-source">从「' + state.burstSource + '」翻了出来！</div>' +
        '<div class="rarity-pill rarity-' + g.rarity + '">' + g.rarityLabel + '</div>' +
        '<div class="burst-gift-wrap"><img class="burst-gift" src="' + g.image + '" alt="' + g.name + '" /></div>' +
        '<div class="burst-name">' + g.name + '</div>' +
        '<div class="burst-tagline">' + g.tagline + '</div>' +
        '<button type="button" class="btn btn-gold burst-btn" data-action="close-burst">收下 · 继续拆</button>';
    }
  }

  function renderResult() {
    var scroll = byId('result-scroll');
    if (!scroll) return;
    var items = state.collected;
    var verdict = computeVerdict(items);
    var legCount = 0;
    var rareCount = 0;
    var i;
    for (i = 0; i < items.length; i++) {
      if (items[i].rarity === 'legendary') legCount++;
      else if (items[i].rarity === 'rare') rareCount++;
    }
    var html = '';
    html += '<div class="result-head">你的专属圣诞礼物卡</div>';
    html += '<div class="poster">';
    html += '<div class="poster-kicker">2026 奇幻圣诞手气鉴定卡</div>';
    html += '<div class="poster-title">' + verdict.title + '</div>';
    html += '<div class="center-row"><span class="stat-pill">共拆获 ' + items.length + ' 份 · 传说 ' + legCount + ' · 稀有 ' + rareCount + '</span></div>';
    if (items.length > 0) {
      html += '<p class="poster-hint">点击你抽中的礼物，可单独保存这张彩虹礼物卡</p>';
      html += '<div class="gift-grid">';
      for (i = 0; i < items.length; i++) {
        var g = items[i];
        html += '<button type="button" class="gift-cell" data-action="open-gift" data-gift="' + g.id + '" data-can-save="1">' +
          '<img src="' + g.image + '" alt="' + g.name + '" />' +
          '<span class="gc-rarity">[' + g.rarityLabel + ']</span>' +
          '<span class="gc-name">' + g.name + '</span>' +
          '</button>';
      }
      html += '</div>';
    } else {
      html += '<div class="poster-empty">' +
        '<div class="poster-empty-title">还没有拆到礼物哦～</div>' +
        '<div class="poster-empty-sub">回小屋点礼盒、找闪光角落，抽中后就能单独保存彩虹礼物卡！</div>' +
        '</div>';
    }
    html += '<div class="verdict-box"><div class="verdict-label">圣诞老人亲笔判词</div><div class="verdict-quote">' + verdict.quote + '</div></div>';
    html += '</div>';

    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-gold btn-sm" id="save-battle-btn" data-action="save-battle">保存战利品卡</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="share">分享给好友</button>' +
      '</div>';
    html += '<div class="result-actions">' +
      '<button type="button" class="btn btn-gold-outline btn-sm" data-action="reset-home">再拆一屋新礼盒</button>' +
      '<button type="button" class="btn btn-ghost btn-sm" data-action="back-home">回小屋继续拆</button>' +
      '</div>';
    html += '<p class="result-footnote">小屋里还藏着更多神秘奇葩礼物，再拆一屋新礼盒或回小屋继续拆解锁新惊喜！</p>';

    scroll.innerHTML = html;
    scroll.scrollTop = 0;
    updateSaveButtons();
  }

  function renderGiftModal() {
    var overlay = byId('gift-modal');
    var card = byId('gift-modal-card');
    if (!overlay || !card) return;
    if (!state.modalGift) {
      overlay.classList.add('hidden');
      card.innerHTML = '';
      return;
    }
    var g = state.modalGift;
    var canSave = !!state.modalCanSave;
    overlay.classList.remove('hidden');
    var html = '<div class="rarity-pill rarity-' + g.rarity + '">' + g.rarityLabel + '</div>' +
      '<div class="modal-gift-img-wrap"><img class="modal-gift-img" src="' + g.image + '" alt="' + g.name + '" /></div>' +
      '<div class="modal-gift-name">' + g.name + '</div>' +
      '<div class="modal-gift-desc">' + g.description + '</div>' +
      '<div class="modal-gift-tagline">' + g.tagline + '</div>';
    if (!canSave) {
      html += '<div class="modal-locked-tip">这份礼物还藏在圣诞盲盒屋的某个礼盒或闪光角落里，快去拆拆看吧～</div>';
    }
    html += '<div class="modal-actions">';
    if (canSave) {
      html += '<button type="button" class="btn btn-gold btn-sm" id="save-gift-btn" data-action="save-gift">保存礼物卡</button>';
    }
    html += '<button type="button" class="btn btn-ghost btn-sm" data-action="close-gift-modal">' + (canSave ? '关闭' : '知道啦') + '</button>';
    html += '</div>';
    card.innerHTML = html;
    updateSaveButtons();
  }

  function openGiftModal(id, canSave) {
    var g = findGift(id);
    if (!g) return;
    state.modalGift = g;
    state.modalCanSave = !!canSave;
    renderGiftModal();
  }

  function closeGiftModal() {
    if (!state.modalGift) return;
    state.modalGift = null;
    state.modalCanSave = false;
    renderGiftModal();
  }

  /* ================= 保存动作 ================= */
  function saveBattlePoster() {
    if (savingKind) return;
    savingKind = 'battle';
    updateSaveButtons();
    composeBattlePoster().then(function (dataUrl) {
      return saveDataUrlRaw(dataUrl, '战利品卡已保存到相册');
    }, function () {
      toast('合成战利品卡失败，请稍后重试');
    }).then(function () {
      savingKind = null;
      updateSaveButtons();
    }, function () {
      savingKind = null;
      updateSaveButtons();
    });
  }

  function saveModalGiftCard() {
    if (savingKind || !state.modalGift || !state.modalCanSave) return;
    var gift = state.modalGift;
    savingKind = 'gift';
    updateSaveButtons();
    composeGiftCard(gift).then(function (dataUrl) {
      return saveDataUrlRaw(dataUrl, '礼物卡已保存到相册');
    }, function () {
      toast('合成礼物卡失败，请稍后重试');
    }).then(function () {
      savingKind = null;
      updateSaveButtons();
    }, function () {
      savingKind = null;
      updateSaveButtons();
    });
  }

  /* ================= 事件分发 ================= */
  function handleAction(action, el, e) {
    switch (action) {
      case 'tap-spot':
        onTapSpot(el.getAttribute('data-kind'), parseInt(el.getAttribute('data-idx'), 10));
        break;
      case 'toggle-music':
        toggleMusic();
        break;
      case 'santa-greet':
        santaVoicePlayed = true;
        showSantaBlessing();
        cheerSanta();
        vibrate('light');
        break;
      case 'finish':
        finishScene();
        break;
      case 'reset-home':
        resetHome();
        break;
      case 'back-home':
        backHome();
        break;
      case 'close-burst':
        closeBurst();
        break;
      case 'open-gift':
        openGiftModal(el.getAttribute('data-gift'), el.getAttribute('data-can-save') === '1');
        break;
      case 'close-gift-modal':
        closeGiftModal();
        break;
      case 'modal-backdrop':
        if (e.target === el) closeGiftModal();
        break;
      case 'save-gift':
        saveModalGiftCard();
        break;
      case 'save-battle':
        saveBattlePoster();
        break;
      case 'share':
        shareCard();
        break;
      default:
        break;
    }
  }

  function onDocumentClick(e) {
    var target = e.target;
    var el = null;
    if (target && typeof target.closest === 'function') {
      el = target.closest('[data-action]');
    }
    var action = el ? el.getAttribute('data-action') : '';
    if (action !== 'toggle-music') startMusic();
    if (action !== 'toggle-music' && action !== 'santa-greet') playSantaVoice(false);
    if (!el) return;
    handleAction(action, el, e);
  }

  function buildSnow() {
    var layer = byId('snow-layer');
    if (!layer) return;
    var html = '';
    for (var i = 0; i < 16; i++) {
      var size = 4 + (i % 4) * 2;
      var left = Math.round((i * 37 + 7) % 100);
      var dur = (7 + (i % 5) * 2.2).toFixed(1);
      var delay = (-(i * 1.7) % 12).toFixed(1);
      var drift = (i % 2 ? 26 : -24);
      html += '<span class="snow" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;--sw:' + drift + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's"></span>';
    }
    layer.innerHTML = html;
  }

  function updateAppHeight() {
    document.documentElement.style.setProperty('--app-height', window.innerHeight + 'px');
  }

  function init() {
    updateAppHeight();
    applyWindowMetrics();
    buildSnow();
    buildRound();
    updateMusicBtn();
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        pauseMusic();
        stopBlessingVoice();
      } else if (musicOn) startMusic();
    });
    window.addEventListener('resize', function () {
      updateAppHeight();
    });
    loadHuntedIds();
    render();
    playSantaVoice(false);
  }

  init();
})();
