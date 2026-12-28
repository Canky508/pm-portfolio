// StarFun AI · 2.5D 校园六域漫游地图原型（离线静态展示版，仅虚构样例）
const t2IpArtwork = {"dada": {"front": {"w": 184, "h": 196, "uri": "t2IpArtwork-dada-front.webp"}, "walkA": {"w": 167, "h": 196, "uri": "t2IpArtwork-dada-walkA.webp"}, "walkB": {"w": 162, "h": 196, "uri": "t2IpArtwork-dada-walkB.webp"}, "back": {"w": 184, "h": 196, "uri": "t2IpArtwork-dada-back.webp"}}, "lele": {"front": {"w": 172, "h": 220, "uri": "t2IpArtwork-lele-front.webp"}, "walkA": {"w": 146, "h": 220, "uri": "t2IpArtwork-lele-walkA.webp"}, "back": {"w": 171, "h": 220, "uri": "t2IpArtwork-lele-back.webp"}}, "props": {"bunnyIdle": {"w": 92, "h": 120, "uri": "t2IpArtwork-props-bunnyIdle.webp"}, "bunnyHop": {"w": 120, "h": 120, "uri": "t2IpArtwork-props-bunnyHop.webp"}, "flower": {"w": 109, "h": 120, "uri": "t2IpArtwork-props-flower.webp"}, "mush": {"w": 117, "h": 120, "uri": "t2IpArtwork-props-mush.webp"}}};
const t2IpDraft = {"dada": {"front": {"uri": "t2IpDraft-dada-front.webp"}, "side": {"uri": "t2IpDraft-dada-side.webp"}, "back": {"uri": "t2IpDraft-dada-back.webp"}, "jump": {"uri": "t2IpDraft-dada-jump.webp"}, "fly": {"uri": "t2IpDraft-dada-fly.webp"}, "rest": {"uri": "t2IpDraft-dada-rest.webp"}, "flyBack": {"uri": "t2IpDraft-dada-flyBack.webp"}, "flyBackLeft": {"uri": "t2IpDraft-dada-flyBackLeft.webp"}, "flyBackRight": {"uri": "t2IpDraft-dada-flyBackRight.webp"}, "blink": {"uri": "t2IpDraft-dada-blink.webp"}, "smile": {"uri": "t2IpDraft-dada-smile.webp"}, "smile-blink": {"uri": "t2IpDraft-dada-smile-blink.webp"}, "walk0": {"uri": "t2IpDraft-dada-walk0.webp"}, "walk1": {"uri": "t2IpDraft-dada-walk1.webp"}, "walk2": {"uri": "t2IpDraft-dada-walk2.webp"}, "walk3": {"uri": "t2IpDraft-dada-walk3.webp"}, "frontWalk0": {"uri": "t2IpDraft-dada-frontWalk0.webp"}, "frontWalk1": {"uri": "t2IpDraft-dada-frontWalk1.webp"}, "backWalk0": {"uri": "t2IpDraft-dada-backWalk0.webp"}, "backWalk1": {"uri": "t2IpDraft-dada-backWalk1.webp"}}, "lele": {"front": {"uri": "t2IpDraft-lele-front.webp"}, "side": {"uri": "t2IpDraft-lele-side.webp"}, "back": {"uri": "t2IpDraft-lele-back.webp"}, "jump": {"uri": "t2IpDraft-lele-jump.webp"}, "fly": {"uri": "t2IpDraft-lele-fly.webp"}, "rest": {"uri": "t2IpDraft-lele-rest.webp"}, "flyBack": {"uri": "t2IpDraft-lele-flyBack.webp"}, "flyBackLeft": {"uri": "t2IpDraft-lele-flyBackLeft.webp"}, "flyBackRight": {"uri": "t2IpDraft-lele-flyBackRight.webp"}, "blink": {"uri": "t2IpDraft-lele-blink.webp"}, "smile": {"uri": "t2IpDraft-lele-smile.webp"}, "smile-blink": {"uri": "t2IpDraft-lele-smile-blink.webp"}, "walk0": {"uri": "t2IpDraft-lele-walk0.webp"}, "walk1": {"uri": "t2IpDraft-lele-walk1.webp"}, "walk2": {"uri": "t2IpDraft-lele-walk2.webp"}, "walk3": {"uri": "t2IpDraft-lele-walk3.webp"}, "frontWalk0": {"uri": "t2IpDraft-lele-frontWalk0.webp"}, "frontWalk1": {"uri": "t2IpDraft-lele-frontWalk1.webp"}, "backWalk0": {"uri": "t2IpDraft-lele-backWalk0.webp"}, "backWalk1": {"uri": "t2IpDraft-lele-backWalk1.webp"}}};
(() => {
  const phone = document.querySelector('#phone');
  if (!phone || document.querySelector('#t2-root')) return;

  /* ───────────────────────── 1. 预加载双 IP 精灵图（蘑菇与小兔已全面升级为统一 2.5D 插画绘制） ───────────────────────── */
  const ART = typeof t2IpArtwork === 'object' ? t2IpArtwork : null;
  const IMG = { dada: {}, lele: {} };
  const DRAFT_IMG = { dada: {}, lele: {} };
  let ipVariant = 'draft';
  function loadSprite(item) {
    if (!item || !item.uri) return null;
    const im = new Image();
    im.src = `${item.uri}?v=20261228a`;
    return { im };
  }
  if (typeof t2IpDraft === 'object') {
    for (const kind of Object.keys(DRAFT_IMG)) {
      for (const [k, item] of Object.entries(t2IpDraft[kind])) DRAFT_IMG[kind][k] = loadSprite(item);
    }
  }
  if (ART) {
    for (const k of ['front', 'walkA', 'walkB', 'back']) if (ART.dada?.[k]) IMG.dada[k] = loadSprite(ART.dada[k]);
    for (const k of ['front', 'walkA', 'back']) if (ART.lele?.[k]) IMG.lele[k] = loadSprite(ART.lele[k]);
  }

  /* ───────────────────────── 2. 五时段 × 六大地域（春·夏·秋·冬·沙漠·海湾）温暖童话配色 ───────────────────────── */
  const PAL = {
    dawn: {
      name: '清晨', worldSea: '#b9d8db', land: '#dfeed7', clear: '#eef6e4',
      springLand: '#d7ecc0', springClear: '#f6dfe5',
      summerLand: '#b6dec0', summerWater: '#8dcac5', summerRim: '#d9efe9',
      oceanSand: '#f5e7c9', oceanShallow: '#93dad9', oceanDeep: '#62b2c6',
      desertSand: '#f0d8a8', desertDune: '#dfc189', oasisWater: '#7dc7c0',
      autumnLand: '#e8d7a6', autumnClear: '#f4e7bd',
      winterSnow: '#edf3f7', winterDrift: '#d9e6ef', winterIce: '#bddde8',
      hillOuter: '#d3e6cb', hillMid: '#e6f3de', hillCrest: '#f1f9ea',
      trail: '#ece3ca', trailEdge: '#bdd0b6', lake: '#98ccc8', lakeRim: '#d9ebe6', creek: '#b4d6d6',
      tree: '#7ea8a6', treeAlt: '#8eb6a4', pine: '#6e9998', snowPine: '#628b91',
      sakura: '#f2c4ce', lilac: '#d4c3e8', ginkgo: '#edd382', maple: '#e59c82', bamboo: '#7fb08e', palm: '#7ab07e',
      wall: '#f2e7d3', side: '#d6cfb9', roof: '#648578', roofRed: '#c97d6d', roofBlue: '#6d90a6', win: '#e6cb9c',
      skyTop: '#b7d5df', skyMid: '#e8e0d4', skyHor: '#faded8', mtnFar: '#a8c3c2', mtnNear: '#94b5ad',
      cloudTop: '#fffaf5', cloudBelly: '#e6d4dc',
      celestial: '#ffe5b8', sun: 0.16, night: false,
      wispA: [255, 220, 236], wispB: [224, 255, 242],
    },
    morning: {
      name: '上午', worldSea: '#9ad0d6', land: '#bdce9b', clear: '#d8e5ac',
      springLand: '#cbe2a2', springClear: '#f6dce3',
      summerLand: '#9fcf9f', summerWater: '#78c3ba', summerRim: '#d2ede4',
      oceanSand: '#f6e7bf', oceanShallow: '#80d8d6', oceanDeep: '#4ca6bf',
      desertSand: '#f2d694', desertDune: '#e0bb73', oasisWater: '#6ec6bc',
      autumnLand: '#e2cb8b', autumnClear: '#efe0a8',
      winterSnow: '#eef4f8', winterDrift: '#d6e5ef', winterIce: '#b4dce9',
      hillOuter: '#b2c58f', hillMid: '#cadb9f', hillCrest: '#dce9b4',
      trail: '#f0e6c6', trailEdge: '#a7b684', lake: '#84c5bc', lakeRim: '#d8ebe2', creek: '#9ec8c2',
      tree: '#6c976e', treeAlt: '#7ba36b', pine: '#5d8868', snowPine: '#537c82',
      sakura: '#f4bec8', lilac: '#cbbbe2', ginkgo: '#ecc965', maple: '#e08b67', bamboo: '#6fa477', palm: '#6ca66d',
      wall: '#f4e9cf', side: '#d7d1b4', roof: '#4e7569', roofRed: '#c5725e', roofBlue: '#5d849c', win: '#e8cf92',
      skyTop: '#9ecbe0', skyMid: '#d7ecd9', skyHor: '#fcf6da', mtnFar: '#99bba8', mtnNear: '#83aa88',
      cloudTop: '#fffef8', cloudBelly: '#d4e8e6',
      celestial: '#fff5be', sun: 0.20, night: false,
      wispA: [255, 249, 196], wispB: [255, 214, 224],
    },
    noon: {
      name: '中午', worldSea: '#96d2dc', land: '#c4d49c', clear: '#dfe8b3',
      springLand: '#d1e7a8', springClear: '#f8e0e6',
      summerLand: '#a4d5a3', summerWater: '#74c8be', summerRim: '#d7f1e8',
      oceanSand: '#f8ebc6', oceanShallow: '#7edddc', oceanDeep: '#47acc7',
      desertSand: '#f5db9b', desertDune: '#e4c078', oasisWater: '#6ccbc0',
      autumnLand: '#e6d090', autumnClear: '#f2e4ae',
      winterSnow: '#f2f7fa', winterDrift: '#dbe9f2', winterIce: '#b8e0ed',
      hillOuter: '#b8c991', hillMid: '#d0e0a4', hillCrest: '#e3edb9',
      trail: '#f2e8c6', trailEdge: '#acb987', lake: '#82cabe', lakeRim: '#dcf0e6', creek: '#9cd0c4',
      tree: '#72986a', treeAlt: '#82a76d', pine: '#618b66', snowPine: '#568086',
      sakura: '#f6c4cd', lilac: '#d0c0e6', ginkgo: '#f0cf6b', maple: '#e48f6b', bamboo: '#74aa79', palm: '#70ab6e',
      wall: '#f6ebd2', side: '#dad2b6', roof: '#4b7466', roofRed: '#ca7662', roofBlue: '#5f88a1', win: '#e2c890',
      skyTop: '#95c5df', skyMid: '#d5eadc', skyHor: '#fff9df', mtnFar: '#9bc0ab', mtnNear: '#88af89',
      cloudTop: '#ffffff', cloudBelly: '#d2e7ec',
      celestial: '#fff8cc', sun: 0.22, night: false,
      wispA: [255, 254, 228], wispB: [212, 244, 255],
    },
    dusk: {
      name: '黄昏', worldSea: '#7e9ba8', land: '#b8b688', clear: '#cfc896',
      springLand: '#c2be92', springClear: '#e6c5c8',
      summerLand: '#9ab892', summerWater: '#7ca8a4', summerRim: '#c4d4ca',
      oceanSand: '#e8cfa4', oceanShallow: '#7fb3b8', oceanDeep: '#517f99',
      desertSand: '#e5be82', desertDune: '#ce9e60', oasisWater: '#6aa4a0',
      autumnLand: '#d8b474', autumnClear: '#e6ca8e',
      winterSnow: '#dfdce6', winterDrift: '#c7c8da', winterIce: '#9fbcc9',
      hillOuter: '#aba97c', hillMid: '#c4bf8e', hillCrest: '#d6cf9e',
      trail: '#ead1ac', trailEdge: '#9f9c73', lake: '#88aea8', lakeRim: '#cad6cc', creek: '#9cb5ae',
      tree: '#7e8e69', treeAlt: '#969668', pine: '#6b7e61', snowPine: '#5d717a',
      sakura: '#e6a8b0', lilac: '#baa5c9', ginkgo: '#e5b454', maple: '#d87653', bamboo: '#79936a', palm: '#758f62',
      wall: '#eeddc4', side: '#cabaa1', roof: '#69745f', roofRed: '#b86855', roofBlue: '#667b8c', win: '#f5c374',
      skyTop: '#6c799b', skyMid: '#cc937d', skyHor: '#f8c388', mtnFar: '#8a857d', mtnNear: '#747c63',
      cloudTop: '#ffe9cf', cloudBelly: '#cf9588',
      celestial: '#ff9d5c', sun: 0.19, night: false,
      wispA: [255, 212, 148], wispB: [255, 176, 188],
    },
    night: {
      name: '夜间', worldSea: '#173444', land: '#264948', clear: '#31574f',
      springLand: '#2b504a', springClear: '#4b4956',
      summerLand: '#214b49', summerWater: '#285663', summerRim: '#3d6b72',
      oceanSand: '#47524f', oceanShallow: '#2d6272', oceanDeep: '#1c4459',
      desertSand: '#4d463a', desertDune: '#3e382e', oasisWater: '#2b6168',
      autumnLand: '#3e4739', autumnClear: '#4b523e',
      winterSnow: '#354f63', winterDrift: '#2a4154', winterIce: '#3b667a',
      hillOuter: '#214141', hillMid: '#2d534d', hillCrest: '#376158',
      trail: '#5c7467', trailEdge: '#203d3c', lake: '#2c5666', lakeRim: '#4a727c', creek: '#355f6d',
      tree: '#264840', treeAlt: '#2d5248', pine: '#1f3e39', snowPine: '#274652',
      sakura: '#6e5c6d', lilac: '#58536e', ginkgo: '#6d6a45', maple: '#6e4c46', bamboo: '#2b5449', palm: '#285046',
      wall: '#53645e', side: '#3e5650', roof: '#2d4d49', roofRed: '#5d4342', roofBlue: '#355060', win: '#f8d482',
      skyTop: '#0d1f2d', skyMid: '#173244', skyHor: '#25494c', mtnFar: '#19353c', mtnNear: '#1e3e3d',
      cloudTop: '#335262', cloudBelly: '#1d3646',
      celestial: '#fff1c2', sun: 0, night: true,
      wispA: [255, 238, 146], wispB: [182, 246, 152],
    },
  };
  const FIX_DAY = { trunk: '#7e8c60', ptrunk: '#7a8155', shadow: '#335e3c', bridge: '#b89a6c', rail: '#ead7ae', step: '#e6d8b5', lily: '#6ca87b', lotus: '#ff9eb5', lotusLight: '#ffdbe4', yard: '#e8e2c5', pillar: '#8e6f52' };
  const FIX_NIGHT = { trunk: '#3d4a3a', ptrunk: '#3b4636', shadow: '#0b2022', bridge: '#525646', rail: '#7d7b5e', step: '#67786a', lily: '#35665c', lotus: '#c47b90', lotusLight: '#e3aec0', yard: '#39554d', pillar: '#52493f' };

  function periodFromClock() {
    const h = new Date().getHours();
    if (h >= 5 && h < 8) return 'dawn';
    if (h >= 8 && h < 11) return 'morning';
    if (h >= 11 && h < 16) return 'noon';
    if (h >= 16 && h < 19) return 'dusk';
    return 'night';
  }

  let timeMode = 'auto';
  let period = 'morning';
  let pal = PAL.morning;
  let fix = FIX_DAY;

  const readPeriod = () => {
    if (timeMode === 'auto') {
      if (phone.classList.contains('night')) return 'night';
      return periodFromClock();
    }
    return PAL[timeMode] ? timeMode : 'morning';
  };

  /* ───────────────────────── 3. 六大主题地域大世界（半径 2050，轮盘 6 方位直达各地域正中心！） ───────────────────────── */
  const hash = (a, b, c = 0) => {
    let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1442695041) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const mulberry = (a) => () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const WORLD_RADIUS = 2050;
  // 六大主题区域中心点距离世界原点 (0,0) 约 1060 单位（跨度超 2.2 个屏幕宽，点击轮盘直接跳进该地域正中间！）
  const SCENIC_ZONES = [
    {
      key: 'winter_snow', shortLabel: '冬雪', fullName: '凛冬松雪原', badge: '❄️ 凛冬松雪原', angDeg: 0,
      cx: 0, cy: -1060, landDx: 0, landDy: -1025, palKey: 'winterSnow',
      svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e2eff7"/><path d="M9 18l3-9 3 9Z" fill="#58848c"/><path d="M9.8 14h4.4L12 9Z" fill="#ffffff"/><circle cx="16.8" cy="16.2" r="2.7" fill="#ffffff"/><circle cx="16.8" cy="12.6" r="1.9" fill="#ffffff"/><path d="M15.3 14.2h3" stroke="#e36d5b" stroke-width="1.3" stroke-linecap="round"/></svg>',
    },
    {
      key: 'summer_lotus', shortLabel: '夏荷', fullName: '盛夏荷风湖', badge: '🪷 盛夏荷风湖', angDeg: 60,
      cx: 918, cy: -530, landDx: 856, landDy: -486, palKey: 'summerLand',
      svg: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16.5" rx="9" ry="4.5" fill="#6fb89c"/><path d="M12 6.5c2.2 2.8 2.4 6.2 0 8.5-2.4-2.3-2.2-5.7 0-8.5Z" fill="#ff9eb5"/><path d="M12 15c3.2-.6 5.5-3.2 5.4-6-2.6.5-4.4 2.6-5.4 6ZM12 15c-3.2-.6-5.5-3.2-5.4-6 2.6.5-4.4 2.6 5.4 6Z" fill="#ffb8ca"/></svg>',
    },
    {
      key: 'ocean_bay', shortLabel: '海湾', fullName: '蔚蓝晴海湾', badge: '🌊 蔚蓝晴海湾', angDeg: 120,
      cx: 918, cy: 530, landDx: 838, landDy: 492, palKey: 'oceanSand',
      svg: '<svg viewBox="0 0 24 24"><path d="M3 14.5Q12 11 21 15.5A9.5 9.5 0 0 1 3 14.5Z" fill="#59b9cc"/><path d="M4 13.5Q10 11.5 16 15.5L4.5 16.5Z" fill="#f5e3b5"/><path d="M8.5 14.5Q9 9.5 11.5 7" fill="none" stroke="#8f6d4c" stroke-width="1.8" stroke-linecap="round"/><path d="M11.5 7c-3-.5-4.8 1-5.5 2.5M11.5 7c2.8-.6 4.8.8 5.4 2.5M11.5 7c.5-2.4 2.5-3.2 4.2-2.6" fill="none" stroke="#62a868" stroke-width="1.7" stroke-linecap="round"/></svg>',
    },
    {
      key: 'golden_desert', shortLabel: '沙漠', fullName: '暖金星沙洲', badge: '🏜️ 暖金星沙洲', angDeg: 180,
      cx: 0, cy: 1060, landDx: 0, landDy: 1020, palKey: 'desertSand',
      svg: '<svg viewBox="0 0 24 24"><path d="M2.5 16.5Q8.5 12 14.5 15.5T21.5 15A9.5 9.5 0 0 1 2.5 16.5Z" fill="#ecc97c"/><rect x="11" y="7.5" width="2.8" height="9.5" rx="1.4" fill="#64a46c"/><path d="M11 12.5H8.8a1.4 1.4 0 0 1-1.4-1.4V9.5M13.8 11.5h2a1.4 1.4 0 0 0 1.4-1.4V8.5" fill="none" stroke="#64a46c" stroke-width="2.1" stroke-linecap="round"/><circle cx="12.4" cy="6.8" r="1.5" fill="#ff8da1"/></svg>',
    },
    {
      key: 'autumn_orchard', shortLabel: '秋林', fullName: '金秋红果谷', badge: '🍁 金秋红果谷', angDeg: 240,
      cx: -918, cy: 530, landDx: -885, landDy: 515, palKey: 'autumnLand',
      svg: '<svg viewBox="0 0 24 24"><circle cx="9.8" cy="12" r="6.2" fill="#f2cf68"/><rect x="9" y="17" width="1.8" height="4.2" rx=".9" fill="#8b7355"/><circle cx="16.2" cy="15.2" r="4.5" fill="#e85b51"/><ellipse cx="17.2" cy="10.2" rx="2.1" ry="1.1" transform="rotate(-25 17.2 10.2)" fill="#589452"/></svg>',
    },
    {
      key: 'spring_sakura', shortLabel: '春樱', fullName: '春日樱花原', badge: '🌸 春日樱花原', angDeg: 300,
      cx: -918, cy: -530, landDx: -885, landDy: -505, palKey: 'springLand',
      svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="9.5" fill="#fde2e9"/><path d="M8.6 21l1.3-9h4.2l1.3 9Z" fill="#f7ebd6"/><path d="M8 12.4L12 8l4 4.4Z" fill="#d47668"/><g stroke="#a97b50" stroke-width="1.5" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></g></svg>',
    },
  ];

  // 核心地标坐标（各分布在对应广阔地域正中心）
  const SUMMER_LAKE = { x: 965, y: -565, rx: 245, ry: 168 };
  const SUMMER_POND = { x: 690, y: -395, rx: 118, ry: 82 };
  const PAV = { x: 785, y: -645 };
  const OCEAN_SEA = { x: 1215, y: 695, rx: 380, ry: 285 };
  const DESERT_OASIS = { x: 38, y: 1095, rx: 108, ry: 68 };
  const WINTER_POND = { x: -125, y: -1135, rx: 95, ry: 64 };

  const WORLD_HILLS = [
    { x: -1020, y: -640, rx: 235, ry: 158, h: 30, wob: 0.6, biome: 'spring_sakura' },
    { x: -640, y: -350, rx: 165, ry: 115, h: 22, wob: 1.9, biome: 'spring_sakura' },
    { x: -1060, y: 635, rx: 220, ry: 148, h: 28, wob: 2.4, biome: 'autumn_orchard' },
    { x: -235, y: 1140, rx: 250, ry: 145, h: 32, wob: 1.1, biome: 'golden_desert' },
    { x: 265, y: 985, rx: 225, ry: 135, h: 26, wob: 2.8, biome: 'golden_desert' },
    { x: 215, y: -1160, rx: 220, ry: 146, h: 28, wob: 0.9, biome: 'winter_snow' },
    { x: -255, y: -182, rx: 168, ry: 114, h: 20, wob: 0.6, biome: 'center_meadow' },
  ];

  function hillHeightSingle(m, x, y) {
    const dx = x - m.x, dy = y - m.y;
    if (Math.abs(dx) > m.rx * 1.25 || Math.abs(dy) > m.ry * 1.25) return 0;
    const ang = Math.atan2(dy, dx);
    const wob = 1 + 0.08 * Math.sin(2 * ang + m.wob) + 0.05 * Math.cos(3 * ang - m.wob);
    const d = Math.hypot(dx / (m.rx * wob), dy / (m.ry * wob));
    if (d >= 1.05) return 0;
    const u = Math.max(0, Math.min(1, (1.05 - d) / 0.72));
    return m.h * u * u * (3 - 2 * u);
  }

  function terrainH(x, y) {
    let h = 0;
    for (let i = 0; i < WORLD_HILLS.length; i++) h += hillHeightSingle(WORLD_HILLS[i], x, y);
    return h;
  }

  function nearAnyHillEdge(x, y, pad = 55) {
    for (let i = 0; i < WORLD_HILLS.length; i++) {
      const m = WORLD_HILLS[i];
      const d = Math.hypot((x - m.x) / (m.rx + pad), (y - m.y) / (m.ry + pad));
      if (d < 1.08 && d > 0.36) return true;
    }
    return false;
  }

  function biomeAt(x, y) {
    const r = Math.hypot(x, y);
    if (r < 295) return 'center_meadow';
    let deg = Math.atan2(x, -y) * 180 / Math.PI;
    if (deg < 0) deg += 360;
    const wob = 7 * Math.sin(r * 0.0045) + 4 * Math.cos(r * 0.008);
    deg = (deg + wob + 360) % 360;
    if (deg >= 330 || deg < 30) return 'winter_snow';
    if (deg >= 30 && deg < 90) return 'summer_lotus';
    if (deg >= 90 && deg < 150) return 'ocean_bay';
    if (deg >= 150 && deg < 210) return 'golden_desert';
    if (deg >= 210 && deg < 270) return 'autumn_orchard';
    return 'spring_sakura';
  }

  function inOvalBody(body, x, y, pad = 0) {
    const ang = Math.atan2(y - body.y, x - body.x);
    const wob = 1 + 0.11 * Math.sin(3 * ang + 0.7) + 0.06 * Math.cos(2 * ang - 1.1);
    return Math.hypot((x - body.x) / (body.rx * wob + pad), (y - body.y) / (body.ry * wob + pad)) < 1;
  }
  const inSummerWater = (x, y, pad = 0) => inOvalBody(SUMMER_LAKE, x, y, pad) || inOvalBody(SUMMER_POND, x, y, pad);
  const inOceanWater = (x, y, pad = 0) => inOvalBody(OCEAN_SEA, x, y, pad);
  const inOasisWater = (x, y, pad = 0) => inOvalBody(DESERT_OASIS, x, y, pad);
  const inAnyWater = (x, y, pad = 0) => inSummerWater(x, y, pad) || inOceanWater(x, y, pad) || inOasisWater(x, y, pad);

  const SPOKE_ROADS = [
    { ang: 0, maxS: 1020, detour: 0 },      // 正北·冬雪原：直抵雪屋篝火空地
    { ang: 60, maxS: 835, detour: -118 },   // 东北·夏荷湖：绕北岸直达水榭茶亭，不穿湖面
    { ang: 120, maxS: 910, detour: -24 },   // 东南·晴海湾：止于暖金沙滩遮阳伞与灯塔前，不下海
    { ang: 180, maxS: 1045, detour: 138 },  // 正南·大沙漠：沿月牙绿洲西岸绕行至帐篷，不穿绿洲水体
    { ang: 240, maxS: 1030, detour: 18 },   // 西南·秋果谷：蜿蜒入红顶果林小屋空地
    { ang: 300, maxS: 1015, detour: -18 },  // 西北·春樱原：蜿蜒至风车樱花坪
  ];

  function spokeRoadPoint(sp, s) {
    const rad = sp.ang * Math.PI / 180;
    const t = Math.max(0, Math.min(1, (s - 180) / 680));
    const smooth = t * t * (3 - 2 * t);
    const bend = 34 * Math.sin(s * 0.0042 + rad * 1.7) + sp.detour * smooth;
    const ux = Math.sin(rad), uy = -Math.cos(rad);
    const nx = -uy, ny = ux;
    return [ux * s + nx * bend, uy * s + ny * bend];
  }
  function distToRoads(x, y) {
    const r = Math.hypot(x, y);
    if (r < 95) return Math.abs(r - 78);
    if (r > 1200) return 999;
    let best = 999;
    for (let i = 0; i < SPOKE_ROADS.length; i++) {
      const sp = SPOKE_ROADS[i];
      if (r > sp.maxS + 40) continue;
      const [rx, ry] = spokeRoadPoint(sp, Math.min(r, sp.maxS));
      const d = Math.hypot(x - rx, y - ry);
      if (d < best) best = d;
    }
    return best;
  }

  const CH = 760;
  const chunks = new Map();
  function getChunk(cx, cy) {
    const key = cx + ',' + cy;
    let c = chunks.get(key);
    if (c) return c;
    c = { clearings: [], stepping: [], props: [], blocks: [], bunnies: [], squirrels: [], crabs: [], fennecs: [], butterflies: [] };
    if (Math.hypot((cx + 0.5) * CH, (cy + 0.5) * CH) > WORLD_RADIUS + 460) {
      chunks.set(key, c);
      return c;
    }
    const r = mulberry(Math.floor(hash(cx, cy, 53) * 1e9));
    const x0 = cx * CH, y0 = cy * CH;

    const inThisChunk = (wx, wy) => Math.floor(wx / CH) === cx && Math.floor(wy / CH) === cy;
    const treeSpots = [];
    const canPlaceTree = (x, y, minD = 148) => {
      if (Math.hypot(x, y) > WORLD_RADIUS - 110) return false;
      if (distToRoads(x, y) < 38 || inAnyWater(x, y, 42) || inOvalBody(WINTER_POND, x, y, 32)) return false;
      for (let i = 0; i < c.props.length; i++) {
        const p = c.props[i];
        if (['windmill', 'cottage', 'pav', 'tent', 'snowman', 'lighthouse', 'parasol'].includes(p.k) && Math.hypot(x - p.x, y - p.y) < 96) return false;
      }
      for (let i = 0; i < treeSpots.length; i++) {
        if (Math.hypot(x - treeSpots[i][0], y - treeSpots[i][1]) < minD) return false;
      }
      return true;
    };
    const pushTree = (obj, minD = 148) => {
      if (!canPlaceTree(obj.x, obj.y, minD)) return false;
      treeSpots.push([obj.x, obj.y]);
      c.props.push(obj);
      return true;
    };

    if (inThisChunk(0, 0)) {
      c.clearings.push({ x: 0, y: 8, rx: 128, ry: 86, rot: -0.06, kind: 'meadow' });
      c.props.push({ k: 'picnic', x: -38, y: 18, s: 1 });
      pushTree({ k: 'fruit', id: 'fruit-home', x: 108, y: -34, s: 1.15, seed: 1.1, fruits: 4 }, 132);
      pushTree({ k: 'climb', id: 'climb-home', x: -146, y: 74, s: 1.28, seed: 2.2 }, 132);
      c.props.push({ k: 'flower', id: 'flw-home-1', variant: 'gold', x: -58, y: 48, s: 1.08, picked: false });
      c.props.push({ k: 'flower', id: 'flw-home-2', variant: 'pink', x: 56, y: 74, s: 1.04, picked: false });
      c.props.push({ k: 'mush', id: 'mush-home', x: 118, y: 54, s: 1.05, picked: false });
      c.bunnies.push({ x: -18, y: 56, hx: -18, hy: 56, vx: 0, vy: 0, z: 0, vz: 0, hopT: 2.2, runLeft: 0, dir: 1, sleepSeed: 0.42, startleT: 0 });
      c.butterflies.push({ cx: -58, cy: 46, r: 22, p: 0.4, col: '#ffe26a' });
    }

    if (inThisChunk(-918, -530)) {
      c.clearings.push({ x: -910, y: -510, rx: 155, ry: 102, rot: 0.14, kind: 'spring' });
      c.props.push({ k: 'windmill', x: -955, y: -585, s: 1.14 });
      c.blocks.push({ x: -955, y: -587, r: 36 });
      pushTree({ k: 'tree', tone: 'sakura', x: -1075, y: -515, s: 1.22, seed: 0.7 }, 136);
      pushTree({ k: 'tree', tone: 'lilac', x: -815, y: -625, s: 1.18, seed: 2.1 }, 136);
      pushTree({ k: 'tree', tone: 'sakura', x: -792, y: -435, s: 1.16, seed: 3.4 }, 136);
      c.props.push({ k: 'flower', id: 'flw-spr-1', variant: 'pink', x: -935, y: -468, s: 1.14, picked: false });
      c.props.push({ k: 'flower', id: 'flw-spr-2', variant: 'lilac', x: -842, y: -528, s: 1.08, picked: false });
      c.bunnies.push({ x: -862, y: -478, hx: -862, hy: -478, vx: 0, vy: 0, z: 0, vz: 0, hopT: 1.8, runLeft: 0, dir: -1, sleepSeed: 0.18, startleT: 0 });
      c.bunnies.push({ x: -982, y: -452, hx: -982, hy: -452, vx: 0, vy: 0, z: 0, vz: 0, hopT: 3.1, runLeft: 0, dir: 1, sleepSeed: 0.64, startleT: 0 });
      c.butterflies.push({ cx: -935, cy: -468, r: 26, p: 1.7, col: '#ffb8d2' });
      c.butterflies.push({ cx: -842, cy: -528, r: 22, p: 3.6, col: '#d8c4f8' });
    }

    if (inThisChunk(PAV.x, PAV.y)) {
      c.clearings.push({ x: PAV.x, y: PAV.y + 8, rx: 122, ry: 82, rot: 0.08, kind: 'summer' });
      c.props.push({ k: 'pav', id: 'pav-main', x: PAV.x, y: PAV.y, s: 1.0 });
      c.props.push({ k: 'lantern', x: PAV.x + 68, y: PAV.y + 18, s: 1.08 });
      pushTree({ k: 'bamboo', x: PAV.x - 115, y: PAV.y - 34, s: 1.2, seed: 0.9 }, 118);
      pushTree({ k: 'bamboo', x: PAV.x + 128, y: PAV.y - 42, s: 1.16, seed: 2.8 }, 118);
    }
    if (inThisChunk(856, -486)) {
      for (let i = 0; i < 5; i++) c.stepping.push({ x: 785 + i * 16, y: -445 + i * 6 });
      c.props.push({ k: 'flower', id: 'flw-sum-1', variant: 'pink', x: 812, y: -512, s: 1.08, picked: false });
      c.butterflies.push({ cx: 812, cy: -512, r: 24, p: 0.9, col: '#9bf2dc' });
    }

    if (inThisChunk(918, 530)) {
      c.props.push({ k: 'lighthouse', x: 968, y: 425, s: 1.12 });
      c.blocks.push({ x: 968, y: 423, r: 32 });
      c.props.push({ k: 'parasol', x: 855, y: 545, s: 1.08 });
      c.props.push({ k: 'shell', id: 'sh-1', x: 912, y: 562, s: 1.06, picked: false });
      c.props.push({ k: 'shell', id: 'sh-2', x: 805, y: 488, s: 1.0, picked: false });
      pushTree({ k: 'palm', x: 775, y: 438, s: 1.22, seed: 0.8 }, 132);
      pushTree({ k: 'palm', x: 892, y: 382, s: 1.16, seed: 2.5 }, 132);
      pushTree({ k: 'palm', x: 742, y: 586, s: 1.18, seed: 4.1 }, 132);
      c.crabs.push({ x: 882, y: 522, hx: 882, hy: 522, vx: 0, vy: 0, moveT: 1.6, runLeft: 0, dir: 1, sleepSeed: 0.3 });
      c.crabs.push({ x: 942, y: 585, hx: 942, hy: 585, vx: 0, vy: 0, moveT: 2.8, runLeft: 0, dir: -1, sleepSeed: 0.75 });
    }

    if (inThisChunk(0, 1060)) {
      c.props.push({ k: 'tent', desert: true, x: -96, y: 1018, s: 1.12 });
      c.blocks.push({ x: -96, y: 1016, r: 30 });
      pushTree({ k: 'palm', x: 142, y: 1048, s: 1.18, seed: 1.3 }, 128);
      pushTree({ k: 'cactus', x: -168, y: 1095, s: 1.18, seed: 0.6 }, 122);
      pushTree({ k: 'cactus', x: 135, y: 948, s: 1.12, seed: 2.2 }, 122);
      pushTree({ k: 'cactus', x: -58, y: 1175, s: 1.08, seed: 3.9 }, 122);
      c.props.push({ k: 'flower', id: 'flw-des-1', variant: 'gold', x: -42, y: 1052, s: 1.06, picked: false });
      c.fennecs.push({ x: -32, y: 988, hx: -32, hy: 988, vx: 0, vy: 0, z: 0, vz: 0, moveT: 2.0, runLeft: 0, dir: 1, sleepSeed: 0.52 });
      c.fennecs.push({ x: 96, y: 1168, hx: 96, hy: 1168, vx: 0, vy: 0, z: 0, vz: 0, moveT: 3.4, runLeft: 0, dir: -1, sleepSeed: 0.88 });
    }

    if (inThisChunk(-918, 530)) {
      c.clearings.push({ x: -910, y: 530, rx: 148, ry: 98, rot: 0.12, kind: 'autumn' });
      c.props.push({ k: 'cottage', roofKind: 'red', x: -968, y: 478, s: 1.06 });
      c.blocks.push({ x: -968, y: 476, r: 34 });
      c.props.push({ k: 'pumpkin', x: -922, y: 492, s: 1.08 });
      pushTree({ k: 'tree', tone: 'ginkgo', x: -1055, y: 548, s: 1.24, seed: 0.5 }, 138);
      pushTree({ k: 'tree', tone: 'maple', x: -815, y: 448, s: 1.2, seed: 2.9 }, 138);
      pushTree({ k: 'fruit', id: 'fruit-aut-1', x: -808, y: 595, s: 1.2, seed: 2.4, fruits: 4 }, 138);
      pushTree({ k: 'fruit', id: 'fruit-aut-2', x: -995, y: 642, s: 1.15, seed: 4.1, fruits: 4 }, 138);
      c.props.push({ k: 'mush', id: 'mush-aut-1', x: -858, y: 548, s: 1.08, picked: false });
      c.props.push({ k: 'mush', id: 'mush-aut-2', x: -948, y: 585, s: 1.0, picked: false });
      c.squirrels.push({ x: -878, y: 498, hx: -878, hy: 498, vx: 0, vy: 0, z: 0, vz: 0, moveT: 1.8, nibbleT: 1.4, runLeft: 0, dir: 1, tailP: 0.4 });
      c.squirrels.push({ x: -942, y: 562, hx: -942, hy: 562, vx: 0, vy: 0, z: 0, vz: 0, moveT: 3.1, nibbleT: 0, runLeft: 0, dir: -1, tailP: 2.1 });
    }

    if (inThisChunk(0, -1060)) {
      c.clearings.push({ x: 18, y: -1050, rx: 145, ry: 95, rot: -0.08, kind: 'winter' });
      c.props.push({ k: 'cottage', roofKind: 'snow', x: -72, y: -1105, s: 1.04 });
      c.blocks.push({ x: -72, y: -1107, r: 34 });
      c.props.push({ k: 'snowman', id: 'snowman-n', x: 76, y: -1072, s: 1.12 });
      c.props.push({ k: 'campfire', x: 18, y: -1056, s: 1.1 });
      pushTree({ k: 'snow_pine', x: -165, y: -1025, s: 1.26, seed: 0.8 }, 138);
      pushTree({ k: 'snow_pine', x: 152, y: -1028, s: 1.22, seed: 2.2 }, 138);
      pushTree({ k: 'snow_pine', x: 18, y: -1185, s: 1.24, seed: 3.5 }, 138);
      c.bunnies.push({ x: 54, y: -1005, hx: 54, hy: -1005, vx: 0, vy: 0, z: 0, vz: 0, hopT: 2.4, runLeft: 0, dir: -1, sleepSeed: 0.35, startleT: 0 });
      c.squirrels.push({ x: -115, y: -1012, hx: -115, hy: -1012, vx: 0, vy: 0, z: 0, vz: 0, moveT: 2.2, nibbleT: 1.0, runLeft: 0, dir: 1, tailP: 1.3 });
    }

    for (let attempt = 0; attempt < 24 && treeSpots.length < 8; attempt++) {
      const tx = x0 + 82 + r() * (CH - 164), ty = y0 + 82 + r() * (CH - 164);
      if (Math.hypot(tx, ty) < 235) continue;
      const b = biomeAt(tx, ty);
      const roll = r();
      let prop = null;
      if (b === 'spring_sakura') {
        const tone = roll < 0.58 ? 'sakura' : (roll < 0.86 ? 'lilac' : 'alt');
        prop = { k: 'tree', tone, x: tx, y: ty, s: 1.08 + r() * 0.2, seed: r() * 6.28 };
      } else if (b === 'summer_lotus') {
        prop = roll < 0.48
          ? { k: 'bamboo', x: tx, y: ty, s: 1.08 + r() * 0.22, seed: r() * 6.28 }
          : { k: 'tree', tone: roll < 0.78 ? 'main' : 'alt', x: tx, y: ty, s: 1.1 + r() * 0.2, seed: r() * 6.28 };
      } else if (b === 'ocean_bay') {
        if (!inOceanWater(tx, ty, 35)) prop = { k: 'palm', x: tx, y: ty, s: 1.08 + r() * 0.22, seed: r() * 6.28 };
      } else if (b === 'golden_desert') {
        prop = roll < 0.72
          ? { k: 'cactus', x: tx, y: ty, s: 0.96 + r() * 0.26, seed: r() * 6.28 }
          : { k: 'palm', x: tx, y: ty, s: 1.05 + r() * 0.18, seed: r() * 6.28 };
      } else if (b === 'autumn_orchard') {
        prop = roll < 0.30
          ? { k: 'fruit', id: `fr-${cx}-${cy}-${attempt}`, x: tx, y: ty, s: 1.12 + r() * 0.15, seed: r() * 6.28, fruits: 4 }
          : { k: 'tree', tone: roll < 0.68 ? 'ginkgo' : 'maple', x: tx, y: ty, s: 1.1 + r() * 0.22, seed: r() * 6.28 };
      } else if (b === 'winter_snow') {
        prop = { k: 'snow_pine', x: tx, y: ty, s: 1.1 + r() * 0.24, seed: r() * 6.28 };
      } else {
        prop = { k: 'tree', tone: roll < 0.5 ? 'main' : 'alt', x: tx, y: ty, s: 1.08 + r() * 0.18, seed: r() * 6.28 };
      }
      if (prop) pushTree(prop, 152);
    }

    for (let f = 0; f < 3; f++) {
      const fx = x0 + 110 + r() * (CH - 220), fy = y0 + 110 + r() * (CH - 220);
      const rad0 = Math.hypot(fx, fy);
      if (rad0 < 250 || rad0 > WORLD_RADIUS - 130 || distToRoads(fx, fy) < 28 || inAnyWater(fx, fy, 30)) continue;
      const b = biomeAt(fx, fy);
      if (b === 'spring_sakura') {
        c.props.push({ k: 'flower', variant: r() < 0.55 ? 'pink' : 'lilac', id: `pk-${cx}-${cy}-${f}`, x: fx, y: fy, s: 1.0 + r() * 0.14, picked: false });
        if (r() < 0.65) c.butterflies.push({ cx: fx, cy: fy, r: 22, p: r() * 6.28, col: '#ffc4da' });
      } else if (b === 'autumn_orchard') {
        c.props.push({ k: r() < 0.68 ? 'mush' : 'pumpkin', id: `pk-${cx}-${cy}-${f}`, x: fx, y: fy, s: 0.98 + r() * 0.14, picked: false });
      } else if (b === 'ocean_bay') {
        c.props.push({ k: 'shell', id: `sh-${cx}-${cy}-${f}`, x: fx, y: fy, s: 0.96 + r() * 0.14, picked: false });
      } else if (b === 'summer_lotus') {
        c.props.push({ k: 'flower', variant: r() < 0.5 ? 'pink' : 'gold', id: `pk-${cx}-${cy}-${f}`, x: fx, y: fy, s: 1.02, picked: false });
      } else if (b === 'winter_snow' && f === 0 && r() < 0.35 && !nearAnyHillEdge(fx, fy, 30)) {
        c.props.push({ k: 'snowman', id: `sm-${cx}-${cy}`, x: fx, y: fy, s: 0.95 });
      }
    }

    const midX = x0 + CH * 0.5, midY = y0 + CH * 0.5;
    if (Math.hypot(midX, midY) > 360 && Math.hypot(midX, midY) < WORLD_RADIUS - 220 && r() < 0.58) {
      const ax = x0 + 180 + r() * (CH - 360), ay = y0 + 180 + r() * (CH - 360);
      if (!inAnyWater(ax, ay, 38) && distToRoads(ax, ay) > 28) {
        const b = biomeAt(ax, ay);
        if (b === 'spring_sakura' || b === 'winter_snow') c.bunnies.push({ x: ax, y: ay, hx: ax, hy: ay, vx: 0, vy: 0, z: 0, vz: 0, hopT: 2 + r() * 3, runLeft: 0, dir: r() < 0.5 ? 1 : -1, sleepSeed: r(), startleT: 0 });
        else if (b === 'autumn_orchard') c.squirrels.push({ x: ax, y: ay, hx: ax, hy: ay, vx: 0, vy: 0, z: 0, vz: 0, moveT: 2 + r() * 2.5, nibbleT: r(), runLeft: 0, dir: r() < 0.5 ? 1 : -1, tailP: r() * 6 });
        else if (b === 'ocean_bay') c.crabs.push({ x: ax, y: ay, hx: ax, hy: ay, vx: 0, vy: 0, moveT: 1.8 + r() * 2, runLeft: 0, dir: r() < 0.5 ? 1 : -1, sleepSeed: r() });
        else if (b === 'golden_desert') c.fennecs.push({ x: ax, y: ay, hx: ax, hy: ay, vx: 0, vy: 0, z: 0, vz: 0, moveT: 2.2 + r() * 2.5, runLeft: 0, dir: r() < 0.5 ? 1 : -1, sleepSeed: r() });
      }
    }

    chunks.set(key, c);
    if (chunks.size > 110) chunks.delete(chunks.keys().next().value);
    return c;
  }

  /* ───────────────────────── 4. 真实地理定位锚点 + 周边 10km 搭子真实经纬度投射映射 ───────────────────────── */
  const TYPES = [['干饭', 0], ['运动', 2], ['KTV', 3], ['麻将', 4], ['游戏', 5], ['看演出', 6], ['看展', 15], ['看电影', 7], ['拍照', 8], ['旅游', 1], ['户外', 9], ['台球', 10], ['学习', 11], ['撸猫遛狗', 12], ['二次元', 13], ['其它', 14]];

  function makePortraitUri(bg, hair, shirt, acc) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><radialGradient id="f" cx=".38" cy=".32" r=".65"><stop offset="0" stop-color="#fff6ee"/><stop offset="1" stop-color="#f2cbb8"/></radialGradient></defs><rect width="64" height="64" fill="${bg}"/><ellipse cx="32" cy="58" rx="20" ry="14" fill="${shirt}"/><path d="M16 29c0-11 7-18 16-18s16 7 16 18c0 6-2 11-4 13H20c-2-2-4-7-4-13Z" fill="${hair}"/><circle cx="32" cy="33" r="13.5" fill="url(#f)"/><path d="M18 27c3-8 11-11 18-10 6 1 10 5 11 10-5-3-11-4-16-3-5 1-9 2-13 3Z" fill="${hair}"/><circle cx="27" cy="33.5" r="1.9" fill="#43291f"/><circle cx="37" cy="33.5" r="1.9" fill="#43291f"/><circle cx="24" cy="37" r="2.6" fill="#f49b8e" opacity=".45"/><circle cx="40" cy="37" r="2.6" fill="#f49b8e" opacity=".45"/><path d="M29.2 38.5q2.8 2.4 5.6 0" fill="none" stroke="#6b3e2e" stroke-width="1.7" stroke-linecap="round"/>${acc || ''}</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  const LIVE_GPS_PLACE = { name: '南京大学 · 仙林校区', sub: '我的实时定位', lat: 32.1142, lng: 118.9586, isLiveGps: true };
  const PLACES = [
    LIVE_GPS_PLACE,
    { name: '南京大学 · 鼓楼校区', sub: '鼓楼北园', lat: 32.0568, lng: 118.7790 },
    { name: '玄武湖 · 环湖樱洲', sub: '玄武门步道', lat: 32.0745, lng: 118.7985 },
    { name: '新街口 · 莱迪广场', sub: '秦淮核心商圈', lat: 32.0418, lng: 118.7841 },
    { name: '老门东 · 先锋书店', sub: '城南历史街区', lat: 32.0125, lng: 118.7875 },
  ];
  let placeIndex = 0;
  let refreshed = true, denseDemo = false;
  const HOME_MATE = {
    id: 'home', title: '傍晚一起逛草坪，找个散步搭子', detail: '从迎客草坪出发，一起看晚霞。',
    nick: '小栀', school: '南京大学', shortType: '草地散步', type: '户外', same: true, real: true,
    credit: 96, ident: 'student', mode: '实时', when: '今天 18:00', cur: 1, max: 3, soon: true,
    match: 100, order: 0, km: 0.08, x: -26, y: -14,
    av: makePortraitUri('#f8e9be', '#51352e', '#81a185', '<circle cx="44" cy="20" r="3" fill="#f2bd6d"/>'),
  };
  const TALK = ['你好', 'Hi', 'Hello'];
  const DEFAULT_ZOOM = () => refreshed ? 1.26 : 1;
  const DEFAULT_PITCH = () => refreshed ? 28 : 46;
  const IP_WORLD_HEIGHT = 45;

  const ALL_MATES = [
    { id: 'm1', lat: 32.1170, lng: 118.9604, type: '运动', shortType: '羽毛球', title: '傍晚羽毛球双打，还差两位球友', detail: '方肇周体育馆已订好 3 号场，新手友好，打完一起喝冰柠茶～', nick: '林小鹿', school: '南京大学', same: true, real: true, credit: 96, ident: 'student', mode: '实时', when: '今天 18:30', cur: 2, max: 4, soon: true, match: 94, order: 2, av: makePortraitUri('#dcecd8', '#4a342a', '#5c8d76', '<ellipse cx="42" cy="19" rx="4.2" ry="2.2" transform="rotate(-22 42 19)" fill="#8ac47c"/>') },
    { id: 'm2', lat: 32.1154, lng: 118.9544, type: '干饭', shortType: '麻辣烫', title: '五食堂新窗口麻辣烫，一起去尝鲜', detail: '听说汤底巨香，一个人不好点配菜，找个饭搭子边吃边聊！', nick: '阿橙', school: '南京大学', same: true, real: true, credit: 92, ident: 'student', mode: '实时', when: '现在出发', cur: 1, max: 3, soon: true, match: 90, order: 0, av: makePortraitUri('#fbe8cf', '#5a3826', '#e68648', '<path d="M19 20q13-7 26 0" fill="none" stroke="#f09246" stroke-width="3" stroke-linecap="round"/>') },
    { id: 'm8', lat: 32.1114, lng: 118.9598, type: '游戏', shortType: '开黑双排', title: '晚课后峡谷/金铲铲轻松娱乐局', detail: '不压力队友，纯快乐相声局，语音打字都可以～', nick: '七七', school: '南京大学', same: true, real: false, credit: 89, ident: 'student', mode: '实时', when: '今天 20:30', cur: 1, max: 4, soon: false, match: 84, order: 3, av: makePortraitUri('#dde8f6', '#2e384d', '#5c7db8', '') },
    { id: 'm5', lat: 32.1232, lng: 118.9838, type: '拍照', shortType: '荷塘夕照', title: '仙林湖睡莲栈道逆光互拍，松弛出片', detail: '带了富士胶片机和反光板，湖边荷花开得正好，一起散步抓拍好看的光。', nick: 'Yuki', school: '南京大学', same: true, real: true, credit: 95, ident: 'student', mode: '实时', when: '今天 17:20', cur: 2, max: 3, soon: true, match: 88, order: 1, av: makePortraitUri('#f8dfe2', '#3b2c35', '#d97b88', '<circle cx="22" cy="21" r="3" fill="#ffd25a"/>') },
    { id: 'm6', lat: 32.1225, lng: 118.9348, type: '撸猫遛狗', shortType: '草坪遛狗', title: '羊山樱花草坡带小柯基放风野餐', detail: '狗狗超级亲人会握手，带了野餐垫，欢迎喜欢小动物的同学一起来玩！', nick: '豆豆学姐', school: '南京大学·毕业生', same: true, real: true, credit: 97, ident: 'alumni', mode: '预定', when: '周六 15:30', cur: 2, max: 5, soon: false, match: 76, order: 6, av: makePortraitUri('#f7ebd2', '#6a442d', '#d49b4b', '') },
    { id: 'm3', lat: 32.1048, lng: 118.9355, type: '学习', shortType: '图书馆自习', title: '敬文图书馆三楼静音自习互相监督', detail: '备考周不玩手机挑战，学满两小时一起去银杏道买热拿铁。', nick: '周周', school: '南京师范大学', same: false, real: true, credit: 94, ident: 'student', mode: '预定', when: '明天 09:00', cur: 3, max: 5, soon: false, match: 79, order: 5, av: makePortraitUri('#e5ead7', '#3a322d', '#6e8768', '') },
    { id: 'm10', lat: 32.1052, lng: 118.9825, type: '户外', shortType: '日落桨板', title: '周末水上皮划艇与沙滩飞盘新手局', detail: '教练带队包救生衣，水超清澈，玩完在岸边吹晚风喝椰子水～', nick: '海盐', school: '南京邮电大学', same: false, real: true, credit: 93, ident: 'student', mode: '预定', when: '周六 16:00', cur: 3, max: 6, soon: false, match: 82, order: 4, av: makePortraitUri('#d9f0f4', '#2e404a', '#4895a8', '') },
    { id: 'm7', lat: 32.1355, lng: 118.9652, type: '户外', shortType: '山顶观星', title: '周五晚山顶轻装露营看银河热可可局', detail: '带了天文望远镜和手冲热巧，一起吹山风看星星聊聊天。', nick: '大熊', school: '南京邮电大学', same: false, real: true, credit: 90, ident: 'student', mode: '预定', when: '周五 19:30', cur: 4, max: 6, soon: false, match: 66, order: 7, av: makePortraitUri('#dfece6', '#2c3a35', '#4b7a6c', '') },
    { id: 'm9', lat: 32.0928, lng: 118.9512, type: '看电影', shortType: '沙丘重映', title: '周末下午场 IMAX 科幻大片，拼爆米花桶', detail: '金鹰巨幕厅，已有两张优惠券可平摊，看完顺路逛市集～', nick: '小葵', school: '南京大学', same: true, real: true, credit: 93, ident: 'student', mode: '预定', when: '周日 15:10', cur: 1, max: 2, soon: false, match: 72, order: 8, av: makePortraitUri('#fce4dc', '#4d2f2a', '#cf7362', '') },
    { id: 'c1', lat: 32.0585, lng: 118.7805, type: '学习', shortType: '北大楼速写', title: '鼓楼北园草坪水彩速写，零基础一起画', detail: '多带了一套固体水彩和水彩纸，晒着太阳慢悠悠画树影。', nick: '知秋', school: '南京大学', same: true, real: true, credit: 97, ident: 'student', mode: '实时', when: '今天 16:00', cur: 2, max: 4, soon: true, match: 93, order: 0, av: makePortraitUri('#e5ead7', '#3a322d', '#5c8d76', '') },
    { id: 'c2', lat: 32.0756, lng: 118.7998, type: '拍照', shortType: '玄武湖划船', title: '玄武湖樱洲脚踏船看荷花与落日', detail: '四人小黄鸭船还差两位，湖面超凉快，顺便互拍人生照片！', nick: '清禾', school: '东南大学', same: false, real: true, credit: 95, ident: 'student', mode: '实时', when: '今天 17:10', cur: 2, max: 4, soon: true, match: 91, order: 1, av: makePortraitUri('#f8dfe2', '#3b2c35', '#d97b88', '') },
    { id: 'c3', lat: 32.0428, lng: 118.7852, type: '干饭', shortType: '新街口烤肉', title: '新街口人气炭火烤肉双人餐改四人拼桌', detail: '排到号啦！人多可以多点两盘厚切牛舌和抹茶冰。', nick: '芋圆', school: '南京大学', same: true, real: true, credit: 92, ident: 'student', mode: '实时', when: '现在出发', cur: 2, max: 4, soon: true, match: 87, order: 2, av: makePortraitUri('#fbe8cf', '#5a3826', '#e68648', '') },
    { id: 'c4', lat: 32.0138, lng: 118.7885, type: '看展', shortType: '先锋书店展', title: '老门东骏惠书屋独立插画小展 + 手冲', detail: '木构古宅书店超安静，逛完去隔壁买蒋有记锅贴。', nick: '木木', school: '东南大学·毕业生', same: false, real: true, credit: 94, ident: 'alumni', mode: '预定', when: '周日 14:00', cur: 1, max: 3, soon: false, match: 80, order: 3, av: makePortraitUri('#eae2f4', '#3f3147', '#8a73a6', '') },
    { id: 'c5', lat: 32.0665, lng: 118.7525, type: '运动', shortType: '江边夜跑', title: '小桃园护城河慢跑 5km，配速 630 不卷', detail: '晚风很舒服，跑完拉伸解散～', nick: '阿泽', school: '河海大学', same: false, real: true, credit: 91, ident: 'student', mode: '实时', when: '今天 19:40', cur: 3, max: 6, soon: false, match: 77, order: 4, av: makePortraitUri('#dcecd8', '#2c3a35', '#4b7a6c', '') },
    { id: 'c6', lat: 32.0462, lng: 118.8165, type: '看演出', shortType: '城墙民谣', title: '琵琶湖城墙下草地露天民谣弹唱会', detail: '免费围坐听歌，带把小折叠椅就能待一晚上。', nick: '弦子', school: '南京艺术学院', same: false, real: true, credit: 96, ident: 'student', mode: '预定', when: '周六 19:00', cur: 2, max: 5, soon: false, match: 85, order: 5, av: makePortraitUri('#d9f0f4', '#2e404a', '#5c7db8', '') },
  ];

  let MATES = [];

  function matchTier(score) {
    if (score >= 88) return { text: '超合拍 ✦', cls: 'tier-top' };
    if (score >= 75) return { text: '很投缘', cls: 'tier-mid' };
    if (score >= 60) return { text: '聊得来', cls: 'tier-low' };
    return null;
  }

  function placeMates() {
    const anchor = PLACES[placeIndex] || LIVE_GPS_PLACE;
    const cosLat = Math.cos(anchor.lat * Math.PI / 180);
    const local = [];
    ALL_MATES.forEach((m) => {
      const dNorthKm = (m.lat - anchor.lat) * 111.32;
      const dEastKm = (m.lng - anchor.lng) * 111.32 * cosLat;
      const km = Math.hypot(dEastKm, dNorthKm);
      if (km > 10.0) return;
      const ang = Math.atan2(dEastKm, dNorthKm);
      const worldR = Math.min(WORLD_RADIUS - 220, 420 * Math.pow(Math.max(0.06, km), 0.72));
      local.push({
        ...m,
        km: Math.max(0.08, Number(km.toFixed(2))),
        x: Math.sin(ang) * worldR,
        y: -Math.cos(ang) * worldR,
      });
    });
    if (!local.length) {
      const seed = Math.abs(Math.round(anchor.lat * 1000 + anchor.lng * 1000));
      ALL_MATES.slice(0, 8).forEach((m, idx) => {
        const ang = ((idx * 52 + (seed % 60)) * Math.PI) / 180;
        const km = 0.32 + (idx * 0.58);
        const worldR = Math.min(WORLD_RADIUS - 240, 420 * Math.pow(km, 0.72));
        local.push({ ...m, km, x: Math.sin(ang) * worldR, y: -Math.cos(ang) * worldR });
      });
    }
    if (placeIndex === 0) {
      local.push(HOME_MATE);
      if (denseDemo) {
        const source = local.filter(m => m.id !== 'home');
        // Sample posts packed around the same anchor, with deliberately shuffled match scores.
        for (let i = 0; i < 17; i++) {
          const sample = source[i % source.length];
          local.push({ ...sample, id: `dense-${i}`, nick: `同伴 ${i + 1}`, match: 61 + (i * 13) % 38,
            x: (i % 5 - 2) * 23, y: (Math.floor(i / 5) - 2) * 18 });
        }
      } else {
        // 默认演示：右侧一小簇 3 条同点搭子，缩小或原地看得到数字水滴；点水滴走半屏列表。
        const source = local.filter(m => m.id !== 'home');
        const spots = [[150, 66], [155, 73], [147, 78]];
        spots.forEach(([x, y], i) => {
          const sample = source[i % source.length];
          local.push({ ...sample, id: `cluster-${i}`, nick: ['小满', '阿青', '木子'][i], match: 58 - i * 3, order: 30 + i, x, y, km: 0.55 + i * 0.03 });
        });
      }
    }
    MATES = local;
  }
  placeMates();

  const typeIcon = (short) => {
    const entry = TYPES.find((t) => t[0] === short);
    let art = null;
    try { art = typeof publishAuthArtwork === 'object' && entry ? publishAuthArtwork['mate-' + entry[1]] : null; } catch { art = null; }
    if (!art) return `<b class="t2-ic-txt">${short.slice(0, 1)}</b>`;
    return art.replaceAll('__ACCENT__', 'var(--accent)').replaceAll('__SURFACE__', 'color-mix(in srgb,var(--surface) 93%,var(--accent))').replace('<svg', '<svg aria-hidden="true"');
  };
  const fmtKm = (km) => km < 1 ? Math.round(km * 1000) + 'm' : km.toFixed(1) + 'km';

  /* ───────────────────────── 5. UI 样式（圆形轮盘底座内嵌 5 方位景区图标 + 列表圆角正方形头像） ───────────────────────── */
  const PIN_W = 94, PIN_H = 78, PIN_H_NARROW = 72, STICK_SIZE = 48;
  const narrowPins = (width) => width <= 316;
  const style = document.createElement('style');
  style.id = 't2-map-style';
  style.textContent = `
.t2-hide{visibility:hidden!important;pointer-events:none!important}

#t2-root{position:absolute;inset:0;z-index:3;overflow:hidden;color:var(--primary);touch-action:none;user-select:none;-webkit-user-select:none}
#t2-root [hidden]{display:none!important}
#t2-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.t2-realmap{position:absolute;inset:0;z-index:1;pointer-events:none;display:none}
.t2-realmap[hidden]{display:none!important}
.t2-realmap svg{width:100%;height:100%;display:block}
.t2-osm{position:absolute;right:10px;bottom:calc(var(--tool-base,84px) + 6px);z-index:24;padding:1px 6px;border-radius:5px;background:color-mix(in srgb,var(--surface) 84%,transparent);font:9px/1.4 yuan,sans-serif;color:color-mix(in srgb,var(--primary) 58%,transparent);pointer-events:none}
.t2-osm[hidden]{display:none!important}
#t2-root[data-basemap="real"] .t2-realmap{display:block}
#t2-root[data-basemap="real"] #t2-canvas{opacity:0}
#t2-root[data-basemap="real"] :is(.t2-drive,.t2-gps-origin,.t2-hotspot,.t2-float){display:none!important}
.t2-glass{background:color-mix(in srgb,var(--surface) 88%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 4px 14px color-mix(in srgb,var(--primary) 7%,transparent);border:0}

/* 顶栏 */
.t2-top{position:absolute;left:12px;right:12px;top:46px;z-index:26;display:flex;align-items:center;gap:8px;pointer-events:none}
.t2-top>*{pointer-events:auto}
.t2-loc{flex:1;min-width:0;height:42px;display:flex;align-items:center;gap:6px;padding:0 12px;border-radius:21px;color:var(--primary);cursor:pointer;text-align:left}
.t2-loc-pin{flex:none;width:15px;height:15px;color:var(--primary)}
.t2-loc-main{flex:1;min-width:0;display:flex;align-items:baseline;gap:5px;overflow:hidden}
.t2-loc-name{font:700 12.5px yuan,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.t2-loc-cnt{flex:none;font:600 10px yuan,sans-serif;opacity:.62;white-space:nowrap}
.t2-loc-caret{flex:none;width:12px;height:12px;opacity:.55}
.t2-top-right{flex:none;display:flex;align-items:center;gap:6px}
.t2-view-btn{height:42px;display:flex;align-items:center;gap:5px;padding:0 13px;border-radius:21px;color:var(--primary);font:700 12px yuan,sans-serif;cursor:pointer;white-space:nowrap}
.t2-view-btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.t2-more-btn{position:relative;width:42px;height:42px;display:grid;place-items:center;padding:0;border-radius:50%;color:var(--primary);cursor:pointer}
.t2-more-btn svg{width:18px;height:18px}
.t2-dot{position:absolute;right:6px;top:6px;width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 2px var(--surface)}

/* 右上 ⋯ 菜单 */
.t2-menu{position:absolute;right:12px;top:94px;z-index:30;width:222px;padding:11px;border-radius:18px;background:var(--surface);box-shadow:0 7px 18px color-mix(in srgb,var(--primary) 8%,transparent);animation:t2pop .16s ease-out}
.t2-menu-item{width:100%;min-height:40px;display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border:0;border-radius:12px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));color:var(--primary);font:700 12px yuan,sans-serif;cursor:pointer}
.t2-menu-sec{margin-top:9px;padding:9px 10px;border-radius:12px;background:color-mix(in srgb,var(--primary) 4%,var(--surface))}
.t2-menu-sec small{display:block;margin-bottom:7px;font:600 10.5px yuan,sans-serif;opacity:.68}
.t2-periods{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.t2-periods.t2-base-switch{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.t2-periods button{min-height:30px;padding:0 4px;border:0;border-radius:9px;background:var(--surface);color:var(--primary);font:600 10.5px yuan,sans-serif;cursor:pointer;white-space:nowrap}
.t2-periods button[aria-pressed="true"]{background:var(--primary);color:var(--surface);font-weight:700}
.t2-bag{display:flex;gap:12px;font:600 11.5px yuan,sans-serif;color:var(--primary)}
.t2-bag-name,.t2-bag-shell{display:none}
#t2-root[data-revision="new"] .t2-bag{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 8px}
#t2-root[data-revision="new"] .t2-bag>span{display:flex;align-items:center;gap:4px;padding:3px 4px;line-height:14px;white-space:nowrap}
#t2-root[data-revision="new"] .t2-bag-name{display:inline}
#t2-root[data-revision="new"] .t2-bag b{margin-left:auto;font-variant-numeric:tabular-nums}

/* 地点选点弹层 */
.t2-places{position:absolute;left:12px;right:12px;top:94px;z-index:30;padding:10px;border-radius:20px;background:var(--surface);box-shadow:0 7px 18px color-mix(in srgb,var(--primary) 8%,transparent);animation:t2pop .16s ease-out}
.t2-psearch{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border-radius:19px;background:color-mix(in srgb,var(--primary) 8%,var(--surface))}
.t2-psearch svg{flex:none;width:16px;height:16px;opacity:.58}
.t2-psearch input{flex:1;min-width:0;border:0;background:transparent;color:var(--primary);font:12px yuan,sans-serif;outline:none}
.t2-pgps{display:flex;width:100%;align-items:center;justify-content:space-between;min-height:42px;margin-top:8px;padding:8px 11px;border:0;border-radius:13px;background:color-mix(in srgb,var(--accent) 20%,var(--surface));color:var(--primary);font:700 12px yuan,sans-serif;cursor:pointer}
.t2-pgps small{font:600 10px yuan,sans-serif;opacity:.75}
.t2-plist{margin-top:5px;max-height:196px;overflow-y:auto}
.t2-plist button{display:flex;width:100%;align-items:center;justify-content:space-between;min-height:40px;padding:7px 10px;border:0;border-radius:12px;background:transparent;color:var(--primary);font:600 12px yuan,sans-serif;text-align:left;cursor:pointer}
.t2-plist button small{font:500 10.5px yuan,sans-serif;opacity:.6}
.t2-plist button[aria-current="true"]{background:color-mix(in srgb,var(--primary) 9%,var(--surface));font-weight:700}

/* 地图搭子点位（保持圆形头像） */
.t2-pins{position:absolute;inset:0;pointer-events:none;z-index:5}
.t2-pin{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:0;border:0;background:none;pointer-events:auto;cursor:pointer;transform-origin:50% 100%;will-change:transform}
.t2-av-wrap{position:relative;width:42px;height:42px;border-radius:50%;padding:2px;background:var(--primary);box-shadow:0 4px 11px color-mix(in srgb,var(--primary) 15%,transparent);transition:transform .22s cubic-bezier(.3,1.6,.5,1)}
.t2-pin[data-soon="true"] .t2-av-wrap{background:var(--accent)}
.t2-av-img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:var(--surface)}
.t2-real{position:absolute;right:-1px;bottom:-1px;width:14px;height:14px;border-radius:50%;background:var(--surface);color:var(--primary);display:grid;place-items:center;font:900 9px sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.12)}
.t2-copy{display:flex;flex-direction:column;align-items:center;padding:3px 8px 4px;border-radius:10px;background:color-mix(in srgb,var(--surface) 94%,transparent);box-shadow:0 3px 9px color-mix(in srgb,var(--primary) 9%,transparent);line-height:1.28;white-space:nowrap;font-style:normal}
.t2-copy b{font:700 10px yuan,sans-serif;color:var(--primary);font-style:normal}
.t2-copy span{font:600 9px yuan,sans-serif;color:color-mix(in srgb,var(--primary) 75%,transparent);font-style:normal}
.t2-pin[data-soon="true"] .t2-copy span strong{font-weight:700;font-style:normal;color:#9b6914}
.phone.night .t2-pin[data-soon="true"] .t2-copy span strong{color:var(--accent)}
.t2-pin.near .t2-av-wrap{transform:translateY(-5px) scale(1.1)}
.t2-pin.t2-pin-focus{z-index:60}
.t2-pin.t2-pin-focus .t2-av-wrap{transform:translateY(-3px) scale(1.08);box-shadow:0 0 0 3px var(--accent),0 6px 16px color-mix(in srgb,var(--primary) 22%,transparent)}
.t2-pin.t2-pin-focus .t2-copy{background:var(--surface);box-shadow:0 0 0 2px var(--accent),0 4px 12px color-mix(in srgb,var(--primary) 16%,transparent)}
.t2-pin[data-compact="true"] .t2-av-wrap{width:24px;height:24px;padding:1.5px}
.t2-pin[data-compact="true"] .t2-copy,.t2-pin[data-compact="true"] .t2-real{display:none}
.t2-drop{position:absolute;left:0;top:0;width:34px;height:42px;padding:0 0 6px;border:0;background:none;display:grid;place-items:center;color:var(--surface);font:800 13px yuan,sans-serif;pointer-events:auto;cursor:pointer;transform-origin:50% 100%}
.t2-drop svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;filter:drop-shadow(0 4px 8px rgba(25,50,38,.2))}
.t2-drop-on{filter:drop-shadow(0 0 5px color-mix(in srgb,var(--accent) 75%,transparent))}

/* 情境气泡 */
.t2-float{position:absolute;inset:0;z-index:16;pointer-events:none}
.t2-bub{position:absolute;left:0;top:0;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:auto;animation:t2pop .2s cubic-bezier(.3,1.5,.5,1)}
.t2-pill-act{min-height:33px;padding:6px 13px;border:0;border-radius:17px;background:var(--accent);color:#24463c;font:700 11.5px yuan,sans-serif;white-space:nowrap;box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 15%,transparent);cursor:pointer}
.t2-pill-soft{min-height:33px;padding:6px 13px;border:0;border-radius:17px;background:var(--surface);color:var(--primary);font:700 11.5px yuan,sans-serif;white-space:nowrap;box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 15%,transparent);cursor:pointer}
.t2-qrow{display:flex;gap:5px;padding:5px;border-radius:18px;background:color-mix(in srgb,var(--surface) 95%,transparent);box-shadow:0 5px 16px color-mix(in srgb,var(--primary) 16%,transparent)}
.t2-qrow button{min-height:30px;padding:5px 10px;border:0;border-radius:14px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);font:700 10.5px yuan,sans-serif;white-space:nowrap;cursor:pointer}
.t2-qrow button:hover,.t2-qrow button.gift{background:color-mix(in srgb,var(--accent) 28%,var(--surface));color:#24463c}
.t2-inc{width:max-content;max-width:292px;padding:10px 12px;border-radius:18px;background:var(--surface);color:var(--primary);box-shadow:0 6px 18px color-mix(in srgb,var(--primary) 16%,transparent);text-align:center}
.t2-inc p{margin:0 0 7px;font:700 11.5px/1.4 yuan,sans-serif}
.t2-inc .t2-qrow{padding:0;background:none;box-shadow:none;justify-content:center;flex-wrap:nowrap}

/* 左下圆形罗盘轮盘（116×116px，外环 60° 对称镶嵌 6 大主题地域：冬雪 / 夏荷 / 海湾 / 沙漠 / 秋林 / 春樱，轻点直接跳入该大区域正中间！） */
.t2-drive{position:absolute;left:14px;z-index:20;display:flex;align-items:flex-end;gap:8px}
.t2-land-btn{height:34px;padding:0 11px;border:0;border-radius:17px;background:var(--surface);color:var(--primary);font:800 11.5px/1 yuan,sans-serif;box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 16%,transparent);cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:3px}
.t2-land-btn[hidden]{display:none}
.t2-stick{position:relative;width:116px;height:116px;border-radius:50%;touch-action:none;cursor:grab;background:color-mix(in srgb,var(--surface) 90%,transparent);box-shadow:0 6px 18px color-mix(in srgb,var(--primary) 11%,transparent)}
.t2-stick::before{content:"";position:absolute;inset:5px;border-radius:50%;border:1px dashed color-mix(in srgb,var(--primary) 15%,transparent);pointer-events:none}
.t2-wheel-node{position:absolute;left:var(--iz-x);top:var(--iz-y);width:26px;height:26px;margin:-13px 0 0 -13px;padding:2px;border:0;border-radius:50%;background:color-mix(in srgb,var(--surface) 82%,transparent);display:grid;place-items:center;cursor:pointer;transition:transform .16s,background .16s,box-shadow .16s}
.t2-zone-icon{display:grid;place-items:center;pointer-events:none}
.t2-wheel-node svg{width:19px;height:19px;display:block;pointer-events:none}
.t2-wheel-node:hover{transform:scale(1.13)}
.t2-wheel-node[aria-current="true"]{background:color-mix(in srgb,var(--accent) 36%,var(--surface));box-shadow:0 0 0 2px var(--accent),0 2px 6px rgba(0,0,0,.12);transform:scale(1.1)}
.t2-knob{position:absolute;left:38px;top:38px;width:40px;height:40px;padding:0;border:0;border-radius:50%;background:var(--surface);color:var(--primary);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font:800 9.5px/1 yuan,sans-serif;box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 18%,transparent);transition:transform .14s cubic-bezier(.3,1.6,.5,1);pointer-events:none;z-index:2}
.t2-knob svg{width:13px;height:11px;stroke:var(--accent);stroke-width:2.6;fill:none;stroke-linecap:round;stroke-linejoin:round}
.t2-stick.on .t2-knob{transition:none;background:color-mix(in srgb,var(--accent) 22%,var(--surface))}
.t2-stick.hop .t2-knob{transform:scale(.88)}

/* 右下唯一回实时定位按钮 */
.t2-gps-origin{position:absolute;right:16px;z-index:20;height:40px;min-width:40px;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 12px;border-radius:20px;color:var(--primary);font:700 11px yuan,sans-serif;cursor:pointer;transition:all .2s ease}
.t2-gps-origin svg{flex:none;width:16px;height:16px}
.t2-gps-origin[data-at-origin="true"]{padding:0;width:40px;opacity:.86}
.t2-gps-origin[data-at-origin="true"] span{display:none}
.t2-gps-origin[data-at-origin="false"]{background:color-mix(in srgb,var(--surface) 94%,transparent);box-shadow:0 4px 14px color-mix(in srgb,var(--primary) 14%,transparent)}

/* 首次进入选角欢迎卡 */
.t2-picker{position:absolute;inset:0;z-index:34;display:grid;place-items:center;padding:18px;background:color-mix(in srgb,var(--primary) 18%,transparent);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
.t2-pcard{width:100%;max-width:316px;padding:18px 16px 15px;border-radius:24px;background:var(--surface);box-shadow:0 10px 28px color-mix(in srgb,var(--primary) 16%,transparent);text-align:center;animation:t2pop .24s cubic-bezier(.3,1.4,.5,1)}
.t2-pcard h4{margin:0;font:700 15.5px yuan,sans-serif;color:var(--primary)}
.t2-pcard p{margin:4px 0 13px;font:11px yuan,sans-serif;opacity:.7}
.t2-pgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.t2-popt{display:flex;flex-direction:column;align-items:center;padding:12px 8px 11px;border:0;border-radius:18px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));color:var(--primary);cursor:pointer;transition:transform .16s,background .16s}
.t2-popt[aria-pressed="true"]{background:color-mix(in srgb,var(--accent) 22%,var(--surface));transform:translateY(-2px)}
.t2-popt canvas{width:96px;height:96px;display:block}
.t2-popt b{margin-top:4px;font:700 13px yuan,sans-serif}
.t2-popt small{margin-top:2px;font:10px yuan,sans-serif;opacity:.68}
.t2-pgo{width:100%;min-height:42px;margin-top:12px;border:0;border-radius:14px;background:var(--primary);color:var(--surface);font:700 12.5px yuan,sans-serif;cursor:pointer}

/* 筛选面板 */
.t2-fwrap{position:absolute;inset:0;z-index:29;pointer-events:none}
.t2-fdim{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:transparent;pointer-events:auto;cursor:default}
.t2-fsheet{position:absolute;left:12px;right:12px;top:94px;display:grid;grid-template-rows:minmax(0,1fr) auto;max-height:54%;overflow:hidden;border-radius:20px;background:color-mix(in srgb,var(--surface) 97%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 8px 20px color-mix(in srgb,var(--primary) 9%,transparent);pointer-events:auto;animation:t2drop .16s ease-out}
.t2-fwrap[data-anchor="map"] .t2-fsheet{left:auto;width:min(316px,calc(100% - 24px))}
@keyframes t2drop{from{transform:translateY(-6px)}}
@keyframes t2pop{from{transform:scale(.92);opacity:.6}}
.t2-fbody{min-height:0;overflow-y:auto;padding:13px 13px 14px;scrollbar-width:none;overscroll-behavior:contain}
.t2-fbody::-webkit-scrollbar{display:none}
.t2-fsec+.t2-fsec{margin-top:14px}
.t2-fsec h5{margin:0 0 7px;font:700 12px yuan,sans-serif;color:var(--primary)}
.t2-chips{display:flex;flex-wrap:wrap;gap:6px}
.t2-chip{min-height:33px;padding:6px 12px;border:0;border-radius:16px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));color:var(--primary);font:600 11px yuan,sans-serif;cursor:pointer}
.t2-chip[aria-pressed="true"]{background:color-mix(in srgb,var(--primary) 16%,var(--surface));font-weight:700}
.t2-types{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.t2-type{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;padding:6px 2px;border:0;border-radius:13px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));color:var(--primary);font:600 10px yuan,sans-serif;cursor:pointer}
.t2-type svg{width:22px;height:22px}
.t2-type[aria-pressed="true"]{background:color-mix(in srgb,var(--accent) 24%,var(--surface));font-weight:700}
.t2-fbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px 10px;background:color-mix(in srgb,var(--primary) 4%,var(--surface))}
.t2-fbar button{min-height:36px;padding:0 14px;border:0;border-radius:12px;font:700 11.5px yuan,sans-serif;cursor:pointer}
.t2-fbar .t2-reset{background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary)}
.t2-fbar .t2-done{flex:1;background:var(--primary);color:var(--surface)}

/* 列表视图：圆角正方形头像（对齐「我的主页」12px 圆角与贴角实名勾）+ 去掉搭子类型文字的清爽底栏 */
.t2-list{position:absolute;inset:0;z-index:25;display:flex;flex-direction:column;padding-top:46px;background:var(--surface)}
.t2-lsearch-row{display:flex;align-items:center;gap:8px;padding:0 14px 8px}
.t2-sbar{flex:1;min-width:0;height:42px;display:flex;align-items:center;gap:7px;padding:0 6px 0 13px;border-radius:21px;background:color-mix(in srgb,var(--primary) 7.5%,var(--surface))}
.t2-sbar>.t2-sic{flex:none;width:16px;height:16px;opacity:.58}
.t2-sbar input{flex:1;min-width:0;border:0;background:transparent;color:var(--primary);font:12px yuan,sans-serif;outline:none}
.t2-sbar input::placeholder{color:color-mix(in srgb,var(--primary) 50%,transparent)}
.t2-sclear{width:24px;height:24px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--primary);opacity:.55;font-size:14px;cursor:pointer}
.t2-sfilter{position:relative;width:36px;height:36px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:transparent;color:var(--primary);cursor:pointer}
.t2-sfilter svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t2-sfilter .t2-fdot{position:absolute;right:5px;top:6px;width:7px;height:7px;border-radius:50%;background:var(--accent)}
.t2-lback{height:42px;display:flex;align-items:center;gap:4px;padding:0 12px;border:0;border-radius:21px;background:color-mix(in srgb,var(--primary) 7.5%,var(--surface));color:var(--primary);font:700 12px yuan,sans-serif;cursor:pointer;white-space:nowrap}
.t2-lback svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2}
.t2-lmeta{display:flex;align-items:center;justify-content:space-between;padding:2px 14px 6px}
.t2-seg{display:flex;gap:3px;padding:3px;border-radius:15px;background:color-mix(in srgb,var(--primary) 5.5%,var(--surface))}
.t2-seg button{min-height:27px;padding:3px 11px;border:0;border-radius:12px;background:transparent;color:var(--primary);font:600 10.5px yuan,sans-serif;cursor:pointer}
.t2-seg button[aria-pressed="true"]{background:var(--surface);font-weight:700;box-shadow:0 1px 4px color-mix(in srgb,var(--primary) 9%,transparent)}
.t2-lcnt{font:600 10.5px yuan,sans-serif;opacity:.58}
.t2-qwrap{position:relative}
.t2-qwrap::after{content:"";position:absolute;right:0;top:0;bottom:0;width:26px;background:linear-gradient(90deg,transparent,var(--surface));pointer-events:none}
.t2-quick{display:flex;gap:7px;overflow-x:auto;padding:4px 26px 10px 14px;scrollbar-width:none;cursor:grab;touch-action:pan-x}
.t2-quick.drag{cursor:grabbing}
.t2-quick::-webkit-scrollbar{display:none}
.t2-quick .t2-chip{flex:none;min-height:31px;padding:5px 13px}

.t2-cards{flex:1;min-height:0;overflow-y:auto;padding:4px 14px 0;scrollbar-width:none;overscroll-behavior:contain}
.t2-cards::-webkit-scrollbar{display:none}
.t2-card{padding:16px 18px;margin-bottom:12px;border-radius:20px;background:color-mix(in srgb,var(--primary) 4.2%,var(--surface));cursor:pointer;transition:transform .14s ease,background .14s ease}
.t2-card:active{transform:scale(.99);background:color-mix(in srgb,var(--primary) 7%,var(--surface))}
.t2-chead{display:flex;align-items:center;justify-content:space-between;gap:10px}
.t2-cuser{display:flex;align-items:center;gap:9px;min-width:0}
/* 对齐我的主页：36×36 圆角正方形头像（border-radius: 12px）+ 右下贴合圆角的浅底实心勾 */
.t2-av-sq{position:relative;flex:none;width:36px;height:36px;border-radius:12px;overflow:hidden;background:color-mix(in srgb,var(--primary) 10%,var(--surface))}
.t2-av-sq img{width:100%;height:100%;display:block;object-fit:cover;border-radius:12px}
.t2-sq-real{position:absolute;right:0;bottom:0;width:14px;height:14px;padding:2px;border-radius:5px 0 12px 0;background:var(--surface);color:var(--primary);display:flex;align-items:center;justify-content:center}
.t2-sq-real svg{width:100%;height:100%;fill:currentColor}
.t2-cnick{font:700 12.5px yuan,sans-serif;color:var(--primary);white-space:nowrap}
.t2-cschool{font:500 11px yuan,sans-serif;color:color-mix(in srgb,var(--primary) 56%,transparent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.t2-tier{flex:none;padding:3px 9px;border-radius:11px;font:700 10px yuan,sans-serif;white-space:nowrap}
.t2-tier.tier-top{background:color-mix(in srgb,var(--accent) 24%,var(--surface));color:#6b4b10}
.phone.night .t2-tier.tier-top{color:var(--accent)}
.t2-tier.tier-mid{background:color-mix(in srgb,var(--primary) 11%,var(--surface));color:var(--primary)}
.t2-tier.tier-low{background:color-mix(in srgb,var(--primary) 6.5%,var(--surface));color:color-mix(in srgb,var(--primary) 75%,transparent)}
.t2-ctitle{margin:11px 0 13px;font:700 15px/1.44 yuan,sans-serif;color:var(--primary);letter-spacing:.1px}
.t2-cfoot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.t2-cmeta{min-width:0;font:500 11.5px yuan,sans-serif;color:color-mix(in srgb,var(--primary) 64%,transparent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-style:normal}
.t2-cspot{flex:none;font:700 11.5px yuan,sans-serif;color:var(--primary);white-space:nowrap}
.t2-cspot i{font-style:normal;opacity:.48;margin-left:2px}
.t2-empty{padding:42px 16px;text-align:center;font:12px yuan,sans-serif;opacity:.68}

/* 地图底部预览卡 & 详情页 */
.t2-mwrap{position:absolute;inset:0;z-index:27;pointer-events:none}
/* 点水滴：地图页内半屏列表弹层（详情从弹层进入，返回逐级回弹层→地图） */
.t2-dwrap{position:absolute;inset:0;z-index:28;pointer-events:none}
.t2-dwrap[hidden]{display:none!important}
.t2-ddim{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:color-mix(in srgb,var(--primary) 16%,transparent);pointer-events:auto;cursor:default}
.t2-dpanel{position:absolute;left:10px;right:10px;bottom:calc(var(--tool-base,84px) + 6px);max-height:52%;display:flex;flex-direction:column;border-radius:22px;background:var(--surface);box-shadow:0 8px 22px color-mix(in srgb,var(--primary) 14%,transparent);pointer-events:auto;overflow:hidden;animation:t2up .18s ease-out}
.t2-dhead{flex:none;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px 6px 16px}
.t2-dtitle{min-width:0;font:700 14px/1.4 yuan,sans-serif;color:var(--primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.t2-dclose{flex:none;width:44px;height:44px;padding:0;border:0;border-radius:22px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:700 18px/1 yuan,sans-serif;cursor:pointer}
.t2-dcards{min-height:0;overflow-y:auto;padding:2px 12px 14px;scrollbar-width:none;overscroll-behavior:contain}
.t2-dcards::-webkit-scrollbar{display:none}
.t2-dcards .t2-card{margin-bottom:10px;padding:14px 14px 13px;border-radius:16px}
.t2-mdim{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;pointer-events:auto}
.t2-mcard{position:absolute;left:12px;right:12px;padding:16px 18px 16px;border-radius:22px;background:var(--surface);box-shadow:0 8px 22px color-mix(in srgb,var(--primary) 12%,transparent);pointer-events:auto;animation:t2up .18s ease-out}
@keyframes t2up{from{transform:translateY(20px)}}
.t2-macts{display:grid;grid-template-columns:1fr 1.25fr;gap:9px;margin-top:14px}
.t2-macts button{min-height:42px;border:0;border-radius:14px;font:700 12.5px yuan,sans-serif;cursor:pointer}
.t2-macts .t2-mhi{background:color-mix(in srgb,var(--accent) 28%,var(--surface));color:#24463c}
.t2-macts .t2-mgo{background:var(--primary);color:var(--surface)}

.t2-full{position:absolute;inset:0;z-index:33;display:flex;flex-direction:column;padding:46px 16px 24px;background:var(--surface);overflow-y:auto}
.t2-fhead{display:flex;align-items:center;gap:8px;margin-bottom:12px}
.t2-fback{width:38px;height:38px;border:0;border-radius:19px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:700 16px yuan,sans-serif;cursor:pointer}
.t2-fbox{padding:14px;border-radius:18px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));margin-top:10px}
.t2-toast{position:absolute;left:50%;top:98px;z-index:36;transform:translateX(-50%);padding:8px 15px;border-radius:17px;background:var(--primary);color:var(--surface);font:700 11.5px yuan,sans-serif;white-space:nowrap;box-shadow:0 4px 14px color-mix(in srgb,var(--primary) 18%,transparent);pointer-events:none;animation:t2pop .2s ease-out}

/* 首轮真机反馈：用实底与组距分层，不靠厚阴影或白色装饰底。 */
#t2-root[data-revision="new"]{--t2-card-w:${PIN_W}px;--t2-card-h:${PIN_H}px;--t2-solid:var(--surface);--t2-sub:color-mix(in srgb,var(--primary) 82%,var(--surface))}
#t2-root[data-revision="new"] .t2-top{justify-content:space-between;gap:6px;left:14px;right:14px}
#t2-root[data-revision="new"] .t2-loc{position:relative;isolation:isolate;flex:0 1 auto;height:44px;padding:0 9px;gap:5px;border-radius:13px;background:none;box-shadow:none;backdrop-filter:none}
#t2-root[data-revision="new"] :is(.t2-loc,.t2-top-right)::before{content:"";position:absolute;z-index:-1;inset:2px 0;background:var(--t2-solid);border-radius:13px;pointer-events:none}
#t2-root[data-revision="new"] .t2-loc-main{flex:0 1 auto;display:grid;align-content:center;gap:1px}
#t2-root[data-revision="new"] .t2-loc-name{display:block;max-width:6em;font-size:12px;line-height:14px;text-overflow:clip}
#t2-root[data-revision="new"] .t2-loc-cnt{color:var(--t2-sub);opacity:1;font-size:10px;line-height:12px}
#t2-root[data-revision="new"] :is(.t2-loc-pin,.t2-loc-caret){width:12px;height:12px}
#t2-root[data-revision="new"] .t2-top-right{position:relative;isolation:isolate;gap:0}
#t2-root[data-revision="new"] :is(.t2-more-btn,.t2-view-btn){height:44px;min-width:44px;background:none;box-shadow:none;backdrop-filter:none}
#t2-root[data-revision="new"] .t2-view-btn{gap:4px;padding:0 4px 0 7px;font-size:11.5px}
#t2-root[data-revision="new"] .t2-view-btn svg{width:13px;height:13px}
#t2-root[data-revision="new"] .t2-more-btn svg{width:16px;height:16px}
#t2-root[data-revision="new"] .t2-more-btn{border-radius:0 13px 13px 0}
#t2-root[data-revision="old"] .t2-more-btn svg{background:#fffc;padding:3px;box-sizing:content-box;clip-path:polygon(25% 0,75% 0,100% 25%,100% 75%,75% 100%,25% 100%,0 75%,0 25%)}
#t2-root[data-revision="old"] .t2-menu{background:color-mix(in srgb,var(--surface) 72%,transparent)}
#t2-root[data-revision="new"] .t2-menu{top:96px;right:14px;width:min(254px,calc(100% - 28px));display:grid;gap:8px;padding:10px;background:var(--t2-solid);box-shadow:0 3px 9px color-mix(in srgb,var(--primary) 7%,transparent);animation:t2drop .15s ease-out}
#t2-root[data-revision="new"] .t2-menu-item{min-height:44px}
#t2-root[data-revision="new"] .t2-menu-sec{margin:0;padding:9px 10px}
#t2-root[data-revision="new"] .t2-menu-sec>small{font-size:11.5px;color:var(--t2-sub);opacity:1}
#t2-root[data-revision="new"] .t2-periods button{min-height:36px;font-size:11.5px}
#t2-root[data-revision="new"] .t2-stash-row{margin-top:8px;padding:4px 8px;gap:4px;justify-content:space-between;background:var(--t2-solid);font-weight:700;text-align:left}
#t2-root[data-revision="new"] .t2-stash-row span:last-child{flex:none}
#t2-root[data-revision="new"] .t2-stick{width:${STICK_SIZE}px;height:${STICK_SIZE}px;border-radius:15px;background:var(--surface);box-shadow:0 2px 6px color-mix(in srgb,var(--primary) 9%,transparent);backdrop-filter:none}
#t2-root[data-revision="new"] .t2-stick::before,#t2-root[data-revision="new"] .t2-wheel-rim{display:none}
#t2-root[data-revision="new"] .t2-knob{left:calc(50% - 22px);top:calc(50% - 22px);width:44px;height:44px;border-radius:13px;background:none;box-shadow:none;font-size:11px;pointer-events:auto;transition:transform .19s cubic-bezier(.2,.82,.22,1)}
#t2-root[data-revision="new"] .t2-stick:is(.on,.hop) .t2-knob{background:none}
#t2-root[data-revision="new"] .t2-stick.on .t2-knob{transition:none}
.t2-knob-face{position:relative;z-index:1;display:grid;justify-items:center;align-content:center;gap:1px;line-height:1.05}
#t2-root[data-revision="new"] .t2-knob-face{width:34px;height:34px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));border-radius:11px;transition:transform .16s cubic-bezier(.2,.8,.2,1),background-color .15s,box-shadow .15s}
#t2-root[data-revision="new"] .t2-stick.on .t2-knob-face{transform:translateY(1px) scale(.9);background:color-mix(in srgb,var(--primary) 18%,var(--surface));box-shadow:inset 0 1px 2px color-mix(in srgb,var(--primary) 19%,transparent)}
#t2-root[data-revision="new"] .t2-knob svg{stroke:currentColor}
#t2-root[data-revision="old"] .t2-knob{pointer-events:none}
.t2-drive-ripple{display:none;pointer-events:none}
#t2-root[data-revision="new"] .t2-drive-ripple{--ripple-ink:color-mix(in srgb,var(--primary) 78%,var(--accent));display:block;position:absolute;inset:5px;opacity:0;transition:opacity .17s ease-out;pointer-events:none}
#t2-root[data-revision="new"] .t2-stick.on .t2-drive-ripple{opacity:1}
.t2-drive-ripple::before,.t2-drive-ripple::after{content:"";position:absolute;inset:0;border:1px solid color-mix(in srgb,var(--ripple-ink) 61%,transparent);border-radius:46%;box-shadow:0 0 3px color-mix(in srgb,var(--ripple-ink) 25%,transparent);animation:t2DriveRipple 1.15s ease-out infinite paused}
.t2-drive-ripple::after{animation-delay:-.57s}
#t2-root[data-revision="new"] .t2-stick.on .t2-drive-ripple::before,#t2-root[data-revision="new"] .t2-stick.on .t2-drive-ripple::after{animation-play-state:running}
@keyframes t2DriveRipple{0%{transform:scale(.91);opacity:0}16%{opacity:.55}100%{transform:scale(1.75);opacity:0}}
#t2-root[data-revision="new"] .t2-gps-origin{width:44px;min-width:44px;height:44px;padding:0;border-radius:13px;background:transparent;box-shadow:none;backdrop-filter:none;opacity:1}
#t2-root[data-revision="new"] .t2-gps-origin svg{width:23px;height:23px;filter:drop-shadow(0 0 1px var(--surface)) drop-shadow(0 1px 2px var(--surface));transition:transform .15s}
#t2-root[data-revision="new"] .t2-gps-origin:active svg{transform:scale(.91)}
#t2-root[data-revision="new"] .t2-gps-origin span{display:none}
/* 定位与操作圆盘共用中轴；长按快捷项向左展开，采集仍跟随场景。 */
#t2-root[data-controls]{--tool-fill:color-mix(in srgb,var(--primary) 9%,var(--surface));--tool-shadow:0 3px 9px color-mix(in srgb,var(--primary) 18%,transparent)}
#t2-root[data-controls] .t2-top{left:16px;right:16px}
#t2-root[data-controls] :is(.t2-loc,.t2-top-right)::before{border-radius:22px;background:var(--tool-fill);box-shadow:var(--tool-shadow)}
#t2-root[data-controls] .t2-drive{left:auto;right:16px;flex-direction:row-reverse}
#t2-root[data-controls] .t2-stick{background:none;box-shadow:none}
#t2-root[data-controls] .t2-knob{inset:0;width:48px;height:48px;border-radius:50%}
#t2-root[data-controls] .t2-drive-ripple{inset:-1px}
#t2-root[data-controls] .t2-drive-ripple::before,#t2-root[data-controls] .t2-drive-ripple::after{border-radius:50%;border-width:1.5px}
#t2-root[data-controls] .t2-knob svg{width:22px;height:22px}
#t2-root[data-controls] :is(.t2-knob-face,.t2-tool-face,.t2-dest-face){display:grid;place-items:center;align-content:center;gap:1px;border-radius:50%;box-shadow:var(--tool-shadow);font:700 10.5px/12px yuan,sans-serif;white-space:nowrap;transition:transform .32s cubic-bezier(.2,1.65,.36,1)}
#t2-root[data-controls] .t2-stick .t2-knob-face,#t2-root[data-controls] .t2-stick.on .t2-knob-face{width:48px;height:48px;background:var(--primary);color:var(--surface);font-size:11.5px}
#t2-root[data-controls] :is(.t2-gps-origin,.t2-hotspot){position:absolute;z-index:20;display:grid;place-items:center;cursor:pointer;border:0;padding:0;border-radius:50%;background:none;color:var(--primary)}
/* 切换对照时让触区立即就位，避免 measureTools 缓存过渡途中的位置；按压只缩放内层图标。 */
#t2-root[data-controls] .t2-gps-origin{right:18px;width:44px;height:44px;bottom:calc(var(--tool-base) + 68px);transition:none}
#t2-root[data-controls] .t2-hotspot{right:84px;width:56px;height:56px;bottom:calc(var(--tool-base) + 28px)}
#t2-root[data-controls] :is(.t2-tool-face,.t2-dest-face){width:56px;height:56px;background:var(--tool-fill);gap:2px;font-size:11px}
#t2-root[data-controls] :is(.t2-tool-face,.t2-dest-face) svg{width:19px;height:19px;filter:none;transform:none}
#t2-root[data-controls] .t2-gps-origin.t2-glass{background:none!important;box-shadow:none!important;backdrop-filter:none!important;border:0!important}
#t2-root[data-controls] .t2-gps-origin .t2-tool-face{width:36px;height:36px;gap:0;font-size:0;background:none;box-shadow:none;opacity:.95}
#t2-root[data-controls] .t2-gps-origin .t2-tool-face svg{width:22px;height:22px;filter:drop-shadow(0 0 1.5px var(--surface)) drop-shadow(0 1px 2px var(--surface))}
#t2-root[data-controls="arc"] .t2-dest-face{animation:t2fan .24s cubic-bezier(.2,.85,.3,1.2)}
@keyframes t2fan{from{opacity:0;scale:.55;translate:12px 12px}}
#t2-root[data-controls] .t2-pill-soft{position:relative}
#t2-root[data-controls] .t2-pill-soft::before{content:"";position:absolute;inset:-6px 0}
#t2-root[data-controls] .t2-stick.on .t2-knob-face,#t2-root[data-controls] button:active :is(.t2-tool-face,.t2-dest-face){transform:scale(.92);transition:transform .08s ease-out}
#t2-root[data-controls] button:focus-visible{outline:2px solid var(--primary);outline-offset:3px}
#t2-root[data-controls]:has(.t2-mwrap:not([hidden])) :is(.t2-drive,.t2-gps-origin,.t2-hotspot){visibility:hidden}
/* 切到别的 Tab 时外壳会隐藏地图，显式选中的四页底栏对照仍须保留。 */
#phone:has(#t2-root[data-revision="new"][data-dock="edge"]:is(:not([hidden]),[data-dock-review])) > .bottom-nav,
#phone[data-current-page="map"]:has(#t2-root[data-revision="new"][data-dock="map-only"]:not([hidden])) > .bottom-nav{left:0;right:0;bottom:0;border:0!important;border-top:1px solid color-mix(in srgb,var(--primary) 9%,transparent)!important;border-radius:0!important;box-shadow:none!important;padding:6px 14px 14px;height:78px}
#phone:has(#t2-root[data-revision="new"][data-dock="edge"]:is(:not([hidden]),[data-dock-review])) > .bottom-nav button,
#phone[data-current-page="map"]:has(#t2-root[data-revision="new"][data-dock="map-only"]:not([hidden])) > .bottom-nav button{min-height:44px;min-width:44px;justify-content:center;gap:3px}
#phone:has(#t2-root[data-revision="new"][data-dock="edge"]:is(:not([hidden]),[data-dock-review])) > .app-page{padding-bottom:94px}
#t2-root[data-revision="new"] .t2-pin.t2-pin-card{width:var(--t2-card-w);height:var(--t2-card-h);padding:0 1px;gap:5px;background:none;box-shadow:none}
.t2-pin-card .t2-av-wrap{width:42px;height:42px;flex:none;padding:0;border-radius:12px;background:none;box-shadow:0 2px 5px color-mix(in srgb,var(--primary) 23%,transparent)}
.t2-pin-card .t2-av-img{border-radius:inherit}
.t2-pin-card .t2-real{right:-2px;bottom:-2px;font-size:8px;width:12px;height:12px}
.t2-pin-card .t2-copy{width:max-content;max-width:100%;min-width:0;padding:3px 5px 4px;gap:1px;border-radius:6px;background:var(--surface);box-shadow:0 2px 5px color-mix(in srgb,var(--primary) 12%,transparent)}
.t2-pin-card .t2-copy :is(b,.t2-pin-meta){display:flex;justify-content:center;align-items:baseline;gap:3px;max-width:100%;min-width:0}
.t2-pin-card .t2-copy b,.t2-pin-card .t2-copy b span{font:800 10px/12px yuan,sans-serif;color:var(--primary)}
.t2-pin-card .t2-copy .t2-pin-title{overflow:hidden;text-overflow:ellipsis}
.t2-pin-card .t2-copy .t2-pin-distance,.t2-pin-card .t2-copy .t2-pin-count{flex:none}
.t2-pin-card .t2-copy .t2-pin-meta span{color:var(--t2-sub);font:700 9px/10px yuan,sans-serif}
#t2-root[data-narrow-pins="true"]{--t2-card-h:${PIN_H_NARROW}px}
#t2-root[data-narrow-pins="true"] .t2-pin.t2-pin-card{gap:4px}
#t2-root[data-narrow-pins="true"] .t2-pin-card .t2-av-wrap{width:37px;height:37px}
.t2-pin-mine{position:absolute;top:-2px;right:-5px;padding:1px 3px;border-radius:5px;background:var(--accent);color:#24463c;font:800 9px yuan,sans-serif}
#t2-root[data-revision="new"] .t2-bub{animation:none}
#t2-root[data-revision="new"] .t2-pcard{padding:16px 16px 14px;box-shadow:0 4px 11px color-mix(in srgb,var(--primary) 7%,transparent)}
#t2-root[data-revision="new"] .t2-pcard p{margin:5px 0 11px}
#t2-root[data-revision="new"] .t2-popt{padding:4px 6px 8px;transform:none}
#t2-root[data-revision="new"] .t2-popt canvas{width:min(112px,100%);height:auto;aspect-ratio:1}
#t2-root[data-revision="new"] .t2-popt b{margin-top:1px}
#t2-root[data-revision="new"] .t2-pgo{min-height:44px;margin-top:10px}
.t2-incoming{position:absolute;z-index:23;top:100px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;width:max-content;max-width:calc(100% - 30px);min-height:44px;padding:6px 10px;border:0;border-radius:15px;background:var(--surface);color:var(--primary);text-align:left;font:700 12px yuan,sans-serif;box-shadow:0 4px 9px color-mix(in srgb,var(--primary) 7%,transparent);cursor:pointer}
.t2-incoming img,.t2-hi-avatar{width:30px;height:30px;border-radius:9px;flex:none}
.t2-incoming b:last-child{flex:none}
#t2-root:has(.t2-incoming:not([hidden])) .t2-toast{top:153px}
.t2-hi-layer{position:absolute;inset:0;z-index:31;display:flex;align-items:flex-end;justify-content:center;pointer-events:none}
.t2-hi-dismiss{position:absolute;inset:0;border:0;background:#142e2330;pointer-events:auto}
.t2-hi-panel{position:relative;width:min(calc(100% - 28px),365px);max-height:70%;overflow:auto;touch-action:pan-y;padding:12px;border-radius:20px;pointer-events:auto;background:var(--surface);color:var(--primary);box-shadow:0 4px 12px color-mix(in srgb,var(--primary) 7%,transparent);font:12px/1.5 yuan,sans-serif;animation:t2up .15s ease-out}
.t2-hi-head,.t2-hi-user{display:flex;align-items:center;gap:8px}
.t2-hi-head{justify-content:space-between;margin-bottom:8px;font-size:14px}
.t2-hi-head button,.t2-hi-phrases button,.t2-hi-action{min-height:44px;border:0;border-radius:11px;padding:0 9px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);font:700 12px yuan,sans-serif;cursor:pointer}
.t2-hi-head button{min-width:44px}
.t2-hi-user small{display:block;opacity:.82}
.t2-hi-entry{padding:9px;margin:6px 0 0;border-radius:13px;background:color-mix(in srgb,var(--primary) 5%,var(--surface))}
.t2-hi-entry p{margin:4px 0;font-weight:700}
.t2-hi-phrases{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:9px}
.t2-hi-phrases button,.t2-hi-action{background:color-mix(in srgb,var(--primary) 10%,var(--surface))}
.t2-hi-acts{display:flex;gap:6px;margin-top:5px}
.t2-hi-note{margin:6px 0 0;opacity:.82}
.t2-hi-old-draft{padding:10px;border-radius:14px;background:color-mix(in srgb,var(--primary) 10%,var(--surface));align-self:flex-end}
@media (prefers-reduced-motion:reduce){#t2-root [class^="t2-"]{animation:none!important;transition:none!important}#t2-root[data-revision="new"] .t2-drive-ripple{display:none}#t2-root[data-revision="new"] .t2-stick.on .t2-knob-face{transform:none}}
`;
  document.head.append(style);

  const IC = {
    pin: '<svg class="t2-loc-pin" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c-4.1 0-7.2 3.1-7.2 7.1 0 4.8 5.4 10.8 6.5 12 .4.4 1 .4 1.4 0 1.1-1.2 6.5-7.2 6.5-12 0-4-3.1-7.1-7.2-7.1Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"/></svg>',
    caret: '<svg class="t2-loc-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
    list: '<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.6M4 12h.6M4 18h.6"/></svg>',
    map: '<svg viewBox="0 0 24 24"><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14M15 6v14"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18" cy="12" r="1.9"/></svg>',
    search: '<svg class="t2-sic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></svg>',
    funnel: '<svg viewBox="0 0 24 24"><path d="M4 5h16l-6.2 7.2v5.3l-3.6 1.8v-7.1L4 5Z"/></svg>',
    gps: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5"/></svg>',
    hop: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.6" r="2.3" fill="currentColor" stroke="none"/><path d="M12 8.2v6M12 10.2 7 6.4M12 10.2l5-3.8M12 14.2l-3.6 3.4 1 2.4M12 14.2l3.4 3-.6 2.6"/></svg>',
    jump: `<path fill="currentColor" stroke="none" d="M11.45 1.85a.64.64 0 0 1 1.1 0l5.3 8.8a.56.56 0 0 1-.48.85H14.5V14h-5v-2.5H6.63a.56.56 0 0 1-.48-.85Z"/>
      <path d="M10 15.9h4m-3.7 2h3.4" stroke-width="1.25"/>
      <path d="M7.8 19.4C2 20 3.3 22 12 22s10-2 4.2-2.6" stroke-width="1.1" opacity=".8"/>`,
    hot: '<path d="M12 21S5 15 5 10a7 7 0 0 1 14 0c0 5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  };

  const toolIcon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC[name]}</svg>`;
  // The six wheel shortcuts belong to the Release comparison only.
  const wheelNodesHtml = SCENIC_ZONES.map(z => {
    const rad = z.angDeg * Math.PI / 180;
    const x = (50 + Math.sin(rad) * 33).toFixed(3), y = (50 - Math.cos(rad) * 33).toFixed(3);
    return `<button type="button" class="t2-wheel-node" data-zone="${z.key}" style="--iz-x:${x}%;--iz-y:${y}%" aria-label="跳往${z.fullName}" aria-current="false"><span class="t2-zone-icon" aria-hidden="true">${z.svg}</span></button>`;
  }).join('');

  /* ───────────────────────── 6. DOM（撤掉底部长条，景区方位直接呈现在圆形轮盘里！） ───────────────────────── */
  const root = document.createElement('div');
  root.id = 't2-root';
  root.dataset.revision = 'new';
  root.dataset.dock = 'edge';
  root.hidden = true;
  root.innerHTML = `
<canvas id="t2-canvas" aria-label="童话立体森林地图，可拖动换视角或点地出现"></canvas>
<div class="t2-realmap" hidden aria-label="真实世界底图示意"><svg viewBox="0 0 850 1250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="850" height="1250" fill="#e9e7e0"/>
  <ellipse cx="160" cy="220" rx="120" ry="90" fill="#cbe6bf"/>
  <ellipse cx="700" cy="180" rx="110" ry="80" fill="#d2e8c3"/>
  <ellipse cx="420" cy="1030" rx="160" ry="110" fill="#cfe8c2"/>
  <ellipse cx="110" cy="880" rx="90" ry="70" fill="#d6ead0"/>
  <path d="M-20 620 C140 560 260 660 400 610 S640 540 870 590 L870 680 C640 630 470 700 300 660 S90 700 -20 660 Z" fill="#a9d2de"/>
  <ellipse cx="640" cy="980" rx="70" ry="46" fill="#a9d2de"/>
  <g stroke-linecap="round" fill="none">
    <path d="M-20 400 C200 380 420 430 620 400 S820 380 870 386" stroke="#f2d9a8" stroke-width="11"/>
    <path d="M-20 400 C200 380 420 430 620 400 S820 380 870 386" stroke="#fff" stroke-width="7"/>
    <path d="M150 -20 C170 200 130 430 170 650 S160 950 150 1270" stroke="#f2d9a8" stroke-width="11"/>
    <path d="M150 -20 C170 200 130 430 170 650 S160 950 150 1270" stroke="#fff" stroke-width="7"/>
    <path d="M600 -20 C580 180 620 400 590 640 S610 1000 600 1270" stroke="#f2d9a8" stroke-width="9"/>
    <path d="M600 -20 C580 180 620 400 590 640 S610 1000 600 1270" stroke="#fff" stroke-width="6"/>
  </g>
  <g stroke="#dcd8ce" stroke-width="5" fill="none" stroke-linecap="round">
    <path d="M-20 180 C240 160 480 200 870 170"/><path d="M-20 900 C220 880 520 920 870 890"/>
    <path d="M300 -20 C320 300 290 700 310 1270"/><path d="M470 -20 C450 320 480 720 460 1270"/>
    <path d="M760 -20 C740 260 780 600 760 1270"/><path d="M-20 1090 C260 1070 560 1110 870 1080"/>
  </g>
  <g stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round">
    <path d="M-20 180 C240 160 480 200 870 170"/><path d="M-20 900 C220 880 520 920 870 890"/>
    <path d="M300 -20 C320 300 290 700 310 1270"/><path d="M470 -20 C450 320 480 720 460 1270"/>
    <path d="M760 -20 C740 260 780 600 760 1270"/><path d="M-20 1090 C260 1070 560 1110 870 1080"/>
  </g>
  <rect x="330" y="250" width="220" height="150" rx="14" fill="#e3dfd3"/>
  <g fill="#dedad0">
    <rect x="360" y="285" width="26" height="18" rx="2"/><rect x="400" y="285" width="34" height="18" rx="2"/><rect x="450" y="285" width="22" height="18" rx="2"/><rect x="486" y="285" width="28" height="18" rx="2"/>
    <rect x="360" y="318" width="22" height="16" rx="2"/><rect x="470" y="318" width="30" height="16" rx="2"/>
    <rect x="80" y="120" width="30" height="20" rx="2"/><rect x="120" y="120" width="22" height="20" rx="2"/>
    <rect x="200" y="480" width="26" height="18" rx="2"/><rect x="520" y="140" width="30" height="20" rx="2"/><rect x="560" y="140" width="20" height="20" rx="2"/>
    <rect x="700" y="480" width="28" height="18" rx="2"/><rect x="660" y="700" width="26" height="18" rx="2"/><rect x="240" y="740" width="30" height="20" rx="2"/>
  </g>
  <text x="440" y="330" text-anchor="middle" font-size="20" fill="#8a8a80" font-family="yuan,sans-serif">南京大学仙林校区</text>
  <g fill="#9a988f" font-family="yuan,sans-serif" font-size="16">
    <text x="230" y="392" transform="rotate(-2 230 392)">仙林大道</text>
    <text x="132" y="540" transform="rotate(80 132 540)">学则路</text>
    <text x="590" y="470" transform="rotate(76 590 470)">文苑路</text>
    <text x="620" y="955">九乡河</text>
  </g>
</svg></div>
<div class="t2-osm" hidden>© OpenStreetMap 贡献者（示意）</div>
<div class="t2-pins"></div>
<div class="t2-float"></div>
<button type="button" class="t2-incoming" hidden></button>
<header class="t2-top">
  <button type="button" class="t2-loc t2-glass" aria-label="切换找搭子的地点">${IC.pin}<span class="t2-loc-main"><b class="t2-loc-name">${PLACES[0].name}</b><small class="t2-loc-cnt">· 9人</small></span>${IC.caret}</button>
  <div class="t2-top-right">
    <button type="button" class="t2-view-btn t2-glass" aria-label="切换到列表视图">${IC.list}<span>列表</span></button>
    <button type="button" class="t2-more-btn t2-glass" aria-label="更多功能（筛选与时段）" aria-expanded="false">${IC.more}<i class="t2-dot" hidden></i></button>
  </div>
</header>
<div class="t2-menu" hidden>
  <button type="button" class="t2-menu-item t2-open-filter"><span>筛选搭子</span><small class="t2-menu-fstat">全部不限 ▸</small></button>
  <div class="t2-menu-sec"><small>地图底图</small><div class="t2-periods t2-base-switch"><button type="button" data-t2-base="forest" aria-pressed="true">哒乐星世界</button><button type="button" data-t2-base="real" aria-pressed="false">真实世界</button></div></div>
  <div class="t2-menu-sec"><small class="t2-world-time">世界时段</small><div class="t2-periods"><button type="button" data-p="auto" aria-pressed="true">随时间</button>${Object.entries(PAL).map(([k, v]) => `<button type="button" data-p="${k}" aria-pressed="false">${v.name}</button>`).join('')}</div></div>
  <section class="t2-menu-sec"><small>我的小口袋</small><div class="t2-bag"><span>🍄 <span class="t2-bag-name">红伞菇</span><b data-bag="mush">0</b></span><span>🌼 <span class="t2-bag-name">小花</span><b data-bag="flower">0</b></span><span>🍎 <span class="t2-bag-name">红苹果</span><b data-bag="fruit">0</b></span><span class="t2-bag-shell">🐚 <span class="t2-bag-name">贝壳</span><b data-bag="shell">0</b></span></div><button type="button" class="t2-menu-item t2-stash-row"><span>今天 0 人向你打招呼</span><span aria-hidden="true">›</span></button></section>
</div>
<div class="t2-places" hidden>
  <div class="t2-psearch">${IC.search}<input type="text" class="t2-pinput" placeholder="搜索全国高校、商圈、公园…" aria-label="搜索找搭子地点"></div>
  <button type="button" class="t2-pgps"><span>🎯 使用我的实时定位</span><small>仙林校区 GPS</small></button>
  <div class="t2-plist"></div>
</div>
<div class="t2-drive">
  <div class="t2-stick t2-glass" role="group" aria-label="地图操作手柄">
    <div class="t2-wheel-rim">${wheelNodesHtml}</div>
    <button type="button" class="t2-knob" aria-label="原地跳跃，拖动则行走"><i class="t2-drive-ripple" aria-hidden="true"></i><span class="t2-knob-face">${IC.hop}</span></button>
  </div>
  <button type="button" class="t2-land-btn t2-glass" hidden aria-label="降落回地面">⬇ 降落</button>
</div>
<button type="button" class="t2-gps-origin t2-glass" data-at-origin="true" aria-label="回到我的实时定位原点" title="回到实时定位">${IC.gps}<span>回到实时定位</span></button>
<button type="button" class="t2-hotspot" id="t2-hotspot" hidden><span class="t2-dest-face">${toolIcon('hot')}附近最匹配</span></button>
<section class="t2-picker" hidden>
  <div class="t2-pcard">
    <h4>选一个形象代表你出发吧</h4>
    <p>之后在地图上点一下自己，随时都能换形象</p>
    <div class="t2-pgrid">
      <button type="button" class="t2-popt" data-pick="dada" aria-pressed="true"><canvas width="192" height="192" data-pcan="dada"></canvas><b>女生</b><small>针织马甲 · 森系百褶裙</small></button>
      <button type="button" class="t2-popt" data-pick="lele" aria-pressed="false"><canvas width="192" height="192" data-pcan="lele"></canvas><b>男生</b><small>鼠尾草卫衣 · 双肩背包</small></button>
    </div>
    <button type="button" class="t2-pgo">出发</button>
  </div>
</section>
<section class="t2-list" hidden>
  <div class="t2-lsearch-row">
    <div class="t2-sbar">${IC.search}<input type="text" class="t2-sinput" placeholder="搜索搭子、羽毛球、自习…" aria-label="搜索搭子"><button type="button" class="t2-sclear" hidden aria-label="清空搜索">×</button><button type="button" class="t2-sfilter" aria-label="打开筛选" aria-pressed="false">${IC.funnel}<i class="t2-fdot" hidden></i></button></div>
    <button type="button" class="t2-lback" aria-label="返回地图视图">${IC.map}<span>地图</span></button>
  </div>
  <div class="t2-lmeta"><div class="t2-seg"></div><span class="t2-lcnt"></span></div>
  <div class="t2-qwrap"><div class="t2-quick"></div></div>
  <div class="t2-cards"></div>
</section>
<section class="t2-dwrap" hidden>
  <button type="button" class="t2-ddim" aria-label="关闭这里的搭子列表"></button>
  <div class="t2-dpanel" role="dialog" aria-label="这里的搭子">
    <div class="t2-dhead"><b class="t2-dtitle"></b><button type="button" class="t2-dclose" aria-label="关闭">×</button></div>
    <div class="t2-dcards"></div>
  </div>
</section>
<section class="t2-fwrap" data-anchor="list" hidden><button type="button" class="t2-fdim" aria-label="收起筛选面板"></button><div class="t2-fsheet"><div class="t2-fbody"></div><div class="t2-fbar"><button type="button" class="t2-reset">重置</button><button type="button" class="t2-done">收起</button></div></div></section>
<section class="t2-mwrap" hidden><button type="button" class="t2-mdim" aria-label="关闭搭子预览卡"></button><div class="t2-mcard"></div></section>
<section class="t2-full" hidden></section>
<section class="t2-hi-layer" hidden><button type="button" class="t2-hi-dismiss" aria-label="收起地图问候"></button><div class="t2-hi-panel"></div></section>
<div class="t2-toast" hidden></div>`;
  phone.append(root);

  const $r = (s) => root.querySelector(s);
  const canvas = $r('#t2-canvas');
  const ctx = canvas.getContext('2d');
  const pinsEl = $r('.t2-pins');
  const floatEl = $r('.t2-float');
  const stick = $r('.t2-stick');
  const knob = $r('.t2-knob');
  const landBtn = $r('.t2-land-btn');
  const gpsOriginBtn = $r('.t2-gps-origin');
  const hotspot = $r('.t2-hotspot');
  const knobFace = $r('.t2-knob-face'), originalGps = gpsOriginBtn.innerHTML;
  let toolBoxes = [], holdTimer = 0;
  const hasTools = () => !!root.dataset.controls;
  const toastEl = $r('.t2-toast');

  /* ───────────────────────── 7. 3D 透视相机（支持缩小至 0.09x 俯视一整个六大地域世界！） ───────────────────────── */
  const cam = { tx: 0, ty: 0, tz: 0, D: 620, D0: 620, F: 720, W: 360, H: 760, cy: 430, deg: 46, targetDeg: 46, effDeg: 46 };
  let sinP = 0.72, cosP = 0.69, dpr = 1;
  const ZMIN = 0.09, ZMAX = 2.3;
  const zoomOf = () => cam.D0 / cam.D;
  const overviewRatio = () => Math.max(0, Math.min(1, (0.44 - zoomOf()) / 0.30));

  function syncTrig() {
    const ov = overviewRatio();
    cam.effDeg = cam.deg * (1 - ov) + 68 * ov;
    const rad = cam.effDeg * Math.PI / 180;
    sinP = Math.sin(rad);
    cosP = Math.cos(rad);
    const skyRatio = Math.max(0, (46 - cam.effDeg) / 28);
    cam.cy = cam.H * ((0.53 + 0.16 * skyRatio) * (1 - ov) + 0.49 * ov);
  }

  let PX = 0, PY = 0;
  function proj3(x, y, z = 0) {
    const dx = x - cam.tx, dy = y - cam.ty, dz = z - cam.tz;
    let zc = cam.D - dy * cosP - dz * sinP;
    if (zc < 50) zc = 50;
    const k = cam.F / zc;
    PX = cam.W * 0.5 + dx * k;
    PY = cam.cy + (dy * sinP - dz * cosP) * k;
    return k;
  }
  const projG = (x, y) => proj3(x, y, terrainH(x, y));
  const SCENIC_LABEL_FONT = '700 10.5px yuan,sans-serif';
  function scenicLabels() {
    if (!refreshed || zoomOf() >= 0.34) return [];
    ctx.save(); ctx.font = SCENIC_LABEL_FONT;
    const labels = SCENIC_ZONES.map(z => {
      projG(z.cx * 1.34, z.cy * 1.34);
      return { key:z.key, name:z.fullName, x:PX, y:PY, width:ctx.measureText(z.fullName).width + 29 };
    });
    ctx.restore();
    return labels;
  }

  function unprojPlane(sx, sy, planeZ = cam.tz) {
    const X = (sx - cam.W * 0.5) / cam.F, Y = (sy - cam.cy) / cam.F;
    const dz = planeZ - cam.tz;
    const den = sinP + Y * cosP;
    const num = Y * (cam.D - dz * sinP) + dz * cosP;
    const dy = den <= 0.05 ? -3600 : Math.max(-3600, Math.min(3600, num / den));
    const zc = Math.max(60, cam.D - dy * cosP - dz * sinP);
    return { x: cam.tx + X * zc, y: cam.ty + dy };
  }
  function unproj(sx, sy) {
    let g = unprojPlane(sx, sy, cam.tz);
    g = unprojPlane(sx, sy, terrainH(g.x, g.y));
    return g;
  }

  function layout() {
    const r = root.getBoundingClientRect();
    if (!r.width) return false;
    dpr = Math.min(3, window.devicePixelRatio || 1);
    const prevZ = layout.done ? zoomOf() : DEFAULT_ZOOM();
    cam.W = r.width; cam.H = r.height;
    root.dataset.narrowPins = String(narrowPins(cam.W));
    cam.F = r.height * 0.98;
    cam.D0 = cam.F / (r.width / 465);
    cam.D = cam.D0 / (Number.isFinite(prevZ) && prevZ > 0 ? prevZ : 1);
    layout.done = true;
    const bw = Math.round(r.width * dpr), bh = Math.round(r.height * dpr);
    if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
    const nav = phone.querySelector('.bottom-nav');
    const navTop = nav && nav.getBoundingClientRect().height ? nav.getBoundingClientRect().top - r.top : r.height - 80;
    const padB = Math.max(refreshed ? 67 : 82, r.height - navTop);
    root.style.setProperty('--tool-base', (padB + 16) + 'px');
    $r('.t2-drive').style.bottom = (padB + (hasTools() ? 16 : 12)) + 'px';
    gpsOriginBtn.style.bottom = hasTools() ? '' : (padB + (refreshed ? 14 : 20)) + 'px';
    measureTools();
    $r('.t2-hi-panel').style.marginBottom = (padB + 9) + 'px';
    layout.pinBottom = r.height - padB - 72;
    $r('.t2-mcard').style.bottom = (padB + 10) + 'px';
    $r('.t2-dpanel').style.bottom = (padB + 10) + 'px';
    $r('.t2-cards').style.paddingBottom = (padB + 18) + 'px';
    syncTrig();
    return true;
  }

  /* ───────────────────────── 8. 角色渲染 ───────────────────────── */
  const CHAR_META = {
    dada: { name: '女生', other: 'lele', otherName: '男生' },
    lele: { name: '男生', other: 'dada', otherName: '女生' },
  };
  const SLEEP_IDLE_MS = 5000;
  const SLEEP_DAY_IDLE_MS = 10000;
  const SLEEP_SETTLE_SECONDS = 0.22;
  // Normalized center (x/y) and golden center radius / image height, measured from each sprite.
  const LELE_STAR = {
    front: [0.214, 0.137, 0.088], side: [0.268, 0.137, 0.090], back: [0.781, 0.133, 0.090],
    jump: [0.205, 0.139, 0.092], rest: [0.174, 0.213, 0.140],
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const me = {
    kind: 'dada', x: 14, y: 32, z: 0, vx: 0, vy: 0, vz: 0,
    dir: 'front', flip: 1, flipAnim: 1, jumpFacing: false,
    phase: 0, gait: 0, squash: 0, heart: 0,
    puddingY: 0, puddingVy: 0, puddingShear: 0, puddingShearV: 0, prevSpeed: 0, wasAirborne: false, snotPop: 0,
    frontWalkMs: 0, idleSince: null, sleeping: false, sleepMix: 0, visual: null,
    wearFlower: false, perched: null, sitting: false,
    jumpCombo: 0, jumpComboWin: 0, flying: false, flyTier: 0, flyMix: 0, flyRoll: 0, flyStarCd: 0, footStarCd: 0, flyPreZoom: null,
  };
  const FLY_TIERS = [0, 115, 260, 460];
  const flightStars = [];
  const SKY_CLOUDS = Array.from({ length: 10 }, (_, i) => ({
    bx: ((i * 173) % 100) / 100,
    by: 0.14 + ((i * 37) % 68) / 100,
    sc: 0.72 + (i % 4) * 0.24,
    spd: 0.008 + (i % 3) * 0.005,
    fg: i >= 7, // 7 朵在脚下云海，3 朵在身旁轻拂穿行
  }));
  const CLOUD_BIRDS = Array.from({ length: 6 }, (_, i) => ({
    bx: ((i * 197 + 31) % 100) / 100,
    by: 0.18 + ((i * 29) % 58) / 100,
    spd: 0.016 + (i % 3) * 0.007,
    sc: 0.78 + (i % 3) * 0.18,
    phase: i * 1.7,
  }));
  function spawnFlightStars(wx, wy, wz, count = 6) {
    const cols = ['#F6CA56', '#FDE38A', '#FFF6CC', '#F2B84B'];
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const spd = 20 + Math.random() * 52;
      flightStars.push({
        x: wx + (Math.random() - 0.5) * 16,
        y: wy + (Math.random() - 0.5) * 16,
        z: wz + Math.random() * 12,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        vz: 22 + Math.random() * 48,
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 6.4,
        sz: 1.8 + Math.random() * 2.2,
        pts: Math.random() < 0.55 ? 4 : 5,
        col: cols[i % cols.length],
        age: 0,
        life: 0.85 + Math.random() * 0.55,
      });
    }
    if (flightStars.length > 72) flightStars.splice(0, flightStars.length - 72);
  }
  function spawnFootStarlight(wx, wy) {
    const cols = ['#FFF3BF', '#FDE38A', '#F6CA56'];
    flightStars.push({
      x: wx + (Math.random() - 0.5) * 10,
      y: wy + (Math.random() - 0.5) * 6,
      z: 1,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 0.5) * 4,
      vz: 4,
      rot: Math.random() * 6.28,
      vrot: (Math.random() - 0.5) * 1.8,
      sz: 1.5 + Math.random() * 1.5,
      pts: Math.random() < 0.65 ? 4 : 5,
      col: cols[Math.floor(Math.random() * cols.length)],
      age: 0,
      life: 0.48 + Math.random() * 0.28,
      isFoot: true,
    });
    if (flightStars.length > 72) flightStars.splice(0, flightStars.length - 72);
  }
  function drawCuteStarCanvas(c, x, y, r, rot, col, alpha = 1, points = 4) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.globalAlpha = alpha;
    const nPts = points === 5 ? 5 : 4;
    const innerRatio = nPts === 4 ? 0.28 : 0.42;
    const traceStar = (radOuter) => {
      c.beginPath();
      for (let i = 0; i < nPts * 2; i++) {
        const ang = -Math.PI / 2 + (i * Math.PI) / nPts;
        const rad = i % 2 === 0 ? radOuter : radOuter * innerRatio;
        const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.closePath();
    };
    c.fillStyle = col;
    traceStar(r);
    c.fill();
    // Crisp bright white highlight core for bling-bling sparkle
    c.fillStyle = '#FFFFFF';
    c.globalAlpha = Math.min(1, alpha * 0.94);
    traceStar(r * 0.44);
    c.fill();
    c.beginPath();
    c.arc(0, 0, Math.max(0.55, r * 0.2), 0, 6.29);
    c.fill();
    c.restore();
  }
  const bag = { mush: 0, flower: 0, fruit: 0, shell: 0 };
  let pickerChosen = false;
  let appearRing = null;

  function pickCharacterFrame(kind, dir, gait, phase) {
    const bank = IMG[kind] || {};
    if (dir === 'back') return bank.back || bank.front;
    if (dir === 'side' || gait > 0.25) {
      const stepB = Math.sin(phase) < 0;
      if (kind === 'dada') return (stepB ? bank.walkB : bank.walkA) || bank.front;
      return (stepB && dir !== 'side' ? bank.front : bank.walkA) || bank.front;
    }
    return bank.front;
  }

  function draftPose(state) {
    if (state.rest) return 'rest';
    if (state.flying) {
      if (state.dir === 'front') return 'fly';
      const vx = state.vx || 0;
      if (vx < -18) return 'flyBackLeft';
      if (vx > 18) return 'flyBackRight';
      if (state.dir === 'side') return (state.flip || 1) < 0 ? 'flyBackLeft' : 'flyBackRight';
      return 'flyBack';
    }
    if (state.airborne) return 'jump';
    if (state.dir === 'side' || state.dir === 'back') return state.dir;
    return state.expression || 'front';
  }

  function faceOnWalk(ms) {
    const stage = ms % 3800;
    if (stage >= 600 && stage < 780) return 'blink';
    if (stage >= 1280 && stage < 2320) return 'smile';
    return 'front';
  }

  function spriteScale(kind, rest) {
    if (rest) return 0.94;
    return 1.06;
  }

  function starStrength(state, pose, t) {
    const night = !!state.night;
    if (pose === 'rest') {
      const slow = reducedMotion.matches ? 0.5 : 0.5 + 0.5 * Math.sin(t * 0.00155);
      return 0.064 + 0.047 * slow;
    }
    const bright = pose === 'smile' || pose === 'smile-blink' || pose === 'jump';
    if ((state.gait || 0) > 0.18) {
      const glint = reducedMotion.matches ? 0.42 : (0.5 + 0.5 * Math.sin(t * 0.0061)) ** 2;
      return (night ? 0.29 : 0.24) + 0.27 * glint + (bright ? 0.34 : 0);
    }
    if (bright) return night ? 0.48 : 0.37;
    return night ? 0.13 : 0.038;
  }

  function starLight(c, pose, drawW, drawH, antenna, strength, core) {
    const [x, y, r] = LELE_STAR[pose] || LELE_STAR.front;
    const at = (x - 0.5) * drawW + antenna * Math.max(0, 1 - y / 0.29) ** 2;
    const top = (y - 1) * drawH;
    const radius = r * drawH * (core ? 0.87 : 1.75 + strength * 0.48);
    const g = c.createRadialGradient(at, top, 0, at, top, radius);
    g.addColorStop(0, `rgba(255,244,197,${strength * (core ? 0.64 : 0.84)})`);
    if (!core) g.addColorStop(0.55, `rgba(255,208,110,${strength * 0.39})`);
    g.addColorStop(1, 'rgba(255,210,119,0)');
    c.fillStyle = g;
    c.fillRect(at - radius, top - radius, radius * 2, radius * 2);
  }

  function wakeIp() {
    if (me.sleeping && !reducedMotion.matches) {
      me.snotPop = 0.46;
      me.puddingVy = 1.95;
    }
    me.idleSince = null;
    me.sleeping = false;
    me.sleepMix = 0;
  }

  function updateIpAnimation(t, dt) {
    const speed = Math.hypot(me.vx, me.vy);
    const airborne = Math.abs(me.vz) > 1 || me.z > 1;
    if (!reducedMotion.matches) {
      const dSpd = speed - (me.prevSpeed || 0);
      me.prevSpeed = speed;
      if (Math.abs(dSpd) > 8) {
        me.puddingVy -= Math.sign(dSpd) * Math.min(1.55, Math.abs(dSpd) * 0.014);
        me.puddingShearV += (me.vx >= 0 ? 1 : -1) * Math.min(2.0, Math.abs(dSpd) * 0.016);
      }
      if (me.wasAirborne && !airborne) me.puddingVy -= 2.4;
      me.wasAirborne = airborne;
      me.puddingVy += (-440 * me.puddingY - 11.6 * me.puddingVy) * dt;
      me.puddingY = Math.max(-0.13, Math.min(0.13, me.puddingY + me.puddingVy * dt));
      me.puddingShearV += (-360 * me.puddingShear - 10.2 * me.puddingShearV) * dt;
      me.puddingShear = Math.max(-0.14, Math.min(0.14, me.puddingShear + me.puddingShearV * dt));
      if (me.snotPop > 0) me.snotPop = Math.max(0, me.snotPop - dt);
    } else {
      me.puddingY = 0; me.puddingVy = 0; me.puddingShear = 0; me.puddingShearV = 0; me.snotPop = 0;
    }
    const moving = !!(fly || input.walk || input.keys.size || Math.hypot(input.jx, input.jy) > 0.08 || airborne || speed > 3);
    me.frontWalkMs = !fly && !airborne && !me.perched && me.dir === 'front' && speed > 12 ? me.frontWalkMs + dt * 1000 : 0;
    if (ipVariant !== 'draft' || moving || gesture || stickPtr !== null || zoomAnim || me.perched ||
        root.style.visibility === 'hidden' || document.hidden || !pickerEl.hidden || !listEl.hidden || !fullEl.hidden) {
      wakeIp();
      return;
    }
    me.idleSince ??= t;
    const sleepThreshold = pal.night ? SLEEP_IDLE_MS : SLEEP_DAY_IDLE_MS;
    if (t - me.idleSince >= sleepThreshold) {
      // Stop any sub-pixel braking tail; a sleeping sprite keeps its world anchor.
      me.vx = 0;
      me.vy = 0;
      me.sleeping = true;
      me.sleepMix = reducedMotion.matches ? 1 : Math.min(1, me.sleepMix + dt / SLEEP_SETTLE_SECONDS);
    }
  }

  // Keep the torso pinned. A forward hand rises in front/rear projection;
  // in profile the near hand travels along the facing axis, not across the body.
  const ARM_BANDS = {
    dada: { front: [0.58, 0.70, 0.84], side: [0.55, 0.69, 0.79], back: [0.58, 0.70, 0.84] },
    lele: { front: [0.66, 0.77, 0.89], side: [0.58, 0.73, 0.84], back: [0.68, 0.77, 0.88] },
  };
  const PROFILE_ARM = { dada: [0, 0.24, 0.40, 0.57, 1], lele: [0, 0.27, 0.47, 0.60, 1] };
  const ARM_INNER = { dada: [0.19, 0.81], lele: [0.29, 0.72] };
  const PROFILE_WEIGHTS = [0, 0, 1, 0, 0];
  const draftMeshCanvas = document.createElement('canvas');
  const draftMeshCtx = draftMeshCanvas.getContext('2d');
  const foreAftCanvas = document.createElement('canvas');
  const foreAftCtx = foreAftCanvas.getContext('2d');
  const smooth01 = (v) => v * v * (3 - 2 * v);
  function rasterBuffer(canvas, context, w, h) {
    if (canvas.width < w) canvas.width = w;
    if (canvas.height < h) canvas.height = h;
    context.clearRect(0, 0, canvas.width, canvas.height);
  }
  function drawForeAftArms(kind, dir, swing, pad, w, bw, bh) {
    const [start, peak, end] = ARM_BANDS[kind][dir];
    const [innerL, innerR] = ARM_INNER[kind];
    const ys = [start, (start + peak) / 2, peak, (peak + end) / 2, end].map((v) => Math.round(v * bh));
    const gain = [0, 0.50, 1, 0.50, 0];
    const amplitude = (dir === 'back' ? -1 : 1) * swing * bh * 0.042;
    rasterBuffer(foreAftCanvas, foreAftCtx, bw, bh);
    foreAftCtx.drawImage(draftMeshCanvas, 0, 0, bw, bh, 0, 0, bw, bh);
    for (const [direction, inner, outer] of [[-1, innerL, 0], [1, innerR, 1]]) {
      for (let i = 0; i < 10; i++) {
        const x1 = pad + Math.round(w * (inner + (outer - inner) * i / 10));
        const x2 = pad + Math.round(w * (inner + (outer - inner) * (i + 1) / 10));
        const x = Math.min(x1, x2), width = Math.abs(x2 - x1), y = ys[0], height = ys[4] - y;
        const hand = amplitude * direction * smooth01((i + 0.5) / 10);
        foreAftCtx.clearRect(x, y, width, height);
        for (let j = 0; j < ys.length - 1; j++) {
          const a = Math.round(ys[j] + gain[j] * hand), b = Math.round(ys[j + 1] + gain[j + 1] * hand);
          foreAftCtx.drawImage(draftMeshCanvas, x, ys[j], width, ys[j + 1] - ys[j], x, a, width, b - a);
        }
      }
    }
  }
  function drawDraftMotion(c, im, drawW, drawH, antenna, step, swing, kind, pose) {
    if (Math.abs(antenna) < 0.1 && Math.abs(step) < 0.1 && Math.abs(swing) < 0.01) {
      c.drawImage(im, -drawW * 0.5, -drawH, drawW, drawH);
      return;
    }
    const dir = pose === 'side' || pose === 'back' ? pose : 'front';
    const [start, peak, end] = ARM_BANDS[kind][dir];
    const xs = PROFILE_ARM[kind];
    const profileSwing = dir === 'side' ? swing : 0;
    const bands = [0, 1];
    if (Math.abs(antenna) >= 0.1) bands.push(0.06, 0.12, 0.18, 0.23, 0.29);
    if (Math.abs(step) >= 0.1) bands.push(0.80, 0.85, 0.9, 0.95);
    if (Math.abs(profileSwing) >= 0.01) {
      for (let i = 0; i <= 16; i++) bands.push(start + (end - start) * i / 16);
    }
    const h = im.naturalHeight, w = im.naturalWidth;
    // Deform on a pixel-aligned staging canvas, then composite once: no seams between scaled strips.
    const density = 2, pad = Math.ceil(h * density * 0.09);
    const pxPerUnit = h * density / drawH;
    const bw = w * density + pad * 2, bh = h * density;
    rasterBuffer(draftMeshCanvas, draftMeshCtx, bw, bh);
    const rows = [...new Set(bands.map((v) => Math.round(v * h)))].sort((a, b) => a - b);
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i], b = rows[i + 1], mid = (a + b) / (2 * h);
      const offset = antenna * Math.max(0, 1 - mid / 0.29) ** 2 + step * Math.max(0, (mid - 0.80) / 0.20) ** 2;
      const q = Math.max(0, mid < peak ? (mid - start) / (peak - start) : (end - mid) / (end - peak));
      const hand = drawH * 0.036 * profileSwing * smooth01(q);
      const left = pad + offset * pxPerUnit, top = a * density, hBand = (b - a) * density;
      if (Math.abs(hand) < 0.08) {
        draftMeshCtx.drawImage(im, 0, a, w, b - a, Math.round(left), top, w * density, hBand);
        continue;
      }
      for (let j = 0; j < xs.length - 1; j++) {
        const x = xs[j], next = xs[j + 1];
        const x1 = Math.round(left + x * w * density + hand * PROFILE_WEIGHTS[j] * pxPerUnit);
        const x2 = Math.round(left + next * w * density + hand * PROFILE_WEIGHTS[j + 1] * pxPerUnit);
        draftMeshCtx.drawImage(im, x * w, a, (next - x) * w, b - a, x1, top, x2 - x1, hBand);
      }
    }
    const frontBackSwing = dir !== 'side' && Math.abs(swing) >= 0.01;
    if (frontBackSwing) drawForeAftArms(kind, dir, swing, pad, w * density, bw, bh);
    c.drawImage(frontBackSwing ? foreAftCanvas : draftMeshCanvas, 0, 0, bw, bh, -drawW * 0.5 - pad / pxPerUnit, -drawH, bw / pxPerUnit, drawH);
  }

  function drawSleepDetails(c, kind, drawW, drawH, t) {
    // 躺着双手抱头仰望天空的治愈休憩态：去掉鼻涕泡，改为头侧轻飘小星星与柔和呼吸星芒！
    const h = drawH;
    c.save();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    for (let i = 0; i < 2; i++) {
      const rise = reducedMotion.matches ? 0.16 + i * 0.32 : (t * 0.00024 + i * 0.50) % 1;
      const opacity = 0.85 * Math.min(1, rise * 6, (1 - rise) * 4.5);
      const dx = drawW * (i === 0 ? 0.28 : -0.26) + Math.sin(rise * 5 + i) * h * 0.06;
      const dy = -h * (0.76 + 0.34 * rise);
      c.font = `700 ${Math.max(8, h * (0.14 + 0.04 * rise))}px system-ui, sans-serif`;
      c.fillStyle = `rgba(246,202,86,${opacity})`;
      c.fillText(i === 0 ? '✦' : '✧', dx, dy);
    }
    c.restore();
  }

  function drawSnotPopDroplets(c, drawW, drawH, popLeft) {
    const u = 1 - Math.max(0, Math.min(1, popLeft / 0.46));
    const cx = -drawW * 0.05, cy = -drawH * 0.32;
    c.save();
    c.globalAlpha = (1 - u) * 0.88;
    c.fillStyle = 'rgba(176,236,248,.92)';
    for (let i = 0; i < 5; i++) {
      const a = -2.4 + i * 0.68;
      const dist = (4 + u * 18) * (drawH / 64);
      const dr = Math.max(1.1, (2.2 - u * 1.1) * (drawH / 64));
      c.beginPath(); c.arc(cx + Math.cos(a) * dist, cy + Math.sin(a) * dist + u * u * 6, dr, 0, 2 * Math.PI); c.fill();
    }
    c.restore();
  }

  function drawCharacterSprite(c, kind, state, t, heightPx) {
    const pose = draftPose(state);
    const fromDraft = ipVariant === 'draft';
    const isFlying = !!state.flying;
    const g = (state.airborne || isFlying) ? 0 : (state.gait || 0);
    const useSideWalkFrames = !isFlying && fromDraft && pose === 'side' && g > 0.16 && !state.airborne && !reducedMotion.matches;
    const useFrontWalkFrames = !isFlying && fromDraft && (pose === 'front' || pose === 'blink' || pose === 'smile') && g > 0.16 && !state.airborne && !reducedMotion.matches && Boolean(DRAFT_IMG[kind]?.frontWalk0);
    const useBackWalkFrames = !isFlying && fromDraft && pose === 'back' && g > 0.16 && !state.airborne && !reducedMotion.matches && Boolean(DRAFT_IMG[kind]?.backWalk0);
    const useRealWalkFrames = useSideWalkFrames || useFrontWalkFrames || useBackWalkFrames;
    let frame = fromDraft ? (DRAFT_IMG[kind]?.[pose] || (pose === 'fly' ? DRAFT_IMG[kind]?.jump || DRAFT_IMG[kind]?.side || DRAFT_IMG[kind]?.front : null)) : pickCharacterFrame(kind, state.dir, state.gait, state.phase);
    if (useSideWalkFrames) {
      const cyc = (((state.phase || 0) / (Math.PI * 2)) % 1 + 1) % 1;
      const wIdx = Math.floor(cyc * 4) % 4;
      frame = DRAFT_IMG[kind]?.['walk' + wIdx] || frame;
    } else if (useFrontWalkFrames) {
      const stepB = Math.sin(state.phase || 0) < 0 ? 1 : 0;
      frame = DRAFT_IMG[kind]?.['frontWalk' + stepB] || frame;
    } else if (useBackWalkFrames) {
      const stepB = Math.sin(state.phase || 0) < 0 ? 1 : 0;
      frame = DRAFT_IMG[kind]?.['backWalk' + stepB] || frame;
    }
    if (!frame || !frame.im.complete || !frame.im.naturalWidth) return null;
    const sn = Math.sin(state.phase || 0);
    const sizeFactor = heightPx / 148;
    const resting = fromDraft && pose === 'rest';
    const hopY = state.sitting && !resting ? -3 : g * Math.abs(sn) * (fromDraft ? heightPx * 0.042 : 4.2);
    const breathe = (1 - g) * Math.sin(t * (resting ? 0.00185 : 0.0032)) * (resting ? 0.022 : fromDraft ? 0.016 : 0.022);
    const walkSquash = g * Math.cos((state.phase || 0) * 2) * (fromDraft ? 0.044 : 0.045);
    const pudding = reducedMotion.matches ? 0 : (state.puddingY || 0) + g * Math.sin((state.phase || 0) * 2 - 0.42) * 0.026;
    const airStretch = Math.max(-0.14, Math.min(0.16, (state.vz || 0) * 0.00055));
    const landSq = (state.squash || 0) * (fromDraft ? 0.14 : 0.16);

    const noFlipPose = resting || pose === 'flyBack' || pose === 'flyBackLeft' || pose === 'flyBackRight';
    const sx = (1 + breathe + walkSquash + landSq - airStretch - pudding * 0.88) * (noFlipPose ? 1 : (state.flipAnim || 1));
    const sy = (state.sitting && !resting ? 0.92 : 1) - breathe - walkSquash - landSq * 0.85 + airStretch + pudding;
    const lean = g * (state.dir === 'side' ? 0.058 * (state.flip || 1) : sn * 0.038);
    const jellyShear = reducedMotion.matches || resting ? 0 : (state.puddingShear || 0) * 0.45 + g * Math.cos(state.phase || 0) * 0.032 * (state.flip || 1);

    const drawH = heightPx * (fromDraft ? spriteScale(kind, resting) : 1);
    const drawW = drawH * (frame.im.naturalWidth / frame.im.naturalHeight);

    c.save();
    c.translate(0, -hopY);
    c.rotate(lean);
    if (jellyShear) c.transform(1, 0, jellyShear, 1, 0, 0);
    c.scale(sx, sy);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = 'high';
    const glow = 0;
    const swing = fromDraft && !resting && !state.airborne && !reducedMotion.matches
      ? g * Math.sin((state.phase || 0) - 0.45) : 0;
    if (fromDraft) {
      const antenna = 0;
      const step = reducedMotion.matches || useRealWalkFrames ? 0 : g * sn * 5.5 * sizeFactor;
      const meshSwing = useRealWalkFrames ? 0 : swing;
      if (glow) starLight(c, pose, drawW, drawH, antenna, glow, false);
      drawDraftMotion(c, frame.im, drawW, drawH, antenna, step, meshSwing, kind, pose);
      if (glow) starLight(c, pose, drawW, drawH, antenna, glow, true);
      if (resting) drawSleepDetails(c, kind, drawW, drawH, t);
      else if (state.snotPop > 0) drawSnotPopDroplets(c, drawW, drawH, state.snotPop);
    } else c.drawImage(frame.im, -drawW * 0.5, -drawH, drawW, drawH);

    if (state.wearFlower && !resting) {
      c.fillStyle = '#FFE46B';
      for (let i = 0; i < 5; i++) {
        const a = i * 1.256;
        c.beginPath(); c.arc(drawW * 0.16 + Math.cos(a) * 3.8, -drawH + 5 + Math.sin(a) * 3.8, 2.6, 0, 6.29); c.fill();
      }
      c.fillStyle = '#F09235';
      c.beginPath(); c.arc(drawW * 0.16, -drawH + 5, 2.2, 0, 6.29); c.fill();
    }
    c.restore();
    return { pose: fromDraft ? pose : 'legacy', glow, swing, airborne: !!state.airborne };
  }

  /* ───────────────────────── 9. 童话乐园景区迎客入口拱门 + 可步入大茶亭 + 昼夜作息生态 ───────────────────────── */
  const CANOPY_P = new Path2D('M34 5C18 2 13 16 15 22-1 28 0 46 11 52 4 68 22 78 35 70c17 11 35-1 30-17 15-12 6-30-5-32C59 7 44 0 34 5Z');
  const PINE_P = new Path2D('m30 4 19 31h-8l15 25H45l14 23H1l14-23H5l15-25h-9Z');
  const PINE_R = new Path2D('m30 4 19 31h-8l15 25H45l14 23H30Z');

  let canopyGlaze = null, canopySunKiss = null;
  function ensureTreeGlaze() {
    if (canopyGlaze) return;
    canopyGlaze = ctx.createLinearGradient(4, 4, 68, 74);
    canopyGlaze.addColorStop(0, 'rgba(255, 252, 224, 0.28)');
    canopyGlaze.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
    canopyGlaze.addColorStop(1, 'rgba(20, 58, 44, 0.10)');
    canopySunKiss = ctx.createRadialGradient(22, 18, 2, 24, 20, 26);
    canopySunKiss.addColorStop(0, 'rgba(255, 250, 214, 0.28)');
    canopySunKiss.addColorStop(1, 'rgba(255, 250, 214, 0)');
  }

  function hillColorsForBiome(b) {
    if (b === 'winter_snow') return [pal.winterDrift, pal.winterSnow, pal.night ? '#46657c' : '#ffffff'];
    if (b === 'golden_desert') return [pal.desertDune, pal.desertSand, pal.night ? '#635846' : '#fae5ac'];
    if (b === 'autumn_orchard') return [pal.night ? '#363f32' : '#d5be7e', pal.autumnLand, pal.autumnClear];
    if (b === 'spring_sakura') return [pal.night ? '#244640' : '#bdd696', pal.springLand, pal.night ? '#385e54' : '#def0ba'];
    return [pal.hillOuter, pal.hillMid, pal.hillCrest];
  }

  function drawNaturalRollingHill(m) {
    const N = 36;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const [c0, c1, c2] = hillColorsForBiome(m.biome);
    const rings = [
      { scale: 1.04, zMul: 0.12, fill: c0 },
      { scale: 0.80, zMul: 0.55, fill: c1 },
      { scale: 0.55, zMul: 0.94, fill: c2 },
    ];
    rings.forEach(({ scale, zMul, fill }) => {
      ctx.fillStyle = fill;
      ctx.beginPath();
      for (let i = 0; i <= N; i++) {
        const a = i / N * Math.PI * 2;
        const wob = 1 + 0.08 * Math.sin(2 * a + m.wob) + 0.05 * Math.cos(3 * a - m.wob);
        const wx = m.x + Math.cos(a) * m.rx * scale * wob;
        const wy = m.y + Math.sin(a) * m.ry * scale * wob;
        proj3(wx, wy, m.h * zMul);
        if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
      }
      ctx.closePath();
      ctx.fill();
    });
  }

  function treeColorForTone(tone) {
    if (tone === 'sakura') return pal.sakura;
    if (tone === 'lilac') return pal.lilac;
    if (tone === 'ginkgo') return pal.ginkgo;
    if (tone === 'maple') return pal.maple;
    if (tone === 'alt') return pal.treeAlt;
    return pal.tree;
  }

  // 点击树木时飘落的季节叶片/樱瓣/雪花粒子池
  const fallingLeaves = [];
  const TREE_KINDS = new Set(['tree', 'fruit', 'climb', 'pine', 'snow_pine', 'bamboo', 'palm', 'cactus']);

  function leafStyleForProp(sp) {
    if (sp.k === 'snow_pine') return { kind: 'snow', cols: ['#ffffff', '#e6f4fc'] };
    if (sp.tone === 'sakura') return { kind: 'petal', cols: ['#ffb5c8', '#ffd6e2'] };
    if (sp.tone === 'lilac') return { kind: 'petal', cols: ['#d7bff5', '#eadcf9'] };
    if (sp.tone === 'ginkgo') return { kind: 'fan', cols: ['#f5d058', '#ffe382'] };
    if (sp.tone === 'maple') return { kind: 'maple', cols: ['#e67652', '#f29c6b'] };
    if (sp.k === 'cactus') return { kind: 'petal', cols: ['#ff94ab', '#ffe07d'] };
    return { kind: 'leaf', cols: ['#84ba76', '#a5d186', '#6da468'] };
  }

  function shakeTreeAndDropLeaves(sp) {
    if (!sp) return;
    sp.shakeT = 1.0;
    const styleInfo = leafStyleForProp(sp);
    const count = 8;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const rad = 8 + Math.random() * 24;
      fallingLeaves.push({
        x: sp.x + Math.cos(ang) * rad,
        y: sp.y + Math.sin(ang) * rad * 0.6 + 6,
        z: 42 + Math.random() * 34,
        vx: (Math.random() - 0.35) * 28,
        vy: 6 + Math.random() * 14,
        vz: -(24 + Math.random() * 14),
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 5,
        swayP: Math.random() * 6.28,
        kind: styleInfo.kind,
        col: styleInfo.cols[i % styleInfo.cols.length],
        groundWait: 0,
      });
    }
    // 若这棵树上恰好停着白昼小鸟，轻摇树冠时小鸟会优雅展翅换去邻近树梢
    if (!pal.night) {
      treeBirds.forEach((b) => {
        if (b.state === 'perched' && Math.hypot(b.x - sp.x, b.y - sp.y) < 55) b.perchT = 0;
      });
    }
  }

  function drawPavilionFloor(sp, t) {
    const gz = terrainH(sp.x, sp.y);
    const k = proj3(sp.x, sp.y, gz);
    const sx = PX, sy = PY;
    if (sx < -200 || sx > cam.W + 200 || sy < -100 || sy > cam.H + 220) return;
    const ps = k * (sp.s || 1) * 1.16;
    sp._scr = { x: sx, y: sy, k };
    ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * sx, dpr * sy);

    ctx.globalAlpha = 0.13; ctx.fillStyle = fix.shadow;
    ctx.beginPath(); ctx.ellipse(0, 6, 74, 24, 0, 0, 6.29); ctx.fill();
    ctx.globalAlpha = 1;

    ctx.fillStyle = pal.side;
    ctx.beginPath();
    ctx.moveTo(-66, 0); ctx.lineTo(0, 22); ctx.lineTo(66, 0);
    ctx.lineTo(66, 9); ctx.lineTo(0, 31); ctx.lineTo(-66, 9); ctx.closePath(); ctx.fill();

    ctx.fillStyle = pal.wall;
    ctx.beginPath();
    ctx.moveTo(0, -22); ctx.lineTo(66, 0); ctx.lineTo(0, 22); ctx.lineTo(-66, 0); ctx.closePath(); ctx.fill();

    ctx.fillStyle = fix.step;
    ctx.beginPath(); ctx.roundRect(-18, 17, 36, 8, 3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-14, 23, 28, 7, 3); ctx.fill();

    ctx.strokeStyle = fix.pillar; ctx.lineWidth = 4.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-40, -11); ctx.lineTo(-40, -79);
    ctx.moveTo(40, -11); ctx.lineTo(40, -79);
    ctx.stroke();

    ctx.strokeStyle = fix.bridge; ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-40, -19); ctx.lineTo(0, -28); ctx.lineTo(40, -19);
    ctx.stroke();

    ctx.fillStyle = '#d9c59a';
    ctx.beginPath(); ctx.ellipse(-18, 3, 9, 4.5, 0, 0, 6.29); ctx.ellipse(18, 3, 9, 4.5, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = fix.bridge;
    ctx.beginPath(); ctx.ellipse(4, -3, 13, 6.2, 0, 0, 6.29); ctx.fill();
    ctx.fillRect(-5, -3, 3, 6); ctx.fillRect(10, -3, 3, 6);
    ctx.fillStyle = '#92c4b4';
    ctx.beginPath(); ctx.arc(3, -7, 3.6, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#f7f2e4';
    ctx.beginPath(); ctx.arc(9, -5.5, 2, 0, 6.29); ctx.fill();
    const st = (t * 0.0015) % 1;
    ctx.globalAlpha = 0.55 * Math.sin(Math.PI * st);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(3, -11 - st * 8); ctx.quadraticCurveTo(6, -15 - st * 8, 2, -19 - st * 8); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function drawPavilionRoof(sp) {
    const gz = terrainH(sp.x, sp.y);
    const k = proj3(sp.x, sp.y, gz);
    const sx = PX, sy = PY;
    if (sx < -200 || sx > cam.W + 200 || sy < -100 || sy > cam.H + 220) return;
    const ps = k * (sp.s || 1) * 1.16;
    ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * sx, dpr * sy);

    ctx.strokeStyle = fix.pillar; ctx.lineWidth = 5.2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, 8); ctx.lineTo(-44, -66);
    ctx.moveTo(44, 8); ctx.lineTo(44, -66);
    ctx.stroke();

    ctx.strokeStyle = fix.pillar; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -68); ctx.lineTo(0, -58); ctx.stroke();
    ctx.fillStyle = pal.win;
    ctx.beginPath(); ctx.arc(0, -55, 3.8, 0, 6.29); ctx.fill();

    ctx.fillStyle = pal.night ? '#1d3836' : '#3d6156';
    ctx.beginPath();
    ctx.moveTo(-82, -67); ctx.quadraticCurveTo(0, -52, 82, -67);
    ctx.quadraticCurveTo(0, -62, -82, -67); ctx.fill();

    ctx.fillStyle = pal.roof;
    ctx.beginPath();
    ctx.moveTo(0, -126);
    ctx.quadraticCurveTo(32, -86, 84, -70);
    ctx.quadraticCurveTo(72, -61, 52, -62);
    ctx.quadraticCurveTo(0, -52, -52, -62);
    ctx.quadraticCurveTo(-72, -61, -84, -70);
    ctx.quadraticCurveTo(-32, -86, 0, -126);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(232,242,226,.55)'; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -123); ctx.quadraticCurveTo(-24, -85, -76, -68);
    ctx.moveTo(0, -123); ctx.quadraticCurveTo(24, -85, 76, -68);
    ctx.moveTo(0, -123); ctx.lineTo(0, -58);
    ctx.stroke();

    ctx.fillStyle = '#f0c768';
    ctx.beginPath(); ctx.arc(0, -127, 4.2, 0, 6.29); ctx.fill();
  }

  function drawProp(sp, t) {
    ensureTreeGlaze();
    const gz = terrainH(sp.x, sp.y);
    const k = proj3(sp.x, sp.y, gz);
    const sx = PX, sy = PY;
    if (sx < -180 || sx > cam.W + 180 || sy < -100 || sy > cam.H + 190) return;
    sp._scr = { x: sx, y: sy, k };
    const isMacro = zoomOf() < 0.28;

    if (sp.k === 'tree' || sp.k === 'fruit' || sp.k === 'climb') {
      const treeScale = Math.max(isMacro ? 0.24 : 0.1, k * (sp.s || 1) * 1.38);
      sp._perchWorld = { x: sp.x + 12 * (sp.s || 1), y: sp.y, z: gz + 76 * (sp.s || 1) };
      ctx.setTransform(dpr * treeScale, 0, 0, dpr * treeScale, dpr * (sx - 37 * treeScale), dpr * (sy - 90 * treeScale));

      ctx.globalAlpha = 0.11; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(42, 89, 24, 7.5, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = fix.trunk;
      ctx.beginPath(); ctx.moveTo(34.5, 48); ctx.lineTo(32.5, 90); ctx.lineTo(40.5, 91); ctx.lineTo(38.5, 48); ctx.closePath(); ctx.fill();
      if (sp.k === 'climb' && !isMacro) {
        ctx.strokeStyle = '#ead5a8'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(32.5, 81); ctx.lineTo(40.5, 81); ctx.moveTo(33, 73); ctx.lineTo(40, 73); ctx.moveTo(33.5, 65); ctx.lineTo(39.5, 65); ctx.stroke();
      }

      const sw = sp.shakeT > 0 ? Math.sin(t * 0.055) * 0.12 * sp.shakeT : Math.sin(t * 0.0011 + (sp.seed || 0)) * 0.02;
      ctx.save();
      ctx.translate(37, 88); ctx.transform(1, 0, sw, 1, 0, 0); ctx.translate(-37, -88);

      const baseCol = treeColorForTone(sp.tone);
      ctx.globalAlpha = 0.09; ctx.fillStyle = fix.shadow;
      ctx.translate(3.5, 6.5); ctx.fill(CANOPY_P); ctx.translate(-3.5, -6.5);
      ctx.globalAlpha = 1;
      ctx.fillStyle = baseCol; ctx.fill(CANOPY_P);
      ctx.fillStyle = canopyGlaze; ctx.fill(CANOPY_P);
      if (!pal.night) { ctx.fillStyle = canopySunKiss; ctx.fill(CANOPY_P); }

      if (sp.k === 'fruit' && sp.fruits > 0 && !isMacro) {
        [[19, 36], [47, 28], [33, 50], [52, 46]].slice(0, sp.fruits).forEach(([fx, fy]) => {
          ctx.fillStyle = '#4e8a4a';
          ctx.beginPath(); ctx.ellipse(fx + 1.4, fy - 3.6, 2.4, 1.2, -0.45, 0, 6.29); ctx.fill();
          ctx.fillStyle = '#e85b51';
          ctx.beginPath(); ctx.arc(fx, fy, 3.6, 0, 6.29); ctx.fill();
          ctx.fillStyle = '#ffd9cf';
          ctx.beginPath(); ctx.arc(fx - 1.1, fy - 1.1, 1.2, 0, 6.29); ctx.fill();
        });
      }

      if (me.perched && me.perched.id === sp.id) {
        ctx.save();
        ctx.translate(36, 40);
        drawCharacterSprite(ctx, me.kind, { ...me, dir: 'front', gait: 0, flipAnim: 1 }, t, 28);
        ctx.restore();
      }
      ctx.restore();
    } else if (sp.k === 'pine' || sp.k === 'snow_pine') {
      const ps = Math.max(isMacro ? 0.24 : 0.1, k * (sp.s || 1) * 1.38);
      sp._perchWorld = { x: sp.x + 4, y: sp.y, z: gz + 78 * (sp.s || 1) };
      ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * (sx - 30.5 * ps), dpr * (sy - 90 * ps));
      ctx.globalAlpha = 0.11; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(36, 90, 21, 6.8, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = fix.ptrunk; ctx.fillRect(27.5, 64, 6, 26);
      const sw = sp.shakeT > 0 ? Math.sin(t * 0.055) * 0.11 * sp.shakeT : Math.sin(t * 0.001 + (sp.seed || 0)) * 0.017;
      ctx.save();
      ctx.translate(30, 89); ctx.transform(1, 0, sw, 1, 0, 0); ctx.translate(-30, -89);
      ctx.fillStyle = sp.k === 'snow_pine' ? pal.snowPine : pal.pine;
      ctx.fill(PINE_P);
      ctx.globalAlpha = 0.12; ctx.fillStyle = '#264d38'; ctx.fill(PINE_R);
      ctx.globalAlpha = 1;
      // 凛冬积雪冷杉：三层枝头覆盖软糯奶油白雪冠
      if (sp.k === 'snow_pine') {
        ctx.fillStyle = pal.night ? '#bdd4e4' : '#ffffff';
        ctx.beginPath();
        ctx.moveTo(30, 4); ctx.lineTo(44, 27); ctx.quadraticCurveTo(37, 23, 30, 26); ctx.quadraticCurveTo(23, 23, 16, 27); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(20, 34); ctx.lineTo(40, 34); ctx.lineTo(49, 49); ctx.quadraticCurveTo(30, 43, 11, 49); ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(14, 59); ctx.lineTo(46, 59); ctx.lineTo(54, 73); ctx.quadraticCurveTo(30, 67, 6, 73); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (sp.k === 'palm') {
      // 海湾与沙漠绿洲摇曳椰子树（弧形分节树干 + 5 片饱满垂羽叶 + 椰果，点击同样抖动落叶！）
      const ps = Math.max(isMacro ? 0.25 : 0.1, k * (sp.s || 1) * 1.32);
      sp._perchWorld = { x: sp.x + 8, y: sp.y, z: gz + 74 * (sp.s || 1) };
      ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.12; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(4, 0, 22, 6.5, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      const sw = sp.shakeT > 0 ? Math.sin(t * 0.055) * 0.13 * sp.shakeT : Math.sin(t * 0.0014 + (sp.seed || 0)) * 0.03;
      ctx.save();
      ctx.rotate(sw);
      ctx.strokeStyle = pal.night ? '#52463a' : '#9c7a56';
      ctx.lineWidth = 6.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10, -28, 6, -58); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,245,220,.28)'; ctx.lineWidth = 1.4;
      for (let y = -12; y > -52; y -= 10) { ctx.beginPath(); ctx.moveTo(3, y); ctx.lineTo(8, y - 1); ctx.stroke(); }
      ctx.translate(6, -58);
      ctx.fillStyle = '#7d5638';
      [[-3, 3], [3, 3], [0, 5]].forEach(([cx, cy]) => { ctx.beginPath(); ctx.arc(cx, cy, 3.2, 0, 6.29); ctx.fill(); });
      [[-0.95, 28], [-0.42, 30], [0.15, 27], [0.68, 30], [1.18, 26]].forEach(([ang, len], idx) => {
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = idx % 2 ? pal.palm : pal.treeAlt;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(len * 0.55, -10, len, 6);
        ctx.quadraticCurveTo(len * 0.48, -1, 0, 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      ctx.restore();
    } else if (sp.k === 'cactus') {
      // 沙漠 2.5D 软糯开花仙人掌（暖顶暗侧立体体积 + 顶绽粉红小花）
      const cs = Math.max(isMacro ? 0.24 : 0.1, k * (sp.s || 1) * 1.18);
      ctx.setTransform(dpr * cs, 0, 0, dpr * cs, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.13; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(0, 1, 14, 4.5, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      const sw = sp.shakeT > 0 ? Math.sin(t * 0.06) * 0.11 * sp.shakeT : 0;
      ctx.save();
      ctx.rotate(sw);
      const cMain = pal.night ? '#36685b' : '#65a86e';
      const cLit = pal.night ? '#477d6e' : '#85c480';
      ctx.strokeStyle = cMain; ctx.lineWidth = 9.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(0, -38); ctx.stroke();
      ctx.lineWidth = 6.8;
      ctx.beginPath(); ctx.moveTo(-2, -20); ctx.quadraticCurveTo(-13, -20, -13, -30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, -24); ctx.quadraticCurveTo(13, -24, 13, -33); ctx.stroke();
      ctx.strokeStyle = cLit; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(-1.8, -6); ctx.lineTo(-1.8, -37); ctx.stroke();
      // 头顶盛开沙漠小粉花
      ctx.fillStyle = '#ff8ea6';
      [[-3, -43], [3, -43], [0, -45.5]].forEach(([fx, fy]) => { ctx.beginPath(); ctx.arc(fx, fy, 2.6, 0, 6.29); ctx.fill(); });
      ctx.fillStyle = '#ffe378';
      ctx.beginPath(); ctx.arc(0, -43, 1.8, 0, 6.29); ctx.fill();
      ctx.restore();
    } else if (sp.k === 'snowman') {
      // 凛冬松雪原：2.5D 插画立体小雪人（红围巾 + 胡萝卜鼻 + 小木桶帽）
      const ss = Math.max(isMacro ? 0.25 : 0.1, k * (sp.s || 1) * 1.15);
      ctx.setTransform(dpr * ss, 0, 0, dpr * ss, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.14; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(0, 2, 18, 6, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      const wob = sp.shakeT > 0 ? Math.sin(t * 0.05) * 0.12 * sp.shakeT : Math.sin(t * 0.0018 + sp.x) * 0.025;
      ctx.save(); ctx.rotate(wob);
      ctx.strokeStyle = '#7d5b42'; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-11, -20); ctx.lineTo(-20, -27); ctx.moveTo(11, -20); ctx.lineTo(20, -28); ctx.stroke();
      const sg1 = ctx.createRadialGradient(-4, -15, 2, 0, -12, 15);
      sg1.addColorStop(0, '#ffffff'); sg1.addColorStop(1, pal.night ? '#adc6d8' : '#d8e7f0');
      ctx.fillStyle = sg1;
      ctx.beginPath(); ctx.ellipse(0, -12, 14, 12.5, 0, 0, 6.29); ctx.fill();
      const sg2 = ctx.createRadialGradient(-3, -31, 1, 0, -28, 11);
      sg2.addColorStop(0, '#ffffff'); sg2.addColorStop(1, pal.night ? '#b5cde0' : '#dceaf2');
      ctx.fillStyle = sg2;
      ctx.beginPath(); ctx.arc(0, -28, 9.8, 0, 6.29); ctx.fill();
      // 红围巾
      ctx.strokeStyle = '#df6256'; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.arc(0, -22, 8.5, 0.25, Math.PI - 0.25); ctx.stroke();
      ctx.fillStyle = '#df6256'; ctx.beginPath(); ctx.roundRect(3, -21, 4.2, 9, 2); ctx.fill();
      // 小红桶帽 + 豆豆眼 + 胡萝卜鼻
      ctx.fillStyle = '#c86458';
      ctx.beginPath(); ctx.moveTo(-7, -36); ctx.lineTo(-5, -45); ctx.lineTo(5, -45); ctx.lineTo(7, -36); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#332620';
      ctx.beginPath(); ctx.arc(-3.2, -29, 1.2, 0, 6.29); ctx.arc(3.2, -29, 1.2, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#f28b3c';
      ctx.beginPath(); ctx.moveTo(0, -27.5); ctx.lineTo(6.5, -26.2); ctx.lineTo(0, -25.2); ctx.closePath(); ctx.fill();
      ctx.restore();
    } else if (sp.k === 'lighthouse') {
      // 蔚蓝晴海湾：红白条纹童话海角灯塔（黄昏与夜间投出温暖旋转灯束！）
      const ls = Math.max(isMacro ? 0.28 : 0.1, k * (sp.s || 1) * 1.15);
      ctx.setTransform(dpr * ls, 0, 0, dpr * ls, dpr * sx, dpr * sy);
      ctx.fillStyle = pal.side;
      ctx.beginPath(); ctx.ellipse(0, 2, 26, 9 * sinP, 0, 0, 6.29); ctx.fill();
      // 塔身白色底 + 两条珊瑚红环带
      ctx.save();
      ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-8.5, -58); ctx.lineTo(8.5, -58); ctx.lineTo(13, 0); ctx.closePath();
      ctx.fillStyle = pal.night ? '#cfd8dc' : '#fffdf8'; ctx.fill();
      ctx.clip();
      ctx.fillStyle = pal.roofRed;
      ctx.fillRect(-15, -24, 30, 11);
      ctx.fillRect(-15, -47, 30, 11);
      ctx.fillStyle = 'rgba(20,45,55,.10)';
      ctx.fillRect(2, -60, 14, 62);
      ctx.restore();
      // 灯室暖光与旋转光束
      if (pal.night || period === 'dusk') {
        const beamAng = Math.sin(t * 0.0012) * 0.35;
        ctx.save();
        ctx.translate(0, -64); ctx.rotate(beamAng);
        const bg = ctx.createLinearGradient(0, 0, 78, 0);
        bg.addColorStop(0, 'rgba(255,236,162,.46)'); bg.addColorStop(1, 'rgba(255,236,162,0)');
        ctx.fillStyle = bg;
        ctx.beginPath(); ctx.moveTo(0, -3); ctx.lineTo(78, -18); ctx.lineTo(78, 14); ctx.lineTo(0, 3); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = pal.win;
      ctx.fillRect(-7, -69, 14, 11);
      ctx.fillStyle = pal.roofRed;
      ctx.beginPath(); ctx.moveTo(-11, -69); ctx.lineTo(0, -81); ctx.lineTo(11, -69); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fix.bridge;
      ctx.beginPath(); ctx.roundRect(-4.5, -14, 9, 14, [4.5, 4.5, 0, 0]); ctx.fill();
    } else if (sp.k === 'parasol') {
      if (isMacro) return;
      const ps = k * (sp.s || 1) * 1.1;
      ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.14; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(2, 2, 20, 7 * sinP, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      // 沙滩躺垫
      ctx.fillStyle = '#fff5dc';
      ctx.beginPath(); ctx.roundRect(4, -5, 18, 9, 3); ctx.fill();
      ctx.fillStyle = '#6db5c8'; ctx.fillRect(7, -5, 4, 9); ctx.fillRect(15, -5, 4, 9);
      // 阳伞杆与红白伞面
      ctx.strokeStyle = '#8e6f52'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-2, 1); ctx.lineTo(-5, -28); ctx.stroke();
      ctx.fillStyle = '#e86f5c';
      ctx.beginPath(); ctx.moveTo(-24, -22); ctx.quadraticCurveTo(-5, -39, 14, -22); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fffaf0';
      ctx.beginPath(); ctx.moveTo(-12, -22); ctx.quadraticCurveTo(-5, -37, 2, -22); ctx.closePath(); ctx.fill();
    } else if (sp.k === 'shell' && !sp.picked) {
      if (isMacro) return;
      const ss = k * (sp.s || 1);
      ctx.setTransform(dpr * ss, 0, 0, dpr * ss, dpr * sx, dpr * sy);
      ctx.fillStyle = '#f5989d';
      ctx.beginPath(); ctx.arc(0, -4, 6.5, Math.PI, 0); ctx.lineTo(3, 0); ctx.lineTo(-3, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffd6d9'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-3, -5); ctx.moveTo(0, 0); ctx.lineTo(0, -6); ctx.moveTo(0, 0); ctx.lineTo(3, -5); ctx.stroke();
    } else if (sp.k === 'bamboo') {
      const bs = Math.max(isMacro ? 0.22 : 0.1, k * (sp.s || 1) * 1.25);
      sp._perchWorld = { x: sp.x, y: sp.y, z: gz + 72 * (sp.s || 1) };
      ctx.setTransform(dpr * bs, 0, 0, dpr * bs, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.10; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 5.5, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;
      const sway = sp.shakeT > 0 ? Math.sin(t * 0.055) * 0.13 * sp.shakeT : Math.sin(t * 0.0016 + (sp.seed || 0)) * 0.035;
      [[-8, 62, -0.05], [0, 74, 0.02], [8, 56, 0.07]].forEach(([bx, bh, tilt]) => {
        ctx.save();
        ctx.translate(bx, 0);
        ctx.rotate(tilt + sway);
        ctx.strokeStyle = pal.bamboo; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -bh); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,240,.45)'; ctx.lineWidth = 1.2;
        for (let y = -16; y > -bh + 8; y -= 16) { ctx.beginPath(); ctx.moveTo(-2, y); ctx.lineTo(2, y); ctx.stroke(); }
        ctx.fillStyle = pal.bamboo;
        [[-1, -bh + 4, -0.6], [1, -bh + 10, 0.55], [-1, -bh + 20, -0.5], [1, -bh + 26, 0.6]].forEach(([lx, ly, la]) => {
          ctx.save(); ctx.translate(lx, ly); ctx.rotate(la);
          ctx.beginPath(); ctx.ellipse(6, 0, 7, 2.3, 0, 0, 6.29); ctx.fill();
          ctx.restore();
        });
        ctx.restore();
      });
    } else if (sp.k === 'windmill') {
      const ws = Math.max(isMacro ? 0.28 : 0.1, k * (sp.s || 1) * 1.12);
      ctx.setTransform(dpr * ws, 0, 0, dpr * ws, dpr * sx, dpr * sy);
      ctx.fillStyle = fix.yard;
      ctx.beginPath(); ctx.ellipse(0, 2, 36, 13 * sinP, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = pal.wall;
      ctx.beginPath(); ctx.moveTo(-19, 0); ctx.lineTo(-14, -52); ctx.lineTo(14, -52); ctx.lineTo(19, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.side;
      ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(2, -52); ctx.lineTo(14, -52); ctx.lineTo(19, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.roofRed;
      ctx.beginPath(); ctx.moveTo(-19, -50); ctx.lineTo(0, -74); ctx.lineTo(19, -50); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fix.bridge;
      ctx.beginPath(); ctx.roundRect(-5.5, -17, 11, 17, [5.5, 5.5, 0, 0]); ctx.fill();
      ctx.fillStyle = pal.win;
      ctx.beginPath(); ctx.arc(0, -33, 4.5, 0, 6.29); ctx.fill();
      ctx.save();
      ctx.translate(0, -47);
      ctx.rotate(t * (pal.night ? 0.00035 : 0.00085));
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI * 0.5);
        ctx.strokeStyle = fix.bridge; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -30); ctx.stroke();
        ctx.fillStyle = pal.night ? 'rgba(235,225,198,.72)' : 'rgba(255,250,236,.92)';
        ctx.beginPath(); ctx.roundRect(1.5, -28, 7.5, 20, 2); ctx.fill();
      }
      ctx.fillStyle = pal.roofRed;
      ctx.beginPath(); ctx.arc(0, 0, 3.6, 0, 6.29); ctx.fill();
      ctx.restore();
    } else if (sp.k === 'cottage') {
      const hs = Math.max(isMacro ? 0.26 : 0.1, k * (sp.s || 1) * 1.08);
      ctx.setTransform(dpr * hs, 0, 0, dpr * hs, dpr * sx, dpr * sy);
      ctx.fillStyle = sp.roofKind === 'snow' ? pal.winterDrift : fix.yard;
      ctx.beginPath(); ctx.ellipse(0, 3, 42, 14 * sinP, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = pal.side;
      ctx.fillRect(12, -54, 7, 16);
      ctx.fillStyle = pal.wall;
      ctx.beginPath(); ctx.roundRect(-26, -34, 52, 34, 4); ctx.fill();
      ctx.fillStyle = pal.side;
      ctx.beginPath(); ctx.roundRect(4, -34, 22, 34, [0, 4, 4, 0]); ctx.fill();
      ctx.fillStyle = sp.roofKind === 'snow' ? (pal.night ? '#bfd6e6' : '#ffffff') : (sp.roofKind === 'red' ? pal.roofRed : pal.roofBlue);
      ctx.beginPath();
      ctx.moveTo(-32, -31); ctx.quadraticCurveTo(-16, -54, 0, -56);
      ctx.quadraticCurveTo(16, -54, 32, -31); ctx.closePath(); ctx.fill();
      ctx.fillStyle = fix.bridge;
      ctx.beginPath(); ctx.roundRect(-14, -19, 11, 19, [5.5, 5.5, 0, 0]); ctx.fill();
      ctx.fillStyle = pal.win;
      ctx.beginPath(); ctx.roundRect(9, -23, 11, 10, 2.5); ctx.fill();
    } else if (sp.k === 'tent') {
      const ts = Math.max(isMacro ? 0.24 : 0.1, k * (sp.s || 1) * 1.1);
      ctx.setTransform(dpr * ts, 0, 0, dpr * ts, dpr * sx, dpr * sy);
      ctx.fillStyle = sp.desert ? pal.desertDune : fix.yard;
      ctx.beginPath(); ctx.ellipse(0, 2, 34, 11 * sinP, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = pal.night ? '#69786d' : (sp.desert ? '#faecd2' : '#fbf4e2');
      ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-2, -38); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.night ? '#4f5f57' : (sp.desert ? '#e5cfa4' : '#e8dec6');
      ctx.beginPath(); ctx.moveTo(-2, -38); ctx.lineTo(24, 0); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.night ? '#f6cf7d' : '#58483c';
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(-2, -21); ctx.lineTo(5, 0); ctx.closePath(); ctx.fill();
      ['#f08b75', '#f3cb68', '#7eb8a2'].forEach((col, idx) => {
        ctx.fillStyle = col;
        const fx = -1 + idx * 7, fy = -34 + idx * 5;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 5, fy + 2); ctx.lineTo(fx + 2, fy + 6); ctx.closePath(); ctx.fill();
      });
    } else if (sp.k === 'campfire') {
      if (isMacro) return;
      const cs = k * (sp.s || 1);
      ctx.setTransform(dpr * cs, 0, 0, dpr * cs, dpr * sx, dpr * sy);
      if (pal.night || period === 'dusk') {
        const glow = ctx.createRadialGradient(0, -6, 2, 0, -6, 34);
        glow.addColorStop(0, 'rgba(255,186,92,.48)'); glow.addColorStop(1, 'rgba(255,186,92,0)');
        ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, -6, 34, 0, 6.29); ctx.fill();
      }
      ctx.strokeStyle = fix.bridge; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-9, 1); ctx.lineTo(9, -5); ctx.moveTo(-9, -5); ctx.lineTo(9, 1); ctx.stroke();
      const fl = 1 + Math.sin(t * 0.012) * 0.14;
      ctx.fillStyle = '#f5844c';
      ctx.beginPath(); ctx.ellipse(0, -8, 5.5, 9 * fl, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#ffe17d';
      ctx.beginPath(); ctx.ellipse(0, -6, 3, 5.5 * fl, 0, 0, 6.29); ctx.fill();
    } else if (sp.k === 'pumpkin') {
      if (isMacro) return;
      const ps = k * (sp.s || 1);
      ctx.setTransform(dpr * ps, 0, 0, dpr * ps, dpr * sx, dpr * sy);
      ctx.fillStyle = '#eb8b44';
      ctx.beginPath(); ctx.ellipse(-4, -6, 6.5, 6, 0, 0, 6.29); ctx.ellipse(4, -6, 6.5, 6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#f59e50';
      ctx.beginPath(); ctx.ellipse(0, -6.5, 6, 6.5, 0, 0, 6.29); ctx.fill();
      ctx.strokeStyle = '#5c854c'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, -12.5); ctx.quadraticCurveTo(2, -16, 4, -15); ctx.stroke();
    } else if (sp.k === 'lantern') {
      if (isMacro) return;
      const ls = k * (sp.s || 1);
      ctx.setTransform(dpr * ls, 0, 0, dpr * ls, dpr * sx, dpr * sy);
      ctx.fillStyle = '#9aa396';
      ctx.fillRect(-3, -14, 6, 14);
      ctx.fillStyle = pal.win;
      ctx.fillRect(-4.5, -22, 9, 8);
      ctx.fillStyle = '#848e82';
      ctx.beginPath(); ctx.moveTo(-9, -21); ctx.lineTo(0, -28); ctx.lineTo(9, -21); ctx.closePath(); ctx.fill();
    } else if (sp.k === 'picnic') {
      if (isMacro) return;
      ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * sx, dpr * sy);
      ctx.save();
      ctx.scale(1, sinP * 0.85);
      ctx.rotate(0.32);
      ctx.fillStyle = pal.night ? '#6e5c58' : '#f7e5cf';
      ctx.beginPath(); ctx.roundRect(-20, -14, 40, 28, 4); ctx.fill();
      ctx.fillStyle = pal.night ? 'rgba(180,110,95,.35)' : 'rgba(235,132,110,.38)';
      ctx.fillRect(-20, -6, 40, 6); ctx.fillRect(-20, 6, 40, 5);
      ctx.fillRect(-8, -14, 6, 28); ctx.fillRect(6, -14, 6, 28);
      ctx.restore();
    } else if (sp.k === 'flower' && !sp.picked) {
      if (isMacro) return;
      const fs = k * (sp.s || 1);
      const sway = Math.sin(t * 0.002 + sp.x) * (pal.night ? 0.02 : 0.06);
      const petalCol = sp.variant === 'pink' ? '#ffb7c8' : (sp.variant === 'lilac' ? '#d8bef5' : '#fff08a');
      const coreCol = sp.variant === 'pink' ? '#f28b49' : (sp.variant === 'lilac' ? '#f7cf65' : '#f09536');
      ctx.setTransform(dpr * fs, 0, 0, dpr * fs, dpr * sx, dpr * sy);
      ctx.rotate(sway);
      ctx.fillStyle = pal.night ? '#356654' : '#5f9658';
      ctx.beginPath(); ctx.ellipse(0, -3, 13, 5.5, 0, 0, 6.29); ctx.fill();
      [[-7, -11, 0.88], [7, -10, 0.82], [0, -16, 1.05]].forEach(([bx, by, sc]) => {
        ctx.strokeStyle = '#588e52'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(bx * 0.5, -2); ctx.lineTo(bx, by); ctx.stroke();
        ctx.fillStyle = petalCol;
        for (let p = 0; p < 5; p++) {
          const a = p * 1.256;
          ctx.beginPath(); ctx.arc(bx + Math.cos(a) * 3.8 * sc, by + Math.sin(a) * 3.8 * sc, 2.7 * sc, 0, 6.29); ctx.fill();
        }
        ctx.fillStyle = coreCol;
        ctx.beginPath(); ctx.arc(bx, by, 2.3 * sc, 0, 6.29); ctx.fill();
      });
    } else if (sp.k === 'mush' && !sp.picked) {
      // 【统一 2.5D 插画风红伞菇】告别过重 3D 贴图，采用与小鸟/松鼠一致的柔和暖顶柔影插画立体绘制！
      if (isMacro) return;
      const ms = k * (sp.s || 1) * 1.08;
      ctx.setTransform(dpr * ms, 0, 0, dpr * ms, dpr * sx, dpr * sy);
      ctx.globalAlpha = 0.13; ctx.fillStyle = fix.shadow;
      ctx.beginPath(); ctx.ellipse(1, 1, 12, 4, 0, 0, 6.29); ctx.fill();
      ctx.globalAlpha = 1;

      const drawOneMush = (ox, oy, sc) => {
        ctx.save();
        ctx.translate(ox, oy);
        ctx.scale(sc, sc);
        // 圆润奶油菌柄（左暖亮、右柔影呈现轻盈空间感）
        ctx.fillStyle = pal.night ? '#cfc6b4' : '#f7f0df';
        ctx.beginPath(); ctx.roundRect(-4.2, -10.5, 8.4, 11, 3.6); ctx.fill();
        ctx.fillStyle = 'rgba(85,70,50,.11)';
        ctx.beginPath(); ctx.roundRect(0.5, -10.5, 3.7, 11, [0, 3.6, 3.6, 0]); ctx.fill();
        // 菌褶浅底
        ctx.fillStyle = pal.night ? '#b8ad99' : '#eadbc2';
        ctx.beginPath(); ctx.ellipse(0, -10, 10.5, 3.2, 0, 0, 6.29); ctx.fill();
        // 暖珊瑚红插画伞盖（左上阳光润泽渐变）
        const cg = ctx.createLinearGradient(-7, -21, 8, -9);
        cg.addColorStop(0, pal.night ? '#bf625a' : '#f27868');
        cg.addColorStop(1, pal.night ? '#8f433e' : '#cf5246');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.moveTo(-11, -10);
        ctx.bezierCurveTo(-11, -22.5, 11, -22.5, 11, -10);
        ctx.quadraticCurveTo(0, -8.2, -11, -10);
        ctx.closePath();
        ctx.fill();
        // 奶油圆斑点
        ctx.fillStyle = pal.night ? '#e8dfd0' : '#fff9ec';
        [[-4.5, -14.5, 2.0], [3.6, -15.8, 2.2], [0.2, -12.2, 1.5]].forEach(([dx, dy, rr]) => {
          ctx.beginPath(); ctx.arc(dx, dy, rr, 0, 6.29); ctx.fill();
        });
        ctx.restore();
      };
      drawOneMush(-2, 0, 1.0);
      drawOneMush(7.5, 1, 0.58);
    }
    ctx.globalAlpha = 1;
  }

  // 夜间熟睡柔和 zZ 气泡辅助
  function drawSleepZzz(sx, sy, k, t, seed = 0) {
    const u = ((t * 0.0005 + seed) % 1);
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * sx, dpr * sy);
    ctx.globalAlpha = 0.42 + 0.48 * Math.sin(Math.PI * u);
    ctx.fillStyle = '#fff5c8';
    ctx.font = '700 8.5px yuan,sans-serif';
    ctx.fillText('z', 4 + u * 4, -13 - u * 8);
    ctx.font = '700 10.5px yuan,sans-serif';
    ctx.fillText('Z', 9 + u * 5, -20 - u * 9);
    ctx.globalAlpha = 1;
  }

  // 1) 【统一 2.5D 插画风小白兔】告别 3D 贴图，采用与小鸟、小松鼠完全一致的柔和矢量立体插画！靠近/点击时会竖耳欢快蹦跑！
  function drawBunny(b, t) {
    if (zoomOf() < 0.28) return;
    const gz = terrainH(b.x, b.y);
    const k0 = proj3(b.x, b.y, gz);
    const shX = PX, shY = PY;
    proj3(b.x, b.y, gz + (pal.night ? 0 : b.z));
    if (PX < -40 || PX > cam.W + 40 || PY < -20 || PY > cam.H + 40) return;
    b._scr = { x: PX, y: PY, k: k0 };

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 0.15; ctx.fillStyle = fix.shadow;
    ctx.beginPath(); ctx.ellipse(shX, shY, 8.2 * k0, 3.0 * k0, 0, 0, 6.29); ctx.fill();
    ctx.globalAlpha = 1;

    if (pal.night) {
      const br = 1 + Math.sin(t * 0.0022 + (b.sleepSeed || 0)) * 0.035;
      ctx.setTransform(dpr * k0 * b.dir * br, 0, 0, dpr * k0 / br, dpr * shX, dpr * shY);
      ctx.fillStyle = '#f5f1ea';
      ctx.beginPath(); ctx.ellipse(0, -5.2, 8.2, 5.4, 0, 0, 6.29); ctx.fill();
      ctx.beginPath(); ctx.arc(5.2, -6.2, 4.6, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#efe8de';
      ctx.beginPath(); ctx.ellipse(-0.5, -9.5, 4.8, 1.8, -0.22, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#e8b6bc';
      ctx.beginPath(); ctx.ellipse(-0.5, -9.5, 3.0, 0.9, -0.22, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(-8.0, -4.2, 2.2, 0, 6.29); ctx.fill();
      ctx.strokeStyle = '#5c4b45'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(6.6, -6.2, 1.4, 0.2, Math.PI - 0.2); ctx.stroke();
      drawSleepZzz(shX, shY, k0, t, b.sleepSeed || 0);
      return;
    }

    const sc = k0 * 1.06;
    const isHopping = b.z > 1.5 || b.runLeft > 0;
    const stretch = isHopping ? 1.10 : (1 + Math.sin(t * 0.004 + (b.sleepSeed || 0)) * 0.025);
    const earTilt = isHopping ? -0.45 : Math.sin(t * 0.003 + (b.sleepSeed || 0)) * 0.08;
    ctx.setTransform(dpr * sc * b.dir * stretch, 0, 0, dpr * sc / Math.sqrt(stretch), dpr * PX, dpr * PY);

    // 蓬松白绒球尾
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(-7.2, -5.0, 2.7, 0, 6.29); ctx.fill();

    // 暖奶白圆润身体 + 腹部柔和立体浅影（与小鸟/松鼠一致的 2.5D 插画感）
    const bg = ctx.createLinearGradient(-4, -14, 4, -1);
    bg.addColorStop(0, '#fffdf9');
    bg.addColorStop(1, '#e8dfd1');
    ctx.fillStyle = bg;
    ctx.beginPath(); ctx.ellipse(-0.5, -6.2, 7.0, 5.6, isHopping ? -0.18 : 0, 0, 6.29); ctx.fill();

    // 前后小短腿（奔跑腾空时轻盈舒展）
    ctx.fillStyle = '#ede5d8';
    if (isHopping) {
      ctx.beginPath(); ctx.ellipse(-5.5, -1.5, 3.0, 1.5, 0.4, 0, 6.29); ctx.ellipse(5.8, -2.5, 2.6, 1.4, -0.35, 0, 6.29); ctx.fill();
    } else {
      ctx.beginPath(); ctx.ellipse(-2.5, -1.0, 2.6, 1.4, 0, 0, 6.29); ctx.ellipse(3.6, -1.0, 2.2, 1.3, 0, 0, 6.29); ctx.fill();
    }

    // 圆糯小脑袋
    ctx.fillStyle = '#fffdf9';
    ctx.beginPath(); ctx.arc(4.2, -10.6, 4.9, 0, 6.29); ctx.fill();

    // 两只灵动长兔耳（奔跑时向后贴风，安静时微晃）
    [[-1.2, -0.18], [1.4, 0.06]].forEach(([ex, baseA], idx) => {
      ctx.save();
      ctx.translate(3.0 + ex, -14.2);
      ctx.rotate(baseA + earTilt);
      ctx.fillStyle = idx === 0 ? '#f3ece0' : '#fffdf9';
      ctx.beginPath(); ctx.ellipse(0, -4.5, 2.0, 5.2, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#f4b6c0';
      ctx.beginPath(); ctx.ellipse(0.2, -4.3, 1.0, 3.4, 0, 0, 6.29); ctx.fill();
      ctx.restore();
    });

    // 豆豆眼 + 腮红
    ctx.fillStyle = '#f6a8b2';
    ctx.beginPath(); ctx.arc(6.6, -9.2, 1.4, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#38251e';
    ctx.beginPath(); ctx.arc(5.8, -11.2, 1.05, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(6.1, -11.6, 0.38, 0, 6.29); ctx.fill();

    // 被人物靠近或点击轻哄时的可爱小惊叹动效
    if (b.startleT > 0) {
      ctx.strokeStyle = '#f29b4b'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(7, -19); ctx.lineTo(9, -22); ctx.moveTo(4, -20); ctx.lineTo(4.5, -23.5); ctx.stroke();
    }
  }

  // 2) 果园与松林小松鼠（白天捧果啃食，走近时翘着大尾巴欢快窜跑；夜间抱尾熟睡！）
  function drawSquirrel(s, t) {
    if (zoomOf() < 0.28) return;
    const gz = terrainH(s.x, s.y);
    const k0 = proj3(s.x, s.y, gz);
    const shX = PX, shY = PY;
    proj3(s.x, s.y, gz + (pal.night ? 0 : s.z));
    if (PX < -40 || PX > cam.W + 40 || PY < -20 || PY > cam.H + 40) return;
    s._scr = { x: PX, y: PY, k: k0 };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 0.15; ctx.fillStyle = fix.shadow;
    ctx.beginPath(); ctx.ellipse(shX, shY, 7.5 * k0, 2.8 * k0, 0, 0, 6.29); ctx.fill();
    ctx.globalAlpha = 1;

    const sc = k0 * 1.05;
    if (pal.night) {
      const br = 1 + Math.sin(t * 0.0024 + s.tailP) * 0.03;
      ctx.setTransform(dpr * sc * s.dir * br, 0, 0, dpr * sc / br, dpr * shX, dpr * shY);
      ctx.fillStyle = '#c97842';
      ctx.beginPath(); ctx.ellipse(0, -4.8, 6.8, 4.6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#b86835';
      ctx.beginPath(); ctx.ellipse(-1.5, -7.2, 6.2, 3.8, 0.25, 0, 6.29); ctx.fill();
      ctx.strokeStyle = '#3d251b'; ctx.lineWidth = 1.0;
      ctx.beginPath(); ctx.arc(4.2, -5.0, 1.2, 0.2, Math.PI - 0.2); ctx.stroke();
      drawSleepZzz(shX, shY, k0, t, s.tailP);
      return;
    }

    const wag = Math.sin(t * (s.runLeft > 0 ? 0.022 : 0.007) + s.tailP) * (s.runLeft > 0 ? 0.24 : 0.12);
    ctx.setTransform(dpr * sc * s.dir, 0, 0, dpr * sc, dpr * PX, dpr * PY);
    ctx.save();
    ctx.translate(-5, -4);
    ctx.rotate(wag);
    ctx.fillStyle = '#cf7c44';
    ctx.beginPath();
    ctx.moveTo(0, 2); ctx.bezierCurveTo(-12, -2, -13, -18, -3, -19);
    ctx.bezierCurveTo(3, -19, 3, -9, -1, -3); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e89d65';
    ctx.beginPath(); ctx.arc(-5, -14, 3.2, 0, 6.29); ctx.fill();
    ctx.restore();
    ctx.fillStyle = '#d9884e';
    ctx.beginPath(); ctx.ellipse(0, -6.5, 5.2, 6.5, 0.1, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#fae8cf';
    ctx.beginPath(); ctx.ellipse(2, -5.8, 2.8, 4.4, 0.1, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#d9884e';
    ctx.beginPath(); ctx.arc(2.5, -13.5, 4.4, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1, -17.8, 1.6, 2.4, -0.2, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#3b261d';
    ctx.beginPath(); ctx.arc(4.2, -14, 1.0, 0, 6.29); ctx.fill();
    if (s.nibbleT > 0 && s.runLeft <= 0) {
      const nb = Math.sin(t * 0.02) * 0.7;
      ctx.fillStyle = '#8c5832';
      ctx.beginPath(); ctx.arc(6.5, -8.5 + nb, 2.1, 0, 6.29); ctx.fill();
    }
  }

  // 3) 蔚蓝晴海湾特色生灵：横着小碎步奔跑的 2.5D 插画小红蟹
  function drawCrab(cr, t) {
    if (zoomOf() < 0.28) return;
    const gz = terrainH(cr.x, cr.y);
    const k0 = proj3(cr.x, cr.y, gz);
    if (PX < -30 || PX > cam.W + 30 || PY < -20 || PY > cam.H + 30) return;
    cr._scr = { x: PX, y: PY, k: k0 };
    const sc = k0 * 1.02;
    if (pal.night) {
      ctx.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * PX, dpr * PY);
      ctx.fillStyle = '#d96556';
      ctx.beginPath(); ctx.ellipse(0, -3.5, 6.2, 4.2, 0, 0, 6.29); ctx.fill();
      drawSleepZzz(PX, PY, k0 * 0.9, t, cr.sleepSeed || 0);
      return;
    }
    const legWig = Math.sin(t * (cr.runLeft > 0 ? 0.032 : 0.012) + cr.x) * 1.4;
    ctx.setTransform(dpr * sc, 0, 0, dpr * sc, dpr * PX, dpr * PY);
    ctx.strokeStyle = '#c85244'; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
    [-1, 1].forEach((s) => {
      ctx.beginPath();
      ctx.moveTo(s * 4, -3); ctx.lineTo(s * 8.5, -1 + legWig * s);
      ctx.moveTo(s * 4.5, -4.5); ctx.lineTo(s * 9, -4 - legWig * s);
      ctx.stroke();
      // 小钳子
      ctx.beginPath(); ctx.moveTo(s * 4, -6); ctx.lineTo(s * 7, -9.5); ctx.stroke();
      ctx.fillStyle = '#eb6c5a';
      ctx.beginPath(); ctx.arc(s * 7.2, -10.2, 2.1, 0, 6.29); ctx.fill();
    });
    ctx.fillStyle = '#eb6c5a';
    ctx.beginPath(); ctx.ellipse(0, -4.5, 6.2, 4.4, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#ff9887';
    ctx.beginPath(); ctx.ellipse(-1.2, -5.8, 3.6, 2.0, -0.2, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#2d1f1c';
    ctx.beginPath(); ctx.arc(-2.2, -8.5, 0.95, 0, 6.29); ctx.arc(2.2, -8.5, 0.95, 0, 6.29); ctx.fill();
  }

  // 4) 暖金星沙洲特色生灵：2.5D 大耳小沙狐（走近时灵巧跃过沙丘，夜间蜷团安睡）
  function drawFennec(fn, t) {
    if (zoomOf() < 0.28) return;
    const gz = terrainH(fn.x, fn.y);
    const k0 = proj3(fn.x, fn.y, gz);
    const shX = PX, shY = PY;
    proj3(fn.x, fn.y, gz + (pal.night ? 0 : fn.z));
    if (PX < -40 || PX > cam.W + 40 || PY < -20 || PY > cam.H + 40) return;
    fn._scr = { x: PX, y: PY, k: k0 };
    const sc = k0 * 1.06;
    if (pal.night) {
      ctx.setTransform(dpr * sc * fn.dir, 0, 0, dpr * sc, dpr * shX, dpr * shY);
      ctx.fillStyle = '#f0cb8d';
      ctx.beginPath(); ctx.ellipse(0, -4.6, 7.2, 4.6, 0, 0, 6.29); ctx.fill();
      drawSleepZzz(shX, shY, k0, t, fn.sleepSeed || 0);
      return;
    }
    ctx.setTransform(dpr * sc * fn.dir, 0, 0, dpr * sc, dpr * PX, dpr * PY);
    // 蓬松白尖沙狐尾
    ctx.fillStyle = '#e8be7b';
    ctx.beginPath(); ctx.ellipse(-7.5, -5.5, 5.2, 2.5, 0.35, 0, 6.29); ctx.fill();
    ctx.fillStyle = '#fffaf0';
    ctx.beginPath(); ctx.arc(-11.2, -7.0, 2.0, 0, 6.29); ctx.fill();
    // 暖奶油金身体与小脑袋
    ctx.fillStyle = '#f5d498';
    ctx.beginPath(); ctx.ellipse(0, -5.5, 6.2, 4.6, 0, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(4.8, -9.8, 4.3, 0, 6.29); ctx.fill();
    // 标志性大耳朵
    [[-0.8, -0.45], [2.2, 0.28]].forEach(([ex, rot]) => {
      ctx.save(); ctx.translate(4.2 + ex, -13); ctx.rotate(rot);
      ctx.fillStyle = '#f5d498'; ctx.beginPath(); ctx.ellipse(0, -3.5, 2.3, 4.6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#f5b5b8'; ctx.beginPath(); ctx.ellipse(0, -3.2, 1.2, 2.8, 0, 0, 6.29); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = '#38251e';
    ctx.beginPath(); ctx.arc(6.3, -10.0, 0.95, 0, 6.29); ctx.fill();
  }

  // 5) 花丛小蝴蝶（仅在昼间盛开花丛上方翩翩飞舞，夜间完全收翅歇息不出现！）
  function drawButterfly(bf, t) {
    if (pal.night || zoomOf() < 0.34) return;
    const speed = period === 'dusk' ? 0.00085 : 0.00125;
    const ang = t * speed + bf.p;
    const wx = bf.cx + Math.cos(ang) * bf.r;
    const wy = bf.cy + Math.sin(ang * 2) * (bf.r * 0.55);
    const wz = terrainH(wx, wy) + 18 + Math.sin(t * 0.0032 + bf.p) * 5;
    const k = proj3(wx, wy, wz);
    if (PX < -20 || PX > cam.W + 20 || PY < -20 || PY > cam.H + 20) return;
    const flap = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.015 + bf.p));
    ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * PX, dpr * PY);
    ctx.rotate(Math.sin(ang) * 0.25);
    ctx.fillStyle = bf.col;
    ctx.beginPath();
    ctx.ellipse(-3.2 * flap, -1, 3.6 * flap, 2.6, -0.35, 0, 6.29);
    ctx.ellipse(3.2 * flap, -1, 3.6 * flap, 2.6, 0.35, 0, 6.29);
    ctx.fill();
    ctx.fillStyle = 'rgba(90,70,55,.65)';
    ctx.fillRect(-0.5, -2.5, 1, 4);
  }

  // 4) 慢速错落飞行的林间小鸟（同一时刻最多只允许 1 只小鸟缓慢滑翔 4.5~5.8 秒，绝不齐飞像火箭；夜间全部停在枝头闭眼打盹！）
  const treeBirds = Array.from({ length: 3 }, (_, i) => ({
    state: 'unplaced',
    x: 0, y: 0, z: 90, tx: 0, ty: 0, tz: 90, fx: 0, fy: 0, fz: 90,
    u: 0, dur: 5.0, perchT: 5 + i * 6.5, dir: i % 2 === 0 ? 1 : -1,
    col: i === 0 ? '#7cc4d9' : (i === 1 ? '#f2ca6b' : '#95c99f'),
    breast: '#fff6e5',
    seed: i * 2.4 + 0.7,
  }));
  let birdGlobalCooldown = 2.5;

  function updateAndDrawTreeBirds(visTrees, t, dt) {
    if (!visTrees.length) return;
    birdGlobalCooldown = Math.max(0, birdGlobalCooldown - dt);
    const anyFlying = treeBirds.some((x) => x.state === 'gliding');

    treeBirds.forEach((b, idx) => {
      // 初次进入或镜头切去新景区：直接安静栖息在树梢上，绝不齐刷刷飞进来！
      if (b.state === 'unplaced') {
        const tr = visTrees[idx % visTrees.length];
        if (tr && tr._perchWorld) {
          b.x = b.tx = tr._perchWorld.x;
          b.y = b.ty = tr._perchWorld.y;
          b.z = b.tz = tr._perchWorld.z;
          b.state = 'perched';
          b.perchT = 6 + idx * 7.5;
        }
        return;
      }

      // 夜间：所有小鸟一律稳稳停在枝头睡觉，绝不起飞！
      if (pal.night) {
        if (b.state === 'gliding') {
          b.x = b.tx; b.y = b.ty; b.z = b.tz; b.state = 'perched';
        }
      } else if (b.state === 'gliding') {
        b.u += dt / b.dur;
        const u = Math.min(1, b.u);
        // 丝滑缓入缓出 S 曲线，起落轻盈缓慢
        const ease = u * u * (3 - 2 * u);
        const sway = Math.sin(Math.PI * u) * 14 * (idx % 2 ? 1 : -1);
        b.x = b.fx + (b.tx - b.fx) * ease + sway * 0.35;
        b.y = b.fy + (b.ty - b.fy) * ease;
        b.z = b.fz + (b.tz - b.fz) * ease + Math.sin(Math.PI * u) * 20;
        if (u >= 1) {
          b.state = 'perched';
          b.perchT = 10 + Math.random() * 9;
          birdGlobalCooldown = 4.2 + Math.random() * 3.5;
        }
      } else if (b.state === 'perched') {
        proj3(b.x, b.y, b.z);
        // 若拖动地图导致该树移出视野很远，静默安置到当前视野内空余树枝上，不跨屏乱冲
        if (PX < -140 || PX > cam.W + 140 || PY < -140 || PY > cam.H + 140) {
          const tr = visTrees[(idx * 2 + 1) % visTrees.length];
          if (tr && tr._perchWorld) {
            b.x = b.tx = tr._perchWorld.x; b.y = b.ty = tr._perchWorld.y; b.z = b.tz = tr._perchWorld.z;
            b.perchT = 8 + Math.random() * 6;
          }
        } else {
          b.perchT -= dt;
          // 严格错落：只有当全场没有任何鸟在飞且冷却结束时，才允许这一只慢悠悠换一棵近处的树！
          if (b.perchT <= 0 && !anyFlying && birdGlobalCooldown <= 0) {
            const candidates = visTrees.filter((tr) => tr._perchWorld && Math.hypot(tr._perchWorld.x - b.x, tr._perchWorld.y - b.y) > 70 && Math.hypot(tr._perchWorld.x - b.x, tr._perchWorld.y - b.y) < 280);
            const next = candidates[Math.floor(Math.random() * candidates.length)];
            if (next) {
              b.fx = b.x; b.fy = b.y; b.fz = b.z;
              b.tx = next._perchWorld.x; b.ty = next._perchWorld.y; b.tz = next._perchWorld.z;
              const dist = Math.hypot(b.tx - b.fx, b.ty - b.fy);
              b.dur = Math.max(4.4, Math.min(6.2, dist / 38)); // 速度仅 ~38 单位/秒，悠然飘飞！
              b.u = 0;
              b.dir = b.tx >= b.fx ? 1 : -1;
              b.state = 'gliding';
              birdGlobalCooldown = b.dur + 3.5;
            } else {
              b.perchT = 7 + Math.random() * 5;
            }
          }
        }
      }

      const k = proj3(b.x, b.y, b.z);
      if (PX < -30 || PX > cam.W + 30 || PY < -30 || PY > cam.H + 30) return;

      if (pal.night) {
        // 夜间停在枝头缩脖闭眼打盹的小鸟
        const br = 1 + Math.sin(t * 0.0024 + b.seed) * 0.03;
        ctx.setTransform(dpr * k * b.dir * br, 0, 0, dpr * k / br, dpr * PX, dpr * PY);
        ctx.fillStyle = b.col;
        ctx.beginPath(); ctx.ellipse(0, -4.2, 5.2, 4.4, 0, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.arc(2.2, -6.5, 3.2, 0, 6.29); ctx.fill();
        ctx.strokeStyle = '#2d241e'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.arc(3.2, -6.5, 1.0, 0.2, Math.PI - 0.2); ctx.stroke();
        drawSleepZzz(PX, PY, k * 0.85, t, b.seed);
        return;
      }

      const hop = b.state === 'perched' ? Math.max(0, Math.sin(t * 0.0035 + b.seed) - 0.6) * 3.5 : 0;
      ctx.setTransform(dpr * k * b.dir, 0, 0, dpr * k, dpr * PX, dpr * (PY - hop));

      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.moveTo(-4, -3); ctx.lineTo(-9.5, -5.5); ctx.lineTo(-8, -1.5); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -4.5, 5.2, 4.2, -0.1, 0, 6.29); ctx.fill();
      ctx.fillStyle = b.breast;
      ctx.beginPath(); ctx.ellipse(1.5, -3.5, 3.4, 2.6, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = b.col;
      ctx.beginPath(); ctx.arc(3.5, -8, 3.3, 0, 6.29); ctx.fill();
      ctx.fillStyle = '#f09348';
      ctx.beginPath(); ctx.moveTo(6.4, -8.5); ctx.lineTo(9.2, -7.6); ctx.lineTo(6.4, -6.8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#2d241e';
      ctx.beginPath(); ctx.arc(4.5, -8.4, 0.85, 0, 6.29); ctx.fill();

      if (b.state === 'gliding') {
        // 扑翅两下 → 展翅平缓滑翔，自然不急促
        const glideCycle = Math.sin(t * 0.004 + b.seed);
        const wingY = glideCycle > 0.1 ? Math.sin(t * 0.016 + b.seed) * 4.5 : -2.2;
        ctx.fillStyle = b.col;
        ctx.beginPath(); ctx.ellipse(-0.5, -6 - wingY * 0.5, 4.2, 2.1, -0.3, 0, 6.29); ctx.fill();
      } else if ((period === 'dawn' || period === 'morning') && Math.sin(t * 0.0022 + b.seed) > 0.55) {
        // 清晨与上午鸟鸣最清脆，偶尔飘出一枚小音符 ♪
        ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * PX, dpr * PY);
        const ny = -15 - ((t * 0.006 + b.seed) % 6);
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = '#4a7568';
        ctx.font = '700 9px sans-serif';
        ctx.fillText('♪', 5, ny);
        ctx.globalAlpha = 1;
      }
    });
  }

  /* ───────────────────────── 10. 被风吹散的 2.5D 柔糯云朵（无三圆拼接痕迹！）+ 随风精灵 ───────────────────────── */
  const stars = Array.from({ length: 34 }, (_, i) => ({ x: hash(i, 1, 9), y: hash(i, 2, 9) * 0.82, r: 0.7 + hash(i, 3, 9) * 1.1, p: i * 1.3 }));
  const puffs = [], dropFruits = [];
  function dust(x, y, n = 5, colStr = null) {
    for (let i = 0; i < n; i++) {
      const a = i / n * 6.28 + Math.random() * 0.6;
      puffs.push({ x, y, z: terrainH(x, y) + 2, vx: Math.cos(a) * 34, vy: Math.sin(a) * 22, age: 0, life: 0.5 + Math.random() * 0.2, col: colStr });
    }
  }

  // 一体化不规则被风吹散的丝缕柔糯云朵路径（与树冠相同的饱满软糯弧度 + 暖顶柔底 2.5D 空间感，绝无三个圆叠在一起的接缝！）
  const CLOUD_SHAPES = [
    {
      // 右侧蓬松软糯主云团、左侧被微风吹散拉出轻盈渐消的长云尾与散逸小云絮
      main: new Path2D('M -58 10 C -46 9, -36 4, -26 2 C -21 -10, -5 -15, 5 -7 C 13 -24, 38 -22, 44 -5 C 55 -4, 62 5, 54 11 C 42 15, 10 14, -20 13.5 C -38 13, -64 12, -58 10 Z'),
      lobeShade: new Path2D('M -44 9.5 C -24 5.5, 4 7, 18 3 C 30 0, 44 4, 53 10.5 C 40 14.5, 8 14, -20 13.5 C -34 13, -50 12, -44 9.5 Z'),
      sunRim: new Path2D('M 8 -7 C 15 -22, 36 -20, 42 -6 C 33 -14, 18 -14, 8 -7 Z'),
      wisps: [[-70, 11.2, 11, 2.2], [-50, 5.2, 7.5, 1.6], [64, 7.5, 9, 1.9]],
    },
    {
      // 左侧饱满棉花糖软峰、右侧随微风轻柔散开的层叠丝缕云尾
      main: new Path2D('M -46 9 C -52 2, -43 -7, -31 -6 C -25 -21, -2 -22, 8 -8 C 17 -12, 30 -6, 36 2 C 46 3, 56 7, 62 9.5 C 56 12.5, 34 13, 8 13 C -18 13, -40 12.5, -46 9 Z'),
      lobeShade: new Path2D('M -44 8.5 C -26 4.5, -2 6, 16 5 C 32 4.5, 48 7.5, 59 10 C 44 13, 12 13, -18 13 C -34 12.8, -42 11, -44 8.5 Z'),
      sunRim: new Path2D('M -28 -6 C -22 -19, -3 -20, 6 -8 C -4 -14, -18 -13, -28 -6 Z'),
      wisps: [[71, 10.2, 11.5, 2.0], [54, 4.2, 8, 1.6], [-56, 9.8, 7.5, 1.7]],
    },
  ];

  function drawSoftWindCloud(cx, cy, scale, variantIdx) {
    const shape = CLOUD_SHAPES[variantIdx % CLOUD_SHAPES.length];
    const off = drawSoftWindCloud._can || (drawSoftWindCloud._can = document.createElement('canvas'));
    if (off.width !== 200) { off.width = 200; off.height = 76; }
    const oc = off.getContext('2d');
    oc.setTransform(1, 0, 0, 1, 0, 0);
    oc.clearRect(0, 0, 200, 76);
    oc.save();
    oc.translate(100, 44);

    // 2.5D 柔糯体积渐变：顶部受阳光暖白，底部带淡淡天青/晚霞立体柔影（与树冠空间感完全一致！）
    const cg = oc.createLinearGradient(-10, -24, 6, 15);
    cg.addColorStop(0, pal.cloudTop);
    cg.addColorStop(0.62, pal.cloudTop);
    cg.addColorStop(1, pal.cloudBelly);
    oc.fillStyle = cg;
    oc.fill(shape.main);

    // 底部软糯立体暗部与顶部阳光吻痕
    oc.globalAlpha = 0.52;
    oc.fillStyle = pal.cloudBelly;
    oc.fill(shape.lobeShade);

    oc.globalAlpha = 0.65;
    oc.fillStyle = '#ffffff';
    oc.fill(shape.sunRim);

    // 被微风吹散在云朵前后的细软小云丝
    oc.globalAlpha = 0.64;
    oc.fillStyle = pal.cloudTop;
    shape.wisps.forEach(([wx, wy, rx, ry]) => {
      oc.beginPath(); oc.ellipse(wx, wy, rx, ry, 0, 0, 6.29); oc.fill();
    });
    oc.restore();

    ctx.save();
    ctx.globalAlpha = pal.night ? 0.34 : 0.90;
    ctx.drawImage(off, cx - 100 * scale, cy - 44 * scale, 200 * scale, 76 * scale);
    ctx.restore();
  }

  const activeWisps = [];
  let wispSpawnTimer = 0.15;

  function spawnNaturalWisp(visTrees, initialScatter = false) {
    const isFalling = !pal.night && visTrees.length > 0 && Math.random() < 0.42;
    if (isFalling) {
      const tr = visTrees[Math.floor(Math.random() * visTrees.length)];
      activeWisps.push({
        mode: 'fall',
        x: tr.x + (Math.random() - 0.5) * 44,
        y: tr.y + 6 + Math.random() * 14,
        z: 58 + Math.random() * 24,
        vx: 10 + Math.random() * 14,
        vy: 4 + Math.random() * 8,
        vz: -(13 + Math.random() * 7),
        age: initialScatter ? Math.random() * 2.2 : 0,
        life: 3.8 + Math.random() * 1.8,
        seed: Math.random() * 10,
        alt: Math.random() < 0.5,
        petal: tr.tone === 'sakura' || tr.tone === 'ginkgo' || tr.tone === 'maple',
        petalCol: tr.tone === 'sakura' ? '#ffd0dc' : (tr.tone === 'ginkgo' ? '#ffe588' : '#ffb899'),
      });
    } else {
      const dirRoll = Math.floor(Math.random() * 4);
      const windSpeed = (pal.night ? 28 : 48) + Math.random() * 28;
      let ox = 0, oy = 0, vx = windSpeed, vy = 12;
      if (dirRoll === 0) { ox = -260; oy = (Math.random() - 0.5) * 380; vx = windSpeed; vy = (Math.random() - 0.35) * 28; }
      else if (dirRoll === 1) { ox = 260; oy = (Math.random() - 0.5) * 380; vx = -windSpeed; vy = (Math.random() - 0.35) * 28; }
      else if (dirRoll === 2) { ox = (Math.random() - 0.5) * 360; oy = -300; vx = (Math.random() - 0.3) * 42; vy = windSpeed * 0.75; }
      else { ox = (Math.random() - 0.5) * 360; oy = 240; vx = (Math.random() + 0.2) * 38; vy = -windSpeed * 0.65; }
      if (initialScatter) { ox *= 0.45; oy *= 0.45; }
      activeWisps.push({
        mode: 'breeze',
        x: cam.tx + ox,
        y: cam.ty + oy,
        z: 16 + Math.random() * 38,
        vx, vy, vz: 1.5 + Math.random() * 3,
        age: initialScatter ? Math.random() * 2.0 : 0,
        life: 4.6 + Math.random() * 2.6,
        seed: Math.random() * 10,
        alt: Math.random() < 0.5,
      });
    }
  }

  function updateAndRenderWisps(visTrees, t, dt) {
    if (!activeWisps.length) {
      for (let i = 0; i < 6; i++) spawnNaturalWisp(visTrees, true);
    }
    wispSpawnTimer -= dt;
    if (wispSpawnTimer <= 0 && activeWisps.length < 10) {
      spawnNaturalWisp(visTrees, false);
      wispSpawnTimer = 0.52 + Math.random() * 0.65;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = activeWisps.length - 1; i >= 0; i--) {
      const w = activeWisps[i];
      w.age += dt;
      if (w.age >= w.life || w.z < 2) { activeWisps.splice(i, 1); continue; }

      if (w.mode === 'fall') {
        w.x += (w.vx + Math.sin(w.age * 3.1 + w.seed) * 22) * dt;
        w.y += w.vy * dt;
        w.z += w.vz * dt;
      } else {
        const gust = 0.8 + 0.4 * Math.sin(t * 0.0015 + w.seed);
        w.x += w.vx * gust * dt;
        w.y += (w.vy + Math.cos(w.age * 2.2 + w.seed) * 16) * dt;
        w.z += (w.vz + Math.sin(w.age * 2.8 + w.seed) * 8) * dt;
      }

      const prog = w.age / w.life;
      const fade = Math.sin(Math.PI * prog);
      const twinkle = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(t * 0.0055 + w.seed * 2.1));
      const alpha = fade * twinkle;
      if (alpha < 0.04) continue;

      const k = proj3(w.x, w.y, terrainH(w.x, w.y) + w.z);
      if (PX < -30 || PX > cam.W + 30 || PY < -30 || PY > cam.H + 30) continue;

      const sc = Math.max(0.75, Math.min(1.3, k));
      const [cr, cg, cb] = w.alt ? pal.wispB : pal.wispA;
      const rad = (pal.night ? 7.5 : 8.2) * sc;

      const g = ctx.createRadialGradient(PX, PY, 0, PX, PY, rad);
      g.addColorStop(0, `rgba(255,255,250,${Math.min(0.95, alpha * 0.9).toFixed(3)})`);
      g.addColorStop(0.4, `rgba(${cr},${cg},${cb},${(alpha * 0.58).toFixed(3)})`);
      g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(PX, PY, rad, 0, 6.29); ctx.fill();

      if (!pal.night) {
        ctx.save();
        ctx.translate(PX, PY);
        if (w.mode === 'fall' && w.petal) {
          ctx.rotate(w.age * 2.2 + w.seed);
          ctx.fillStyle = w.petalCol;
          ctx.globalAlpha = Math.min(0.92, alpha);
          ctx.beginPath(); ctx.ellipse(0, 0, 3.4 * sc, 1.9 * sc, 0.3, 0, 6.29); ctx.fill();
        } else {
          const tilt = Math.atan2(w.vy, w.vx) * 0.25 + Math.sin(w.age * 3 + w.seed) * 0.25;
          ctx.rotate(tilt);
          ctx.strokeStyle = `rgba(255,255,248,${(alpha * 0.68).toFixed(3)})`;
          ctx.lineWidth = 0.9 * sc;
          for (let f = -1; f <= 1; f++) {
            const fa = -Math.PI * 0.5 + f * 0.46;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(fa) * 4.8 * sc, Math.sin(fa) * 4.8 * sc); ctx.stroke();
          }
          ctx.fillStyle = `rgba(${cr},${cg},${cb},${Math.min(1, alpha * 0.95).toFixed(3)})`;
          ctx.beginPath(); ctx.arc(0, 1 * sc, 1.4 * sc, 0, 6.29); ctx.fill();
        }
        ctx.restore();
      }
    }
    ctx.globalAlpha = 1;
  }

  function renderSkyAndHorizon(t) {
    const horizonY = Math.max(-20, (45 - cam.effDeg) * (cam.H * 0.0145));
    if (horizonY <= 0) return 0;
    const h = horizonY + 24;
    if (refreshed) {
      // A soft curving silhouette behind the trees, not a strip painted over their tops.
      ctx.save();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cam.W, 0); ctx.lineTo(cam.W, h);
      ctx.bezierCurveTo(cam.W * 0.75, h - 24, cam.W * 0.28, h - 25, 0, h + 4);
      ctx.closePath(); ctx.clip();
    }
    const sg = ctx.createLinearGradient(0, 0, 0, h);
    sg.addColorStop(0, pal.skyTop);
    sg.addColorStop(0.58, pal.skyMid);
    sg.addColorStop(1, pal.skyHor);
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, cam.W, h + (refreshed ? 4 : 0));

    const cx = cam.W * (period === 'dusk' ? 0.72 : period === 'dawn' ? 0.26 : 0.74);
    const cy = Math.max(66, h * (period === 'dusk' || period === 'dawn' ? 0.64 : 0.44));
    const celestialVis = Math.max(0, Math.min(1, (h - 92) / 38));
    if (pal.night) {
      stars.forEach((s) => {
        const sx = s.x * cam.W, sy = s.y * (h - 18);
        if (sy <= 6 || (celestialVis > 0.1 && Math.hypot(sx - cx, sy - cy) < 40)) return;
        ctx.globalAlpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.0026 + s.p));
        ctx.fillStyle = '#fff9df';
        ctx.beginPath(); ctx.arc(sx, sy, s.r, 0, 6.29); ctx.fill();
      });
      ctx.globalAlpha = 1;

      if (celestialVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = celestialVis;
        const mg = ctx.createRadialGradient(cx, cy, 6, cx, cy, 62);
        mg.addColorStop(0, 'rgba(255,242,196,.38)');
        mg.addColorStop(0.5, 'rgba(255,242,196,.12)');
        mg.addColorStop(1, 'rgba(255,242,196,0)');
        ctx.fillStyle = mg;
        ctx.beginPath(); ctx.arc(cx, cy, 62, 0, 6.29); ctx.fill();

        const mr = 23;
        const offCan = renderSkyAndHorizon._moonCan || (renderSkyAndHorizon._moonCan = document.createElement('canvas'));
        if (offCan.width !== 120) { offCan.width = 120; offCan.height = 120; }
        const mc = offCan.getContext('2d');
        mc.clearRect(0, 0, 120, 120);
        mc.save();
        mc.translate(60, 60);
        mc.rotate(-0.26);
        mc.fillStyle = pal.celestial;
        mc.beginPath(); mc.arc(0, 0, mr, 0, Math.PI * 2); mc.fill();
        mc.globalCompositeOperation = 'destination-out';
        mc.beginPath(); mc.arc(10.5, -5.5, mr * 0.86, 0, Math.PI * 2); mc.fill();
        mc.restore();
        ctx.drawImage(offCan, cx - 60, cy - 60);
        ctx.restore();
      }
    } else {
      if (celestialVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = celestialVis;
        const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 56);
        rg.addColorStop(0, pal.celestial);
        rg.addColorStop(0.38, period === 'dusk' ? 'rgba(255,166,98,.42)' : 'rgba(255,246,196,.42)');
        rg.addColorStop(1, 'rgba(255,246,196,0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, 56, 0, 6.29); ctx.fill();
        ctx.fillStyle = '#fffdf2';
        ctx.beginPath(); ctx.arc(cx, cy, period === 'dusk' ? 14 : 11.5, 0, 6.29); ctx.fill();
        ctx.restore();
      }

      const c1x = ((0.30 * cam.W + t * 0.0038) % (cam.W + 180)) - 90;
      const c2x = ((0.74 * cam.W + t * 0.0025) % (cam.W + 190)) - 95;
      const c3x = ((0.52 * cam.W + t * 0.0018) % (cam.W + 160)) - 80;
      drawSoftWindCloud(c1x, Math.min(h - 26, Math.max(118, h * 0.50)), 0.90, 0);
      drawSoftWindCloud(c2x, Math.min(h - 22, Math.max(146, h * 0.68)), 0.78, 1);
      if (h > 210) drawSoftWindCloud(c3x, h * 0.80, 0.56, 0);

      const flockX = ((t * 0.011) % (cam.W + 200)) - 100;
      const flockY = h * 0.45 + Math.sin(t * 0.0009) * 6;
      ctx.strokeStyle = 'rgba(58,92,78,.46)';
      ctx.lineWidth = 1.25;
      [[0, 0], [-13, 6], [-25, 12], [-11, -7]].forEach(([bx, by], i) => {
        const flap = Math.sin(t * 0.0065 + i * 0.8) * 2.2;
        const x = flockX + bx, y = flockY + by;
        ctx.beginPath();
        ctx.moveTo(x - 4, y - flap); ctx.quadraticCurveTo(x - 1.5, y - 2, x, y);
        ctx.quadraticCurveTo(x + 1.5, y - 2, x + 4, y - flap);
        ctx.stroke();
      });
    }

    const drawMtn = (colStr, base, amp, freq, ph) => {
      ctx.fillStyle = colStr;
      ctx.beginPath();
      ctx.moveTo(0, h + 16);
      for (let sx = 0; sx <= cam.W + 16; sx += 16) {
        const wx = sx + cam.tx * 0.08;
        ctx.lineTo(sx, base - Math.sin(wx * freq + ph) * amp - Math.cos(wx * freq * 1.9) * (amp * 0.42));
      }
      ctx.lineTo(cam.W, h + 16);
      ctx.closePath();
      ctx.fill();
    };
    drawMtn(pal.mtnFar, h - 6, 13, 0.011, 0.4);
    drawMtn(pal.mtnNear, h + (refreshed ? -3 : 5), 9, 0.016, 2.1);
    if (refreshed) ctx.restore();
    return horizonY;
  }

  function drawPolyWorld(pts, fill, alpha = 1) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      projG(pts[i], pts[i + 1]);
      if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
    }
    ctx.closePath();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // 预生成六大主题地域的有机波浪边界多边形（外层柔边过渡 + 内层主色，无生硬切边！）
  function buildRealmSectorPoly(centerDeg, halfSpanDeg, rIn, rOut) {
    const pts = [];
    const N = 18, M = 10;
    const a0 = (centerDeg - halfSpanDeg) * Math.PI / 180;
    const a1 = (centerDeg + halfSpanDeg) * Math.PI / 180;
    for (let i = 0; i <= M; i++) {
      const u = i / M;
      const r = rIn + (rOut - rIn) * u;
      const wob = (7 * Math.sin(r * 0.0045) + 4 * Math.cos(r * 0.008)) * Math.PI / 180;
      const a = a0 - wob;
      pts.push(Math.sin(a) * r, -Math.cos(a) * r);
    }
    for (let i = 1; i <= N; i++) {
      const a = a0 + (a1 - a0) * (i / N);
      const rWob = rOut * (1 + 0.045 * Math.sin(a * 5 + 0.8) + 0.025 * Math.cos(a * 3 - 1.2));
      pts.push(Math.sin(a) * rWob, -Math.cos(a) * rWob);
    }
    for (let i = M - 1; i >= 0; i--) {
      const u = i / M;
      const r = rIn + (rOut - rIn) * u;
      const wob = (7 * Math.sin(r * 0.0045) + 4 * Math.cos(r * 0.008)) * Math.PI / 180;
      const a = a1 - wob;
      pts.push(Math.sin(a) * r, -Math.cos(a) * r);
    }
    for (let i = N - 1; i >= 1; i--) {
      const a = a0 + (a1 - a0) * (i / N);
      const rWob = rIn * (1 + 0.08 * Math.sin(a * 4 + centerDeg));
      pts.push(Math.sin(a) * rWob, -Math.cos(a) * rWob);
    }
    return pts;
  }
  const REALM_POLYS = SCENIC_ZONES.map((z) => ({
    zone: z,
    outer: buildRealmSectorPoly(z.angDeg, 34, 245, WORLD_RADIUS + 20),
    inner: buildRealmSectorPoly(z.angDeg, 29, 315, WORLD_RADIUS - 15),
  }));
  function drawPolyWorldZ(pts, z, fill, alpha = 1) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      proj3(pts[i], pts[i + 1], z);
      if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
    }
    ctx.closePath();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.fill();
  }

  const WORLD_COAST_OUTER = [];
  const WORLD_COAST_LAND = [];
  const WORLD_COAST_WAVE = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const wob = 1 + 0.045 * Math.sin(a * 5 + 0.8) + 0.025 * Math.cos(a * 3 - 1.2);
    WORLD_COAST_WAVE.push(Math.sin(a) * (WORLD_RADIUS + 165) * wob, -Math.cos(a) * (WORLD_RADIUS + 165) * wob);
    WORLD_COAST_OUTER.push(Math.sin(a) * (WORLD_RADIUS + 74) * wob, -Math.cos(a) * (WORLD_RADIUS + 74) * wob);
    WORLD_COAST_LAND.push(Math.sin(a) * (WORLD_RADIUS + 8) * wob, -Math.cos(a) * (WORLD_RADIUS + 8) * wob);
  }
  function traceCoastPath(z = 0) {
    ctx.beginPath();
    for (let i = 0; i < WORLD_COAST_LAND.length; i += 2) {
      proj3(WORLD_COAST_LAND[i], WORLD_COAST_LAND[i + 1], z);
      if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
    }
    ctx.closePath();
  }

  // 世外桃源小岛外围海底暗礁（14 处有机珊瑚礁/暗礁，透出深浅层次海色与细碎白浪）
  const ISLAND_REEFS = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + 0.22 + (i % 3) * 0.06;
    const dist = WORLD_RADIUS + 260 + (i % 4) * 145;
    const rx = 120 + (i % 3) * 58, ry = 76 + ((i + 1) % 3) * 38;
    const cx = Math.sin(a) * dist, cy = -Math.cos(a) * dist;
    const pts = [];
    for (let j = 0; j < 14; j++) {
      const ja = (j / 14) * Math.PI * 2;
      const rw = 1 + 0.24 * Math.sin(ja * 3 + i) + 0.12 * Math.cos(ja * 2 - i * 0.7);
      pts.push(cx + Math.cos(ja) * rx * rw, cy + Math.sin(ja) * ry * rw);
    }
    return { cx, cy, rx, ry, pts, shallow: i % 2 === 0, phase: i * 1.1 };
  });

  // 环岛深海巡游与跃出水面的治愈蓝鲸（2 头独立周期：水下巡游 → 优雅跃起喷水 → 入水激起白浪圈）
  const SEA_WHALES = [
    { r: WORLD_RADIUS + 540, ang0: 2.25, spd: 0.042, period: 11.5, offset: 1.5, sc: 1.18 },
    { r: WORLD_RADIUS + 760, ang0: -1.15, spd: -0.036, period: 14.2, offset: 6.8, sc: 0.96 },
  ];
  // 浅海暗礁区跃出水面的灵动银尾鱼群
  const SEA_FISH = Array.from({ length: 5 }, (_, i) => ({
    ang: (i / 5) * Math.PI * 2 + 0.7,
    r: WORLD_RADIUS + 290 + (i % 3) * 110,
    period: 5.4 + i * 0.85,
    offset: i * 1.4,
  }));

  function drawParadiseIslandOcean(t, zoom) {
    const seaVis = Math.max(0, Math.min(1, (0.76 - zoom) / 0.34));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // 1) 深浅碧蓝世外桃源海面渐变
    const cx0 = cam.W * 0.5, cy0 = cam.cy;
    const og = ctx.createRadialGradient(cx0, cy0, Math.min(cam.W, cam.H) * 0.14, cx0, cy0, Math.max(cam.W, cam.H) * 0.92);
    if (pal.night) {
      og.addColorStop(0, '#225866');
      og.addColorStop(0.55, '#194154');
      og.addColorStop(1, '#112B3D');
    } else if (period === 'dusk') {
      og.addColorStop(0, '#78B4BC');
      og.addColorStop(0.55, '#598FA1');
      og.addColorStop(1, '#446F84');
    } else {
      og.addColorStop(0, '#86CED1');
      og.addColorStop(0.52, '#5DB0C2');
      og.addColorStop(1, '#3E8CA8');
    }
    ctx.fillStyle = og;
    ctx.fillRect(0, 0, cam.W, cam.H);

    // 海面柔光波纹细闪
    ctx.strokeStyle = pal.night ? 'rgba(182,232,248,.16)' : 'rgba(255,255,255,.28)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 18; i++) {
      const rx = ((i * 97 + t * 0.012 * (i % 2 ? 1 : -0.7)) % (cam.W + 80)) - 40;
      const ry = ((i * 53 + 22) % (cam.H - 40)) + 20;
      const rw = 16 + (i % 4) * 9;
      ctx.beginPath();
      ctx.moveTo(rx - rw, ry);
      ctx.quadraticCurveTo(rx, ry - 2.2, rx + rw, ry);
      ctx.stroke();
    }

    // 2) 外海暗礁群（深海海底暗影 + 浅绿珊瑚礁顶 + 呼吸白浪圈）
    const pulse = Math.sin(t * 0.0022);
    ISLAND_REEFS.forEach((rf) => {
      drawPolyWorldZ(rf.pts, -140, pal.night ? '#123240' : '#2C7287', 0.42 * seaVis);
      if (rf.shallow) {
        drawPolyWorldZ(rf.pts, -75, pal.night ? '#285F6B' : '#52A3A4', 0.34 * seaVis);
        const k = proj3(rf.cx, rf.cy, -45);
        ctx.strokeStyle = pal.night ? 'rgba(195,236,245,.22)' : 'rgba(255,255,255,.42)';
        ctx.lineWidth = Math.max(1, 2.2 * k);
        ctx.globalAlpha = (0.35 + 0.25 * Math.sin(t * 0.002 + rf.phase)) * seaVis;
        ctx.beginPath();
        ctx.ellipse(PX, PY, rf.rx * (1.08 + pulse * 0.04) * k, rf.ry * (1.08 + pulse * 0.04) * k * sinP, 0, 0, 6.29);
        ctx.stroke();
      }
    });

    // 3) 跃出水面的治愈蓝鲸（水下巡游剪影 → 抛物线跃起展尾喷水 → 入水扩散白浪圈）
    SEA_WHALES.forEach((wh) => {
      const ang = wh.ang0 + (t * 0.001) * wh.spd;
      const wx = Math.sin(ang) * wh.r, wy = -Math.cos(ang) * wh.r;
      const tx = Math.cos(ang) * (wh.spd >= 0 ? 1 : -1), ty = Math.sin(ang) * (wh.spd >= 0 ? 1 : -1);
      const cyc = ((t * 0.001 + wh.offset) % wh.period) / wh.period;
      const kSea = proj3(wx, wy, -28);
      const seaX = PX, seaY = PY;
      if (seaX < -120 || seaX > cam.W + 120 || seaY < -120 || seaY > cam.H + 120) return;

      if (cyc < 0.62) {
        // 水下柔和巡游剪影 + 水面尾波
        const subA = (0.28 + 0.14 * Math.sin(cyc * Math.PI / 0.62)) * seaVis;
        ctx.save();
        ctx.translate(seaX, seaY);
        ctx.rotate(Math.atan2(ty * sinP, tx));
        ctx.globalAlpha = subA;
        ctx.fillStyle = pal.night ? '#0E2433' : '#1F5D78';
        const s = Math.max(0.28, kSea * 2.2 * wh.sc);
        ctx.beginPath(); ctx.ellipse(0, 0, 36 * s, 14 * s, 0, 0, 6.29); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-30 * s, 0); ctx.lineTo(-48 * s, -12 * s); ctx.lineTo(-44 * s, 0); ctx.lineTo(-48 * s, 12 * s); ctx.closePath(); ctx.fill();
        ctx.restore();
      } else {
        // 跃出水面高光时刻！
        const u = (cyc - 0.62) / 0.38; // 0 -> 1
        const leapH = Math.sin(u * Math.PI) * 265 * wh.sc;
        const kW = proj3(wx, wy, -15 + leapH);
        const wX = PX, wY = PY;
        const s = Math.max(0.32, kW * 2.35 * wh.sc);
        const dirSign = tx >= 0 ? 1 : -1;
        const pitch = -Math.cos(u * Math.PI) * 0.68 * dirSign;

        // 起跃与入水扩散白浪花圈
        if (u < 0.35 || u > 0.65) {
          const spU = u < 0.35 ? u / 0.35 : (u - 0.65) / 0.35;
          ctx.save();
          ctx.globalAlpha = (1 - spU) * 0.78 * seaVis;
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = Math.max(1.2, 2.6 * s);
          ctx.beginPath();
          ctx.ellipse(seaX, seaY, (22 + spU * 54) * s, (10 + spU * 24) * s, 0, 0, 6.29);
          ctx.stroke();
          ctx.restore();
        }
        // 治愈蓝鲸圆润主体（无描边柔和分层）
        ctx.save();
        ctx.translate(wX, wY);
        ctx.rotate(pitch);
        ctx.scale(dirSign, 1);
        ctx.globalAlpha = Math.min(1, Math.sin(u * Math.PI) * 2.4) * seaVis;
        // 鲸鱼背部与圆润头部
        ctx.fillStyle = pal.night ? '#5B9AB6' : '#4C8EB0';
        ctx.beginPath();
        ctx.moveTo(34 * s, -2 * s);
        ctx.bezierCurveTo(32 * s, -18 * s, 4 * s, -20 * s, -22 * s, -8 * s);
        ctx.quadraticCurveTo(-36 * s, -2 * s, -44 * s, 5 * s);
        ctx.quadraticCurveTo(-18 * s, 14 * s, 12 * s, 13 * s);
        ctx.bezierCurveTo(28 * s, 12 * s, 35 * s, 6 * s, 34 * s, -2 * s);
        ctx.fill();
        // 奶油浅色鲸腹
        ctx.fillStyle = pal.night ? '#C9E6F0' : '#EBF7FA';
        ctx.beginPath();
        ctx.moveTo(31 * s, 2 * s);
        ctx.quadraticCurveTo(10 * s, 14 * s, -18 * s, 8 * s);
        ctx.quadraticCurveTo(6 * s, 5 * s, 31 * s, 2 * s);
        ctx.fill();
        // 大尾鳍 + 侧鳍
        ctx.fillStyle = pal.night ? '#4A849F' : '#3B7B9C';
        ctx.beginPath();
        ctx.moveTo(-36 * s, 2 * s);
        ctx.quadraticCurveTo(-50 * s, -12 * s, -54 * s, -2 * s);
        ctx.quadraticCurveTo(-46 * s, 4 * s, -42 * s, 5 * s);
        ctx.quadraticCurveTo(-50 * s, 14 * s, -40 * s, 16 * s);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(6 * s, 9 * s, 10 * s, 4.5 * s, 0.45, 0, 6.29);
        ctx.fill();
        // 小眼睛与水柱水花珠
        ctx.fillStyle = '#1E3C4C';
        ctx.beginPath(); ctx.arc(21 * s, -2 * s, 2.0 * s, 0, 6.29); ctx.fill();
        if (u > 0.25 && u < 0.72) {
          ctx.fillStyle = 'rgba(255,255,255,.82)';
          for (let d = -1; d <= 1; d++) {
            ctx.beginPath();
            ctx.arc((18 + d * 7) * s, (-20 - (1 - Math.abs(d)) * 7) * s, 2.3 * s, 0, 6.29);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    });

    // 4) 浅海暗礁边欢快跃水的小鱼群
    SEA_FISH.forEach((fi) => {
      const cyc = ((t * 0.001 + fi.offset) % fi.period) / fi.period;
      if (cyc > 0.26) return;
      const u = cyc / 0.26;
      const a = fi.ang + u * 0.06;
      const fx = Math.sin(a) * fi.r, fy = -Math.cos(a) * fi.r;
      const kF = proj3(fx, fy, Math.sin(u * Math.PI) * 95);
      const s = Math.max(0.28, kF * 1.9);
      ctx.save();
      ctx.translate(PX, PY);
      ctx.rotate(-Math.cos(u * Math.PI) * 0.7);
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.9 * seaVis;
      ctx.fillStyle = pal.night ? '#B5E8F5' : '#FFF4D2';
      ctx.beginPath(); ctx.ellipse(0, 0, 10 * s, 4.2 * s, 0, 0, 6.29); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-8 * s, 0); ctx.lineTo(-15 * s, -4.5 * s); ctx.lineTo(-15 * s, 4.5 * s); ctx.closePath(); ctx.fill();
      ctx.restore();
    });

    // 5) 世外桃源立体岛屿基座：海底礁石底座 + 苔藓峭壁厚度 + 呼吸白浪海岸 + 沙滩 + 岛面草地
    const waveOff = 1 + pulse * 0.014;
    ctx.beginPath();
    for (let i = 0; i < WORLD_COAST_WAVE.length; i += 2) {
      proj3(WORLD_COAST_WAVE[i] * waveOff, WORLD_COAST_WAVE[i + 1] * waveOff, -25);
      if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
    }
    ctx.closePath();
    ctx.globalAlpha = (0.32 + 0.14 * pulse) * seaVis;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = Math.max(2, 6 * zoom);
    ctx.stroke();

    // 立体浮岛/海岛悬崖峭壁厚度（让原本扁平的圆盘立刻“浮”出三维立体感！）
    drawPolyWorldZ(WORLD_COAST_OUTER, -210, pal.night ? '#163B46' : '#2E727D', 0.58 * seaVis);
    drawPolyWorldZ(WORLD_COAST_LAND, -145, pal.night ? '#2C423B' : '#8A7E64', 0.96);
    drawPolyWorldZ(WORLD_COAST_LAND, -70, pal.night ? '#36584D' : '#A99C7C', 0.98);
    drawPolyWorldZ(WORLD_COAST_OUTER, -16, pal.oceanSand, 0.72);
    drawPolyWorldZ(WORLD_COAST_LAND, 0, pal.land, 1);

    // 6) 远海柔和细雨/海雾微光（营造世外桃源意境，绝不遮挡岛心画面）
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = pal.night ? 'rgba(195,232,250,.15)' : 'rgba(255,255,255,.24)';
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.7 * seaVis;
    for (let i = 0; i < 20; i++) {
      const rx = ((i * 71 + t * 0.045) % (cam.W + 40)) - 20;
      const ry = ((i * 89 + t * 0.16) % (cam.H + 40)) - 20;
      if (Math.hypot(rx - cx0, ry - cy0) < Math.min(cam.W, cam.H) * 0.28) continue;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 13); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function drawFlightClouds(t, fgOnly) {
    if (me.flyMix <= 0.18) return;
    const cloudVis = Math.min(1, Math.max(0, (me.flyMix - 0.18) / 0.65));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const parX = -me.x * 0.065, parY = -me.y * 0.065;
    SKY_CLOUDS.forEach((cl) => {
      if (cl.fg !== fgOnly) return;
      const x = (((cl.bx * cam.W + t * cl.spd + parX * (cl.fg ? 1.45 : 0.75)) % (cam.W + 180)) + cam.W + 180) % (cam.W + 180) - 90;
      const y = (((cl.by * cam.H + parY * (cl.fg ? 1.2 : 0.6)) % (cam.H + 140)) + cam.H + 140) % (cam.H + 140) - 70;
      const s = cl.sc * (0.85 + 0.25 * cloudVis);
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.globalAlpha = cloudVis * (cl.fg ? 0.54 : 0.70);
      ctx.fillStyle = pal.night ? '#CFE2E8' : '#FFFDF8';
      ctx.beginPath();
      ctx.arc(-26, 4, 18, 0, 6.29);
      ctx.arc(-6, -6, 24, 0, 6.29);
      ctx.arc(18, -2, 20, 0, 6.29);
      ctx.arc(34, 6, 15, 0, 6.29);
      ctx.fill();
      ctx.restore();
    });
    if (!fgOnly && me.flyMix > 0.55) {
      const birdAlpha = Math.min(1, (me.flyMix - 0.55) / 0.35) * (pal.night ? 0.55 : 0.85);
      ctx.strokeStyle = pal.night ? '#D8ECF2' : '#FFFFFF';
      ctx.lineCap = 'round';
      CLOUD_BIRDS.forEach((bd) => {
        const x = (((bd.bx * cam.W + t * bd.spd + parX * 1.1) % (cam.W + 120)) + cam.W + 120) % (cam.W + 120) - 60;
        const y = (((bd.by * cam.H + Math.sin(t * 0.0014 + bd.phase) * 14 + parY * 0.9) % (cam.H + 100)) + cam.H + 100) % (cam.H + 100) - 50;
        const flap = Math.sin(t * 0.007 + bd.phase) * 3.8 * bd.sc;
        const span = 8.5 * bd.sc;
        ctx.save();
        ctx.globalAlpha = birdAlpha;
        ctx.lineWidth = 1.6 * bd.sc;
        ctx.beginPath();
        ctx.moveTo(x - span, y - flap);
        ctx.quadraticCurveTo(x - span * 0.45, y - flap * 0.4 - 2.2, x, y);
        ctx.quadraticCurveTo(x + span * 0.45, y - flap * 0.4 - 2.2, x + span, y - flap);
        ctx.stroke();
        ctx.restore();
      });
    }
    ctx.globalAlpha = 1;
  }

  function buildRoadPoly(fnPoint, s0, s1, step, halfW) {
    const L = [], R = [];
    for (let s = s0; s <= s1; s += step) {
      const [x, y] = fnPoint(s);
      const [x2, y2] = fnPoint(s + 4);
      const dx = x2 - x, dy = y2 - y, len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len * halfW, ny = dx / len * halfW;
      L.push(x + nx, y + ny);
      R.push(x - nx, y - ny);
    }
    const poly = L.slice();
    for (let i = R.length - 2; i >= 0; i -= 2) poly.push(R[i], R[i + 1]);
    return poly;
  }

  function drawWaterOval(body, rimCol, waterCol) {
    const shore = [], water = [];
    for (let i = 0; i < 32; i++) {
      const a = i / 32 * 6.283, wob = 1 + 0.11 * Math.sin(3 * a + 0.7) + 0.06 * Math.cos(2 * a - 1.1);
      shore.push(body.x + Math.cos(a) * (body.rx * wob + 12), body.y + Math.sin(a) * (body.ry * wob + 10));
      water.push(body.x + Math.cos(a) * body.rx * wob, body.y + Math.sin(a) * body.ry * wob);
    }
    drawPolyWorld(shore, rimCol, 0.82);
    drawPolyWorld(water, waterCol, 1);
  }

  // 盛夏荷风湖：精致 2.5D 盛放粉荷花 + 翡翠睡莲荷叶
  function drawBloomingLotus(wx, wy, sc, hasFlower, t) {
    const k = projG(wx, wy);
    const s = Math.max(0.18, k * sc);
    ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * PX, dpr * PY);
    ctx.fillStyle = fix.lily;
    ctx.beginPath(); ctx.ellipse(0, 0, 12, 7.5 * sinP, 0, 0.22, 6.02); ctx.lineTo(0, 0); ctx.fill();
    if (!hasFlower) return;
    const sway = Math.sin(t * 0.0018 + wx) * 0.6;
    ctx.translate(sway, -2);
    ctx.fillStyle = fix.lotus;
    [[-4.5, -2, -0.45], [4.5, -2, 0.45], [-2.2, -4, -0.2], [2.2, -4, 0.2], [0, -5, 0]].forEach(([px, py, rot], idx) => {
      ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
      ctx.fillStyle = idx === 4 ? fix.lotusLight : fix.lotus;
      ctx.beginPath(); ctx.ellipse(0, 0, 2.5, 4.6, 0, 0, 6.29); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = '#ffe173';
    ctx.beginPath(); ctx.arc(0, -3.5, 1.8, 0, 6.29); ctx.fill();
  }

  let swanScareX = 0, swanScareY = 0;

  let frameMs = 0, frameN = 0, lastStats = { ms: 0, sprites: 0 };
  function render(t, dt) {
    const t0 = performance.now();
    const zoom = zoomOf();
    const isMacro = zoom < 0.34;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1;

    // 缩放俯瞰或起跳冲上云霄时，呈现世外桃源立体小岛 + 海底暗礁 + 跃水蓝鲸 + 浪花细雨！
    if (zoom < 0.76) {
      drawParadiseIslandOcean(t, zoom);
    } else {
      ctx.fillStyle = pal.land;
      ctx.fillRect(0, 0, cam.W, cam.H);
    }

    // 严格裁剪在海岛海岸线轮廓内，防止扇区多边形/山丘/湖泊/地面斑块尖角溢出海面
    const clipCoast = zoom < 0.76;
    if (clipCoast) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.save();
      traceCoastPath(0);
      ctx.clip();
    }

    // 绘制六大方向主题地域地表（柔边羽化过渡，春樱/夏荷/海湾/沙漠/秋林/冬雪一目了然！）
    REALM_POLYS.forEach(({ zone, outer, inner }) => {
      const col = pal[zone.palKey] || pal.land;
      drawPolyWorld(outer, col, 0.46);
      drawPolyWorld(inner, col, 0.94);
    });
    ctx.globalAlpha = 1;

    const skyH = Math.max(0, (45 - cam.effDeg) * (cam.H * 0.0145));
    const topSampleY = Math.max(skyH + 12, 0);
    const c1 = unprojPlane(0, topSampleY, 0), c2 = unprojPlane(cam.W, topSampleY, 0), c3 = unprojPlane(0, cam.H, 0), c4 = unprojPlane(cam.W, cam.H, 0);
    const vb = [
      Math.max(-WORLD_RADIUS - 260, Math.min(c1.x, c3.x) - 260),
      Math.max(-WORLD_RADIUS - 320, Math.min(c1.y, c2.y) - 380),
      Math.min(WORLD_RADIUS + 260, Math.max(c2.x, c4.x) + 260),
      Math.min(WORLD_RADIUS + 260, Math.max(c3.y, c4.y) + 260),
    ];

    const visChunks = [];
    for (let cy = Math.floor(vb[1] / CH); cy <= Math.floor(vb[3] / CH); cy++) {
      for (let cx = Math.floor(vb[0] / CH); cx <= Math.floor(vb[2] / CH); cx++) visChunks.push(getChunk(cx, cy));
    }

    visChunks.forEach((ch) => ch.clearings.forEach((cl) => {
      if (cl.x + cl.rx < vb[0] || cl.x - cl.rx > vb[2] || cl.y + cl.ry < vb[1] || cl.y - cl.ry > vb[3]) return;
      const pts = [];
      for (let i = 0; i < 22; i++) {
        const a = i / 22 * 6.283, wob = 1 + 0.08 * Math.sin(3 * a + cl.rot * 4);
        const lx = Math.cos(a) * cl.rx * wob, ly = Math.sin(a) * cl.ry * wob;
        pts.push(cl.x + lx * Math.cos(cl.rot) - ly * Math.sin(cl.rot), cl.y + lx * Math.sin(cl.rot) + ly * Math.cos(cl.rot));
      }
      const clCol = cl.kind === 'spring' ? pal.springClear : (cl.kind === 'autumn' ? pal.autumnClear : (cl.kind === 'winter' ? pal.winterDrift : pal.clear));
      drawPolyWorld(pts, clCol, 0.80);
    }));

    WORLD_HILLS.forEach((m) => {
      if (m.x + m.rx * 1.15 > vb[0] && m.x - m.rx * 1.15 < vb[2] && m.y + m.ry * 1.15 > vb[1] && m.y - m.ry * 1.15 < vb[3]) {
        drawNaturalRollingHill(m);
      }
    });

    // 1) 东北 · 盛夏荷风湖（双翡翠荷塘 + 盛放粉荷花 + 睡莲叶 + 白天鹅 + 木栈桥）
    if (SUMMER_LAKE.x + 280 > vb[0] && SUMMER_LAKE.x - 360 < vb[2] && SUMMER_LAKE.y + 260 > vb[1] && SUMMER_LAKE.y - 220 < vb[3]) {
      drawWaterOval(SUMMER_LAKE, pal.summerRim, pal.summerWater);
      drawWaterOval(SUMMER_POND, pal.summerRim, pal.summerWater);
      [[-95, -45, 1.15, true], [-55, -22, 0.9, false], [58, -52, 1.1, true], [92, -18, 0.95, true], [35, 58, 1.05, true], [-72, 62, 1.0, false], [-210, 148, 1.0, true], [-255, 178, 0.88, false]].forEach(([ox, oy, ls, fl]) => {
        drawBloomingLotus(SUMMER_LAKE.x + ox, SUMMER_LAKE.y + oy, ls, fl, t);
      });
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // 白天鹅：人物走近岸边时会优雅拨水游开！夜间依荷叶浮睡
      const dSwan = Math.hypot(me.x - (SUMMER_LAKE.x - 45), me.y - SUMMER_LAKE.y);
      if (!pal.night && dSwan < 185) {
        swanScareX += ((SUMMER_LAKE.x + 65) - (SUMMER_LAKE.x - 20 + swanScareX)) * dt * 2.2;
        swanScareY += (-28 - swanScareY) * dt * 2.2;
      } else {
        swanScareX *= Math.exp(-dt * 0.8);
        swanScareY *= Math.exp(-dt * 0.8);
      }
      [[0, 0, 1.05], [-34, 18, 0.86]].forEach(([ox, oy, sc], idx) => {
        const sx = SUMMER_LAKE.x - 20 + swanScareX + ox + (pal.night ? 0 : Math.sin(t * 0.00055 + idx) * 22);
        const sy = SUMMER_LAKE.y + swanScareY + oy + (pal.night ? 0 : Math.cos(t * 0.00045 + idx) * 12);
        const k = Math.max(0.2, projG(sx, sy));
        ctx.strokeStyle = 'rgba(255,255,255,.32)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(PX, PY + 1, 9 * sc * k, 3.8 * sc * k * sinP, 0, 0, 6.29); ctx.stroke();
        ctx.fillStyle = '#fffdf8';
        ctx.beginPath(); ctx.ellipse(PX, PY - 1.5 * k, 6.4 * sc * k, 3.8 * sc * k, 0, 0, 6.29); ctx.fill();
        if (!pal.night) {
          ctx.beginPath(); ctx.arc(PX + 4.8 * sc * k, PY - 6.8 * sc * k, 2.5 * sc * k, 0, 6.29); ctx.fill();
          ctx.fillStyle = '#f29b4b';
          ctx.beginPath(); ctx.ellipse(PX + 7.5 * sc * k, PY - 6.5 * sc * k, 1.7 * sc * k, 0.95 * sc * k, 0, 0, 6.29); ctx.fill();
        }
      });
      for (let s = -3; s <= 3; s++) {
        const bx = SUMMER_LAKE.x - 165 + s * 11, by = SUMMER_LAKE.y + 88 + s * 4;
        const k = proj3(bx, by, Math.cos(s * 0.42) * 5);
        ctx.fillStyle = fix.bridge;
        ctx.beginPath(); ctx.roundRect(PX - 5.5 * k, PY - 9 * k, 11 * k, 18 * k * sinP, 2); ctx.fill();
      }
    }

    // 2) 东南 · 蔚蓝晴海湾（浅碧海浪 + 深蔚蓝外海 + 动态轻拍白浪花！）
    if (OCEAN_SEA.x + 420 > vb[0] && OCEAN_SEA.x - 420 < vb[2] && OCEAN_SEA.y + 320 > vb[1] && OCEAN_SEA.y - 320 < vb[3]) {
      drawWaterOval(OCEAN_SEA, pal.oceanShallow, pal.oceanDeep);
      // 轻柔往复拍岸的白色浪花线
      const surfShift = Math.sin(t * 0.0018) * 10;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.strokeStyle = pal.night ? 'rgba(210,242,250,.35)' : 'rgba(255,255,255,.72)';
      ctx.lineWidth = Math.max(1.4, 2.4 * Math.min(1, zoom));
      [0, 22].forEach((off, wi) => {
        ctx.globalAlpha = wi === 0 ? 0.72 : 0.42;
        ctx.beginPath();
        for (let i = 0; i <= 18; i++) {
          const a = Math.PI * (0.82 + 0.76 * (i / 18));
          const rMul = 0.96 - wi * 0.06;
          const wx = OCEAN_SEA.x + Math.cos(a) * (OCEAN_SEA.rx * rMul - surfShift - off);
          const wy = OCEAN_SEA.y + Math.sin(a) * (OCEAN_SEA.ry * rMul - surfShift * 0.7 - off * 0.7);
          projG(wx, wy);
          if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }

    // 3) 正南 · 暖金星沙洲（翡翠月牙绿洲清泉）
    if (DESERT_OASIS.x + 140 > vb[0] && DESERT_OASIS.x - 140 < vb[2] && DESERT_OASIS.y + 100 > vb[1] && DESERT_OASIS.y - 100 < vb[3]) {
      drawWaterOval(DESERT_OASIS, '#cbe8ba', pal.oasisWater);
    }

    // 4) 正北 · 凛冬松雪原（冰晶镜湖）
    if (WINTER_POND.x + 120 > vb[0] && WINTER_POND.x - 120 < vb[2] && WINTER_POND.y + 90 > vb[1] && WINTER_POND.y - 90 < vb[3]) {
      drawWaterOval(WINTER_POND, '#ffffff', pal.winterIce);
    }

    // 中心迎客环路 + 放射通往六大地域的蜿蜒小路
    const ringPts = [];
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      ringPts.push(Math.cos(a) * 86, Math.sin(a) * 86);
    }
    for (let i = 0; i < SPOKE_ROADS.length; i++) {
      const sp = SPOKE_ROADS[i];
      drawPolyWorld(buildRoadPoly((s) => spokeRoadPoint(sp, s), 76, sp.maxS, 36, 16), pal.trailEdge, 0.36);
      drawPolyWorld(buildRoadPoly((s) => spokeRoadPoint(sp, s), 76, sp.maxS, 36, 12.5), pal.trail, 0.96);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = pal.trail;
    ctx.lineWidth = Math.max(2, 12 * projG(0, 0));
    ctx.beginPath();
    for (let i = 0; i <= 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      projG(Math.cos(a) * 82, Math.sin(a) * 82);
      if (i) ctx.lineTo(PX, PY); else ctx.moveTo(PX, PY);
    }
    ctx.stroke();

    if (!isMacro) {
      visChunks.forEach((ch) => ch.stepping.forEach((st) => {
        const k = projG(st.x, st.y);
        ctx.fillStyle = fix.step;
        ctx.beginPath(); ctx.ellipse(PX, PY, 6.8 * k, 4.0 * k * sinP, 0, 0, 6.29); ctx.fill();
      }));
    }

    if (clipCoast) ctx.restore();

    if (appearRing) {
      appearRing.age += dt;
      if (appearRing.age >= 0.55) appearRing = null;
      else {
        const u = appearRing.age / 0.55;
        const k = projG(appearRing.x, appearRing.y);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.strokeStyle = pal.night ? `rgba(255,238,156,${(1 - u) * 0.75})` : `rgba(255,248,205,${(1 - u) * 0.85})`;
        ctx.lineWidth = 2.4 * (1 - u * 0.5);
        ctx.beginPath();
        ctx.ellipse(PX, PY, (12 + u * 26) * k, (12 + u * 26) * k * sinP * 0.52, 0, 0, 6.29);
        ctx.stroke();
      }
    }

    const drawables = [];
    const visTrees = [];
    const inBox = (s) => s.x > vb[0] && s.x < vb[2] && s.y > vb[1] && s.y < vb[3];
    visChunks.forEach((ch) => {
      ch.props.forEach((p) => {
        if (!inBox(p)) return;
        if (p.k === 'pav') {
          drawables.push({ k: 'pav_floor', p, sortY: p.y - 28 });
          drawables.push({ k: 'pav_roof', p, sortY: p.y + 28 });
        } else {
          drawables.push({ k: 'prop', p, sortY: p.y });
          if (TREE_KINDS.has(p.k)) visTrees.push(p);
        }
      });
      if (!isMacro) {
        ch.bunnies.forEach((b) => { if (inBox(b)) drawables.push({ k: 'bunny', b, sortY: b.y }); });
        ch.squirrels.forEach((s) => { if (inBox(s)) drawables.push({ k: 'squirrel', s, sortY: s.y }); });
        ch.crabs.forEach((cr) => { if (inBox(cr)) drawables.push({ k: 'crab', cr, sortY: cr.y }); });
        ch.fennecs.forEach((fn) => { if (inBox(fn)) drawables.push({ k: 'fennec', fn, sortY: fn.y }); });
      }
    });
    dropFruits.forEach((f) => drawables.push({ k: 'dropFruit', f, sortY: f.y }));
    if (!me.perched) drawables.push({ k: 'me', sortY: me.y });
    drawables.sort((a, b) => a.sortY - b.sortY);

    if (refreshed) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderSkyAndHorizon(t);
    }
    drawables.forEach((item) => {
      if (item.k === 'me') drawMeOnWorld(t);
      else if (item.k === 'pav_floor') drawPavilionFloor(item.p, t);
      else if (item.k === 'pav_roof') drawPavilionRoof(item.p);
      else if (item.k === 'bunny') drawBunny(item.b, t);
      else if (item.k === 'squirrel') drawSquirrel(item.s, t);
      else if (item.k === 'crab') drawCrab(item.cr, t);
      else if (item.k === 'fennec') drawFennec(item.fn, t);
      else if (item.k === 'dropFruit') {
        const k = proj3(item.f.x, item.f.y, terrainH(item.f.x, item.f.y) + item.f.z);
        ctx.setTransform(dpr * k, 0, 0, dpr * k, dpr * PX, dpr * PY);
        ctx.fillStyle = '#e85b51'; ctx.beginPath(); ctx.arc(0, -4.5, 4.5, 0, 6.29); ctx.fill();
        ctx.fillStyle = '#ffd9cf'; ctx.beginPath(); ctx.arc(-1.3, -5.7, 1.4, 0, 6.29); ctx.fill();
      } else drawProp(item.p, t);
    });

    // 绘制点击树木后飘落的树叶/樱花瓣/雪花
    if (fallingLeaves.length) {
      for (let i = fallingLeaves.length - 1; i >= 0; i--) {
        const lf = fallingLeaves[i];
        if (lf.z > 0) {
          lf.swayP += dt * 4.2;
          lf.x += (lf.vx + Math.sin(lf.swayP) * 26) * dt;
          lf.y += lf.vy * dt;
          lf.z = Math.max(0, lf.z + lf.vz * dt);
          lf.rot += lf.vrot * dt;
        } else {
          lf.groundWait += dt;
          if (lf.groundWait > 1.35) { fallingLeaves.splice(i, 1); continue; }
        }
        const k = proj3(lf.x, lf.y, terrainH(lf.x, lf.y) + lf.z);
        if (PX < -20 || PX > cam.W + 20 || PY < -20 || PY > cam.H + 20) continue;
        const fade = lf.z > 0 ? 0.94 : Math.max(0, 1 - lf.groundWait / 1.35);
        const ls = Math.max(0.65, k);
        ctx.setTransform(dpr * ls, 0, 0, dpr * ls, dpr * PX, dpr * PY);
        ctx.rotate(lf.rot);
        ctx.globalAlpha = fade;
        ctx.fillStyle = lf.col;
        if (lf.kind === 'snow') {
          ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, 6.29); ctx.fill();
        } else if (lf.kind === 'fan') {
          ctx.beginPath(); ctx.moveTo(0, 2.5); ctx.arc(0, 2.5, 4.5, -2.3, -0.84); ctx.closePath(); ctx.fill();
        } else {
          ctx.beginPath(); ctx.ellipse(0, 0, 3.8, 2.0, 0.25, 0, 6.29); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    if (!isMacro) {
      visChunks.forEach((ch) => ch.butterflies.forEach((bf) => {
        if (bf.cx > vb[0] && bf.cx < vb[2] && bf.cy > vb[1] && bf.cy < vb[3]) drawButterfly(bf, t);
      }));
      updateAndDrawTreeBirds(visTrees, t, dt);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i]; p.age += dt;
      if (p.age >= p.life) { puffs.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      const k = proj3(p.x, p.y, p.z), u = p.age / p.life;
      ctx.globalAlpha = 0.56 * (1 - u);
      ctx.fillStyle = p.col || (pal.night ? '#b8f598' : '#fff7c4');
      ctx.beginPath(); ctx.ellipse(PX, PY, (4 + u * 8) * k, (4 + u * 8) * k * sinP, 0, 0, 6.29); ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 当缩小俯瞰整个世界（zoom < 0.34）时，在六大地域上方浮现童话世界导览铭牌（点击区域即可直接飞入！）
    if (zoom < 0.36) {
      const labelAlpha = Math.min(0.95, (0.36 - zoom) / 0.14);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = labelAlpha;
      ctx.font = SCENIC_LABEL_FONT;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const drawWorldBadge = (wx, wy, text, highlight = false) => {
        projG(wx, wy);
        const tw = ctx.measureText(text).width + 16;
        ctx.fillStyle = highlight
          ? (pal.night ? 'rgba(237,183,73,.92)' : 'rgba(49,95,82,.92)')
          : (pal.night ? 'rgba(26,52,60,.86)' : 'rgba(255,253,246,.90)');
        ctx.beginPath(); ctx.roundRect(PX - tw * 0.5, PY - 11, tw, 22, 11); ctx.fill();
        ctx.fillStyle = highlight
          ? (pal.night ? '#1c3530' : '#fffefa')
          : (pal.night ? '#f4ecd8' : '#2f554a');
        ctx.fillText(text, PX, PY + 0.5);
      };
      if (refreshed) {
        for (const { name, x, y, width } of scenicLabels()) {
          const left = x - width / 2;
          ctx.fillStyle = pal.night ? '#385b52' : '#e1eed9';
          ctx.beginPath(); ctx.roundRect(left, y - 11, width, 22, 8); ctx.fill();
          ctx.fillStyle = pal.night ? '#d9edd1' : '#355c4b';
          ctx.fillText(name, x + 7, y + 0.5);
          ctx.strokeStyle = pal.night ? '#bbdbb9' : '#588577';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(left + 6, y + 3); ctx.lineTo(left + 10, y - 3); ctx.lineTo(left + 13, y + 1);
          ctx.lineTo(left + 16, y - 2); ctx.lineTo(left + 19, y + 3); ctx.closePath(); ctx.stroke();
        }
      } else SCENIC_ZONES.forEach((z) => drawWorldBadge(z.cx * 1.34, z.cy * 1.34, z.badge));
      drawWorldBadge(0, -195, '📍 ' + PLACES[placeIndex].name.split('·').pop().trim(), true);
      ctx.globalAlpha = 1;
    }

    if (!refreshed) renderSkyAndHorizon(t);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!pal.night && !isMacro) {
      const breathe = 0.74 + 0.26 * Math.sin(t * 0.0011);
      const sunAlpha = pal.sun * breathe;
      [[-0.05, 0.16, 0.92, 0.62, 1], [0.22, 0.33, 1.18, 0.96, 0.7]].forEach(([a, b, c, d, w]) => {
        const lg = ctx.createLinearGradient(0, 0, cam.W * 0.9, cam.H * 0.85);
        lg.addColorStop(0, `rgba(255,249,206,${(sunAlpha * w).toFixed(3)})`);
        lg.addColorStop(1, 'rgba(255,249,206,0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.moveTo(a * cam.W, 0); ctx.lineTo(b * cam.W, 0);
        ctx.lineTo(c * cam.W, cam.H); ctx.lineTo(d * cam.W, cam.H);
        ctx.closePath(); ctx.fill();
      });
    }
    if (!isMacro) updateAndRenderWisps(visTrees, t, dt);

    // 高空云端飞翔云海 + 跳跃/飞翔金色圆角星星飘落粒子（云端穿梭纵深感！）
    if (me.flyMix > 0.03) {
      drawFlightClouds(t, false);
      drawMeOnWorld(t, true);
      drawFlightClouds(t, true);
    }
    if (flightStars.length > 0) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (let i = 0; i < flightStars.length; i++) {
        const st = flightStars[i];
        const k = proj3(st.x, st.y, st.z);
        const u = st.age / st.life;
        if (st.isFoot) {
          const twinkle = 0.55 + 0.45 * Math.sin(t * 0.022 + st.rot * 4);
          const alpha = Math.max(0, (1 - u) * 0.88 * twinkle);
          const rad = Math.max(1.3, st.sz * Math.max(0.6, k));
          const fg = ctx.createRadialGradient(PX, PY, 0, PX, PY, rad * 2.5);
          fg.addColorStop(0, `rgba(255,248,205,${(alpha * 0.72).toFixed(3)})`);
          fg.addColorStop(1, 'rgba(255,248,205,0)');
          ctx.fillStyle = fg;
          ctx.beginPath(); ctx.arc(PX, PY, rad * 2.5, 0, 6.29); ctx.fill();
          drawCuteStarCanvas(ctx, PX, PY, rad, st.rot, st.col, alpha, st.pts || 4);
        } else {
          const twinkle = 0.48 + 0.52 * Math.sin(t * 0.02 + st.rot * 3.5);
          const alpha = Math.max(0, (1 - u * u) * twinkle);
          const rad = Math.max(1.5, st.sz * Math.max(0.68, k));
          drawCuteStarCanvas(ctx, PX, PY, rad, st.rot, st.col, alpha, st.pts || 4);
        }
      }
      ctx.globalAlpha = 1;
    }

    frameMs += performance.now() - t0;
    frameN += 1;
    if (frameN >= 20) { lastStats = { ms: frameMs / frameN, sprites: drawables.length }; frameMs = 0; frameN = 0; }
  }

  function drawMeOnWorld(t, skyPass = false) {
    if (me.flyMix > 0.03 && !skyPass) return;
    const gz = Math.hypot(me.x, me.y) > WORLD_RADIUS ? -20 : terrainH(me.x, me.y);
    const k0 = proj3(me.x, me.y, gz);
    const shadowX = PX, shadowY = PY;
    proj3(me.x, me.y, gz + me.z);
    const sx = PX, sy = PY;
    // 平时按世界比例；冲上云端俯瞰全岛时保持小人清晰可爱，不缩成黑点！
    const worldCharH = Math.max(20, IP_WORLD_HEIGHT * k0);
    const charH = me.flyMix > 0.03 ? worldCharH * (1 - me.flyMix) + Math.max(worldCharH, 58) * me.flyMix : worldCharH;
    const mix = ipVariant === 'draft' && !me.flying ? me.sleepMix : 0;
    const visibleH = charH * (ipVariant === 'draft' ? spriteScale(me.kind, false) * (1 - mix) + spriteScale(me.kind, true) * mix : 1);
    me.screen = { x: sx, y: sy, h: visibleH };
    if (sx < -80 || sx > cam.W + 80 || sy < -60 || sy > cam.H + 100) return;
    const zf = Math.min(1, me.z / 180);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (pal.night) {
      const ng = ctx.createRadialGradient(shadowX, shadowY, 2, shadowX, shadowY, 44 * k0);
      ng.addColorStop(0, 'rgba(255,222,148,.22)'); ng.addColorStop(1, 'rgba(255,222,148,0)');
      ctx.fillStyle = ng; ctx.beginPath(); ctx.ellipse(shadowX, shadowY, 44 * k0, 44 * k0 * sinP, 0, 0, 6.29); ctx.fill();
    }
    ctx.globalAlpha = 0.20 * (1 - zf * 0.65);
    ctx.fillStyle = fix.shadow;
    ctx.beginPath(); ctx.ellipse(shadowX, shadowY, (15 + mix * 5) * k0 * (1 - zf * 0.35), 15 * k0 * sinP * 0.42 * (1 - zf * 0.35), 0, 0, 6.29); ctx.fill();
    ctx.globalAlpha = 1;

    // 飞翔时脚下托着一朵温柔发光小云朵，飞行手感超治愈！
    if (me.flyMix > 0.08) {
      ctx.save();
      ctx.globalAlpha = 0.42 * me.flyMix;
      const fg = ctx.createRadialGradient(sx, sy + 2, 2, sx, sy + 2, 34);
      fg.addColorStop(0, 'rgba(255,251,232,.95)');
      fg.addColorStop(1, 'rgba(255,251,232,0)');
      ctx.fillStyle = fg;
      ctx.beginPath(); ctx.ellipse(sx, sy + 2, 34, 15, 0, 0, 6.29); ctx.fill();
      ctx.restore();
    }

    ctx.setTransform(dpr, 0, 0, dpr, dpr * sx, dpr * (sy + 2));
    if (me.flyMix > 0.03) ctx.rotate(me.flyRoll);
    const airborne = !fly && !me.perched && (me.z > 3 || me.flying);
    const night = pal.night;
    const stillMotion = reducedMotion.matches ? 0 : t;
    if (mix < 1) {
      ctx.globalAlpha = 1 - mix;
      const idleBlink = !reducedMotion.matches && (t % 3600) > 3430 ? 'blink' : 'front';
      const expression = me.heart > 0.12 ? 'smile' : (reducedMotion.matches || me.frontWalkMs <= 0 ? idleBlink : faceOnWalk(me.frontWalkMs));
      me.visual = drawCharacterSprite(ctx, me.kind, { ...me, airborne, night, expression }, stillMotion, charH);
    }
    if (mix > 0) {
      ctx.globalAlpha = mix;
      me.visual = drawCharacterSprite(ctx, me.kind, { rest: true, night }, stillMotion, charH);
    }
    ctx.globalAlpha = 1;

    if (me.heart > 0) {
      const hy = -charH - 10 - (1 - me.heart) * 14;
      ctx.globalAlpha = Math.min(1, me.heart * 2);
      ctx.fillStyle = '#f28277';
      ctx.beginPath();
      ctx.moveTo(0, hy + 4); ctx.bezierCurveTo(-7, hy - 2, -4, hy - 9, 0, hy - 4);
      ctx.bezierCurveTo(4, hy - 9, 7, hy - 2, 0, hy + 4); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  /* ───────────────────────── 11. 搭子点位 + 灵敏互动 ───────────────────────── */
  const defaultFilter = () => ({ q: '', sort: 'relevance', dist: '不限', mode: '', types: [], school: 'any', ident: '' });
  let filter = defaultFilter();
  let visibleMates = [];
  let nearMateId = null, selfBubbleOpen = false, nearbyAction = null;
  // The two viewpoints share only this in-memory demo inbox. No transport or device state.
  let viewingAs = 'home', counterpart = 'm2', demoDay = 0, greetSeq = 0;
  let incomingGreet = null, incomingTimer = 0, inbox = [];
  let hiView = null, hiTarget = null, hiReplyId = null;
  const HI_MS = 5000;
  const hiLayer = $r('.t2-hi-layer'), hiPanel = $r('.t2-hi-panel'), hiToast = $r('.t2-incoming');
  const profileFor = id => MATES.find(m => m.id === id) || ALL_MATES.find(m => m.id === id) || (id === 'home' ? HOME_MATE : null);
  const todayReceived = () => inbox.filter(hi => hi.day === demoDay && hi.to === viewingAs).slice().reverse();
  const hiButtons = (key) => `<div class="t2-hi-phrases" aria-label="选择招呼语">${TALK.map(text => `<button type="button" data-${key}="${text}">${text}</button>`).join('')}</div>`;

  function syncHiCount() {
    const n = new Set(todayReceived().map(hi => hi.from)).size;
    $r('.t2-stash-row span').textContent = `今天 ${n} 人向你打招呼`;
    studio?.querySelectorAll('[data-t2-as]').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.t2As === 'me') === (viewingAs === 'home'))));
    const tag = studio?.querySelector('[data-t2-as="other"]');
    if (tag) tag.textContent = `对方视角 · ${profileFor(counterpart)?.nick || '搭子'}`;
  }

  function hideIncoming() {
    clearTimeout(incomingTimer);
    incomingGreet = null; hiToast.hidden = true;
  }

  function showIncoming(hi) {
    const sender = profileFor(hi.from);
    if (!refreshed || !sender || hi.to !== viewingAs || hi.day !== demoDay) return;
    hideIncoming();
    hi.seen = true; incomingGreet = hi;
    hiToast.innerHTML = `<img alt="" src="${sender.av}"><span>${sender.nick} 在跟你说「<b>${hi.msg}</b>」</span><b aria-hidden="true">›</b>`;
    hiToast.hidden = false;
    incomingTimer = setTimeout(hideIncoming, HI_MS);
  }

  function rememberGreeting(from, to, msg, announce = true) {
    if (from === to || !TALK.includes(msg) || !profileFor(from) || !profileFor(to)) return;
    const hi = { id: ++greetSeq, from, to, msg, day: demoDay, seen: false, reply: null };
    inbox.push(hi);
    syncHiCount();
    if (announce && to === viewingAs && listEl.hidden && fullEl.hidden && hiLayer.hidden && pickerEl.hidden && phone.dataset.currentPage === 'map') showIncoming(hi);
    return hi;
  }

  function switchHiView(id) {
    if (!profileFor(id)) return;
    hideIncoming(); closeHi();
    toastEl.hidden = true; clearTimeout(toastTimer); me.heart = 0;
    fullEl.hidden = true; setView('map');
    viewingAs = id;
    syncHiCount();
    const latest = todayReceived().find(hi => !hi.seen);
    if (latest) showIncoming(latest);
  }

  function paintHi() {
    const detail = hiView === 'inbox';
    const mate = !detail && profileFor(hiTarget);
    if (!detail && !mate) return;
    const user = m => `<div class="t2-hi-user"><img class="t2-hi-avatar" alt="" src="${m.av}"><b>${m.nick}</b></div>`;
    const rows = todayReceived().map(hi => {
      const sender = profileFor(hi.from);
      if (!sender) return '';
      return `<article class="t2-hi-entry" data-hi-row="${hi.id}">${user(sender)}<p>「${hi.msg}」</p>
        <div class="t2-hi-acts"><button type="button" class="t2-hi-action" data-hi-post="${hi.from}">看搭子贴</button>${hi.reply ? `<span class="t2-hi-note">已回「${hi.reply}」</span>` : `<button type="button" class="t2-hi-action" data-hi-reply="${hi.id}">回复</button>`}</div>
        ${hiReplyId === hi.id && !hi.reply ? hiButtons('hi-answer') : ''}</article>`;
    }).join('');
    hiPanel.innerHTML = `<div class="t2-hi-head"><b>${detail ? '今日招呼' : '打个招呼'}</b><button type="button" class="t2-hi-close">${detail ? '返回' : '取消'}</button></div>${detail ? rows || '<p class="t2-hi-note">今天还没有收到招呼。</p>' : user(mate) + hiButtons('hi-send')}`;
    hiLayer.hidden = false;
  }

  function closeHi(back = false) {
    if (back && hiView === 'inbox') {
      menuEl.hidden = false;
      $r('.t2-more-btn').setAttribute('aria-expanded', 'true');
    }
    hiLayer.hidden = true; hiView = null; hiTarget = null; hiReplyId = null;
  }

  function openGreeting(id) {
    const target = profileFor(id);
    if (!target || id === viewingAs) return;
    closePopups(); dwrap.hidden = true; hideIncoming();
    if (!refreshed) {
      fullEl.innerHTML = `<div class="t2-fhead"><button type="button" class="t2-fback" aria-label="返回地图">←</button><b>${target.nick}</b></div><p class="t2-hi-note">现状示意 · 打招呼打开私聊</p><p style="margin-top:auto" class="t2-hi-old-draft">你好！在森林地图上看到你的搭子帖，来打个招呼 👋</p>`;
      fullEl.hidden = false;
      fullEl.querySelector('.t2-fback').onclick = () => { fullEl.hidden = true; };
      return;
    }
    hiView = 'send'; hiTarget = id; paintHi();
  }

  hiToast.onclick = () => {
    const from = incomingGreet?.from;
    hideIncoming();
    if (from) openFullDetail(from, 'map');
  };
  hiLayer.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.matches('.t2-hi-close,.t2-hi-dismiss')) closeHi(b.matches('.t2-hi-close'));
    else if (b.dataset.hiSend) {
      const target = hiTarget;
      if (!rememberGreeting(viewingAs, target, b.dataset.hiSend)) return;
      if (viewingAs === 'home') { counterpart = target; syncHiCount(); }
      closeHi(); me.heart = 1; toast(`已向 ${profileFor(target).nick} 说「${b.dataset.hiSend}」`);
    } else if (b.dataset.hiPost) {
      closeHi(); openFullDetail(b.dataset.hiPost, 'inbox');
    } else if (b.dataset.hiReply) {
      const id = Number(b.dataset.hiReply);
      hiReplyId = hiReplyId === id ? null : id;
      paintHi();
    } else if (b.dataset.hiAnswer) {
      const hi = todayReceived().find(row => row.id === hiReplyId);
      if (!hi || !rememberGreeting(viewingAs, hi.from, b.dataset.hiAnswer)) return;
      hi.reply = b.dataset.hiAnswer; hiReplyId = null; paintHi();
    }
  });

  function passesFilter(m, f) {
    if (f.q) {
      const q = f.q.trim().toLowerCase();
      if (!`${m.title} ${m.shortType} ${m.type} ${m.detail} ${m.school} ${m.nick}`.toLowerCase().includes(q)) return false;
    }
    if (f.types.length && !f.types.includes(m.type)) return false;
    if (f.dist !== '不限' && m.km > parseFloat(f.dist)) return false;
    if (f.mode && m.mode !== f.mode) return false;
    if (f.school !== 'any' && (f.school === 'same') !== m.same) return false;
    if (f.ident && m.ident !== f.ident) return false;
    return true;
  }
  const sortMates = (arr, f) => arr.slice().sort((a, b) => f.sort === 'distance' ? a.km - b.km : f.sort === 'time' ? a.order - b.order : b.match - a.match);
  const activeFilterCount = (f) => (f.dist !== '不限') + !!f.mode + !!f.types.length + (f.school !== 'any') + !!f.ident;

  function updatePlaceLabel() {
    const name = PLACES[placeIndex].name, compact = name.replace(/\s*·\s*/g, '');
    $r('.t2-loc-name').textContent = refreshed && /[^\x00-\x7f]/.test(compact) ? Array.from(compact).slice(0, 6).join('') : refreshed ? compact : name;
    const count = visibleMates.length;
    $r('.t2-loc').setAttribute('aria-label', `切换找搭子的地点：${name}，附近 ${count} 位搭子`);
    $r('.t2-loc').title = name;
    $r('.t2-loc-cnt').textContent = refreshed ? `附近 ${count} 位搭子` : `· ${count}人`;
  }

  function applyFilterLive() {
    visibleMates = sortMates(MATES.filter((m) => passesFilter(m, filter)), filter);
    updatePlaceLabel();
    const cnt = activeFilterCount(filter);
    $r('.t2-dot').hidden = !cnt;
    $r('.t2-menu-fstat').textContent = cnt ? `已选 ${cnt} 项 ▸` : '全部不限 ▸';
    const sf = $r('.t2-sfilter');
    sf.setAttribute('aria-pressed', String(!!cnt));
    sf.querySelector('.t2-fdot').hidden = !cnt;
    $r('.t2-done').textContent = `收起（共 ${visibleMates.length} 个搭子）`;
    if (!$r('.t2-list').hidden) renderList();
  }

  function actionForProp(p) {
    if (p.k === 'mush' && !p.picked) return { kind: 'mush', prop: p, x: p.x, y: p.y, z: 24, radius: 98, label: '🍄 采红伞菇' };
    if (p.k === 'flower' && !p.picked) return { kind: 'flower', prop: p, x: p.x, y: p.y, z: 26, radius: 98, label: '🌼 摘小花' };
    if (p.k === 'shell' && !p.picked) return { kind: 'shell', prop: p, x: p.x, y: p.y, z: 20, radius: 96, label: '🐚 拾海螺贝壳' };
    if (p.k === 'snowman') return { kind: 'snowman', prop: p, x: p.x, y: p.y, z: 48, radius: 105, label: '⛄ 拍拍小雪人' };
    if (p.k === 'fruit' && p.fruits > 0) return { kind: 'fruit', prop: p, x: p.x, y: p.y, z: 62, radius: 124, label: '🍎 摘红苹果' };
    if (p.k === 'climb') return { kind: 'climb', prop: p, x: p.x, y: p.y, z: 68, radius: 122, label: '🌳 爬上大树看风景' };
    if (p.k === 'pav') return { kind: 'pav', prop: p, x: p.x, y: p.y, z: 96, radius: 118, label: me.sitting ? '✨ 走出茶亭继续逛' : '🍵 进茶亭品茶歇脚' };
    return null;
  }

  // Virtual scene units, unrelated to the real GPS distance shown on the card.
  const ENCOUNTER_FULL = 420, ENCOUNTER_HIDE = 660, LOCAL_GROUP_RADIUS = 150, SAME_SPOT_RADIUS = 16;
  let dropListIds = null, lastPinState = null, pinBlockers = [];
  let compactPins = false, dropSheetIds = null, focusedMateId = null;
  const pinScaleFor = (zoom) => {
    const delta = Math.min(0, zoom - DEFAULT_ZOOM());
    return Math.max(0.8, Math.min(1, Math.pow(2, 0.4 * delta)));
  };
  const overlaps = (a, b, gap = 5) => a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;
  const nearBox = (x, y, w, h) => ({ x: x - w / 2, y: y - h - 4, w, h });
  const dropIcon = '<svg viewBox="0 0 40 50" aria-hidden="true"><path fill="var(--primary)" stroke="var(--surface)" stroke-width="2.6" d="M20 2C10.5 2 3 9.6 3 19.2c0 10.4 10.6 21.8 17 30.8 6.4-9 17-20.4 17-30.8C37 9.6 29.5 2 20 2Z"/></svg>';

  function layoutWalkMates(projected, top, bottom, scale = 1) {
    const h = (narrowPins(cam.W) ? PIN_H_NARROW : PIN_H) * scale;
    const w = PIN_W * scale;
    const markers = [], eligible = [];
    let cardCount = 0;
    const fits = b => b.x >= 8 && b.x + b.w <= cam.W - 8 && b.y >= top && b.y + b.h <= bottom && !toolBoxes.some(t => overlaps(t,b,8));
    const dropletAt = p => nearBox(p.sx, p.sy, 34, 42);
    for (const p of projected) {
      const card = nearBox(p.sx, p.sy, w, h);
      const drop = dropletAt(p);
      if (!fits(drop)) continue;
      const fitsCard = fits(card) && cardCount < 12;
      const footprint = fitsCard ? card : drop;
      const collisions = markers.filter(item => overlaps(item.box, footprint, 3));
      if (!collisions.length) {
        if (fitsCard) cardCount++;
        markers.push({ p, box:footprint, ids:fitsCard ? null : [p.m.id], scale: fitsCard ? scale : 1 });
      } else {
        // Screen perspective can make unrelated locations overlap. Only group actual neighbors.
        const distanceTo = item => Math.hypot(item.p.m.x - p.m.x, item.p.m.y - p.m.y);
        const local = collisions.filter(item => distanceTo(item) <= LOCAL_GROUP_RADIUS)
          .sort((a, b) => distanceTo(a) - distanceTo(b))[0];
        if (local) {
          if (!local.ids) {
            local.ids = [local.p.m.id];
            local.box = dropletAt(local.p);
            local.scale = 1;
            cardCount--;
          }
          local.ids.push(p.m.id);
          local.alpha = Math.max(local.alpha ?? local.p.alpha, p.alpha);
        } else if (!markers.some(item => overlaps(item.box, drop, 3))) {
          markers.push({ p, box:drop, ids:[p.m.id], scale: 1 });
        } else continue;
      }
      eligible.push(p.m.id);
    }
    return { cards:markers.filter(item => !item.ids), drops:markers.filter(item => item.ids), eligible };
  }

  function layoutOverviewMates(projected, top, bottom) {
    const w = 25, h = 25;
    const groups = [];
    for (const p of projected) {
      const same = groups.find(g => Math.hypot(g.p.m.x - p.m.x, g.p.m.y - p.m.y) <= SAME_SPOT_RADIUS);
      if (same) {
        same.ids.push(p.m.id);
        same.alpha = Math.max(same.alpha ?? same.p.alpha, p.alpha);
      } else {
        groups.push({ p, ids: [p.m.id], alpha: p.alpha });
      }
    }
    const hasDrops = projected.length > 12 || groups.some(g => g.ids.length > 1);
    const cardBottom = hasDrops ? bottom - 46 : bottom;
    const grid = [];
    const cols = Math.max(1, Math.floor((cam.W - 16 + 6) / (w + 6)));
    const rows = Math.floor((cardBottom - top + 6) / (h + 6));
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) grid.push({ x: (cam.W - (cols * w + (cols - 1) * 6)) / 2 + col * (w + 6), y: top + row * (h + 6), w, h });
    }
    function closest(choices, p, used, limit) {
      let best, cost = Infinity;
      for (const b of choices) {
        if (b.x < 8 || b.x + b.w > cam.W - 8 || b.y < top || b.y + b.h > limit || used.some(r => overlaps(r, b))) continue;
        const d = (b.x + b.w / 2 - p.sx) ** 2 + (b.y + b.h + 4 - p.sy) ** 2;
        if (d < cost) { cost = d; best = b; }
      }
      return best;
    }
    const used = [...toolBoxes], cards = [], drops = [], dropSlots = [];
    for (let x = 8; x + 34 <= cam.W - 8; x += 41) dropSlots.push({ x, y: bottom - 42, w: 34, h: 42 });
    for (const g of groups) {
      const p = g.p;
      if (g.ids.length > 1) {
        const b = nearBox(p.sx, p.sy, 34, 42);
        const options = [b, { ...b, x: b.x - 40 }, { ...b, x: b.x + 40 }, ...dropSlots];
        const box = closest(options, p, used, bottom);
        if (!box) continue;
        used.push(box);
        drops.push({ p, box, ids: g.ids, alpha: g.alpha });
        continue;
      }
      const b = nearBox(p.sx, p.sy, w, h);
      const options = [b, { ...b, x: b.x - w - 6 }, { ...b, x: b.x + w + 6 }, { ...b, y: b.y - h - 6 }, { ...b, y: p.sy + 7 }, ...grid];
      const box = closest(options, p, used, cardBottom);
      if (box) { used.push(box); cards.push({ p, box, alpha: g.alpha }); continue; }
      const slot = dropSlots.find(s => !used.some(r => overlaps(r, s)));
      if (slot) { used.push(slot); drops.push({ p, box: slot, ids: g.ids, alpha: g.alpha }); }
    }
    return { cards, drops, eligible: projected.map(p => p.m.id) };
  }

  function renderRefreshedPins(compact, minPinY, badgeAvoid, pinScale = 1) {
    const top = 100, bottom = layout.pinBottom || cam.H - 150, candidates = [];
    for (const m of visibleMates) {
      const walkDistance = compact ? 0 : Math.hypot(m.x - me.x, m.y - me.y);
      if (!compact && walkDistance >= ENCOUNTER_HIDE) continue;
      const fade = Math.max(0, (walkDistance - ENCOUNTER_FULL) / (ENCOUNTER_HIDE - ENCOUNTER_FULL));
      const alpha = 1 - fade * fade * (3 - 2 * fade);
      // Cull the raw projection before layout: off-screen posts don't become edge indicators.
      if (cam.D - (m.y - cam.ty) * cosP - (terrainH(m.x, m.y) - cam.tz) * sinP < 50) continue;
      projG(m.x, m.y);
      const sx = PX, rawY = PY;
      if (sx <= 0 || sx >= cam.W || rawY < Math.max(top, minPinY) || rawY >= cam.H) continue;
      let sy = rawY;
      if (compact) for (const b of badgeAvoid) if (Math.abs(sx - b.x) < b.rx && Math.abs(sy - b.y) < b.ry) sy = b.y + b.ry + 13;
      candidates.push({ m, sx, sy, alpha });
    }
    candidates.sort((a, b) => b.m.match - a.m.match || a.m.order - b.m.order || a.m.id.localeCompare(b.m.id));
    const { cards, drops, eligible } = compact ? layoutOverviewMates(candidates, top, bottom) : layoutWalkMates(candidates, top, bottom, pinScale);
    lastPinState = { eligible, cards: cards.map(c => c.p.m.id), drops: drops.map(d => d.ids.slice()) };
    pinBlockers = [...cards, ...drops].map(item => item.box);
    const current = new Map([...pinsEl.children].map(el => [el.dataset.pkey, el]));
    const px = n => Number(n.toFixed(1));
    function pin(key, cls, item) {
      const { box, p } = item;
      const el = current.get(key) || document.createElement('button');
      if (!el.parentNode) { el.type = 'button'; el.className = cls; el.dataset.pkey = key; pinsEl.append(el); }
      el.dataset.anchor = p.m.id;
      const k = item.scale || 1;
      const ox = k < 1 ? (PIN_W / 2) * (1 - k) : 0;
      const oy = k < 1 ? (narrowPins(cam.W) ? PIN_H_NARROW : PIN_H) * (1 - k) : 0;
      el.style.transform = `translate(${px(box.x - ox)}px,${px(box.y - oy)}px)${k < 1 ? ` scale(${k.toFixed(3)})` : ''}`;
      el.style.opacity = String(item.alpha ?? p.alpha);
      current.delete(key);
      return el;
    }
    for (const item of cards) {
      const { m } = item.p, isSelf = m.id === viewingAs;
      const el = pin(`new-pin-${m.id}`, 't2-pin', item);
      el.classList.toggle('t2-pin-card', !compact);
      el.dataset.id = m.id;
      el.dataset.compact = String(compact);
      const sig = `${compact}|${m.km}|${m.when}|${m.cur}/${m.max}|${isSelf}`;
      if (el.dataset.copy !== sig) {
        el.dataset.copy = sig;
        el.innerHTML = `<span class="t2-av-wrap"><img class="t2-av-img" alt="" src="${m.av}">${isSelf ? '<i class="t2-pin-mine">我</i>' : m.real ? '<i class="t2-real">✓</i>' : ''}</span>${compact ? '' : `<span class="t2-copy"><b><span class="t2-pin-title">${m.shortType}</span><span class="t2-pin-distance">· ${fmtKm(m.km)}</span></b><span class="t2-pin-meta"><span>${m.when}</span><span class="t2-pin-count">${m.cur}/${m.max}</span></span></span>`}`;
        el.setAttribute('aria-label', `${m.nick}的搭子贴：${m.shortType}，距离${fmtKm(m.km)}，${m.when}，${m.cur}/${m.max}人`);
        el.onclick = e => { e.stopPropagation(); if (compact) focusMateFromOverview(m.id); else openMapCard(m.id); };
      }
      el.classList.toggle('t2-pin-focus', m.id === focusedMateId);
    }
    for (const item of drops) {
      const { ids } = item;
      const key = `new-drop-${ids.join('-')}`;
      const el = pin(key, 't2-drop', item);
      if (!el.firstChild) {
        el.setAttribute('aria-label', `查看这里的 ${ids.length} 条搭子贴`);
        el.innerHTML = dropIcon + `<span>${ids.length}</span>`;
        el.onclick = e => { e.stopPropagation(); openDropSheet(ids); };
      }
      el.classList.toggle('t2-drop-on', (!!dropSheetIds && dropSheetIds.join(',') === ids.join(',')) || (!!focusedMateId && ids.includes(focusedMateId)));
    }
    for (const el of current.values()) el.remove();
  }

  function updatePinsAndBubbles() {
    const zoom = zoomOf();
    compactPins = compactPins ? zoom <= 0.42 : zoom < 0.30;
    const compact = compactPins;
    const pinScale = compact ? 1 : pinScaleFor(zoom);
    const minPinY = compact ? 92 : Math.max(108, (45 - cam.effDeg) * (cam.H * 0.0145) + 46);
    const badgeAvoid = [];
    if (compact) {
      SCENIC_ZONES.forEach((z) => { projG(z.cx * 1.34, z.cy * 1.34); badgeAvoid.push({ x: PX, y: PY, rx: 56, ry: 20 }); });
      projG(0, -195); badgeAvoid.push({ x: PX, y: PY, rx: 48, ry: 20 });
    }
    if (refreshed) renderRefreshedPins(compact, minPinY, badgeAvoid, pinScale);
    else renderPreviousPins(compact, minPinY, badgeAvoid);
    updateNearbyBubbles(compact);
  }

  function renderPreviousPins(compact, minPinY, badgeAvoid) {
    const projected = [];
    visibleMates.forEach((m, rank) => {
      const k = projG(m.x, m.y);
      let sx = PX, sy = PY;
      // Simulate the reported stuck avatar in the comparison only.
      if (m.id === 'home' && !compact && (sx < 16 || sx > cam.W - 16 || sy < minPinY || sy > cam.H - 80)) {
        sx = cam.W - 22; sy = cam.H * 0.53;
      } else if (sx < 16 || sx > cam.W - 16 || sy < minPinY || sy > cam.H - 80) return;
      if (compact) {
        badgeAvoid.forEach((b) => {
          if (Math.abs(sx - b.x) < b.rx && Math.abs(sy - b.y) < b.ry) {
            sy = sy >= b.y ? b.y + b.ry : b.y - b.ry;
          }
        });
      }
      projected.push({ m, sx, sy, k, rank });
    });
    const clusterDist = compact ? 22 : 52;
    const singles = [], clusters = [];
    projected.forEach((item) => {
      const hit = singles.find((s) => Math.hypot(s.sx - item.sx, s.sy - item.sy) < clusterDist);
      if (hit && !compact && item.rank >= 6) {
        let cl = clusters.find((c) => c.anchor === hit);
        if (!cl) { cl = { anchor: hit, items: [hit.m] }; clusters.push(cl); singles.splice(singles.indexOf(hit), 1); }
        cl.items.push(item.m);
      } else {
        const hitCl = clusters.find((c) => Math.hypot(c.anchor.sx - item.sx, c.anchor.sy - item.sy) < clusterDist);
        if (hitCl) hitCl.items.push(item.m); else singles.push(item);
      }
    });

    const wantKeys = new Set();
    singles.forEach(({ m, sx, sy, k }) => {
      const key = 'pin-' + m.id;
      wantKeys.add(key);
      let el = pinsEl.querySelector(`[data-pkey="${key}"]`);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 't2-pin';
        el.dataset.pkey = key;
        el.dataset.id = m.id;
        el.dataset.soon = String(!!m.soon);
        el.setAttribute('aria-label', `${m.shortType}搭子，${m.when}，${m.cur}/${m.max}人`);
        el.innerHTML = `<span class="t2-av-wrap"><img class="t2-av-img" alt="" src="${m.av}">${m.real ? '<i class="t2-real">✓</i>' : ''}</span><span class="t2-copy"><b>${m.shortType} · ${fmtKm(m.km)}</b><span><strong>${m.when}</strong> · ${m.cur}/${m.max}</span></span>`;
        el.addEventListener('click', (e) => { e.stopPropagation(); openMapCard(m.id); });
        pinsEl.append(el);
      }
      el.dataset.compact = String(compact);
      if (m.id === 'home') el.dataset.compact = 'true';
      // 距离/时间/人数随切换左上角定位锚点实时同步刷新
      const copyEl = el.querySelector('.t2-copy');
      if (copyEl && !compact) {
        const wantCopy = `<b>${m.shortType} · ${fmtKm(m.km)}</b><span><strong>${m.when}</strong> · ${m.cur}/${m.max}</span>`;
        if (copyEl._last !== wantCopy) { copyEl.innerHTML = wantCopy; copyEl._last = wantCopy; }
      }
      const sc = compact ? 0.92 : Math.max(0.84, Math.min(1.06, k * 0.92));
      const bob = compact ? 0 : Math.sin(performance.now() * 0.002 + m.km * 7) * 2;
      el.style.transform = `translate(${sx.toFixed(1)}px,${(sy - (compact ? 0 : 4) + bob).toFixed(1)}px) translate(-50%,${compact ? '-50%' : '-100%'}) scale(${sc.toFixed(3)})`;
      el.style.zIndex = String(Math.round(sy));
      el.classList.toggle('near', !compact && m.id === nearMateId);
    });

    clusters.forEach((cl) => {
      const ids = cl.items.map((x) => x.id).sort().join(',');
      const key = 'drop-' + ids;
      wantKeys.add(key);
      let el = pinsEl.querySelector(`[data-pkey="${key}"]`);
      if (!el) {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 't2-drop';
        el.dataset.pkey = key;
        el.setAttribute('aria-label', `${cl.items.length}个搭子聚合点，点击查看列表`);
        el.innerHTML = `<svg viewBox="0 0 40 50"><path fill="var(--primary)" stroke="var(--surface)" stroke-width="2.6" d="M20 2C10.5 2 3 9.6 3 19.2c0 10.4 10.6 21.8 17 30.8 6.4-9 17-20.4 17-30.8C37 9.6 29.5 2 20 2Z"/></svg><span>${cl.items.length}</span>`;
        el.addEventListener('click', (e) => { e.stopPropagation(); openDropSheet(cl.items.map((x) => x.id)); });
        pinsEl.append(el);
      }
      el.style.transform = `translate(${cl.anchor.sx.toFixed(1)}px,${cl.anchor.sy.toFixed(1)}px) translate(-50%,-100%)`;
    });

    [...pinsEl.children].forEach((ch) => { if (!wantKeys.has(ch.dataset.pkey)) ch.remove(); });
    lastPinState = null; pinBlockers = [];
  }

  function updateNearbyBubbles(compact) {

    if (compact || (hasTools() && fly)) {
      nearMateId = null; nearbyAction = null;
      syncFloatingBubbles();
      return;
    }

    let bestM = null, bestMD = 88;
    visibleMates.forEach((m) => { if (m.id === viewingAs) return; const d = Math.hypot(m.x - me.x, m.y - me.y); if (d < bestMD) { bestMD = d; bestM = m; } });
    const nextNear = bestM ? bestM.id : null;
    if (nextNear && nextNear !== nearMateId && me.z === 0 && !me.perched) me.vz = 105;
    nearMateId = nextNear;

    nearbyAction = null;
    if (me.perched) {
      nearbyAction = { kind: 'unclimb', prop: me.perched, x: me.perched.x, y: me.perched.y, z: 78, label: '🌿 跳下树梢' };
    } else {
      let bestScore = 1;
      const cx0 = Math.floor(me.x / CH), cy0 = Math.floor(me.y / CH);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        getChunk(cx0 + dx, cy0 + dy).props.forEach((p) => {
          const act = actionForProp(p);
          if (!act) return;
          const anchorY = (p.k === 'fruit' || p.k === 'climb') ? p.y + 10 : p.y;
          const ratio = Math.hypot(p.x - me.x, anchorY - me.y) / act.radius;
          if (ratio < bestScore) { bestScore = ratio; nearbyAction = act; }
        });
      }
    }
    syncFloatingBubbles();
  }

  let floatSig = '';
  function syncFloatingBubbles() {
    const items = [], used = [...pinBlockers, ...toolBoxes];
    const char = me.screen;
    if (char) {
      const half = Math.max(26, char.h * 0.48);
      used.push({ x: char.x - half, y: char.y - char.h, w: half * 2, h: char.h });
    }
    function add(item, w, h) {
      if (!refreshed) { items.push(item); return; }
      const options = [[0,0],[0,-36],[0,38],[-64,0],[64,0],[-64,-36],[64,-36],[0,-76],[0,74]]
        .map(([dx, dy]) => [item.x + dx, item.y + dy]);
      if (char) options.push([char.x, char.y + h + 18], [char.x, char.y - char.h - 18], [char.x - 96, char.y], [char.x + 96, char.y]);
      function trySpot(left, y) {
        const x = Math.max(w / 2 + 8, Math.min(cam.W - w / 2 - 8, left));
        const box = { x: x - w / 2, y: y - h, w, h };
        if (box.y < 101 || y > layout.pinBottom || used.some(b => overlaps(b, box))) return false;
        items.push({ ...item, x, y }); used.push(box); return true;
      }
      if (options.some(([x,y]) => trySpot(x,y))) return;
      // Taller avatar/label pins can block every fixed offset; try gaps alongside their edges.
      const gaps = used.flatMap(b => [b.y - 6, b.y + b.h + h + 6])
        .filter(y => Math.abs(y - item.y) <= 165).sort((a,b) => Math.abs(a - item.y) - Math.abs(b - item.y));
      gaps.some(y => [item.x, item.x - 64, item.x + 64, 0, cam.W].some(x => trySpot(x,y)));
    }
    if (selfBubbleOpen && me.screen) {
      const meta = CHAR_META[me.kind];
      add({ key: 'self-' + me.kind + '-' + me.wearFlower, x: me.screen.x, y: me.screen.y - me.screen.h - 10, html: `<div class="t2-qrow"><button type="button" data-f="swap">${refreshed ? '换个伙伴' : `✨ 换成${meta.otherName}`}</button>${bag.flower > 0 ? `<button type="button" data-f="wear">${me.wearFlower ? '摘下小花' : '🌼 戴上小花'}</button>` : ''}</div>` }, bag.flower > 0 ? 164 : 92, 40);
    }
    if (nearMateId && !incomingGreet && (!refreshed || !denseDemo)) {
      const m = MATES.find((x) => x.id === nearMateId);
      if (m) {
        projG(m.x, m.y);
        if (PX > 56 && PX < cam.W - 56 && PY > 194 && PY < cam.H - 110) {
          add({ key: 'greet-btn-' + m.id, x: PX, y: PY - (refreshed ? 82 : 74), html: `<button type="button" class="t2-pill-act" data-open-greet="${m.id}">👋 打个招呼</button>` }, 104, 35);
        }
      }
    }
    if (nearbyAction && (!refreshed || !denseDemo || hasTools())) {
      proj3(nearbyAction.x, nearbyAction.y, terrainH(nearbyAction.x, nearbyAction.y) + nearbyAction.z);
      const ax = Math.max(66, Math.min(cam.W - 66, PX));
      let ay = Math.max(108, Math.min(cam.H - 135, PY));
      if (me.screen) {
        const { x, y, h } = me.screen;
        const head = y - h - 5;
        if (Math.abs(ax - x) < 75 + h * 0.45 && ay > head && ay - 36 < y + 6) {
          ay = head - 8 >= 108 ? head - 8 : Math.min(cam.H - 135, y + 46);
        }
      }
      items.forEach((it) => {
        if (Math.abs(it.x - ax) < 126 && Math.abs(it.y - ay) < 38) ay = Math.max(104, it.y - 38);
      });
      add({ key: 'act-' + nearbyAction.kind + '-' + nearbyAction.label, x: ax, y: ay, html: `<button type="button" class="t2-pill-soft" data-nature="${nearbyAction.kind}">${nearbyAction.label}</button>` }, Math.max(100, nearbyAction.label.length * 12 + 30), 35);
    }

    const sig = items.map((i) => i.key).join('|');
    if (sig !== floatSig) {
      floatSig = sig;
      floatEl.innerHTML = items.map((i) => `<div class="t2-bub" data-bkey="${i.key}">${i.html}</div>`).join('');
    }
    items.forEach((i) => {
      const node = floatEl.querySelector(`[data-bkey="${i.key}"]`);
      if (node) node.style.transform = `translate(${i.x.toFixed(1)}px,${i.y.toFixed(1)}px) translate(-50%,-100%)`;
    });
  }

  floatEl.addEventListener('click', (e) => {
    e.stopPropagation();
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.f === 'swap') {
      selfBubbleOpen = false;
      if (refreshed) {
        draftPick = me.kind;
        pickerEl.querySelectorAll('[data-pick]').forEach(opt => opt.setAttribute('aria-pressed', String(opt.dataset.pick === draftPick)));
        openPicker();
      } else switchCharacter(CHAR_META[me.kind].other);
    }
    else if (b.dataset.f === 'wear') { me.wearFlower = !me.wearFlower; selfBubbleOpen = false; toast(me.wearFlower ? '已把小花戴在头顶 🌼' : '已收进我的小口袋'); }
    else if (b.dataset.openGreet) openGreeting(b.dataset.openGreet);
    else if (b.dataset.nature && b.dataset.nature === nearbyAction?.kind) {
      performNatureAction(b.dataset.nature);
      updateNearbyBubbles(compactPins);
      return;
    }
    syncFloatingBubbles();
  });

  function triggerIncomingGreet(mateId = 'm2', msg = 'Hi') {
    return rememberGreeting(mateId, viewingAs, msg);
  }

  function performNatureAction(kind, explicitProp = null) {
    const p = explicitProp || (nearbyAction && nearbyAction.prop);
    if (!p) return;
    if (kind === 'mush') {
      p.picked = true; bag.mush += 1; me.squash = 0.9; me.heart = 0.8;
      dust(p.x, p.y, 5, '#ffd7ba'); updateBagUI(); toast('🍄 采到一朵插画红伞菇，收进我的小口袋 (+1)');
    } else if (kind === 'flower') {
      p.picked = true; bag.flower += 1; me.wearFlower = true; me.squash = 0.85; me.heart = 1;
      dust(p.x, p.y, 6, '#fff3a1'); updateBagUI(); toast('🌼 摘了一朵小花，戴在头顶并收进我的小口袋 (+1)');
    } else if (kind === 'shell') {
      p.picked = true; bag.shell += 1; me.squash = 0.85; me.heart = 0.9;
      dust(p.x, p.y, 6, '#ffd6d9'); updateBagUI(); toast('🐚 拾到一枚海湾粉贝壳，收进我的小口袋啦！');
    } else if (kind === 'snowman') {
      p.shakeT = 1.0; me.vz = 155; me.heart = 1;
      shakeTreeAndDropLeaves({ x: p.x, y: p.y, k: 'snow_pine' });
      toast('⛄ 拍了拍小雪人，洒下一捧晶莹雪花～');
    } else if (kind === 'fruit') {
      shakeTreeAndDropLeaves(p);
      p.fruits = Math.max(0, p.fruits - 1); me.vz = 175; me.heart = 0.9;
      dust(p.x, p.y, 6, '#ffd2c9');
      dropFruits.push({ x: p.x + (Math.random() - 0.5) * 34, y: p.y + 18 + Math.random() * 14, z: 44, vz: 35 });
      bag.fruit += 1; updateBagUI(); toast('🍎 摇下一颗红苹果，收进我的小口袋啦 (+1)');
    } else if (kind === 'climb') {
      shakeTreeAndDropLeaves(p);
      me.perched = p; me.sitting = false; me.x = p.x; me.y = p.y + 6; me.vx = me.vy = 0;
      cam.targetDeg = 25; followCam = true;
      dust(p.x, p.y, 6, '#b7d49b'); toast('🌳 爬上树梢啦！远山和六大地域风光尽收眼底～');
    } else if (kind === 'unclimb') {
      const px = me.perched.x, py = me.perched.y + 34;
      me.perched = null; me.x = px; me.y = py; me.z = 36; me.vz = 60;
      cam.targetDeg = 46; toast('轻轻跳回草地～');
    } else if (kind === 'pav') {
      if (!me.sitting) {
        me.sitting = true;
        me.x = p.x - 16;
        me.y = p.y + 2;
        me.vx = me.vy = 0;
        me.dir = 'front';
        me.heart = 0.9;
        followCam = true;
        toast('🍵 走进荷风大茶亭坐下啦，伴着荷香听清风～');
      } else {
        me.sitting = false;
        me.x = p.x;
        me.y = p.y + 34;
        me.vz = 120;
        toast('✨ 走出茶亭继续逛大世界～');
      }
    }
  }
  function updateBagUI() {
    root.querySelectorAll('[data-bag]').forEach((el) => { el.textContent = bag[el.dataset.bag] || 0; });
  }

  /* ───────────────────────── 12. 手柄、生态互动与地图总览 ───────────────────────── */
  const input = { jx: 0, jy: 0, keys: new Set(), walk: null };
  let followCam = true, panV = { x: 0, y: 0 }, fly = null, zoomSpring = 0, zoomAnim = null;

  // 只在切换布局、收展目的地和尺寸变化时测量，避免逐帧读 DOM。卡片仍锚定发布点。
  function measureTools() {
    toolBoxes = [];
    if (!hasTools()) return;
    const origin = root.getBoundingClientRect();
    for (const el of [stick, gpsOriginBtn, hotspot]) {
      if (el.hidden) continue;
      const r = el.getBoundingClientRect();
      // 扇形入场只动子图面；以最终热区而非动画帧避让。
      toolBoxes.push({x:r.left-origin.left, y:r.top-origin.top, w:r.width, h:r.height});
    }
    forcePaint = true;
  }
  function showHotspot(open) {
    clearTimeout(holdTimer);
    if (!hasTools()) return;
    hotspot.hidden = !open;
    knob.setAttribute('aria-expanded', String(open));
    measureTools();
  }
  function chooseControls(mode) {
    resetStick();
    hotspot.hidden = true;
    gpsOriginBtn.hidden = false;
    gpsOriginBtn.title = mode === 'current' ? '回到实时定位' : '回到原点';
    gpsOriginBtn.setAttribute('aria-label', mode === 'current' ? '回到我的实时定位原点' : '回到原点');
    if (mode === 'current') {
      delete root.dataset.controls;
      knob.removeAttribute('aria-expanded'); knob.removeAttribute('aria-controls');
      knob.setAttribute('aria-label', '原地跳跃，拖动则行走');
      knobFace.innerHTML = IC.hop;
      gpsOriginBtn.innerHTML = originalGps;
    } else {
      root.dataset.controls = mode;
      knob.setAttribute('aria-controls', hotspot.id);
      knob.setAttribute('aria-label', '轻点跳跃，拖动行走，长按查看附近最匹配');
      knob.setAttribute('aria-expanded', 'false');
      knobFace.innerHTML = toolIcon('jump');
      gpsOriginBtn.innerHTML = `<div class="t2-tool-face">${IC.gps}</div>`;
    }
    studio?.querySelectorAll('[data-t2-controls]').forEach(b => b.setAttribute('aria-pressed', String(mode === b.dataset.t2Controls)));
    syncFlightUi(true);
    layout(); forcePaint = true;
  }
  let lastFlyingUi = null;
  function syncFlightUi(force = false) {
    const flying = !!me.flying;
    if (!force && flying === lastFlyingUi) return;
    lastFlyingUi = flying;
    landBtn.hidden = !flying;
    if (flying) {
      knob.setAttribute('aria-label', '点击飞高一层，拖动操控飞行方向');
      knobFace.innerHTML = '<span style="font-size:11px;font-weight:800;line-height:1.05">↑ 飞高</span>';
    } else if (hasTools()) {
      knob.setAttribute('aria-label', '轻点跳跃，拖动行走，长按查看附近最匹配');
      knobFace.innerHTML = toolIcon('jump');
    } else {
      knob.setAttribute('aria-label', '原地跳跃，拖动则行走');
      knobFace.innerHTML = IC.hop;
    }
  }
  landBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    landFromCloudFlight();
  });
  hotspot.addEventListener('click', () => {
    showHotspot(false); knob.focus({preventScroll:true});
    const hot = visibleMates.filter(m => m.id !== viewingAs).sort((a,b) => b.match - a.match)[0];
    if (!hot) return toast('附近暂无搭子，试试换个筛选条件');
    appearAt(hot.x - 24, hot.y + 26); toast(`附近最匹配 · ${hot.shortType}`);
  });
  knob.addEventListener('keydown', e => {
    if (hasTools() && !fly && e.key === 'Enter' && e.shiftKey) {
      e.preventDefault(); showHotspot(true); hotspot.focus({preventScroll:true});
    }
  });
  stick.addEventListener('contextmenu', e => { if (hasTools()) e.preventDefault(); });
  let stickPtr = null, stickMoved = false, downInCenter = false, downZone = null, stickDownX = 0, stickDownY = 0, stickDownAt = 0;
  stick.addEventListener('pointerdown', (e) => {
    if (stickPtr !== null || e.button !== 0) return;
    const zoneBtn = refreshed ? null : e.target.closest('.t2-wheel-node');
    e.stopPropagation();
    if (hasTools() && fly) return;
    closePopups();
    if (hasTools()) holdTimer = setTimeout(() => {
      if (stickPtr !== null && !stickMoved) showHotspot(true);
    }, 400);
    stickDownAt = performance.now();
    downZone = zoneBtn;
    stickDownX = e.clientX;
    stickDownY = e.clientY;
    const r = stick.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * 0.5), dy = e.clientY - (r.top + r.height * 0.5);
    downInCenter = refreshed || (!downZone && Math.hypot(dx, dy) <= 21);
    stickMoved = false;
    stickPtr = e.pointerId;
    try { stick.setPointerCapture(e.pointerId); } catch { /* 合成事件 */ }
    stick.classList.add('on');
    updateStickVec(e);
  });
  stick.addEventListener('pointermove', (e) => {
    if (e.pointerId !== stickPtr || !hotspot.hidden) return;
    updateStickVec(e);
  });
  function resetStick() {
    clearTimeout(holdTimer);
    const captured = stickPtr;
    stickPtr = null; downInCenter = false; downZone = null;
    stick.classList.remove('on');
    input.jx = input.jy = 0;
    knob.style.transform = '';
    if (captured !== null && stick.hasPointerCapture(captured)) stick.releasePointerCapture(captured);
  }
  const releaseStick = (e) => {
    if (e.pointerId !== stickPtr) return;
    const tapped = e.type === 'pointerup' && !stickMoved && Math.hypot(e.clientX - stickDownX, e.clientY - stickDownY) <= 7;
    const tappedZone = tapped ? downZone?.dataset.zone : null;
    const shouldJump = tapped && downInCenter && (!refreshed || performance.now() - stickDownAt < 400);
    resetStick();
    if (e.type !== 'pointerup' && !hotspot.hidden) showHotspot(false);
    if (tappedZone) flyToZone(tappedZone);
    else if (shouldJump && hotspot.hidden) doJump();
  };
  stick.addEventListener('pointerup', releaseStick);
  stick.addEventListener('pointercancel', releaseStick);
  stick.addEventListener('lostpointercapture', releaseStick);
  window.addEventListener('blur', resetStick);
  stick.addEventListener('click', (e) => {
    if (e.detail === 0) {
      const zb = e.target.closest('[data-zone]');
      if (zb) flyToZone(zb.dataset.zone);
      else if (e.target.closest('.t2-knob')) {
        if (!hotspot.hidden) showHotspot(false);
        doJump();
      }
    }
  });

  function updateStickVec(e) {
    const r = stick.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width * 0.5), dy = e.clientY - (r.top + r.height * 0.5);
    const l = Math.hypot(dx, dy), m = Math.min(l, 30);
    if (Math.hypot(e.clientX - stickDownX, e.clientY - stickDownY) > 7) stickMoved = true;
    const ux = l ? dx / l : 0, uy = l ? dy / l : 0;
    const travel = refreshed ? m * 0.46 : m;
    knob.style.transform = stickMoved ? `translate(${(ux * travel).toFixed(1)}px,${(uy * travel).toFixed(1)}px)` : '';
    const mag = !stickMoved ? 0 : Math.min(1, Math.max(0.2, (m - 4) / 24));
    input.jx = ux * mag; input.jy = uy * mag;
    if (mag > 0) {
      if (!me.flying && me.flyMix < 0.08 && zoomOf() < 0.45) animateZoom(DEFAULT_ZOOM(), 260);
      input.walk = null; followCam = true; selfBubbleOpen = false;
      if (me.perched) performNatureAction('unclimb');
      me.sitting = false;
    }
  }

  function landFromCloudFlight(targetX, targetY) {
    if (!me.flying) return;
    me.flying = false;
    me.flyTier = 0;
    me.jumpCombo = 0;
    me.jumpComboWin = 0;
    syncFlightUi(true);
    if (typeof targetX === 'number' && typeof targetY === 'number' && Number.isFinite(targetX) && Number.isFinite(targetY)) {
      let tx = targetX, ty = targetY;
      const tr = Math.hypot(tx, ty);
      if (tr > WORLD_RADIUS - 90) {
        tx = (tx / tr) * (WORLD_RADIUS - 90);
        ty = (ty / tr) * (WORLD_RADIUS - 90);
      }
      const spot = findSafeAppearSpot(tx, ty);
      me.x = spot.x;
      me.y = spot.y;
      me.vx = 0;
      me.vy = 0;
      followCam = true;
    } else {
      // 如果飞到了外海暗礁上方，滑翔降落时自动轻柔拉回岛内安全草地
      const r = Math.hypot(me.x, me.y);
      if (r > WORLD_RADIUS - 140) {
        const s = (WORLD_RADIUS - 160) / r;
        me.x *= s; me.y *= s;
      }
    }
    me.vz = -45;
    spawnFlightStars(me.x, me.y, me.z, 8);
    toast('✨ 带着星光轻盈降落回哒乐星草地');
  }

  function doJump() {
    wakeIp();
    if (fly) return;
    if (me.flying) {
      if (me.flyTier < FLY_TIERS.length - 1) {
        me.flyTier += 1;
        spawnFlightStars(me.x, me.y, me.z + 20, 12);
        const tierMsg = me.flyTier === 2
          ? '🌤️ 飞到中空啦！再点「↑ 飞高」可冲上云海'
          : '☁️ 已冲上高空云海！云鸟伴飞中，点「⬇ 降落」或地面即可降落';
        toast(tierMsg);
      } else {
        spawnFlightStars(me.x, me.y, me.z + 24, 10);
        toast('☁️ 已在最高云端！点「⬇ 降落」或点击地面即可降落');
      }
      syncFlightUi(true);
      return;
    }
    if (me.perched) { performNatureAction('unclimb'); return; }
    me.sitting = false;
    // 支持连点 1→4 连跳越跳越高 + 洒金色小星星 + 满 4 连跳开启多高度自由飞翔！
    if (me.z <= 3 || me.jumpComboWin > 0) {
      me.jumpCombo = Math.min(4, me.jumpCombo + 1);
      me.jumpComboWin = 1.25;
      me.jumpFacing = ipVariant === 'draft';
      if (me.jumpFacing) me.flipAnim = me.dir === 'side' ? me.flip : 1;
      me.vz = 265 + me.jumpCombo * 95;
      me.squash = -0.8;
      if (me.z <= 3) dust(me.x, me.y, 5);
      spawnFlightStars(me.x, me.y, me.z + 24, 4 + me.jumpCombo * 3);
      stick.classList.add('hop');
      setTimeout(() => stick.classList.remove('hop'), 150);
      if (me.jumpCombo === 2) toast('✦ 2 连跳！继续连点「跳」可以冲上树梢飞翔');
      else if (me.jumpCombo === 3) toast('✦✦ 3 连跳！再跳一次就能腾空飞翔！');
      else if (me.jumpCombo >= 4) {
        me.flying = true;
        me.flyTier = 1;
        me.flyPreZoom = zoomOf();
        syncFlightUi(true);
        spawnFlightStars(me.x, me.y, me.z + 45, 16);
        toast('✨ 低空树梢飞翔开启！点「↑ 飞高」可继续爬升，点「⬇ 降落」或地面即可降落');
      }
    }
  }

  function returnToLiveGpsOrigin() {
    if (fly) return;
    closePopups();
    cam.targetDeg = DEFAULT_PITCH();
    const distFromCenter = Math.hypot(me.x, me.y);
    if (placeIndex !== 0 || distFromCenter > 55 || zoomOf() < 0.5 || (hasTools() && Math.hypot(cam.tx-me.x, cam.ty-me.y) > 55)) {
      flyTo(0, true);
    } else {
      followCam = true;
      animateZoom(DEFAULT_ZOOM());
      if (hasTools()) appearRing = { x:me.x, y:me.y, age:0 };
      toast('📍 当前已在你的实时定位点');
    }
  }
  gpsOriginBtn.addEventListener('click', returnToLiveGpsOrigin);

  // 点击左下圆形轮盘上的 6 大地域图标 → 直接跳到该大区域的【正中间】（而非围着中心小圈转！）
  function flyToZone(zoneKey) {
    if (fly) return;
    const z = SCENIC_ZONES.find((item) => item.key === zoneKey);
    if (!z) return;
    focusedMateId = null;
    me.perched = null; me.sitting = false; zoomAnim = null;
    const target = findSafeAppearSpot(z.landDx, z.landDy);
    const dist = Math.hypot(target.x - me.x, target.y - me.y);
    if (dist < 26 && zoomOf() >= 0.75) {
      followCam = true;
      toast(`✨ 已在「${z.fullName}」正中央`);
      return;
    }
    fly = {
      t: 0, ms: 660,
      from: { x: me.x, y: me.y, tx: cam.tx, ty: cam.ty, D: cam.D },
      to: { x: target.x, y: target.y, name: z.fullName, targetD: cam.D0 / DEFAULT_ZOOM() },
      H: Math.min(280, 95 + dist * 0.09),
      idx: placeIndex,
      zoneToast: `✨ 已跳至「${z.fullName}」`,
    };
    closePopups(); input.walk = null; followCam = true;
  }

  function findSafeAppearSpot(tx, ty) {
    if (!blocked(tx, ty)) return { x: tx, y: ty };
    for (let rad = 28; rad <= 180; rad += 28) {
      for (let i = 0; i < 12; i++) {
        const a = i / 12 * Math.PI * 2;
        const cx = tx + Math.cos(a) * rad, cy = ty + Math.sin(a) * rad;
        if (!blocked(cx, cy)) return { x: cx, y: cy };
      }
    }
    return { x: tx, y: ty };
  }

  function appearAt(tx, ty) {
    wakeIp();
    focusedMateId = null;
    if (zoomAnim && zoomAnim.focusId) zoomAnim = null;
    me.jumpFacing = false;
    if (me.perched) me.perched = null;
    me.sitting = false;
    input.walk = null;
    const clampedR = Math.hypot(tx, ty);
    if (clampedR > WORLD_RADIUS - 90) {
      tx = tx / clampedR * (WORLD_RADIUS - 90);
      ty = ty / clampedR * (WORLD_RADIUS - 90);
    }
    const spot = findSafeAppearSpot(tx, ty);
    me.x = spot.x;
    me.y = spot.y;
    me.vx = 0;
    me.vy = 0;
    me.z = 22;
    me.vz = 95;
    me.squash = 0.85;
    me.dir = 'front';
    appearRing = { x: spot.x, y: spot.y, age: 0 };
    dust(spot.x, spot.y, 6);
    if (zoomOf() < 0.45) animateZoom(DEFAULT_ZOOM(), 340);
    followCam = true;
    forcePaint = true;
  }

  // 驱赶小动物欢快跑开（人物走近或直接点击小动物时触发！）
  function triggerCritterFlee(critter, kind, fromX, fromY) {
    if (pal.night) return false;
    let dx = critter.x - fromX, dy = critter.y - fromY;
    let d = Math.hypot(dx, dy);
    if (d < 4) { dx = critter.dir || 1; dy = -0.4; d = Math.hypot(dx, dy); }
    const ux = dx / d, uy = dy / d;
    let nextHx = critter.x + ux * 128 + (Math.random() - 0.5) * 32;
    let nextHy = critter.y + uy * 128 + (Math.random() - 0.5) * 32;
    if (inAnyWater(nextHx, nextHy, 24)) { nextHx = critter.x - ux * 95; nextHy = critter.y - uy * 95; }
    critter.hx = nextHx;
    critter.hy = nextHy;
    const spd = kind === 'crab' ? 115 : 148;
    critter.vx = (nextHx - critter.x) / 128 * spd;
    critter.vy = (nextHy - critter.y) / 128 * spd;
    if ('vz' in critter) critter.vz = kind === 'bunny' ? 142 : 112;
    critter.dir = critter.vx >= 0 ? 1 : -1;
    critter.runLeft = 0.82;
    critter.startleT = 0.55;
    if ('nibbleT' in critter) critter.nibbleT = 0;
    dust(critter.x, critter.y, 4, '#fff8cf');
    return true;
  }

  function hitCritterOnScreen(sx, sy) {
    if (pal.night || zoomOf() < 0.35) return null;
    let best = null, bestD = 38;
    const cx0 = Math.floor(cam.tx / CH), cy0 = Math.floor(cam.ty / CH);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const ch = getChunk(cx0 + dx, cy0 + dy);
      const checkArr = (arr, kind, label) => arr.forEach((item) => {
        if (!item._scr) return;
        const d = Math.hypot(sx - item._scr.x, sy - (item._scr.y - 8 * item._scr.k));
        if (d < bestD) { bestD = d; best = { item, kind, label }; }
      });
      checkArr(ch.bunnies, 'bunny', '🐰 小白兔竖起耳朵蹦蹦跳跳跑开啦～');
      checkArr(ch.squirrels, 'squirrel', '🐿️ 小松鼠翘着大尾巴欢快跑开啦～');
      checkArr(ch.crabs, 'crab', '🦀 小红蟹举着小钳子横着跑开啦～');
      checkArr(ch.fennecs, 'fennec', '🦊 大耳小沙狐轻巧跃过沙丘跑开啦～');
    }
    return best;
  }

  function hitTreeOnScreen(sx, sy) {
    if (zoomOf() < 0.35) return null;
    let best = null, bestD = 46;
    const cx0 = Math.floor(cam.tx / CH), cy0 = Math.floor(cam.ty / CH);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      getChunk(cx0 + dx, cy0 + dy).props.forEach((p) => {
        if (!TREE_KINDS.has(p.k) || !p._scr) return;
        const cy = p._scr.y - (p.k === 'cactus' ? 24 : 52) * p._scr.k;
        const d = Math.hypot(sx - p._scr.x, sy - cy);
        if (d < bestD) { bestD = d; best = p; }
      });
    }
    return best;
  }

  function hitInteractivePropOnScreen(sx, sy) {
    if (zoomOf() < 0.35) return null;
    let best = null, bestD = 50;
    const cx0 = Math.floor(cam.tx / CH), cy0 = Math.floor(cam.ty / CH);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      getChunk(cx0 + dx, cy0 + dy).props.forEach((p) => {
        const act = actionForProp(p);
        if (!act || !p._scr) return;
        const centerY = p.k === 'pav' ? p._scr.y - 38 * p._scr.k : ((p.k === 'fruit' || p.k === 'climb') ? p._scr.y - 54 * p._scr.k : p._scr.y - 12 * p._scr.k);
        const hitR = p.k === 'pav' ? 54 : ((p.k === 'fruit' || p.k === 'climb') ? 44 : 32);
        const d = Math.hypot(sx - p._scr.x, sy - centerY);
        if (d < hitR && d < bestD) { bestD = d; best = act; }
      });
    }
    return best;
  }

  document.addEventListener('keydown', (e) => {
    if (root.hidden || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
      wakeIp();
      input.keys.add(k); input.walk = null; followCam = true; me.sitting = false;
      if (me.perched) performNatureAction('unclimb');
      e.preventDefault();
    }
    if (k === 'escape' && !hotspot.hidden) { showHotspot(false); knob.focus({preventScroll:true}); }
    if (k === ' ' && !(hasTools() && e.target.closest?.('button'))) { doJump(); e.preventDefault(); }
  });
  document.addEventListener('keyup', (e) => input.keys.delete(e.key.toLowerCase()));

  const ptrs = new Map();
  let gesture = null;
  root.addEventListener('pointerdown', wakeIp, { capture: true });
  document.addEventListener('visibilitychange', wakeIp);
  canvas.addEventListener('pointerdown', (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* 合成事件 */ }
    if (focusedMateId || (zoomAnim && zoomAnim.focusId)) { focusedMateId = null; if (zoomAnim && zoomAnim.focusId) zoomAnim = null; }
    ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY, sx: e.offsetX, sy: e.offsetY, t: performance.now(), button: e.button });
    closePopups();
    if (ptrs.size === 1) {
      const inTiltZone = zoomOf() >= 0.42 && (e.button === 2 || e.shiftKey || e.offsetX > cam.W * 0.72 || e.offsetY < Math.max(120, cam.H * 0.24));
      gesture = { kind: 'tap', preferTilt: inTiltZone, g0: unprojPlane(e.offsetX, e.offsetY, cam.tz), last: { x: e.offsetX, y: e.offsetY, t: performance.now() } };
    } else if (ptrs.size === 2) startPinch();
  });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointermove', (e) => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    p.x = e.offsetX; p.y = e.offsetY;
    if (ptrs.size >= 2 && gesture && gesture.kind === 'pinch') { movePinch(); return; }
    if (!gesture) return;
    const dx = p.x - p.sx, dy = p.y - p.sy;
    if (gesture.kind === 'tap' && Math.hypot(dx, dy) > 6) {
      if (gesture.preferTilt && Math.abs(dy) > Math.abs(dx) * 0.75) {
        gesture.kind = 'tilt';
      } else {
        gesture.kind = 'pan';
        followCam = false;
      }
    }
    if (gesture.kind === 'tilt') {
      cam.targetDeg = Math.max(18, Math.min(56, cam.targetDeg + (p.y - gesture.last.y) * 0.24));
      gesture.last = { x: p.x, y: p.y, t: performance.now() };
    } else if (gesture.kind === 'pan') {
      const g1 = unprojPlane(p.x, p.y, cam.tz), now = performance.now(), dt = Math.max(1, now - gesture.last.t);
      cam.tx += gesture.g0.x - g1.x; cam.ty += gesture.g0.y - g1.y;
      panV = { x: (gesture.g0.x - g1.x) / dt * 1000, y: (gesture.g0.y - g1.y) / dt * 1000 };
      gesture.last = { x: p.x, y: p.y, t: now };
    }
  });
  const endCanvasPtr = (e) => {
    const p = ptrs.get(e.pointerId); ptrs.delete(e.pointerId);
    if (!gesture || !p) return;
    if (e.type === 'pointerup' && gesture.kind === 'tap' && ptrs.size === 0 && performance.now() - p.t < 340) {
      // 飞行状态下点击地面任意位置，轻盈降落到该位置
      if (me.flying) {
        const g = unproj(p.x, p.y);
        landFromCloudFlight(g.x, g.y);
      } else if (zoomOf() < 0.34) {
        // 全景俯瞰整个世界模式下，轻点任意地域直接飞落放大进入该地域！
        const hit = scenicLabels().filter(l => Math.abs(l.x - p.x) <= l.width / 2 + 3 && Math.abs(l.y - p.y) <= 16)
          .sort((a,b) => Math.hypot(a.x - p.x,a.y - p.y) - Math.hypot(b.x - p.x,b.y - p.y))[0];
        const g = unproj(p.x, p.y);
        const b = hit?.key || biomeAt(g.x, g.y);
        if (b !== 'center_meadow') flyToZone(b);
        else { appearAt(0, 20); animateZoom(DEFAULT_ZOOM(), 380); }
      } else if (me.screen && Math.hypot(p.x - me.screen.x, p.y - (me.screen.y - me.screen.h * 0.5)) < 34) {
        selfBubbleOpen = !selfBubbleOpen;
        syncFloatingBubbles();
      } else {
        selfBubbleOpen = false;
        // 1) 点击小动物 → 驱赶跑开！
        const hitCrit = hitCritterOnScreen(p.x, p.y);
        if (hitCrit) {
          triggerCritterFlee(hitCrit.item, hitCrit.kind, me.x, me.y);
          toast(hitCrit.label, 1500);
        } else {
          const hitAct = hitInteractivePropOnScreen(p.x, p.y);
          const hitTree = hitTreeOnScreen(p.x, p.y);
          // 2) 点击任意树木 → 树冠沙沙抖动并飘落对应季节叶片/樱瓣/雪花！
          if (hitTree && (!hitAct || hitAct.prop === hitTree)) {
            shakeTreeAndDropLeaves(hitTree);
            if (hitAct && Math.hypot(hitAct.prop.x - me.x, hitAct.prop.y - me.y) < hitAct.radius) {
              performNatureAction(hitAct.kind, hitAct.prop);
            }
            forcePaint = true;
          } else if (hitAct) {
            const d = Math.hypot(hitAct.prop.x - me.x, hitAct.prop.y - me.y);
            if (d < hitAct.radius || hitAct.kind === 'pav') {
              performNatureAction(hitAct.kind, hitAct.prop);
            } else {
              appearAt(hitAct.prop.x, hitAct.prop.y + 24);
            }
          } else {
            const g = unproj(p.x, p.y);
            appearAt(g.x, g.y);
          }
        }
      }
    }
    if (gesture.kind === 'pan' && ptrs.size === 0 && performance.now() - gesture.last.t > 80) panV = { x: 0, y: 0 };
    if (gesture.kind === 'pinch' && ptrs.size < 2) zoomSpring = 1;
    if (ptrs.size === 0) gesture = null;
  };
  canvas.addEventListener('pointerup', endCanvasPtr);
  canvas.addEventListener('pointercancel', endCanvasPtr);

  const softD = (D) => {
    const lo = cam.D0 / ZMAX, hi = cam.D0 / ZMIN;
    return D < lo ? lo - (lo - D) * 0.24 : D > hi ? hi + (D - hi) * 0.24 : D;
  };
  function startPinch() {
    const [a, b] = [...ptrs.values()];
    gesture = { kind: 'pinch', d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, my0: (a.y + b.y) / 2, deg0: cam.targetDeg, D0: cam.D, g0: unprojPlane((a.x + b.x) / 2, (a.y + b.y) / 2, cam.tz) };
    followCam = false; panV = { x: 0, y: 0 };
  }
  function movePinch() {
    const [a, b] = [...ptrs.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1, my = (a.y + b.y) / 2;
    cam.D = softD(gesture.D0 * gesture.d0 / d);
    if (zoomOf() >= 0.42) cam.targetDeg = Math.max(18, Math.min(56, gesture.deg0 + (my - gesture.my0) * 0.16));
    syncTrig();
    const g1 = unprojPlane((a.x + b.x) / 2, my, cam.tz);
    cam.tx += gesture.g0.x - g1.x; cam.ty += gesture.g0.y - g1.y;
  }
  canvas.addEventListener('wheel', (e) => {
    wakeIp();
    if (focusedMateId || (zoomAnim && zoomAnim.focusId)) { focusedMateId = null; if (zoomAnim && zoomAnim.focusId) zoomAnim = null; }
    e.preventDefault();
    const g0 = unprojPlane(e.offsetX, e.offsetY, cam.tz);
    cam.D = softD(cam.D * Math.exp(e.deltaY * 0.0016));
    syncTrig();
    const g1 = unprojPlane(e.offsetX, e.offsetY, cam.tz);
    if (zoomOf() > 0.28) {
      cam.tx += g0.x - g1.x; cam.ty += g0.y - g1.y;
    }
    followCam = false;
    clearTimeout(canvas._wt); canvas._wt = setTimeout(() => { zoomSpring = 1; }, 160);
  }, { passive: false });
  function animateZoom(z, ms = 360, center = null, focusId = null) {
    if (!focusId) focusedMateId = null;
    zoomAnim = {
      from: cam.D, to: cam.D0 / z, t: 0, ms, focusId,
      center: center ? { x: center.x, y: center.y, fromTx: cam.tx, fromTy: cam.ty, fromTz: cam.tz, toTz: terrainH(center.x, center.y) } : null,
    };
  }
  function zoomWorldOverview() {
    followCam = false;
    panV = { x: 0, y: 0 };
    animateZoom(0.118, 420);
  }

  /* ───────────────────────── 13. 定位切换落地 + 动物靠近奔跑 + 昼夜作息主循环 ───────────────────────── */
  function blocked(x, y) {
    if (inAnyWater(x, y, -4)) return true;
    const ch = getChunk(Math.floor(x / CH), Math.floor(y / CH));
    return ch.blocks.some((b) => Math.hypot(x - b.x, y - b.y) < b.r);
  }

  // 左上角切换任何真实定位（或点右下回实时定位）→ 均以用户所选位置作为虚拟世界中心 (0,0) 落地，周边帖子按真实参考点位重投射！
  function flyTo(idx, isReturnOrigin = false) {
    if (fly || !PLACES[idx]) return;
    focusedMateId = null;
    const to = PLACES[idx];
    me.perched = null; me.sitting = false; zoomAnim = null;
    const dist = Math.hypot(14 - me.x, 32 - me.y);
    if (idx === placeIndex && dist < 24 && zoomOf() >= 0.75 && !(hasTools() && isReturnOrigin)) return;
    fly = {
      t: 0, ms: 650,
      from: { x: me.x, y: me.y, tx: cam.tx, ty: cam.ty, D: cam.D },
      to: { x: 14, y: 32, name: to.name, targetD: cam.D0 / DEFAULT_ZOOM() },
      H: Math.min(240, 88 + dist * 0.06),
      idx, isReturnOrigin,
    };
    closePopups(); input.walk = null; followCam = true;
  }

  function switchCharacter(kind) {
    if (!CHAR_META[kind]) return;
    wakeIp();
    me.frontWalkMs = 0;
    me.jumpFacing = false;
    me.kind = kind;
    me.vz = Math.max(me.vz, 155);
    me.squash = 0.85;
    dust(me.x, me.y, 7, kind === 'dada' ? '#ffc6a8' : '#fff0a6');
    studio?.querySelectorAll('[data-t2-lead]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t2Lead === kind)));
  }

  function setTimeChoice(choice) {
    wakeIp();
    timeMode = choice;
    const resolved = choice === 'auto' ? periodFromClock() : choice;
    if (typeof applyTime === 'function' && PAL[resolved]) applyTime(resolved);
    period = resolved;
    pal = PAL[resolved] || PAL.morning;
    fix = pal.night ? FIX_NIGHT : FIX_DAY;
    root.querySelectorAll('[data-p]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.p === choice)));
    studio?.querySelectorAll('[data-t2-time]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t2Time === choice)));
    forcePaint = true;
  }

  let raf = 0, lastT = 0, active = false, forcePaint = true, activeZoneKey = '';
  function tick(t) {
    raf = requestAnimationFrame(tick);
    if (!layout.done && !layout()) return;
    const dt = Math.min(0.05, lastT ? (t - lastT) / 1000 : 0.016);
    lastT = t;

    const np = timeMode === 'auto' ? readPeriod() : (PAL[timeMode] ? timeMode : 'morning');
    if (np !== period) {
      period = np; pal = PAL[np]; fix = pal.night ? FIX_NIGHT : FIX_DAY; forcePaint = true;
    }
    if (Math.abs(cam.targetDeg - cam.deg) > 0.04) { cam.deg += (cam.targetDeg - cam.deg) * Math.min(1, dt * 10); syncTrig(); forcePaint = true; }
    if (zoomAnim) {
      zoomAnim.t += dt * 1000;
      const u = Math.min(1, zoomAnim.t / zoomAnim.ms), e = 1 - Math.pow(1 - u, 3);
      cam.D = zoomAnim.from + (zoomAnim.to - zoomAnim.from) * e;
      if (zoomAnim.center) {
        const c = zoomAnim.center;
        cam.tx = c.fromTx + (c.x - c.fromTx) * e;
        cam.ty = c.fromTy + (c.y - c.fromTy) * e;
        cam.tz = c.fromTz + (c.toTz - c.fromTz) * e;
      }
      syncTrig();
      if (u >= 1) zoomAnim = null;
    }
    if (zoomSpring && !gesture) {
      const lo = cam.D0 / ZMAX, hi = cam.D0 / ZMIN, tgt = Math.max(lo, Math.min(hi, cam.D));
      if (Math.abs(tgt - cam.D) < 0.5) { cam.D = tgt; zoomSpring = 0; } else cam.D += (tgt - cam.D) * Math.min(1, dt * 12);
      syncTrig();
    }

    if (fly) {
      me.jumpFacing = false;
      fly.t += dt * 1000;
      const u = Math.min(1, fly.t / fly.ms), e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      me.x = fly.from.x + (fly.to.x - fly.from.x) * e;
      me.y = fly.from.y + (fly.to.y - fly.from.y) * e;
      me.z = 4 * u * (1 - u) * fly.H;
      me.dir = 'side';
      me.flip = fly.to.x >= fly.from.x ? 1 : -1;
      cam.tx = fly.from.tx + (fly.to.x - fly.from.tx) * e;
      cam.ty = fly.from.ty + (fly.to.y - fly.from.ty) * e;
      const endD = fly.to.targetD || cam.D0;
      const baseD = fly.from.D + (endD - fly.from.D) * e;
      cam.D = baseD * (1 + 0.35 * Math.sin(Math.PI * u));
      syncTrig();
      if (u >= 1) {
        me.z = 0; me.vz = 0; me.squash = 1; me.dir = 'front'; me.flip = 1; cam.D = endD; syncTrig();
        if (fly.idx !== placeIndex) {
          placeIndex = fly.idx;
          placeMates(); applyFilterLive(); renderPlaceList();
          updatePlaceLabel();
        }
        appearRing = { x: me.x, y: me.y, age: 0 };
        dust(me.x, me.y, 8);
        toast(fly.zoneToast || (fly.isReturnOrigin ? '📍 已回到你的实时定位（仙林校区）' : `📍 已落定「${PLACES[fly.idx].name}」，周边搭子已按真实方位映射`));
        fly = null;
      }
    } else if (!me.perched) {
      let ix = input.jx, iy = input.jy;
      const K = input.keys;
      if (K.size) {
        ix = (K.has('arrowright') || K.has('d')) - (K.has('arrowleft') || K.has('a'));
        iy = (K.has('arrowdown') || K.has('s')) - (K.has('arrowup') || K.has('w'));
        const l = Math.hypot(ix, iy) || 1; ix /= l; iy /= l;
      }
      if (input.walk) {
        const dx = input.walk.x - me.x, dy = input.walk.y - me.y, l = Math.hypot(dx, dy);
        if (l < 6) input.walk = null; else { const sp = Math.min(1, l / 36); ix = dx / l * sp; iy = dy / l * sp; }
      }
      const MAXV = me.flying ? 520 : 170, acc = 1 - Math.exp(-dt * (me.flying ? 7.5 : 10));
      me.vx += (ix * MAXV - me.vx) * acc;
      me.vy += (iy * MAXV - me.vy) * acc;
      const nx = me.x + me.vx * dt, ny = me.y + me.vy * dt;
      if (me.flying) {
        // 云端飞翔无视树林与湖泊碰撞，可飞遍整座海岛甚至飞到外海暗礁与蓝鲸上空！
        const maxFlyR = WORLD_RADIUS + 580;
        const nr = Math.hypot(nx, ny);
        if (nr > maxFlyR) { me.x = (nx / nr) * maxFlyR; me.y = (ny / nr) * maxFlyR; }
        else { me.x = nx; me.y = ny; }
      } else if (blocked(me.x, me.y) || !blocked(nx, ny)) { me.x = nx; me.y = ny; }
      else if (!blocked(nx, me.y)) { me.x = nx; me.vy *= 0.4; }
      else if (!blocked(me.x, ny)) { me.y = ny; me.vx *= 0.4; }
      else { me.vx = me.vy = 0; input.walk = null; }

      const sp = Math.hypot(me.vx, me.vy);
      if (me.flying) {
        me.gait = 0;
        if (sp > 18) {
          if (me.vy < -Math.abs(me.vx) * 0.72) {
            me.dir = 'back';
          } else if (Math.abs(me.vx) > Math.abs(me.vy) * 0.45) {
            me.dir = 'side';
            me.flip = me.vx >= 0 ? 1 : -1;
          } else {
            me.dir = 'front';
            if (Math.abs(me.vx) > 12) me.flip = me.vx >= 0 ? 1 : -1;
          }
        }
        const targetRoll = Math.max(-0.26, Math.min(0.26, (me.vx / 480) * 0.22 + (me.vy / 480) * 0.08 * me.flip));
        me.flyRoll += (targetRoll - me.flyRoll) * Math.min(1, dt * 8);
        const tierZ = FLY_TIERS[me.flyTier] || FLY_TIERS[1];
        const targetZ = tierZ + Math.sin(t * 0.0024) * (me.flyTier >= 3 ? 18 : 10);
        me.z += (targetZ - me.z) * Math.min(1, dt * 4.5);
        me.vz = 0;
        me.flyStarCd -= dt;
        if (me.flyStarCd <= 0) {
          me.flyStarCd = sp > 40 ? 0.14 : 0.34;
          spawnFlightStars(me.x - me.vx * 0.04, me.y - me.vy * 0.04, me.z - 6, 1);
        }
      } else {
        me.flyRoll += (0 - me.flyRoll) * Math.min(1, dt * 10);
        if (sp > 12 && !me.jumpFacing) {
          if (Math.abs(me.vx) > Math.abs(me.vy) * 0.68) {
            me.dir = 'side';
            me.flip = me.vx >= 0 ? 1 : -1;
          } else {
            me.dir = me.vy < 0 ? 'back' : 'front';
            me.flip = 1;
          }
        }
        me.gait += ((sp > 12 ? 1 : 0) - me.gait) * Math.min(1, dt * 10);
        me.phase += dt * (8.5 + sp * 0.025);
        if (me.z <= 2 && sp > 24 && !me.perched) {
          me.footStarCd -= dt;
          if (me.footStarCd <= 0) {
            me.footStarCd = 0.11;
            spawnFootStarlight(me.x, me.y);
          }
        } else {
          me.footStarCd = 0;
        }
        if (me.jumpComboWin > 0) me.jumpComboWin = Math.max(0, me.jumpComboWin - dt);
        if (me.z > 0 || me.vz !== 0) {
          const grav = me.flyMix > 0.15 ? 480 : 880;
          me.vz -= grav * dt; me.z += me.vz * dt;
          if (me.z <= 0) {
            me.z = 0;
            if (me.vz < -55) { me.squash = 1; dust(me.x, me.y, 4); }
            me.vz = 0;
            me.jumpFacing = false;
            if (me.jumpComboWin <= 0.05) me.jumpCombo = 0;
          }
        } else if (me.jumpComboWin <= 0) {
          me.jumpCombo = 0;
        }
      }

      // 视野随起跳/飞翔高度层级平滑缩小俯瞰全岛（低空树梢 → 中空 → 高空云海 0.175x），降落时自然拉回地面视角！
      const prevFlyMix = me.flyMix;
      const tierMix = [0, 0.38, 0.72, 1.0][me.flyTier] || 0.38;
      const desiredMix = me.flying ? tierMix : Math.min(0.68, Math.max(0, (me.z - 55) / 210));
      me.flyMix += (desiredMix - me.flyMix) * Math.min(1, dt * (me.flying ? 2.6 : 3.6));
      if (me.flyMix < 0.004 && desiredMix === 0) me.flyMix = 0;
      if ((me.flyMix > 0.004 || prevFlyMix > 0.004) && !gesture && !zoomAnim) {
        const baseZ = DEFAULT_ZOOM();
        const overviewZ = 0.175;
        const targetZ = baseZ * (1 - me.flyMix) + overviewZ * me.flyMix;
        const targetD = cam.D0 / targetZ;
        cam.D += (targetD - cam.D) * Math.min(1, dt * 5.2);
        syncTrig();
      }
      syncFlightUi();
      // 更新金色圆角星星飘落粒子
      for (let i = flightStars.length - 1; i >= 0; i--) {
        const st = flightStars[i];
        st.age += dt;
        if (st.age >= st.life) { flightStars.splice(i, 1); continue; }
        st.vz -= 160 * dt;
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        st.z = Math.max(0, st.z + st.vz * dt);
        st.rot += st.vrot * dt;
      }
    }

    const targetFlip = (me.dir === 'side' || (me.flying && me.dir !== 'back')) ? me.flip : 1;
    me.flipAnim += (targetFlip - me.flipAnim) * Math.min(1, dt * 18);
    if (Math.abs(me.flipAnim) < 0.15) me.flipAnim = targetFlip * 0.15;

    me.squash *= Math.exp(-dt * 10);
    me.heart = Math.max(0, me.heart - dt * 0.85);

    for (let i = dropFruits.length - 1; i >= 0; i--) {
      const f = dropFruits[i]; f.vz -= 520 * dt; f.z += f.vz * dt;
      if (f.z <= 0) { f.z = 0; f.vz = Math.abs(f.vz) > 45 ? -f.vz * 0.42 : 0; }
      if (f.z === 0 && f.vz === 0) { f.wait = (f.wait || 0) + dt; if (f.wait > 2.2) dropFruits.splice(i, 1); }
    }

    // 昼夜生物作息 + 靠近/驱赶欢快奔跑：夜间所有动物安静原地熟睡，白天靠近或轻点即蹦跳跑开！
    const activeChunks = new Set();
    const addAround = (wx, wy) => {
      const cx = Math.floor(wx / CH), cy = Math.floor(wy / CH);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) activeChunks.add(`${cx + dx},${cy + dy}`);
    };
    addAround(me.x, me.y);
    if (zoomOf() >= 0.32) addAround(cam.tx, cam.ty);

    const stepHopCritter = (c, kind, idleBase, idleSpd, hopVz, grav) => {
      if (pal.night) {
        c.z = 0; c.vz = 0; c.vx = 0; c.vy = 0; c.runLeft = 0; c.startleT = 0;
        if ('nibbleT' in c) c.nibbleT = 0;
        return;
      }
      if (c.startleT > 0) c.startleT = Math.max(0, c.startleT - dt);
      const dMe = Math.hypot(c.x - me.x, c.y - me.y);
      if (dMe < 108 && (!c.runLeft || c.runLeft <= 0)) {
        triggerCritterFlee(c, kind, me.x, me.y);
      }
      if (c.runLeft > 0) {
        c.runLeft = Math.max(0, c.runLeft - dt);
        const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
        if (!inAnyWater(nx, ny, 14)) { c.x = nx; c.y = ny; }
        else { c.vx = -c.vx * 0.65; c.vy = -c.vy * 0.65; c.dir = c.vx >= 0 ? 1 : -1; }
        c.vz -= grav * dt; c.z += c.vz * dt;
        if (c.z <= 0) {
          c.z = 0;
          c.vz = c.runLeft > 0.08 ? hopVz * 1.15 : 0;
        }
        if (c.runLeft <= 0) { c.hx = c.x; c.hy = c.y; c.vx = 0; c.vy = 0; }
        return;
      }
      const timerKey = 'hopT' in c ? 'hopT' : 'moveT';
      c[timerKey] -= dt;
      if ('nibbleT' in c) c.nibbleT = Math.max(0, c.nibbleT - dt);
      if (c[timerKey] <= 0 && c.z === 0) {
        c[timerKey] = (period === 'dusk' ? idleBase * 1.35 : idleBase) + Math.random() * 2.8;
        if ('nibbleT' in c && Math.random() < 0.48) {
          c.nibbleT = 1.8;
        } else {
          if ('nibbleT' in c) c.nibbleT = 0;
          const a = Math.atan2(c.hy - c.y, c.hx - c.x) + (Math.random() - 0.5) * 1.5;
          c.vx = Math.cos(a) * idleSpd; c.vy = Math.sin(a) * idleSpd; c.vz = hopVz; c.dir = c.vx >= 0 ? 1 : -1;
        }
      }
      if (c.z > 0 || c.vz !== 0) {
        const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
        if (!inAnyWater(nx, ny, 14)) { c.x = nx; c.y = ny; }
        c.vz -= grav * dt; c.z += c.vz * dt;
        if (c.z <= 0) { c.z = 0; c.vz = 0; c.vx = c.vy = 0; }
      }
    };

    activeChunks.forEach((key) => {
      const [cx, cy] = key.split(',').map(Number);
      const ch = getChunk(cx, cy);
      ch.props.forEach((p) => { if (p.shakeT > 0) p.shakeT = Math.max(0, p.shakeT - dt * 1.65); });
      ch.bunnies.forEach((b) => stepHopCritter(b, 'bunny', 3.0, 34, 84, 620));
      ch.squirrels.forEach((s) => stepHopCritter(s, 'squirrel', 2.6, 50, 88, 680));
      ch.fennecs.forEach((f) => stepHopCritter(f, 'fennec', 2.8, 46, 92, 650));
      ch.crabs.forEach((c) => {
        if (pal.night) { c.vx = 0; c.vy = 0; c.runLeft = 0; c.startleT = 0; return; }
        if (c.startleT > 0) c.startleT = Math.max(0, c.startleT - dt);
        const dMe = Math.hypot(c.x - me.x, c.y - me.y);
        if (dMe < 104 && (!c.runLeft || c.runLeft <= 0)) {
          triggerCritterFlee(c, 'crab', me.x, me.y);
        }
        if (c.runLeft > 0) {
          c.runLeft = Math.max(0, c.runLeft - dt);
          const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
          if (!inAnyWater(nx, ny, 8)) { c.x = nx; c.y = ny; }
          if (c.runLeft <= 0) { c.hx = c.x; c.hy = c.y; c.vx = 0; c.vy = 0; }
          return;
        }
        c.scuttleT -= dt;
        if (c.scuttleT <= 0) {
          c.scuttleT = 2.0 + Math.random() * 2.4;
          if (Math.random() < 0.45) { c.vx = 0; c.vy = 0; }
          else {
            const a = Math.atan2(c.hy - c.y, c.hx - c.x) + (Math.random() - 0.5) * 1.6;
            c.vx = Math.cos(a) * 26; c.vy = Math.sin(a) * 18; c.dir = c.vx >= 0 ? 1 : -1;
          }
        }
        if (c.vx || c.vy) {
          const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
          if (!inAnyWater(nx, ny, 8)) { c.x = nx; c.y = ny; }
        }
      });
    });

    if (!pal.night) {
      treeBirds.forEach((b) => {
        if (b.state === 'perched' && Math.hypot(b.x - me.x, b.y - me.y) < 76) b.perchT = Math.min(b.perchT, 0.04);
      });
    }

    if (!fly && !gesture && !zoomAnim && !me.flying && zoomOf() < 0.28) {
      const pull = 1 - Math.exp(-dt * 5.5);
      cam.tx += (0 - cam.tx) * pull;
      cam.ty += (0 - cam.ty) * pull;
      cam.tz += (0 - cam.tz) * pull;
      panV = { x: 0, y: 0 };
    } else if (me.flying && !gesture) {
      const a = 1 - Math.exp(-dt * 4.8);
      cam.tx += (me.x * 0.55 - cam.tx) * a;
      cam.ty += (me.y * 0.55 - cam.ty) * a;
      cam.tz += (0 - cam.tz) * a;
      panV = { x: 0, y: 0 };
    } else if (followCam && !gesture) {
      const a = 1 - Math.exp(-dt * 6.5);
      cam.tx += (me.x - cam.tx) * a;
      cam.ty += (me.y - cam.ty) * a;
      cam.tz += (terrainH(me.x, me.y) - cam.tz) * a;
      panV = { x: 0, y: 0 };
    } else if (!gesture && (panV.x || panV.y)) {
      cam.tx += panV.x * dt; cam.ty += panV.y * dt;
      cam.tz += (terrainH(cam.tx, cam.ty) - cam.tz) * Math.min(1, dt * 5);
      const d = Math.exp(-dt * 4.2); panV.x *= d; panV.y *= d;
      if (Math.hypot(panV.x, panV.y) < 4) panV = { x: 0, y: 0 };
    }

    const distFromGps = Math.hypot(me.x - 14, me.y - 32);
    const camFromGps = Math.hypot(cam.tx - 14, cam.ty - 32);
    gpsOriginBtn.dataset.atOrigin = String(placeIndex === 0 && distFromGps < 110 && camFromGps < 150 && zoomOf() > 0.55);

    // 同步圆形轮盘外环 6 大主题地域的当前所在高亮
    const curBiome = zoomOf() < 0.34 ? 'world_overview' : biomeAt(cam.tx, cam.ty);
    if (curBiome !== activeZoneKey) {
      activeZoneKey = curBiome;
      root.querySelectorAll('[data-zone]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.zone === curBiome)));
    }

    updateIpAnimation(t, dt);
    renderIpReview(t);
    if (!listEl.hidden && !forcePaint) return;
    forcePaint = false;
    render(t, dt);
    updatePinsAndBubbles();
    if (typeof window._rcSyncWorldPins === 'function') {
      window._rcSyncWorldPins((wx, wy) => {
        if (cam.D - (wy - cam.ty) * cosP - (terrainH(wx, wy) - cam.tz) * sinP < 50) return null;
        const k = projG(wx, wy);
        return { x: PX, y: PY, k, W: cam.W, H: cam.H, real: basemap === 'real' };
      });
    }
    if (!pickerEl.hidden) renderPickerCanvases(t);
  }

  /* ───────────────────────── 14. 列表（圆角正方形头像 + 去搭子类型文字） ───────────────────────── */
  const pickerEl = $r('.t2-picker');
  let draftPick = 'dada', pickerStarted = 0;
  function updatePickerLabel() {
    const name = CHAR_META[draftPick].name;
    $r('.t2-pgo').textContent = '出发';
    pickerEl.querySelectorAll('.t2-popt small').forEach(el => { el.hidden = refreshed; });
  }
  function openPicker() {
    closePopups(); hideIncoming();
    pickerStarted = performance.now();
    updatePickerLabel();
    pickerEl.hidden = false;
  }
  const PICKER_REST = { approach: 0, gait: 0, phase: 0, expression: 'smile' };
  function pickerGreeting(kind, elapsed) {
    const isLele = kind === 'lele';
    const stage = (elapsed + (isLele ? 340 : 0)) % (isLele ? 4910 : 4660);
    const ease = (a, b) => smooth01(Math.max(0, Math.min(1, (stage - a) / (b - a))));
    const gait = (isLele ? 0.68 : 0.62) * ease(380, 700) * (1 - ease(2140, 2570));
    // Stay front-facing. Step a little closer, then ease the framing back after the feet stop.
    const approach = ease(380, 2570) * (1 - ease(3040, 4570));
    const phase = Math.max(0, stage - 380) * (isLele ? 0.0084 : 0.0076);
    const blink = (stage > 185 && stage < 330) || (stage > 1330 && stage < 1500) || (stage > 3340 && stage < 3485);
    return { approach, gait, phase, expression: blink ? 'smile-blink' : 'smile' };
  }
  function renderPickerCanvases(t) {
    const calm = reducedMotion.matches;
    const elapsed = Math.max(0, t - pickerStarted);
    pickerEl.querySelectorAll('canvas[data-pcan]').forEach((can) => {
      // Use the CSS maximum, not the animated card's bounding box, to avoid reallocating during pop-in.
      const size = refreshed ? Math.ceil(112 * Math.max(2, dpr)) : 192;
      if (can.width !== size) { can.width = size; can.height = size; }
      const c = can.getContext('2d');
      const rasterScale = size / 192;
      c.setTransform(rasterScale, 0, 0, rasterScale, 0, 0);
      c.imageSmoothingQuality = refreshed ? 'high' : 'low';
      c.clearRect(0, 0, 192, 192);
      const k = can.dataset.pcan;
      const draft = ipVariant === 'draft';
      const { approach, gait, phase, expression } = calm || !draft ? PICKER_REST : pickerGreeting(k, elapsed);
      c.save();
      c.translate(96, 178 + 5.5 * approach);
      const projection = 1 + 0.058 * approach;
      c.scale(projection, projection);
      c.fillStyle = 'rgba(45,82,56,0.12)';
      c.beginPath(); c.ellipse(0, 0, 42, 10, 0, 0, 6.29); c.fill();
      const visual = drawCharacterSprite(c, k, {
        dir: 'front', gait: draft ? gait : !calm && draftPick === k ? 0.42 : 0,
        phase: draft ? phase : calm ? 0 : t * 0.007, flip: 1, flipAnim: 1, expression, night: pal.night,
      }, calm ? 0 : t, draft ? 134 : 148);
      can.dataset.frame = visual?.pose || '';
      can.dataset.swing = (visual?.swing || 0).toFixed(3);
      can.dataset.gait = gait.toFixed(3);
      can.dataset.approach = approach.toFixed(3);
      c.restore();
    });
  }
  pickerEl.addEventListener('click', (e) => {
    const opt = e.target.closest('[data-pick]');
    if (opt) {
      draftPick = opt.dataset.pick;
      pickerEl.querySelectorAll('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === draftPick)));
      updatePickerLabel();
      return;
    }
    if (e.target.closest('.t2-pgo')) {
      pickerChosen = true; pickerEl.hidden = true;
      switchCharacter(draftPick);
      toast(`你好，我是${CHAR_META[draftPick].name}！`);
    }
  });

  const menuEl = $r('.t2-menu');
  const placesEl = $r('.t2-places');
  const fwrap = $r('.t2-fwrap');
  const dwrap = $r('.t2-mwrap');
  const listEl = $r('.t2-list');
  const fullEl = $r('.t2-full');
  const dropSheetEl = $r('.t2-dwrap');
  const realMapEl = $r('.t2-realmap');
  const osmEl = $r('.t2-osm');
  let basemap = 'forest';

  function syncBasemapUI() {
    root.dataset.basemap = basemap;
    realMapEl.hidden = basemap !== 'real';
    osmEl.hidden = basemap !== 'real';
    root.querySelectorAll('[data-t2-base]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t2Base === basemap)));
  }
  function setBasemap(target) {
    basemap = target === 'real' ? 'real' : 'forest';
    syncBasemapUI();
    forcePaint = true;
  }
  syncBasemapUI();

  function closePopups() {
    if (!hotspot.hidden) showHotspot(false);
    menuEl.hidden = true;
    $r('.t2-more-btn').setAttribute('aria-expanded', 'false');
    placesEl.hidden = true;
  }
  canvas.addEventListener('pointerdown', e => {
    if (!menuEl.hidden || !placesEl.hidden || !hotspot.hidden) { e.stopImmediatePropagation(); closePopups(); }
  }, { capture: true });
  $r('.t2-more-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    const show = menuEl.hidden;
    closePopups(); fwrap.hidden = true;
    menuEl.hidden = !show;
    $r('.t2-more-btn').setAttribute('aria-expanded', String(show));
  });
  menuEl.addEventListener('click', (e) => {
    const bb = e.target.closest('[data-t2-base]');
    if (bb) { setBasemap(bb.dataset.t2Base); closePopups(); return; }
    const pb = e.target.closest('[data-p]');
    if (pb) { setTimeChoice(pb.dataset.p); return; }
    if (e.target.closest('.t2-open-filter')) { closePopups(); openFilter('map'); }
    else if (e.target.closest('.t2-stash-row')) { closePopups(); hideIncoming(); hiView = 'inbox'; paintHi(); }
  });

  function renderPlaceList(kw = '') {
    const q = kw.trim().toLowerCase();
    const rows = PLACES.map((p, i) => ({ p, i })).slice(1).filter(({ p }) => !q || p.name.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q));
    $r('.t2-plist').innerHTML = rows.map(({ p, i }) => `<button type="button" data-pidx="${i}" aria-current="${i === placeIndex}"><span>📍 ${p.name}</span><small>${p.sub}</small></button>`).join('')
      + (q && !rows.length ? '<div class="t2-empty">没有匹配的示例地点</div>' : '');
  }
  renderPlaceList();
  $r('.t2-loc').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = placesEl.hidden;
    closePopups(); fwrap.hidden = true;
    placesEl.hidden = !open;
    if (open) { $r('.t2-pinput').value = ''; renderPlaceList(''); }
  });
  $r('.t2-pgps').addEventListener('click', () => { closePopups(); returnToLiveGpsOrigin(); });
  $r('.t2-pinput').addEventListener('input', (e) => renderPlaceList(e.target.value));
  $r('.t2-plist').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    flyTo(Number(b.dataset.pidx));
  });

  const SORTS = [['relevance', '合拍度'], ['distance', '距离'], ['time', '时间']];
  function renderFilterBody() {
    const f = filter;
    const chip = (g, v, l, on) => `<button type="button" class="t2-chip" data-g="${g}" data-v="${v}" aria-pressed="${on}">${l}</button>`;
    $r('.t2-fbody').innerHTML = `
<div class="t2-fsec"><h5>排序依据</h5><div class="t2-chips">${SORTS.map(([v, l]) => chip('sort', v, l, f.sort === v)).join('')}</div></div>
<div class="t2-fsec"><h5>距离范围</h5><div class="t2-chips">${['不限', '1km', '3km', '5km', '10km'].map((d) => chip('dist', d, d, f.dist === d)).join('')}</div></div>
<div class="t2-fsec"><h5>出发时间</h5><div class="t2-chips">${chip('mode', '', '不限', !f.mode)}${chip('mode', '实时', '实时', f.mode === '实时')}${chip('mode', '预定', '预定', f.mode === '预定')}</div></div>
<div class="t2-fsec"><h5>搭子类型</h5><div class="t2-types"><button type="button" class="t2-type" data-g="type" data-v="" aria-pressed="${!f.types.length}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/></svg>全部</button>${TYPES.map(([t]) => `<button type="button" class="t2-type" data-g="type" data-v="${t}" aria-pressed="${f.types.includes(t)}">${typeIcon(t)}${t}</button>`).join('')}</div></div>
<div class="t2-fsec"><h5>学校与身份</h5><div class="t2-chips">${chip('school', 'any', '不限', f.school === 'any')}${chip('school', 'same', '同校', f.school === 'same')}${chip('school', 'other', '外校', f.school === 'other')}${chip('ident', 'student', '在读', f.ident === 'student')}${chip('ident', 'alumni', '毕业', f.ident === 'alumni')}</div></div>`;
  }
  function openFilter(anchor = 'list') {
    closePopups(); dwrap.hidden = true; closeDropSheet();
    fwrap.dataset.anchor = anchor;
    renderFilterBody();
    fwrap.hidden = false;
  }
  function closeFilter() { fwrap.hidden = true; }
  $r('.t2-fbody').addEventListener('click', (e) => {
    const b = e.target.closest('[data-g]'); if (!b) return;
    const g = b.dataset.g, v = b.dataset.v;
    if (g === 'type') filter.types = v ? (filter.types.includes(v) ? filter.types.filter((x) => x !== v) : filter.types.concat(v)) : [];
    else if (g === 'ident') filter.ident = filter.ident === v ? '' : v;
    else filter[g] = v;
    const st = $r('.t2-fbody').scrollTop;
    applyFilterLive(); renderFilterBody();
    $r('.t2-fbody').scrollTop = st;
  });
  $r('.t2-fdim').addEventListener('click', closeFilter);
  $r('.t2-done').addEventListener('click', closeFilter);
  $r('.t2-reset').addEventListener('click', () => { const keepQ = filter.q; filter = defaultFilter(); filter.q = keepQ; applyFilterLive(); renderFilterBody(); });

  const quickEl = $r('.t2-quick');
  let qDrag = null, qDragged = false;
  quickEl.addEventListener('pointerdown', (e) => { qDrag = { x: e.clientX, sl: quickEl.scrollLeft }; qDragged = false; });
  window.addEventListener('pointermove', (e) => {
    if (!qDrag) return;
    const dx = e.clientX - qDrag.x;
    if (Math.abs(dx) > 5) { qDragged = true; quickEl.classList.add('drag'); quickEl.scrollLeft = qDrag.sl - dx; }
  });
  window.addEventListener('pointerup', () => { qDrag = null; quickEl.classList.remove('drag'); setTimeout(() => { qDragged = false; }, 0); });

  const sqAvatarHtml = (m) => `<span class="t2-av-sq"><img alt="" src="${m.av}">${m.real ? '<i class="t2-sq-real"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41Z"/></svg></i>' : ''}</span>`;

  function mateCardHtml(m) {
    const tier = matchTier(m.match);
    const rem = Math.max(0, m.max - m.cur);
    return `<article class="t2-card" data-cid="${m.id}">
        <div class="t2-chead">
          <div class="t2-cuser">${sqAvatarHtml(m)}<span class="t2-cnick">${m.nick}</span><span class="t2-cschool">· ${m.school}</span></div>
          ${tier ? `<span class="t2-tier ${tier.cls}">${tier.text}</span>` : ''}
        </div>
        <div class="t2-ctitle">${m.title}</div>
        <div class="t2-cfoot">
          <span class="t2-cmeta">${m.when} · 距你 ${fmtKm(m.km)}</span>
          <span class="t2-cspot">${rem > 0 ? `差 ${rem} 人` : '已满员'}<i>›</i></span>
        </div>
      </article>`;
  }

  // 列表视图：圆角正方形头像（对齐我的主页）+ 去掉搭子类型文字，左下仅呈现「时间 · 距你 xxxm」
  function renderList() {
    $r('.t2-seg').innerHTML = SORTS.map(([v, l]) => `<button type="button" data-sort="${v}" aria-pressed="${filter.sort === v}">${l}</button>`).join('');
    const rows = dropListIds ? visibleMates.filter(m => dropListIds.includes(m.id)) : visibleMates;
    $r('.t2-lcnt').textContent = dropListIds ? `聚合点 · ${rows.length} 条` : `附近 10 km · ${rows.length} 条`;
    const prevSL = quickEl.scrollLeft;
    quickEl.innerHTML = `<button type="button" class="t2-chip" data-qtype="" aria-pressed="${!filter.types.length}">全部</button>`
      + TYPES.map(([t]) => `<button type="button" class="t2-chip" data-qtype="${t}" aria-pressed="${filter.types.length === 1 && filter.types[0] === t}">${t}</button>`).join('');
    quickEl.scrollLeft = prevSL;

    $r('.t2-cards').innerHTML = rows.length ? rows.map(mateCardHtml).join('') : '<div class="t2-empty">没有找到符合条件的搭子，试试清空搜索或放宽筛选～</div>';
  }

  $r('.t2-sinput').addEventListener('input', (e) => { filter.q = e.target.value; $r('.t2-sclear').hidden = !filter.q; applyFilterLive(); });
  $r('.t2-sclear').addEventListener('click', () => { $r('.t2-sinput').value = ''; filter.q = ''; $r('.t2-sclear').hidden = true; applyFilterLive(); });
  $r('.t2-sfilter').addEventListener('click', () => (fwrap.hidden ? openFilter('list') : closeFilter()));
  $r('.t2-lback').addEventListener('click', () => setView('map'));
  $r('.t2-view-btn').addEventListener('click', () => setView('list'));

  listEl.addEventListener('click', (e) => {
    if (qDragged) return;
    const sb = e.target.closest('[data-sort]'); if (sb) { filter.sort = sb.dataset.sort; applyFilterLive(); return; }
    const qb = e.target.closest('[data-qtype]'); if (qb) { const v = qb.dataset.qtype; filter.types = v ? [v] : []; applyFilterLive(); return; }
    const card = e.target.closest('.t2-card'); if (card) openFullDetail(card.dataset.cid, 'list');
  });

  const CN_COUNT = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  function renderDropSheet() {
    const rows = dropSheetIds ? visibleMates.filter(m => dropSheetIds.includes(m.id)) : [];
    if (!rows.length) return false;
    $r('.t2-dtitle').textContent = `这里有${CN_COUNT[rows.length] || rows.length}个搭子`;
    $r('.t2-dcards').innerHTML = rows.map(mateCardHtml).join('');
    $r('.t2-dcards').scrollTop = 0;
    return true;
  }
  function openDropSheet(ids) {
    if (!ids || !ids.length) return;
    closePopups(); closeFilter(); dwrap.hidden = true;
    focusedMateId = null;
    if (zoomAnim && zoomAnim.focusId) zoomAnim = null;
    dropSheetIds = [...new Set(ids)];
    if (!renderDropSheet()) { dropSheetIds = null; return; }
    dropSheetEl.hidden = false;
    fullEl.hidden = true;
    if (layout.done) updatePinsAndBubbles();
  }
  function closeDropSheet() {
    const was = !dropSheetEl.hidden || !!dropSheetIds;
    dropSheetEl.hidden = true;
    dropSheetIds = null;
    if (was && active && layout.done) updatePinsAndBubbles();
  }
  $r('.t2-dclose').addEventListener('click', closeDropSheet);
  $r('.t2-ddim').addEventListener('click', closeDropSheet);
  $r('.t2-dcards').addEventListener('click', (e) => {
    const card = e.target.closest('.t2-card');
    if (card) openFullDetail(card.dataset.cid, 'sheet');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !active) return;
    if (!fullEl.hidden) { fullEl.querySelector('.t2-fback')?.click(); return; }
    if (!dropSheetEl.hidden) closeDropSheet();
  });

  function setView(v, ids = null) {
    closeDropSheet(); closePopups(); closeFilter(); dwrap.hidden = true;
    focusedMateId = null;
    const isList = v === 'list';
    dropListIds = isList ? ids : null;
    if (isList) { hideIncoming(); resetStick(); }
    listEl.hidden = !isList;
    $r('.t2-top').hidden = isList;
    stick.hidden = isList;
    gpsOriginBtn.hidden = isList;
    if (isList) renderList(); else measureTools();
    forcePaint = true;
  }

  function focusMateFromOverview(id) {
    const m = visibleMates.find((x) => x.id === id);
    if (!m || fly) return;
    closePopups(); closeFilter(); closeDropSheet(); dwrap.hidden = true;
    focusedMateId = id;
    followCam = false; panV = { x: 0, y: 0 };
    if (reducedMotion.matches) {
      zoomAnim = null;
      cam.D = cam.D0 / DEFAULT_ZOOM();
      cam.tx = m.x; cam.ty = m.y; cam.tz = terrainH(m.x, m.y);
      syncTrig(); updatePinsAndBubbles(); forcePaint = true;
    } else {
      animateZoom(DEFAULT_ZOOM(), 360, { x: m.x, y: m.y }, id);
    }
    wakeIp();
  }

  function openMapCard(id) {
    const m = MATES.find((x) => x.id === id); if (!m) return;
    closePopups(); closeFilter(); closeDropSheet();
    focusedMateId = null;
    if (zoomAnim && zoomAnim.focusId) zoomAnim = null;
    const tier = matchTier(m.match);
    const rem = Math.max(0, m.max - m.cur);
    $r('.t2-mcard').innerHTML = `
      <div class="t2-chead">
        <div class="t2-cuser">${sqAvatarHtml(m)}<span class="t2-cnick">${m.nick}</span><span class="t2-cschool">· ${m.same ? '同校' : m.school}</span></div>
        ${tier ? `<span class="t2-tier ${tier.cls}">${tier.text}</span>` : ''}
      </div>
      <div class="t2-ctitle" style="margin:10px 0 8px">${m.title}</div>
      <div class="t2-cfoot"><span class="t2-cmeta">${m.when} · 距你 ${fmtKm(m.km)}</span><span class="t2-cspot">${rem > 0 ? `差 ${rem} 人` : '已满员'}</span></div>
      <div class="t2-macts"${m.id === viewingAs ? ' style="grid-template-columns:1fr"' : ''}>${m.id === viewingAs ? '' : '<button type="button" class="t2-mhi">打个招呼</button>'}<button type="button" class="t2-mgo">${m.id === viewingAs ? '查看我的搭子贴' : '去看看'}</button></div>`;
    dwrap.hidden = false;
    const greet = $r('.t2-mcard .t2-mhi');
    if (greet) greet.onclick = () => openGreeting(m.id);
    $r('.t2-mgo').onclick = () => { dwrap.hidden = true; openFullDetail(m.id, 'map'); };
  }
  $r('.t2-mdim').addEventListener('click', () => { dwrap.hidden = true; });

  function openFullDetail(id, from) {
    const m = profileFor(id); if (!m) return;
    if (from !== 'sheet') closeDropSheet();
    focusedMateId = null;
    hideIncoming();
    const local = MATES.find(x => x.id === id);
    const tier = matchTier(m.match);
    fullEl.innerHTML = `
      <div class="t2-fhead"><button type="button" class="t2-fback" aria-label="返回">←</button><b style="font:700 15px yuan,sans-serif">${m.type}搭子详情</b></div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><h3 style="margin:0;font:700 17px/1.4 yuan,sans-serif">${m.title}</h3>${tier ? `<span class="t2-tier ${tier.cls}">${tier.text}</span>` : ''}</div>
      <div class="t2-cuser" style="margin-top:12px">${sqAvatarHtml(m)}<span class="t2-cnick">${m.nick}</span><span class="t2-cschool">· ${m.school}${m.real ? ' · 已实名' : ''} · 信用 ★ ${m.credit}</span></div>
      <div class="t2-fbox"><div style="font:700 12px yuan,sans-serif;margin-bottom:6px">邀约信息</div><div style="font:12px/1.8 yuan,sans-serif">🕒 时间：${m.when}（${m.mode}）<br>${local ? `📏 距离：距「${PLACES[placeIndex].name}」约 ${fmtKm(local.km)}<br>` : ''}👥 名额：当前 ${m.cur}/${m.max} 人</div></div>
      <div class="t2-fbox"><div style="font:700 12px yuan,sans-serif;margin-bottom:6px">想法与要求</div><div style="font:12.5px/1.7 yuan,sans-serif">${m.detail}</div></div>
      <div class="t2-macts" style="margin-top:auto;padding-top:16px"><button type="button" class="t2-mhi" data-dact="chat">私信沟通</button><button type="button" class="t2-mgo" data-dact="join">申请加入搭子</button></div>`;
    fullEl.hidden = false;
    fullEl.querySelector('.t2-fback').onclick = () => {
      fullEl.hidden = true;
      if (from === 'list') listEl.hidden = false;
      if (from === 'inbox') { hiView = 'inbox'; paintHi(); }
      if (from === 'sheet') {
        if (dropSheetIds) dropSheetEl.hidden = false;
        else closeDropSheet();
      }
    };
    fullEl.querySelector('[data-dact="chat"]').onclick = () => toast('进入与 ' + m.nick + ' 的会话');
    fullEl.querySelector('[data-dact="join"]').onclick = () => toast('触发报名流程');
  }

  let toastTimer = 0;
  function toast(text, ms = 1700) {
    toastEl.textContent = text; toastEl.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toastEl.hidden = true; }, ms);
  }

  /* ───────────────────────── 15. 设计室右侧控制面板 ───────────────────────── */
  let hiddenNodes = [];
  let ipReviewMode = 'front', ipReviewStarted = 0;
  function renderIpReview(t) {
    const area = studio?.querySelector('.t2-ip-review');
    if (!area || !active) return;
    const mode = ipReviewMode;
    const night = pal.night || mode === 'rest';
    if (area.dataset.night !== String(night)) area.dataset.night = String(night);
    const elapsed = reducedMotion.matches ? 0 : Math.max(0, t - ipReviewStarted);
    const jumping = mode === 'jump';
    // Freeze at a representative pose if the reviewer prefers reduced motion.
    const u = reducedMotion.matches ? 0.5 : Math.min(1, (elapsed % 1450) / 610);
    const lift = jumping ? 4 * u * (1 - u) * 32 : 0;
    const state = {
      dir: mode === 'walk' ? (ipVariant === 'legacy' ? 'side' : 'front') : mode,
      gait: (mode === 'walk' || mode === 'side') && !reducedMotion.matches ? 0.88 : 0,
      phase: elapsed * 0.009,
      puddingY: mode === 'jump' && !reducedMotion.matches ? Math.sin(elapsed * 0.018) * 0.06 * Math.max(0, 1 - lift / 20) : 0,
      airborne: jumping && lift > 3,
      rest: mode === 'rest',
      expression: mode === 'walk' ? faceOnWalk(elapsed) : undefined,
      night,
      flip: 1, flipAnim: 1,
      squash: jumping && u > 0.94 ? Math.max(0, 1 - (elapsed % 1450 - 610) / 160) : 0,
    };
    area.querySelectorAll('canvas[data-ip-specimen]').forEach((can) => {
      const c = can.getContext('2d');
      c.clearRect(0, 0, can.width, can.height);
      c.save();
      c.translate(can.width * 0.5, can.height - 22);
      c.fillStyle = night ? 'rgba(0,0,0,.24)' : 'rgba(54,91,63,.14)';
      c.beginPath(); c.ellipse(0, 2, (state.rest ? 49 : 40) - lift * 0.34, 7 - lift * 0.08, 0, 0, Math.PI * 2); c.fill();
      c.translate(0, -lift);
      const visual = drawCharacterSprite(c, can.dataset.ipSpecimen, state, reducedMotion.matches ? 0 : t, 172);
      can.dataset.frame = visual?.pose || '';
      can.dataset.glow = (visual?.glow || 0).toFixed(3);
      can.dataset.swing = (visual?.swing || 0).toFixed(3);
      c.restore();
    });
  }

  function setMode(mode, opts = {}) {
    const on = mode === 'after' || mode === 'release';
    studio?.querySelectorAll('[data-t2-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t2Mode === mode)));
    if (!on) {
      if (!active) return;
      dropSheetEl.hidden = true; dropSheetIds = null; focusedMateId = null;
      resetStick(); closePopups();
      active = false; cancelAnimationFrame(raf); root.hidden = true;
      closeHi(); hideIncoming();
      basemap = 'forest'; syncBasemapUI();
      hiddenNodes.forEach((el) => el.classList.remove('t2-hide')); hiddenNodes = [];
      return;
    }
    if (mode === 'release' && hasTools()) chooseControls('current');
    const next = mode === 'after';
    if (active && refreshed === next) return;
    if (!active && typeof switchPage === 'function') switchPage('map');
    if (!active) {
      hiddenNodes = [...phone.children].filter((el) => el !== root && !el.matches('.status,.bottom-nav,.app-page,#app-modal,.toast,svg,script,style') && !el.hidden && getComputedStyle(el).display !== 'none');
      hiddenNodes.forEach((el) => el.classList.add('t2-hide'));
    }
    resetStick();
    active = true; refreshed = next;
    dropSheetEl.hidden = true; dropSheetIds = null; focusedMateId = null;
    basemap = 'forest'; syncBasemapUI();
    compactPins = false;
    root.dataset.revision = refreshed ? 'new' : 'old';
    $r('.t2-stash-row').hidden = !refreshed;
    $r('.t2-world-time').textContent = refreshed ? '世界时段' : '森林时段';
    updatePlaceLabel(); updatePickerLabel();
    closeHi(); hideIncoming(); fullEl.hidden = true; setView('map');
    root.hidden = false; layout.done = false; layout(); lastT = 0;
    cam.tx = me.x; cam.ty = me.y; cam.tz = terrainH(me.x, me.y); followCam = true;
    cam.deg = cam.targetDeg = DEFAULT_PITCH(); syncTrig();
    fly = null; zoomAnim = null; wakeIp();
    if (!pickerChosen && !opts.skipPicker) openPicker();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  new MutationObserver(() => {
    if (!active) return;
    const page = phone.dataset.currentPage;
    root.style.visibility = page && page !== 'map' ? 'hidden' : '';
    if (page !== 'map') { hideIncoming(); resetStick(); dropSheetEl.hidden = true; dropSheetIds = null; focusedMateId = null; }
    wakeIp();
  }).observe(phone, { attributes: true, attributeFilter: ['data-current-page'] });
  new ResizeObserver(() => { if (active) { layout(); forcePaint = true; } }).observe(root);

  const studio = null;

  function walkToNearest() {
    let best = null, bd = 1e9;
    visibleMates.forEach((m) => { const d = Math.hypot(m.x - me.x, m.y - me.y); if (d < bd) { bd = d; best = m; } });
    if (best) appearAt(best.x - 24, best.y + 26);
    return best && best.id;
  }

  applyFilterLive();
  updatePlaceLabel(); syncHiCount();
  setTimeChoice('morning');
  setMode('after', { skipPicker: true });
  chooseControls('arc');

  window.t2MapPreview = {
    setMode, switchCharacter, setTimeChoice, flyTo, flyToZone, zoomWorldOverview, returnToLiveGpsOrigin, appearAt, doJump, openFilter, closeFilter, setView, openMapCard, openFullDetail, walkToNearest, triggerIncomingGreet,
    setBasemap, openDropSheet, closeDropSheet, chooseControls,
    dismissPicker: (k = 'dada') => { pickerChosen = true; pickerEl.hidden = true; switchCharacter(k); },
    setPitch: (deg) => { cam.deg = cam.targetDeg = Math.max(18, Math.min(56, deg)); syncTrig(); forcePaint = true; },
    walkTo: (x, y) => { if (me.perched) performNatureAction('unclimb'); input.walk = { x, y }; followCam = true; },
    teleport: (x, y) => appearAt(x, y),
    zoomTo: (z) => {
      zoomAnim = null; focusedMateId = null;
      cam.D = cam.D0 / z;
      if (z < 0.28) { followCam = false; cam.tx = 0; cam.ty = 0; cam.tz = 0; }
      syncTrig(); forcePaint = true;
    },
    pan: (dx, dy) => { followCam = false; cam.tx += dx; cam.ty += dy; forcePaint = true; },
    triggerNature: () => { if (nearbyAction) performNatureAction(nearbyAction.kind); },
    enterPavilion: () => {
      const pav = getChunk(Math.floor(PAV.x / CH), Math.floor(PAV.y / CH)).props.find((p) => p.k === 'pav');
      if (pav) { me.sitting = false; performNatureAction('pav', pav); }
    },
    matesGeo: () => visibleMates.map((m) => ({ id: m.id, nick: m.nick, title: m.title, km: Number(m.km.toFixed(2)), x: Math.round(m.x), y: Math.round(m.y), biome: biomeAt(m.x, m.y) })),
    state: () => ({ active, kind: me.kind, timeMode, period, zoom: zoomOf(), place: PLACES[placeIndex].name, basemap }),
  };

  window.campus = {
    reset() {
      fullEl.hidden = true; closeHi(); closeDropSheet(); setView('map');
      fly = zoomAnim = null; panV = { x: 0, y: 0 }; resetStick();
      setBasemap('forest');
      placeIndex = 0; placeMates(); updatePlaceLabel();
      Object.assign(me, { x: 14, y: 32, z: 0, vx: 0, vy: 0, vz: 0, flyTier: 0, flying: false, perched: null, sitting: false });
      input.walk = null; followCam = true;
      Object.assign(cam, { tx: 14, ty: 32, tz: terrainH(14, 32), D: cam.D0 / DEFAULT_ZOOM(), deg: DEFAULT_PITCH(), targetDeg: DEFAULT_PITCH() });
      syncTrig(); syncFlightUi(true); applyFilterLive(); forcePaint = true; wakeIp();
    },
    detail(id) { fullEl.hidden = true; closeHi(); setView('map'); openFullDetail(id, 'map'); },
    greet: openGreeting, setView, openMapCard, zoomWorldOverview, flyToZone, flyTo,
    switchCharacter, setTimeChoice, setBasemap,
    entries: () => MATES.filter((m) => m.id !== viewingAs),
    pose: () => [cam.tx, cam.ty, cam.D, me.x, me.y],
  };
})();
