// StarFun AI · 四页协同 + 双 IP 场景 AI 智能体离线交互原型（仅虚构样例）
const roadshowArtwork = {"lawnConcert": "assets/rc-lawnConcert.webp", "lawnPicnic": "assets/rc-lawnPicnic.webp", "concertDrink": "assets/rc-concertDrink.webp", "dessertTable": "assets/rc-dessertTable.webp", "campusBeidalou": "assets/rc-campusBeidalou.webp", "loungeGame": "assets/rc-loungeGame.webp", "cafeCups": "assets/rc-cafeCups.webp", "storeFront": "assets/rc-storeFront.webp", "avFemale": "assets/rc-avFemale.webp", "avMale": "assets/rc-avMale.webp", "avSmile": "assets/rc-avSmile.webp", "dadaIcon": "assets/rc-dadaIcon.webp", "leleIcon": "assets/rc-leleIcon.webp", "dadaNew": "assets/rc-dadaNew.webp", "dadaBlink": "assets/rc-dadaBlink.webp", "dadaHappy": "assets/rc-dadaHappy.webp", "leleNew": "assets/rc-leleNew.webp", "leleBlink": "assets/rc-leleBlink.webp", "leleHappy": "assets/rc-leleHappy.webp", "leleEnv": "assets/rc-leleEnv.webp"};

(() => {
  const phone = document.getElementById('phone');
  if (!phone) return;
  const pageEls = {
    square: document.getElementById('page-square'),
    messages: document.getElementById('page-messages'),
    profile: document.getElementById('page-profile'),
  };
  const toastEl = document.getElementById('toast');
  let toastTimer = 0;
  function showShellToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }

  window.switchPage = function switchPage(name) {
    if (!['map', 'square', 'messages', 'profile'].includes(name)) return;
    phone.dataset.currentPage = name;
    Object.entries(pageEls).forEach(([k, el]) => {
      if (el) el.hidden = (k !== name);
    });
    phone.querySelectorAll('.bottom-nav button[data-page]').forEach((b) => {
      const on = b.dataset.page === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };

  phone.querySelectorAll('.bottom-nav button[data-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      window.switchPage(b.dataset.page || 'map');
    });
  });

  // 消息页初始会话列表（点任意会话可打开真实交互单聊 / 群聊与 AI 嘴替 + @乐乐 破冰游戏）
  const threads = [
    { id: 'group', avatar: roadshowArtwork.dadaIcon, isGroup: true, name: '周末一起去草坪 · 活动群', time: '09:42', preview: '阿哲：草坪靠近银杏树那边空地很大，带野餐垫直冲！', unread: 3 },
    { id: 'friend1', avatar: roadshowArtwork.avMale, isGroup: false, name: '阿哲 · 南大文学院', time: '09:18', preview: '紫金山夜爬记得多带一件薄冲锋衣呀～', unread: 1 },
    { id: 'friend2', avatar: roadshowArtwork.avFemale, isGroup: false, name: '林小鹿 · 计算机学院', time: '昨天', preview: '黑胶市集我投完票啦，周末逛摊叫我！', unread: 0 },
    { id: 'friend3', avatar: roadshowArtwork.avSmile, isGroup: false, name: '周周 · 胶片扫街', time: '昨天', preview: '北大楼银杏落叶超好看，照片发你啦。', unread: 0 },
  ];
  const threadList = document.getElementById('thread-list');
  const threadQuery = document.getElementById('thread-query');
  const unreadOnlyBtn = document.getElementById('unread-only');
  let unreadOnly = false;

  function renderThreads() {
    if (!threadList) return;
    const q = (threadQuery?.value || '').trim().toLowerCase();
    const list = threads.filter((t) => (!unreadOnly || t.unread > 0) && (!q || (t.name + t.preview).toLowerCase().includes(q)));
    threadList.innerHTML = list.length ? list.map((t) => `
      <button type="button" class="conversation" data-thread="${t.id}">
        <span class="round-avatar ${t.isGroup ? 'group' : ''}">
          <img src="${t.avatar}" alt=""/>
          ${t.unread ? `<span class="thread-count">${t.unread}</span>` : ''}
        </span>
        <span class="thread-copy">
          <span class="thread-title"><span>${t.name}</span><time>${t.time}</time></span>
          <span class="thread-preview">${t.preview}</span>
        </span>
      </button>`).join('') : '<p style="text-align:center;opacity:.6;padding:24px 0;font-size:12px">暂无匹配的会话</p>';
  }
  renderThreads();
  if (threadQuery) threadQuery.addEventListener('input', renderThreads);
  if (unreadOnlyBtn) {
    unreadOnlyBtn.addEventListener('click', () => {
      unreadOnly = !unreadOnly;
      unreadOnlyBtn.setAttribute('aria-pressed', String(unreadOnly));
      unreadOnlyBtn.textContent = unreadOnly ? '显示全部' : '只看未读';
      renderThreads();
    });
  }

  // 我的页记录切换 & 快捷入口交互
  const records = {
    saved: [
      { img: roadshowArtwork.lawnConcert, title: '操场草坪民谣与飞盘之夜', meta: '周六 19:00 · 仙林校区一二组团草坪' },
      { img: roadshowArtwork.cafeCups, title: '青岛路复古咖啡与胶片屋', meta: '收藏好店 · 同校 2 个自习拼杯进行中' },
    ],
    posts: [
      { img: roadshowArtwork.campusBeidalou, title: '鼓楼北大楼秋日胶片扫街', meta: '20 分钟前 · 24 赞 · 6 评论' },
    ],
    activities: [
      { img: roadshowArtwork.lawnPicnic, title: '午后暖阳野餐与桌游局', meta: '进行中 · 已确认 7/12 人' },
    ],
    mates: [
      { img: roadshowArtwork.concertDrink, title: '仙林晚风慢跑搭子', meta: '已点亮星迹 · 同行 3 位同学' },
    ],
  };
  let curProfileTab = 'saved';
  const recordsBox = document.getElementById('profile-records');
  function renderProfileRecords() {
    if (!recordsBox) return;
    const rows = records[curProfileTab] || [];
    recordsBox.innerHTML = rows.map((r) => `
      <div class="profile-record">
        <img src="${r.img}" alt=""/>
        <div><strong>${r.title}</strong><small>${r.meta}</small></div>
      </div>`).join('');
  }
  renderProfileRecords();
  phone.querySelectorAll('[data-profile-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      curProfileTab = b.dataset.profileTab;
      phone.querySelectorAll('[data-profile-tab]').forEach((x) => {
        const on = x === b;
        x.classList.toggle('on', on);
        x.setAttribute('aria-selected', String(on));
      });
      renderProfileRecords();
    });
  });

  phone.addEventListener('click', (e) => {
    const actBtn = e.target.closest('[data-me-act]');
    if (actBtn) {
      const act = actBtn.dataset.meAct;
      if (act === 'cert') window.roadshowColdstartPreview?.openOnsiteScanFlow?.();
      else if (act === 'send') showShellToast('校友邀请函预览：剩余 3 张邀请函（作品集演示态）');
      return;
    }
    const toastBtn = e.target.closest('[data-me-toast]');
    if (toastBtn) {
      showShellToast(toastBtn.dataset.meToast + ' · 已在作品集预览模式展示入口');
      return;
    }
    const hubBtn = e.target.closest('[data-hub]');
    if (hubBtn) {
      showShellToast('互动提醒示例：同校同学赞并回应了你的校园动态');
      return;
    }
    const manageBtn = e.target.closest('[data-manage]');
    if (manageBtn) {
      window.switchPage('profile');
      showShellToast(manageBtn.dataset.manage === 'activities' ? '已定位到我的活动记录' : '已定位到我的搭子记录');
      return;
    }
    const statBtn = e.target.closest('[data-profile-list]');
    if (statBtn) {
      showShellToast(statBtn.dataset.profileList + '列表（虚构样例预览）');
      return;
    }
    if (e.target.closest('#edit-profile')) {
      showShellToast('个人资料编辑（演示模式：当前保持默认展示）');
    }
  });
})();

/**
 * 2026-12-24 路演冷启动运营 & 线下扫码认证 · 真机对齐 4 Tab 原地全流程交互原型（T0 v3）
 *
 * 按维护者最新全套反馈迭代收口：
 * 1. 素材全面换新：启用新版 3D 人物头像（female/male/unset）+ 真实中国校园草坪音乐节/野餐/北大楼/门店实拍图，彻底移除旧外国头像图库；
 * 2. 广场「活动」严格区分两种活动结构与详情：
 *    - 个人/组织自发组织的活动：卡片显已确认人数（如 12/20 人），详情为真机同款单群报名页（已确认名单 + 活动安排 + 我要报名/进活动群聊）；
 *    - 采集的「校园社团」公示活动 &「周边好去处」：卡片显小队/拼团数，详情带同行小队列表（申请参团/进团群聊/发起新拼团）；
 * 3. 「校内活动」改名「校园社团」（去掉多余的「南大已认证」黄条，子标签不含「附近」）；
 * 4. 广场「默契盲盒」补齐完整后续闭环：3 题轻答 → 揭晓全部默契度 ≥ 90% 同校用户（不限数量）→ 推荐共玩活动 + 双人打卡任务留痕入回忆相册；
 * 5. 「我的」页消除双横条堆叠：将「校园星图」自然融入上方 2×2 快捷方格（认证中心 / 校园星图 / 加入我们 / 产品建议），下方仅保留 1 条邀请好友暖光条；
 * 6. 地图 R5 右侧手柄 + ⋯ 现场扫码认证（同屏下方填 6 位短码）+ 设置内 admin 出码大屏 + 聊天右上角日历与删历史记录。
 */
(() => {
  const boot = () => {
    const phone = document.querySelector('.phone');
    const square = document.getElementById('page-square');
    const messages = document.getElementById('page-messages');
    const profile = document.getElementById('page-profile');
    if (!phone || !square || !messages || !profile || document.getElementById('rc-style')) return;

    const art = typeof roadshowArtwork !== 'undefined' ? roadshowArtwork : {};
    Object.keys(art).forEach((key) => { art[key] += '?v=20261228a'; });

    const IC = {
      back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
      close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
      qr: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v3h-1M14 20h7"/></svg>`,
      calendar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/></svg>`,
      spark: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.2 6.2L20.5 11l-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.3Z"/></svg>`,
      pin: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.6-6-10.5a6 6 0 1 1 12 0C18 15.4 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.2"/></svg>`,
      store: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/></svg>`,
      link: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.2 4.7"/><path d="M14 11a5 5 0 0 0-7.1 0L4.1 13.8a5 5 0 0 0 7.1 7.1l1.5-1.5"/></svg>`,
      chat: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-1.9 5.4A8.5 8.5 0 0 1 6.7 19L3 20l1.1-3.5A8.5 8.5 0 1 1 21 11.5Z"/></svg>`,
      users: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.75"/></svg>`,
      screen: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/></svg>`,
      trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>`,
      check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
      shield: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 5-3.2 8.7-7 10-3.8-1.3-7-5-7-10V6l7-3Z"/><path d="m9.5 12 1.8 1.8 3.6-3.8"/></svg>`,
      edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
      event: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>`,
      clock: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
      guide: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 10.5h.01M15 10.5h.01M9.2 14.2c.8 1 1.8 1.5 2.8 1.5s2-.5 2.8-1.5"/></svg>`,
      star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 16.6l-5.6 3 1.1-6.2-4.6-4.4 6.3-.9Z"/></svg>`,
      filter: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
      // 真机同款简约形状 + 森林绿/暖阳金无描边双色面性图标（我的页 44px 快捷格）
      slotCert: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="7.5" r="4" fill="var(--primary,#2F554A)"/><path d="M3.5 19.5c0-3.6 3.1-6 7-6 1.5 0 2.9.4 4.1 1.1a5.4 5.4 0 0 0-1.6 3.9c0 .34.03.67.1 1H3.5Z" fill="var(--primary,#2F554A)" fill-opacity=".86"/><circle cx="17.8" cy="17.2" r="4.2" fill="var(--accent,#E8B94A)"/><path d="m16.1 17.2 1.2 1.2 2.4-2.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      slotStar: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M7 16.5 12 11l6.5-4.2M12 11l5.2 6.6" stroke="var(--primary,#2F554A)" stroke-opacity=".35" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="11" r="3.4" fill="var(--primary,#2F554A)"/><circle cx="18.5" cy="6.8" r="2.7" fill="var(--accent,#E8B94A)"/><circle cx="7" cy="16.5" r="2.4" fill="var(--accent,#E8B94A)"/><circle cx="17.2" cy="17.6" r="2" fill="var(--primary,#2F554A)" fill-opacity=".55"/></svg>`,
      slotJoin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M18.2 5.2 9.4 8.8H5.6A2.6 2.6 0 0 0 3 11.4v1.2a2.6 2.6 0 0 0 2.6 2.6h1l1.2 3.4a1.2 1.2 0 0 0 1.14.8h1.2a1 1 0 0 0 .95-1.32L10 15.2l8.2 3.6a1.1 1.1 0 0 0 1.54-1V6.2a1.1 1.1 0 0 0-1.54-1Z" fill="var(--primary,#2F554A)"/><path d="M21.2 9.4a4.2 4.2 0 0 1 0 5.2" stroke="var(--accent,#E8B94A)" stroke-width="2.2" stroke-linecap="round"/><circle cx="17.2" cy="12" r="1.5" fill="var(--accent,#E8B94A)"/></svg>`,
      slotSuggest: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M10.2 3.2 12 8.2l5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8 1.8-5Z" fill="var(--primary,#2F554A)"/><path d="M17.8 13.4 18.8 16.2l2.8 1-2.8 1-1 2.8-1-2.8-2.8-1 2.8-1 1-2.8Z" fill="var(--accent,#E8B94A)"/></svg>`,
      forestShop: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 10.5 6 5h12l2 5.5c0 1.5-1.2 2.7-2.7 2.7-1.1 0-2-.6-2.4-1.5-.4.9-1.3 1.5-2.4 1.5s-2-.6-2.4-1.5c-.4.9-1.3 1.5-2.4 1.5A2.7 2.7 0 0 1 4 10.5Z" fill="var(--accent,#E8B94A)"/><path d="M5.5 13.5h13v5.5a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19v-5.5Z" fill="var(--primary,#2F554A)"/><rect x="10" y="15.5" width="4" height="5" rx="1.2" fill="#fff"/></svg>`,
      forestCottage: `<svg width="44" height="40" viewBox="0 0 48 44" fill="none"><ellipse cx="24" cy="39.5" rx="17" ry="4" fill="#2F554A" fill-opacity=".18"/><rect x="10" y="19" width="28" height="19" rx="4.5" fill="#FBF7EE"/><path d="M6 21.5 24 6l18 15.5c1 .8.4 2.5-.9 2.5H6.9c-1.3 0-1.9-1.7-.9-2.5Z" fill="#E48850"/><path d="M9.5 20.5h29" stroke="#F8D27A" stroke-width="2.4" stroke-linecap="round"/><rect x="19.5" y="26" width="9" height="12" rx="3.2" fill="#3D6E62"/><circle cx="26.2" cy="32" r="1.1" fill="#F6CA56"/><rect x="12.5" y="24.5" width="5" height="5" rx="1.4" fill="#F6CA56"/><rect x="30.5" y="24.5" width="5" height="5" rx="1.4" fill="#F6CA56"/><circle cx="24" cy="14" r="2.2" fill="#FFF7DF"/></svg>`,
      send: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4Z"/></svg>`,
      dice: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/></svg>`,
      laugh: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14c.8 1.6 2.1 2.4 3.5 2.4s2.7-.8 3.5-2.4H8.5Z" fill="currentColor" stroke="none"/><path d="M8.5 9.5 10 10.5M15.5 9.5 14 10.5"/></svg>`,
      megaphone: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 14-5v12L3 13v-2Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>`,
      hand: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V5a2 2 0 0 0-4 0v9"/><path d="M6 14v-1a2 2 0 0 0-4 0v2c0 4 3 7 8 7h2a6 6 0 0 0 6-6v-5a2 2 0 0 0-4 0"/></svg>`,
      spectrum: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12h16"/><circle cx="7" cy="12" r="2.2" fill="currentColor"/><circle cx="17" cy="12" r="2.2" fill="var(--accent,#E8B94A)" stroke="none"/></svg>`,
      mask: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v5c0 4.4-3.6 8-8 8s-8-3.6-8-8V7Z"/><path d="M8.5 11h2M13.5 11h2M9.5 15c1 .8 4 .8 5 0"/></svg>`,
      crown: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 2-9 5 4 2-6 2 6 5-4 2 9H3Z"/><path d="M4 20h16"/></svg>`,
      chain: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="8" height="12" rx="3"/><rect x="13" y="6" width="8" height="12" rx="3"/><path d="M9 12h6"/></svg>`,
      mic: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3M8.5 21h7"/></svg>`,
      keyboard: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/></svg>`,
    };

    const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    /* =====================================================================
     * 1. 样式（五时段变量 + 2×2 我的快捷方格 + 真实照片卡 + 默契揭晓卡）
     * ===================================================================== */
    const style = document.createElement('style');
    style.id = 'rc-style';
    style.textContent = `
.rc-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:0 16px;border:0;border-radius:999px;font:700 13px yuan,sans-serif;white-space:nowrap;cursor:pointer;transition:transform .12s,background .18s}
.rc-btn:active{transform:scale(.97)}
.rc-btn.primary{background:var(--primary);color:var(--on-primary,var(--surface))}
.rc-btn.soft{background:color-mix(in srgb,var(--primary) 11%,var(--surface));color:var(--primary)}
.rc-btn.accent{background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 34%,var(--surface)),color-mix(in srgb,var(--primary) 8%,var(--surface)));color:#2A2317}
.rc-btn.quiet{background:transparent;color:color-mix(in srgb,var(--primary) 72%,transparent);min-height:36px;padding:0 10px;font-weight:600}
.rc-btn.sm{min-height:34px;padding:0 12px;font-size:12px}
.rc-btn.xs{min-height:30px;padding:0 10px;font-size:11px}
.rc-btn.disabled{background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:color-mix(in srgb,var(--primary) 46%,transparent);cursor:default}
.rc-actions{display:flex;gap:10px;width:100%}
.rc-actions>.rc-btn{flex:1;min-width:0}

/* 新版 3D 头像圆角底托 */
.rc-av-box{display:inline-grid;place-items:center;border-radius:10px;background:color-mix(in srgb,var(--primary) 10%,var(--surface));overflow:hidden;flex:none}
.rc-av-box.warm{background:color-mix(in srgb,var(--accent) 22%,var(--surface))}
.rc-av-box img{width:88%;height:88%;object-fit:contain;display:block}

/* 我的页快捷区：同一行 4 格并排紧凑按钮（真机单行并排手感 + 无描边双色真机图标） */
#sia-me-inject .sia-slots{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px!important;margin-top:4px!important;margin-bottom:4px!important}
#sia-me-inject .sia-slot-card{flex-direction:column!important;justify-content:center!important;align-items:center!important;text-align:center!important;padding:7px 2px!important;min-height:54px!important;height:auto!important;gap:4px!important;border-radius:14px!important;background:color-mix(in srgb,var(--primary) 7%,var(--surface))!important;box-shadow:none!important;border:0!important}
#sia-me-inject .sia-slot-card svg{flex:none;width:18px;height:18px}
#sia-me-inject .sia-slot-card .sia-slot-t{margin:0!important;font-size:11px!important;font-weight:700!important;line-height:1.15!important;white-space:nowrap!important}
#sia-me-inject .sia-slot-card .sia-slot-s{display:none!important}

/* 活体 2D 网格双 IP 智能助手（磨砂玻璃悬浮底座与底层地图明确分层 + 角色破框立于浮台之上！） */
.rc-live-mascot{position:absolute;z-index:35;width:72px;height:86px;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;user-select:none;-webkit-tap-highlight-color:transparent}
.rc-live-mascot.pos-map-lele{left:10px;bottom:82px}
.rc-live-mascot.pos-sq-dada{right:10px;bottom:86px;z-index:35}
.rc-live-mascot.pos-chat-dada{left:10px;bottom:74px;z-index:26;width:66px;height:78px}
.rc-live-mascot.pos-chat-dada .rc-mascot-podium{height:34px;border-radius:16px}
.rc-live-mascot.pos-chat-dada canvas{width:58px;height:68px;margin-bottom:11px}
.rc-mascot-podium{position:absolute;left:3px;right:3px;bottom:0;height:38px;border-radius:18px;background:linear-gradient(180deg,color-mix(in srgb,var(--surface) 92%,transparent),color-mix(in srgb,var(--accent) 16%,var(--surface)));box-shadow:0 8px 20px color-mix(in srgb,var(--primary) 22%,transparent),inset 0 1px 0 rgba(255,255,255,.85);backdrop-filter:blur(10px);border:1.5px solid color-mix(in srgb,var(--surface) 95%,transparent);display:flex;align-items:flex-end;justify-content:center;padding-bottom:3px;pointer-events:none}
.rc-mascot-podium span{font:700 9.5px yuan,sans-serif;color:var(--primary);opacity:.82;letter-spacing:.2px;line-height:1}
.rc-live-mascot canvas{position:relative;z-index:1;width:64px;height:74px;margin-bottom:13px;display:block;pointer-events:none;filter:drop-shadow(0 4px 6px rgba(47,85,74,.18))}
.rc-mascot-bubble{position:absolute;z-index:32;width:276px;padding:12px 13px;border-radius:18px;background:color-mix(in srgb,var(--surface) 97%,transparent);color:var(--primary);box-shadow:0 10px 28px color-mix(in srgb,var(--primary) 18%,transparent);backdrop-filter:blur(8px);animation:rcPopIn .22s cubic-bezier(.22,1.4,.45,1)}
.rc-mascot-bubble[hidden]{display:none!important}
.rc-mascot-bubble.from-left{left:12px;bottom:174px;transform-origin:16% 100%}
.rc-mascot-bubble.from-chat-left{left:12px;bottom:158px;width:288px;max-height:calc(100% - 212px);overflow-y:auto;z-index:38;transform-origin:14% 100%}
.rc-mascot-bubble.from-right{right:12px;bottom:178px;transform-origin:84% 100%}
.rc-mascot-bubble p{margin:0 0 8px;min-height:34px;font:700 12px/1.5 yuan,sans-serif}
.rc-mascot-bubble p.typing::after{content:'|';display:inline-block;margin-left:2px;color:var(--accent);animation:rcBlinkCur .55s infinite}
@keyframes rcBlinkCur{0%,49%{opacity:1}50%,100%{opacity:0}}
.rc-mascot-bubble .rc-mb-acts{display:flex;gap:6px;margin-top:8px}
.rc-mascot-bubble .rc-mb-acts .rc-btn{flex:1;min-height:34px;padding:6px 8px;font-size:11px;white-space:nowrap}
.rc-mascot-bubble .rc-mb-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}
.rc-mascot-bubble .rc-mb-head span{font:700 11px yuan,sans-serif;opacity:.78;display:inline-flex;align-items:center;gap:5px}
.rc-ai-badge{font:700 9.5px yuan,sans-serif;padding:2px 6px;border-radius:999px;background:color-mix(in srgb,var(--accent) 26%,var(--surface));color:#4E3A10}
.rc-ai-thread{display:flex;flex-direction:column;gap:6px;max-height:142px;overflow-y:auto;margin-bottom:7px;padding-right:2px}
.rc-ai-msg{padding:7px 9px;border-radius:12px;font:500 11.5px/1.45 yuan,sans-serif;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary)}
.rc-ai-msg.me{align-self:flex-end;background:var(--primary);color:var(--surface);max-width:86%}
.rc-ai-rec{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin-top:5px;padding:7px 9px;border:0;border-radius:11px;background:var(--surface);color:var(--primary);text-align:left;cursor:pointer;box-shadow:0 2px 8px color-mix(in srgb,var(--primary) 10%,transparent)}
.rc-ai-rec b{display:block;font:700 11px/1.3 yuan,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-ai-rec small{display:block;font:500 10px/1.25 yuan,sans-serif;opacity:.68;margin-top:2px}
.rc-ai-rec .rc-ai-go{flex:none;font:700 10px yuan,sans-serif;padding:3px 7px;border-radius:999px;background:color-mix(in srgb,var(--primary) 10%,var(--surface));color:var(--primary);white-space:nowrap}
.rc-ai-chips{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:7px}
.rc-ai-chip{border:0;padding:4px 8px;border-radius:999px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);font:700 10.5px yuan,sans-serif;cursor:pointer;white-space:nowrap}
.rc-ai-input-row{display:flex;gap:6px;align-items:center}
.rc-ai-input-row input{flex:1;min-width:0;height:34px;border:0;border-radius:12px;padding:0 10px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:500 11.5px yuan,sans-serif;outline:none}
.rc-ai-input-row button{flex:none;height:34px;padding:0 11px;border:0;border-radius:12px;background:var(--primary);color:var(--surface);font:700 11px yuan,sans-serif;cursor:pointer;white-space:nowrap}
/* 聊天会话页内 · 哒哒智能嘴替助手 */
.rc-chat-dada-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.rc-chat-dada-trigger{display:inline-flex;align-items:center;gap:6px;border:0;padding:4px 10px 4px 5px;border-radius:999px;background:color-mix(in srgb,var(--accent) 22%,var(--surface));color:#3D2E12;font:700 11px yuan,sans-serif;cursor:pointer;white-space:nowrap;box-shadow:0 3px 10px color-mix(in srgb,var(--primary) 10%,transparent)}
.rc-chat-dada-trigger img{width:24px;height:24px;object-fit:contain;display:block}
.rc-chat-dada-panel{margin-bottom:8px;padding:10px 11px;border-radius:16px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));display:flex;flex-direction:column;gap:7px;animation:rcPopIn .2s ease}
.rc-chat-dada-panel[hidden]{display:none!important}
.rc-chat-dada-head{display:flex;align-items:center;gap:8px}
.rc-chat-dada-head img{width:34px;height:34px;object-fit:contain;flex:none}
.rc-chat-dada-head div{min-width:0;flex:1}
.rc-chat-dada-head b{display:block;font:700 11.5px yuan,sans-serif;color:var(--primary)}
.rc-chat-dada-head small{display:block;font:500 10px yuan,sans-serif;color:var(--primary);opacity:.7;margin-top:1px}
.rc-chat-dada-opt{width:100%;border:0;padding:8px 10px;border-radius:12px;background:var(--surface);color:var(--primary);text-align:left;font:500 11.5px/1.4 yuan,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px}
.rc-chat-dada-opt span{flex:1;min-width:0}
.rc-chat-dada-opt em{flex:none;font-style:normal;font:700 10px yuan,sans-serif;padding:2px 7px;border-radius:999px;background:color-mix(in srgb,var(--primary) 9%,var(--surface));color:var(--primary);white-space:nowrap}
@keyframes rcPopIn{from{opacity:0;transform:scale(.82) translateY(10px)}to{opacity:1;transform:scale(1) translateY(0)}}

/* 地图页：世界坐标锁定森林小店铺房子（随地图平移缩放钉死在地面！） */
.rc-real-shops{position:absolute;inset:0;pointer-events:none;z-index:16;display:block;overflow:hidden}
.rc-shop-pin{position:absolute;left:0;top:0;pointer-events:auto;border:0;background:transparent;padding:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;transform-origin:50% 100%;will-change:transform}
.rc-shop-pin .rc-house-art{display:block;filter:drop-shadow(0 3px 5px rgba(47,85,74,.14))}
.rc-shop-pin .rc-house-tag{margin-top:-4px;display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;background:color-mix(in srgb,var(--surface) 95%,transparent);color:var(--primary);font:700 10px yuan,sans-serif;white-space:nowrap;box-shadow:0 3px 10px color-mix(in srgb,var(--primary) 13%,transparent)}
.rc-shop-pin .rc-house-tag small{font-weight:700;font-size:9px;padding:1px 5px;border-radius:999px;background:color-mix(in srgb,var(--accent) 28%,var(--surface));color:#4E3A10}
.rc-shop-pin .rc-ground-dot{width:7px;height:7px;border-radius:50%;background:var(--primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--primary) 22%,transparent);margin-top:2px}
.rc-real-shops.is-real .rc-house-art{display:none}
.rc-real-shops.is-real .rc-house-tag{margin-top:0;padding:5px 9px;font-size:10.5px}
.rc-real-shops.is-real .rc-house-tag::before{content:'';width:7px;height:7px;border-radius:50%;background:var(--accent);flex:none}

/* 点亮星迹星星雨掉落 + 星图新星降落涟漪 + 左右滑动拍立得相册本 */
.rc-starfall-layer{position:absolute;inset:0;pointer-events:none;z-index:96;overflow:hidden}
.rc-fall-star{position:absolute;top:-28px;animation:rcStarDrop var(--dur,1.15s) cubic-bezier(.25,.75,.45,1) var(--del,0s) forwards}
@keyframes rcStarDrop{0%{transform:translateY(0) rotate(0deg) scale(.6);opacity:0}18%{opacity:1}82%{opacity:1}100%{transform:translateY(420px) rotate(var(--rot,160deg)) scale(1.05);opacity:0}}
@keyframes rcOrbitDrop{0%{transform:translateY(-110px) scale(.45);opacity:0}68%{transform:translateY(6px) scale(1.22);opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}
@keyframes rcOrbitRipple{0%{r:8;stroke-opacity:.9;stroke-width:3}100%{r:34;stroke-opacity:0;stroke-width:.6}}
.rc-new-star-drop{animation:rcOrbitDrop .78s cubic-bezier(.22,1.35,.4,1) both}
.rc-new-star-ripple{animation:rcOrbitRipple .95s ease-out .45s both}
/* 实体 3D 可合拢 + 可左右翻页手账相册本（支持全部回忆 / 单人专属回忆录） */
.rc-book-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px}
.rc-book-stage{position:relative;perspective:1100px;padding:4px 0 6px}
/* 合拢封面态（硬壳手账 + 左侧书脊 + 右侧多层纸页厚度） */
.rc-book-closed{position:relative;width:82%;margin:2px auto 4px;padding:18px 16px 16px 24px;border-radius:6px 16px 16px 6px;background:linear-gradient(135deg,#2E5449 0%,#3F6D60 55%,#294940 100%);color:#FAF6EB;box-shadow:6px 0 0 -1px #EFE8D8,9px 0 0 -2px #D8CEB9,12px 0 0 -3px #FAF4E6,0 12px 24px rgba(32,59,51,.24);cursor:pointer;text-align:left;border:0;display:block;transition:transform .25s ease}
.rc-book-closed:active{transform:scale(.98) rotateY(-6deg)}
.rc-book-closed::before{content:'';position:absolute;left:10px;top:0;bottom:0;width:3px;background:rgba(0,0,0,.22);box-shadow:1px 0 0 rgba(255,255,255,.16)}
.rc-book-clasp{position:absolute;right:-6px;top:50%;transform:translateY(-50%);padding:6px 10px 6px 8px;border-radius:8px 4px 4px 8px;background:linear-gradient(135deg,#F6CA56,#E0A835);color:#3B2C0A;font:700 10px yuan,sans-serif;box-shadow:0 3px 8px rgba(0,0,0,.22)}
.rc-book-cover-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.14);font:700 10px yuan,sans-serif;color:#FCE39C}
.rc-book-closed h4{margin:10px 0 4px;font:700 16px/1.3 yuan,sans-serif;color:#FFFBF0}
.rc-book-closed small{display:block;font-size:11px;opacity:.8;line-height:1.45}
.rc-book-cover-foot{display:flex;align-items:center;justify-content:space-between;margin-top:14px;padding-top:10px;border-top:1px dashed rgba(255,255,255,.22);font-size:11px;color:#FCE39C}

/* 翻开双跨页手账本（左页票根随笔 + 中缝折痕阴影 + 右页胶带实拍照片） */
.rc-book-open{position:relative;display:grid;grid-template-columns:1fr 1fr;min-height:224px;border-radius:12px;background:#F6F0E0;color:#2E463F;box-shadow:-4px 0 0 -1px #E6DEC9,4px 0 0 -1px #E6DEC9,0 10px 24px rgba(47,85,74,.16);overflow:hidden;border:2px solid #355D51}
.rc-book-open::after{content:'';position:absolute;left:50%;top:0;bottom:0;width:16px;transform:translateX(-50%);background:linear-gradient(90deg,rgba(47,85,74,0),rgba(47,85,74,.14) 48%,rgba(47,85,74,.20) 50%,rgba(47,85,74,.08) 54%,rgba(47,85,74,0));pointer-events:none;z-index:4}
.rc-book-leaf{position:relative;padding:11px 10px 10px;display:flex;flex-direction:column;gap:7px;background:repeating-linear-gradient(0deg,transparent,transparent 21px,rgba(47,85,74,.05) 21px,rgba(47,85,74,.05) 22px);cursor:pointer}
.rc-book-leaf.right{padding-left:12px}
.rc-book-leaf.left{padding-right:12px}
.rc-washi-tape{position:absolute;top:5px;left:50%;transform:translateX(-50%) rotate(-3deg);width:44px;height:11px;border-radius:2px;background:rgba(246,202,86,.58);pointer-events:none;z-index:2}
.rc-receipt{padding:7px 8px;border-radius:8px;background:#FFFDF7;box-shadow:0 2px 6px rgba(47,85,74,.08);border-top:2px dashed rgba(47,85,74,.18);display:flex;flex-direction:column;gap:3px}
.rc-receipt b{font:700 11.5px/1.3 yuan,sans-serif;color:#25433B}
.rc-receipt small{font-size:9.5px;opacity:.68;line-height:1.35}
.rc-scrap-photo{position:relative;margin-top:4px;padding:4px 4px 14px;background:#fff;border-radius:6px;box-shadow:0 4px 10px rgba(47,85,74,.14);transform:rotate(1.6deg)}
.rc-scrap-photo img{width:100%;aspect-ratio:1.22;object-fit:cover;border-radius:4px;display:block}
.rc-scrap-photo span{display:block;margin-top:4px;font:600 9.5px yuan,sans-serif;color:#556E66;text-align:center}
.rc-scrap-note{font:600 10.5px/1.5 yuan,sans-serif;color:#355249;margin:0}
.rc-book-pgnum{margin-top:auto;font:700 9.5px monospace;opacity:.55;text-align:right}
/* 3D 实体翻页覆盖片动画 */
.rc-flip-sheet{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(90deg,#F2EBD8,#FAF5E8);z-index:6;pointer-events:none;backface-visibility:hidden;box-shadow:0 0 14px rgba(47,85,74,.22)}
.rc-flip-sheet.next{right:0;transform-origin:left center;animation:rcFlipNext .42s cubic-bezier(.42,0,.22,1) forwards}
.rc-flip-sheet.prev{left:0;transform-origin:right center;animation:rcFlipPrev .42s cubic-bezier(.42,0,.22,1) forwards}
@keyframes rcFlipNext{0%{transform:rotateY(0deg);opacity:.95}50%{transform:rotateY(-92deg);opacity:.98}100%{transform:rotateY(-180deg);opacity:0}}
@keyframes rcFlipPrev{0%{transform:rotateY(0deg);opacity:.95}50%{transform:rotateY(92deg);opacity:.98}100%{transform:rotateY(180deg);opacity:0}}
.rc-book-controls{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
.rc-book-dots{display:flex;justify-content:center;gap:5px}
.rc-book-dot{width:6px;height:6px;border-radius:999px;background:color-mix(in srgb,var(--primary) 22%,transparent);border:0;padding:0;cursor:pointer;transition:all .2s}
.rc-book-dot.on{width:16px;background:var(--accent)}

/* 心愿详情页：支持者可点头像 + 评论区 + 日期起止时间选择器 */
.rc-peer-strip{display:flex;gap:10px;overflow:auto;scrollbar-width:none;padding:2px 0}
.rc-peer-strip::-webkit-scrollbar{display:none}
.rc-peer-chip{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:transparent;color:var(--primary);cursor:pointer;padding:2px;font:600 10.5px yuan,sans-serif}
.rc-peer-chip span{max-width:48px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-av-btn{border:0;background:transparent;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:inherit;font:inherit;text-align:left}
.rc-cmt-list{display:flex;flex-direction:column;gap:9px}
.rc-cmt-item{display:flex;align-items:flex-start;gap:9px;padding:10px 11px;border-radius:14px;background:color-mix(in srgb,var(--primary) 5%,var(--surface))}
.rc-cmt-body{flex:1;min-width:0}
.rc-cmt-body b{font-size:12px;display:inline-block}
.rc-cmt-body small{font-size:10px;opacity:.58;margin-left:6px}
.rc-cmt-body p{margin:4px 0 0;font-size:12px;line-height:1.5;opacity:.88}
.rc-time-row{display:flex;align-items:center;gap:8px}
.rc-time-select{flex:1;min-height:42px;padding:8px 10px;border:0;border-radius:13px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:700 13px yuan,sans-serif;outline:none;cursor:pointer}
.rc-clip-banner{position:absolute;left:12px;right:12px;top:96px;z-index:34;display:flex;align-items:center;gap:9px;padding:10px 12px;border-radius:16px;background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 20%,var(--surface)),color-mix(in srgb,var(--primary) 7%,var(--surface)));color:var(--primary);box-shadow:0 8px 20px color-mix(in srgb,var(--primary) 12%,transparent)}
.rc-clip-banner[hidden]{display:none!important}
.rc-clip-banner img{flex:none;width:36px;height:36px;border-radius:9px;object-fit:cover}
.rc-clip-banner .rc-cb-copy{flex:1;min-width:0}
.rc-clip-banner .rc-cb-copy b{display:block;font-size:12px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-clip-banner .rc-cb-copy small{display:block;font-size:10px;opacity:.7;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* 广场：真机融合筛选面板 + 双层筛选 + 默契盲盒卡 + 2 列实拍封面卡 */
.rc-fused-panel{margin:-10px 0 12px;padding:14px 12px 12px;border-radius:0 0 19px 19px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));color:var(--primary);display:flex;flex-direction:column;gap:12px}
.rc-fused-panel[hidden]{display:none!important}
.rc-fp-sec b{display:block;font:700 12px yuan,sans-serif;margin-bottom:7px}
.rc-fp-chips{display:flex;flex-wrap:wrap;gap:6px}
.rc-fp-chip{min-height:32px;padding:0 11px;border:0;border-radius:10px;background:color-mix(in srgb,var(--surface) 92%,transparent);color:var(--primary);font:600 11px yuan,sans-serif;white-space:nowrap;cursor:pointer}
.rc-fp-chip[aria-pressed="true"]{background:color-mix(in srgb,var(--primary) 15%,var(--surface));font-weight:700}

.rc-sq-scope{display:flex;align-items:center;gap:6px;margin:0 0 7px}
.rc-pill{flex:none;min-height:30px;padding:0 12px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);font:600 11.5px yuan,sans-serif;white-space:nowrap;cursor:pointer}
.rc-pill[aria-pressed="true"]{background:var(--primary);color:var(--on-primary,var(--surface));font-weight:700}
.rc-minor-row{display:flex;align-items:center;gap:4px;overflow:auto;scrollbar-width:none;margin:0 0 10px;padding-bottom:2px}
.rc-minor-row::-webkit-scrollbar{display:none}
.rc-minor-chip{flex:none;min-height:28px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--primary);opacity:.65;font:500 11px yuan,sans-serif;white-space:nowrap;cursor:pointer}
.rc-minor-chip[aria-pressed="true"]{background:color-mix(in srgb,var(--primary) 10%,var(--surface));opacity:1;font-weight:700}

/* 默契盲盒卡 + 90%+ 匹配揭晓 */
.rc-daily-card{margin:0 0 12px;padding:12px 13px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 7%,var(--surface)),color-mix(in srgb,var(--accent) 14%,var(--surface)));color:var(--primary)}
.rc-daily-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:5px}
.rc-daily-tag{display:inline-flex;align-items:center;gap:4px;font:700 11px yuan,sans-serif;opacity:.85}
.rc-daily-tag svg{color:var(--accent)}
.rc-daily-tools{display:flex;gap:4px;align-items:center}
.rc-daily-tools button{border:0;background:transparent;color:var(--primary);opacity:.66;font:600 10.5px yuan,sans-serif;padding:3px 6px;border-radius:999px;cursor:pointer;white-space:nowrap}
.rc-daily-q{margin:0 0 9px;font:700 13px/1.45 yuan,sans-serif}
.rc-daily-opts{display:flex;gap:8px}
.rc-daily-opt{flex:1;min-width:0;min-height:38px;padding:7px 10px;border:0;border-radius:12px;background:color-mix(in srgb,var(--surface) 90%,transparent);color:var(--primary);font:700 11px/1.3 yuan,sans-serif;text-align:left;cursor:pointer}
.rc-daily-opt.picked{background:var(--primary);color:var(--on-primary,var(--surface))}
.rc-daily-opt small{display:block;margin-top:2px;font-weight:500;font-size:9.5px;opacity:.76}
.rc-daily-mini{margin:0 0 10px;display:flex;align-items:center;justify-content:space-between;padding:7px 12px;border-radius:999px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:600 11px yuan,sans-serif}
.rc-daily-mini button{border:0;background:transparent;color:var(--primary);font:700 11px yuan,sans-serif;cursor:pointer;white-space:nowrap}

.rc-match-hero{padding:14px;border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 26%,var(--surface)),color-mix(in srgb,var(--primary) 9%,var(--surface)));text-align:center}
.rc-match-hero b{display:block;font:700 15.5px yuan,sans-serif;margin:4px 0 3px}
.rc-match-hero small{display:block;font-size:11.5px;opacity:.75}
.rc-match-row{display:flex;align-items:center;gap:10px;padding:11px 12px;border-radius:15px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))}
.rc-match-score{flex:none;padding:3px 8px;border-radius:999px;background:linear-gradient(120deg,#F5CA62,#F8DFA0);color:#2A2317;font:700 11px yuan,sans-serif;white-space:nowrap}
.rc-quest-card{padding:12px 13px;border-radius:16px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));display:flex;flex-direction:column;gap:8px}

/* 真机同款 2 列实拍封面活动卡片 */
.rc-act-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px 9px;margin:0 0 14px;align-items:start}
.rc-act-card{border-radius:16px;overflow:hidden;background:color-mix(in srgb,var(--primary) 4%,var(--surface));color:var(--primary);cursor:pointer;display:flex;flex-direction:column}
.rc-act-visual{position:relative;margin:5px 5px 0;aspect-ratio:1.12;border-radius:12px;overflow:hidden;background:color-mix(in srgb,var(--primary) 10%,var(--surface))}
.rc-act-visual img{width:100%;height:100%;object-fit:cover;display:block}
.rc-act-topmeta{position:absolute;left:6px;right:6px;top:6px;display:flex;align-items:center;justify-content:space-between;gap:4px}
.rc-act-chip{padding:3px 6px;border-radius:8px;background:color-mix(in srgb,var(--surface) 90%,transparent);color:var(--primary);font:600 9px yuan,sans-serif;white-space:nowrap;max-width:78%;overflow:hidden;text-overflow:ellipsis}
.rc-act-litdot{padding:3px 7px;border:0;border-radius:999px;background:linear-gradient(120deg,#F5CA62,#F8DFA0);color:#2A2317;font:700 9.5px yuan,sans-serif;white-space:nowrap;cursor:pointer;display:inline-flex;align-items:center;gap:3px;box-shadow:0 2px 6px rgba(0,0,0,.15)}
.rc-act-litdot i{width:5px;height:5px;border-radius:50%;background:#B95443}
.rc-act-cnt{position:absolute;right:7px;bottom:6px;padding:2px 6px;border-radius:999px;background:rgba(24,48,38,.66);color:#FFFEFA;font:600 9.5px yuan,sans-serif;white-space:nowrap}
.rc-act-info{padding:9px 9px 11px;display:flex;flex-direction:column;gap:5px}
.rc-act-info h4{margin:0;font:700 13px/1.38 yuan,sans-serif;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.rc-act-org{display:flex;align-items:center;gap:5px;font-size:10px;opacity:.78}
.rc-act-org span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-act-desc{margin:0;font-size:10.5px;line-height:1.5;opacity:.68;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}

/* 真机同款单群活动详情信息格 */
.rc-detail-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:11px 12px;border-radius:14px;background:color-mix(in srgb,var(--primary) 5%,var(--surface))}
.rc-detail-kv small{display:block;font-size:10px;opacity:.62}
.rc-detail-kv b{display:block;font:700 12px/1.35 yuan,sans-serif;margin-top:2px}
.rc-member-strip{display:flex;align-items:center;gap:8px;padding:11px 12px;border-radius:14px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))}
.rc-av-stack{display:flex;align-items:center}
.rc-av-stack .rc-av-box{width:28px;height:28px;border-radius:9px;margin-left:-6px;border:2px solid var(--surface)}
.rc-av-stack .rc-av-box:first-child{margin-left:0}

.rc-feed-list{display:flex;flex-direction:column;gap:11px;margin:0 0 14px}
.rc-wish-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 11px;padding:12px 13px;border-radius:16px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary)}
.rc-wish-head b{display:block;font-size:13.5px}
.rc-wish-head small{display:block;font-size:10.5px;opacity:.68;margin-top:2px}
.rc-wish-card{padding:13px 14px;border-radius:18px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));color:var(--primary);display:flex;flex-direction:column;gap:9px}
.rc-wish-bar{height:6px;border-radius:999px;background:color-mix(in srgb,var(--primary) 11%,var(--surface));overflow:hidden}
.rc-wish-bar i{display:block;height:100%;border-radius:999px;background:var(--primary);transition:width .25s ease}
.rc-wish-bar.ready i{background:var(--accent)}
.rc-badge{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;font:700 10px yuan,sans-serif;white-space:nowrap}
.rc-badge.school{background:color-mix(in srgb,var(--primary) 13%,var(--surface));color:var(--primary)}
.rc-badge.pending{background:color-mix(in srgb,var(--accent) 28%,var(--surface));color:#2A2317}
.rc-badge.shop{background:color-mix(in srgb,var(--primary) 11%,var(--surface));color:var(--primary)}

.rc-dyn-card{padding:13px 14px;border-radius:18px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));color:var(--primary);margin-bottom:12px}
.rc-dyn-author{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.rc-dyn-author b{display:block;font-size:12.5px}
.rc-dyn-author small{display:block;font-size:10.5px;opacity:.62}
.rc-dyn-body{margin:0;font-size:12.5px;line-height:1.6}
.rc-dyn-photos{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:9px}
.rc-dyn-photo{aspect-ratio:1;border-radius:11px;overflow:hidden;background:color-mix(in srgb,var(--primary) 8%,var(--surface))}
.rc-dyn-photo img{width:100%;height:100%;object-fit:cover;display:block}
.rc-vibe-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;margin-top:9px;padding:6px 11px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 9%,var(--surface));color:var(--primary);font:700 11px yuan,sans-serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-vibe-chip svg{flex:none;color:var(--accent)}

.rc-starmap-stage{padding:14px;border-radius:20px;background:linear-gradient(155deg,color-mix(in srgb,var(--primary) 9%,var(--surface)),color-mix(in srgb,var(--accent) 10%,var(--surface)))}
.rc-starmap-svg{width:100%;height:226px;display:block;border-radius:14px;background:color-mix(in srgb,var(--primary) 4%,var(--surface))}
.rc-mem-card{border-radius:16px;overflow:hidden;background:color-mix(in srgb,var(--primary) 6%,var(--surface));color:var(--primary)}
.rc-mem-cover{width:100%;aspect-ratio:1.82;object-fit:cover;display:block}
.rc-mem-body{padding:11px 13px}
.rc-mem-body b{display:block;font:700 13.5px/1.35 yuan,sans-serif}
.rc-mem-body small{display:block;font-size:10.5px;opacity:.68;margin-top:3px}
.rc-mem-body p{margin:7px 0 0;font-size:12px;line-height:1.55;opacity:.86}
.rc-mem-nocover{padding:13px 14px;border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--primary) 9%,var(--surface)),color-mix(in srgb,var(--accent) 13%,var(--surface)));color:var(--primary)}

.rc-overlay{position:absolute;inset:0;z-index:760;display:flex;flex-direction:column;background:var(--surface);color:var(--primary);font:13px yuan,sans-serif;overflow:hidden}
.rc-overlay[hidden]{display:none!important}
.rc-ov-head{flex:none;display:flex;align-items:center;gap:8px;padding:38px 14px 10px;background:var(--surface)}
.rc-ov-head h2{flex:1;margin:0;font:700 16px/1.3 yuan,sans-serif;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-ov-iconbtn{flex:none;width:36px;height:36px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);display:grid;place-items:center;cursor:pointer}
.rc-ov-body{flex:1;min-height:0;overflow:auto;padding:8px 16px 24px;display:flex;flex-direction:column;gap:13px}
.rc-ov-foot{flex:none;padding:10px 16px 22px;background:var(--surface);border-top:1px solid color-mix(in srgb,var(--primary) 8%,transparent)}

.rc-sheet-bg{position:absolute;inset:0;z-index:780;background:rgba(20,38,34,.36);display:flex;align-items:flex-end}
.rc-sheet-bg[hidden]{display:none!important}
.rc-sheet{width:100%;max-height:86%;background:var(--surface);color:var(--primary);border-radius:24px 24px 0 0;padding:16px 16px 24px;display:flex;flex-direction:column;gap:12px;overflow:auto;font:13px yuan,sans-serif}
.rc-sheet-bar{width:36px;height:4px;border-radius:999px;background:color-mix(in srgb,var(--primary) 20%,transparent);margin:0 auto -2px}
.rc-sheet-head{display:flex;align-items:center;justify-content:space-between;gap:8px}
.rc-sheet-head h3{margin:0;font:700 16px yuan,sans-serif}

.rc-pub-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.rc-pub-grid.cols-4{grid-template-columns:repeat(2,minmax(0,1fr))}
.rc-pub-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:90px;padding:11px 8px;border:0;border-radius:16px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);cursor:pointer;text-align:center}
.rc-pub-tile.merchant{background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 26%,var(--surface)),color-mix(in srgb,var(--primary) 9%,var(--surface)))}
.rc-pub-tile .rc-pt-ico{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--primary) 12%,var(--surface))}
.rc-pub-tile b{font:700 12.5px yuan,sans-serif;white-space:nowrap}
.rc-pub-tile small{font:400 10px yuan,sans-serif;opacity:.68;white-space:nowrap}

.rc-field{display:flex;flex-direction:column;gap:6px}
.rc-label{font:700 12.5px yuan,sans-serif;display:flex;align-items:center;gap:3px}
.rc-req{color:#B95443;font-weight:700}
.phone.night .rc-req{color:#FF9B8D}
.rc-input,.rc-textarea{width:100%;box-sizing:border-box;border:0;border-radius:12px;padding:11px 12px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);font:400 13px/1.45 yuan,sans-serif;outline:none}
.rc-textarea{min-height:74px;resize:none}
.rc-hint-warn{padding:9px 11px;border-radius:12px;background:color-mix(in srgb,var(--accent) 20%,var(--surface));color:#2A2317;font:600 11.5px/1.55 yuan,sans-serif}
.rc-stepper{display:inline-flex;align-items:center;gap:12px;padding:4px 8px;border-radius:999px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));width:fit-content}
.rc-stepper button{width:34px;height:34px;border:0;border-radius:50%;background:var(--surface);color:var(--primary);font:700 16px sans-serif;cursor:pointer}
.rc-stepper b{min-width:44px;text-align:center;font-size:14px}
.rc-stepper-in{width:46px;border:0;border-radius:8px;padding:4px 2px;background:var(--surface);color:var(--primary);font:700 14px yuan,sans-serif;text-align:center;outline:none}
.rc-stepper-in::-webkit-outer-spin-button,.rc-stepper-in::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}

.rc-team-box{padding:12px;border-radius:16px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));display:flex;flex-direction:column;gap:9px}
.rc-team-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 11px;border-radius:13px;background:var(--surface)}
.rc-team-row b{display:block;font-size:12.5px}
.rc-team-row small{display:block;font-size:10.5px;opacity:.68;margin-top:2px}

.rc-ext-card{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:14px;background:color-mix(in srgb,var(--primary) 7%,var(--surface))}
.rc-ext-card img{flex:none;width:52px;height:52px;border-radius:10px;object-fit:cover}
.rc-ext-copy{flex:1;min-width:0}
.rc-ext-copy b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rc-ext-copy small{display:block;font-size:10.5px;opacity:.68;margin-top:2px}

.rc-scan-box{position:relative;height:210px;border-radius:20px;background:color-mix(in srgb,var(--primary) 11%,var(--surface));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;overflow:hidden;cursor:pointer}
.rc-scan-frame{width:130px;height:130px;border-radius:18px;border:2px dashed color-mix(in srgb,var(--primary) 42%,transparent);display:grid;place-items:center;position:relative}
.rc-scan-line{position:absolute;left:10px;right:10px;height:2px;background:var(--accent);animation:rcScan 2.2s ease-in-out infinite}
@keyframes rcScan{0%,100%{top:18px}50%{top:110px}}
.rc-inline-code{padding:14px;border-radius:18px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));display:flex;flex-direction:column;gap:9px}
.rc-inline-code-row{display:flex;gap:8px;align-items:center}

.rc-qr-card{padding:16px;border-radius:20px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));text-align:center}
.rc-qr-svg{width:154px;height:154px;margin:8px auto;display:block;border-radius:14px;background:#FFFEFA;padding:10px}
.rc-code-big{font:700 22px/1.2 monospace;letter-spacing:4px;color:var(--primary);margin:6px 0}
.rc-screen-demo{padding:18px 14px;border-radius:18px;background:linear-gradient(160deg,#254643,#356358);color:#FFFEFA;text-align:center}
.rc-screen-demo .rc-sd-badge{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(240,207,120,.22);color:#F0CF78;font:700 10.5px yuan,sans-serif}
.rc-screen-demo h3{margin:8px 0 4px;font:700 16px yuan,sans-serif;color:#FFFEFA}
.rc-screen-demo .rc-sd-code{font:700 20px monospace;letter-spacing:5px;color:#F0CF78;margin:6px 0}
.rc-screen-demo .rc-sd-ticker{margin-top:10px;padding:7px 10px;border-radius:10px;background:rgba(255,254,250,.1);font-size:11px;color:#DCECD9}

.rc-chat-banner{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:16px;background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 26%,var(--surface)),color-mix(in srgb,var(--primary) 8%,var(--surface)));color:var(--primary)}
.rc-chat-banner b{display:block;font-size:12.5px}
.rc-chat-banner small{display:block;font-size:10.5px;opacity:.75;margin-top:2px}
.rc-msg-bubble{max-width:80%;padding:9px 12px;border-radius:14px;font-size:12.5px;line-height:1.5;background:color-mix(in srgb,var(--primary) 8%,var(--surface));align-self:flex-start}
.rc-msg-bubble.me{background:var(--primary);color:var(--on-primary,var(--surface));align-self:flex-end}

/* 许愿池双模式选择器与卡片 */
.rc-wish-mode-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.rc-wish-mode-opt{padding:11px 11px;border:0;border-radius:16px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:4px;transition:background .15s,transform .12s}
.rc-wish-mode-opt:active{transform:scale(.98)}
.rc-wish-mode-opt[aria-pressed="true"]{background:var(--primary);color:var(--on-primary,var(--surface))}
.rc-wish-mode-opt b{display:inline-flex;align-items:center;gap:5px;font:700 13px yuan,sans-serif;white-space:nowrap}
.rc-wish-mode-opt small{font:500 10.5px/1.4 yuan,sans-serif;opacity:.8}
.rc-wish-mode-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 8px;border-radius:999px;font:700 10px yuan,sans-serif;white-space:nowrap}
.rc-wish-mode-pill.official{background:color-mix(in srgb,var(--accent) 26%,var(--surface));color:#2A2317}
.rc-wish-mode-pill.meetup{background:color-mix(in srgb,var(--primary) 13%,var(--surface));color:var(--primary)}
.rc-wish-desc{margin:0;font-size:11.5px;line-height:1.5;opacity:.78;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}

/* 群聊公开主持人乐乐 + 4 款可热更新破冰小游戏 */
.rc-lele-card{align-self:stretch;padding:12px 13px;border-radius:18px;background:linear-gradient(145deg,color-mix(in srgb,var(--primary) 9%,var(--surface)),color-mix(in srgb,var(--accent) 13%,var(--surface)));color:var(--primary);display:flex;flex-direction:column;gap:9px}
.rc-lele-head{display:flex;align-items:center;gap:8px}
.rc-lele-head img{width:34px;height:34px;object-fit:contain;flex:none}
.rc-lele-head-meta{flex:1;min-width:0}
.rc-lele-head-meta b{display:flex;align-items:center;gap:5px;font:700 12px yuan,sans-serif}
.rc-lele-head-meta small{display:block;font:500 10px yuan,sans-serif;opacity:.72;margin-top:2px}
.rc-lele-text{margin:0;font:500 12.5px/1.55 yuan,sans-serif}
.rc-lele-pills{display:flex;flex-wrap:wrap;gap:8px}
.rc-lele-pills .rc-btn{min-height:36px;padding:0 13px;font-size:12px}
.rc-lele-tip{font:500 10px yuan,sans-serif;opacity:.62}
.rc-mic-btn{flex:none;width:40px;height:40px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));color:var(--primary);display:grid;place-items:center;cursor:pointer}
.rc-voice-hold{flex:1;height:40px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 11%,var(--surface));color:var(--primary);font:700 12.5px yuan,sans-serif;cursor:pointer}
.rc-at-menu{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 0 8px;margin-bottom:4px}
.rc-at-menu[hidden]{display:none!important}
.rc-at-menu::-webkit-scrollbar{display:none}
.rc-at-item{flex:none;display:inline-flex;align-items:center;gap:6px;padding:5px 10px 5px 6px;border:0;border-radius:999px;background:color-mix(in srgb,var(--primary) 9%,var(--surface));color:var(--primary);font:700 11.5px yuan,sans-serif;cursor:pointer;white-space:nowrap}
.rc-at-item.ai{background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 26%,var(--surface)),color-mix(in srgb,var(--primary) 9%,var(--surface)));color:#2A2317}
.rc-at-item img{width:20px;height:20px;border-radius:6px;object-fit:contain;display:block}
.rc-chat-sub{display:block;font:500 10px/1.2 yuan,sans-serif;opacity:.64;text-align:center;margin-top:1px}
.rc-game-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.rc-game-tile{padding:12px 11px;border:0;border-radius:16px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:6px;transition:transform .12s}
.rc-game-tile:active{transform:scale(.97)}
.rc-game-tile.warm{background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 22%,var(--surface)),color-mix(in srgb,var(--primary) 7%,var(--surface)))}
.rc-game-ico{width:34px;height:34px;border-radius:11px;background:var(--surface);display:grid;place-items:center;color:var(--primary)}
.rc-game-tile b{font:700 13px yuan,sans-serif;white-space:nowrap}
.rc-game-tile small{font:500 10.5px/1.4 yuan,sans-serif;opacity:.75}
.rc-game-card{align-self:stretch;padding:12px 13px;border-radius:18px;background:color-mix(in srgb,var(--primary) 6%,var(--surface));color:var(--primary);display:flex;flex-direction:column;gap:9px}
.rc-game-card-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.rc-game-card-top b{font:700 12.5px yuan,sans-serif;display:inline-flex;align-items:center;gap:5px}
.rc-spec-wrap{position:relative;padding:24px 4px 10px}
.rc-spec-bar{position:relative;height:14px;border-radius:999px;background:linear-gradient(90deg,color-mix(in srgb,var(--primary) 62%,var(--surface)),#8CB89C 42%,var(--accent) 78%,#E69D53);cursor:pointer;box-shadow:inset 0 1px 2px rgba(24,48,38,.14)}
.rc-spec-range{position:absolute;left:0;right:0;top:16px;width:100%;height:30px;opacity:0;cursor:pointer;margin:0;z-index:4}
.rc-spec-pin{position:absolute;top:0;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none;z-index:2}
.rc-spec-pin span{padding:2px 6px;border-radius:999px;background:var(--surface);color:var(--primary);font:700 9.5px yuan,sans-serif;white-space:nowrap;box-shadow:0 2px 6px rgba(24,48,38,.14)}
.rc-spec-pin.me span{background:var(--primary);color:var(--on-primary,var(--surface))}
.rc-spec-pin i{width:10px;height:10px;margin-top:3px;border-radius:50%;background:var(--surface);border:2.5px solid var(--primary);box-shadow:0 2px 5px rgba(24,48,38,.2)}
.rc-spec-pin.me i{width:14px;height:14px;margin-top:1px;background:var(--accent);border:2.5px solid var(--surface)}
.rc-spec-poles{display:flex;justify-content:space-between;gap:10px;font:600 10.5px yuan,sans-serif;opacity:.78}
.rc-truth-opt{width:100%;padding:9px 11px;border:0;border-radius:12px;background:var(--surface);color:var(--primary);text-align:left;font:500 11.5px/1.45 yuan,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px}
.rc-truth-opt.correct{background:color-mix(in srgb,var(--primary) 16%,var(--surface));font-weight:700}
.rc-truth-opt.wrong{background:color-mix(in srgb,var(--accent) 26%,var(--surface))}
.rc-vote-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
.rc-vote-btn{padding:8px 10px;border:0;border-radius:12px;background:var(--surface);color:var(--primary);display:flex;align-items:center;justify-content:space-between;gap:6px;cursor:pointer;font:700 11.5px yuan,sans-serif}
.rc-vote-btn[aria-pressed="true"]{background:var(--primary);color:var(--on-primary,var(--surface))}
.rc-word-chain{display:flex;flex-wrap:wrap;gap:6px}
.rc-word-pill{display:inline-flex;align-items:center;gap:4px;padding:5px 9px;border-radius:999px;background:var(--surface);color:var(--primary);font:700 11px yuan,sans-serif}
.rc-word-pill small{font-weight:500;opacity:.62}

.rc-toast{position:absolute;left:50%;bottom:96px;transform:translateX(-50%);z-index:820;max-width:86%;padding:9px 14px;border-radius:999px;background:var(--primary);color:var(--on-primary,var(--surface));font:700 12px yuan,sans-serif;white-space:nowrap;box-shadow:0 8px 20px rgba(24,48,38,.22);opacity:0;pointer-events:none;transition:opacity .2s}
.rc-toast.show{opacity:1}
`;
    document.head.append(style);

    const avHtml = (src, size = 18, warm = false) =>
      `<span class="rc-av-box ${warm ? 'warm' : ''}" style="width:${size}px;height:${size}px"><img src="${src}" alt=""/></span>`;

    /* =====================================================================
     * 2. 纯静态演示状态（全用新版 3D 头像 + 真实本土校园实拍图）
     * ===================================================================== */
    const state = {
      isMerchant: false,
      userSchool: '南京大学',
      squareTab: 'activities',        // activities | wishes | posts
      activityScope: 'all',           // all | club | good_place
      wishModeFilter: 'all',          // all | official | meetup
      minorChip: 'recommend',
      filterPanelOpen: false,
      advFilter: { distance: 'any', category: '', fee: 'any' },
      dailyCollapsed: false,
      quizStep: 0,                    // 0, 1, 2 -> 3 完成解锁 90%+ 默契匹配揭晓！
      quizAnswers: [],
      clipDismissed: true,
      trailLit: false,
      onsiteTokenSec: 47,
      onsiteCode: '482916',
      onsitePassed: [
        { id: 'c1', name: '林小鹿', year: '2027 级 · 计算机学院', time: '刚刚' },
        { id: 'c2', name: '阿哲', year: '2026 级 · 文学院', time: '2 分钟前' },
      ],
      chatActivities: [
        { id: 'ca-live', title: '周末仙林草坪野餐甜点下午茶', time: '本周六 14:30', status: 'active', location: '仙林校区二期草坪' },
        { id: 'ca-end1', title: '南大吉他社 · 操场草坪民谣夜', time: '12月20日 · 已结束', status: 'ended', location: '仙林校区二期操场' },
        { id: 'ca-end2', title: '青岛路复古咖啡馆读书会', time: '12月12日 · 已结束', status: 'ended', location: '青岛路 28 号' },
      ],
      /* 严格区分 3 种活动类型：
         - kind: 'event'      -> 同校同学/官方自己组织的活动（单群！卡片显示「已确认人数 n/m 人」，详情走真机单群报名流）
         - kind: 'club'       -> 采集的「校园社团」信息公示栏（卡片显示「N 支小队」，详情走同行小队拼团）
         - kind: 'good_place' -> 商家长期「周边好去处」（卡片显示「N 个拼团」，详情与地图店铺共用）
      */
      items: [
        {
          id: 'ev-lawn-picnic',
          kind: 'event',
          category: '市集·节庆',
          dayTag: 'weekend',
          feeTag: 'aa',
          distance: '0.5 km',
          cover: art.lawnPicnic,
          avatar: art.avFemale,
          org: '小禾 · 南京大学',
          title: '仙林草坪秋日野餐与甜点下午茶',
          time: '本周六 14:30–17:30',
          shortTime: '本周六',
          feeText: 'AA 约 28 元/人',
          location: '南京大学仙林校区二期大草坪',
          confirmed: 12,
          capacity: 20,
          joined: false,
          ended: false,
          summary: '准备了可颂、小蛋糕和水果杯，自带野餐垫或桌游就能来认识同校新朋友。',
          itinerary: ['14:30 东门大草坪签到破冰', '15:00 甜点分享 + 轻音乐聊天', '16:30 拍大合照自由组队逛校园'],
        },
        {
          id: 'club-nju-guitar',
          kind: 'club',
          clubCat: 'music',
          category: '演出·音乐',
          dayTag: 'weekend',
          feeTag: 'free',
          distance: '0.6 km',
          cover: art.lawnConcert,
          avatar: art.leleIcon,
          org: '南京大学吉他社',
          title: '南大吉他社 · 操场草坪民谣夜',
          time: '已结束 · 你已参与 · 待点亮星迹',
          shortTime: '本周五',
          ended: true,
          joined: true,
          location: '南京大学仙林校区二期操场',
          summary: '橙色气球与晚风民谣现场，开放 3 组同学点歌合唱，结伴去看更有氛围。',
          sourceUrl: '南大吉他社公众号推文',
          teams: [
            { id: 'tm-1', leader: '小禾（你）', time: '周五 19:10 东门集合', count: 5, cap: 8, joined: true },
            { id: 'tm-2', leader: '陈予', time: '周五 19:20 操场看台', count: 4, cap: 6, joined: false },
          ],
        },
        {
          id: 'club-nju-lecture',
          kind: 'club',
          clubCat: 'lecture',
          category: '讲座·分享',
          dayTag: 'today',
          feeTag: 'free',
          distance: '0.9 km',
          cover: art.concertDrink,
          avatar: art.dadaNew || art.dadaIcon,
          org: '南京大学创新创业学院',
          title: '人工智能与校园产品设计公开课（往期）',
          time: '已结束 · 未报名（不显示点亮按钮）',
          shortTime: '已结束',
          ended: true,
          joined: false,
          location: '南京大学仙林校区杜厦图书馆报告厅',
          summary: '聚焦大学生从 0 到 1 打造真实产品与路演实战，含现场问答与校友复盘资料。',
          sourceUrl: '南大创新创业学院官方通知',
          teams: [],
        },
        {
          id: 'club-nju-photo',
          kind: 'club',
          clubCat: 'outdoor',
          category: '户外',
          dayTag: 'tomorrow',
          feeTag: 'free',
          distance: '1.2 km',
          cover: art.campusBeidalou,
          avatar: art.dadaNew || art.dadaIcon,
          org: '南京大学摄影协会',
          title: '南大摄影协会 · 鼓楼北大楼扫街',
          time: '明天 14:30',
          shortTime: '明天',
          ended: false,
          joined: false,
          location: '南京大学鼓楼校区北大楼草坪',
          summary: '手机和相机都能参加，社团学长现场带拍百年校园光影，拍完去青岛路喝热拿铁。',
          sourceUrl: '南大摄影协会公众号推文',
          teams: [
            { id: 'tm-3', leader: '周周', time: '明天 14:15 北大楼台阶', count: 6, cap: 12, joined: false },
          ],
        },
        {
          id: 'gp-mystery',
          kind: 'good_place',
          gpTag: 'gp-board',
          category: '桌游推理',
          dayTag: 'today',
          feeTag: 'aa',
          distance: '0.8 km',
          cover: art.loungeGame,
          avatar: art.avMale,
          org: '周边好去处',
          title: '林间推理馆 · 仙林大学城店',
          hours: '每日 13:00–23:00',
          shortTime: '13:00–23:00',
          priceHint: '在校生凭证 8 折 · 6 人拼场 49 元/人',
          location: '栖霞区学则路地铁站步行 6 分钟',
          summary: '20+ 校园硬核与欢乐情感本，全屋暖木森林风包间，适合周末组小队破冰。',
          mapLabel: '林间推理馆',
          mapPos: { left: '18%', top: '41%' },
          worldPos: { x: -155, y: -95 },
          teams: [
            { id: 'tm-4', leader: '阿哲', time: '周六 14:00–17:30 欢乐机制本', count: 4, cap: 6, joined: false },
            { id: 'tm-5', leader: '林小鹿', time: '周日 19:00–22:00 情感沉浸本', count: 5, cap: 6, joined: true },
          ],
        },
        {
          id: 'gp-coffee',
          kind: 'good_place',
          gpTag: 'gp-cafe',
          category: '咖啡自习',
          dayTag: 'today',
          feeTag: 'custom',
          distance: '1.5 km',
          cover: art.cafeCups,
          avatar: art.avFemale,
          org: '周边好去处',
          title: '青岛路复古咖啡与胶片屋',
          hours: '每日 10:00–21:30',
          shortTime: '10:00–21:30',
          priceHint: '人均 32 元 · 同学同行第二杯半价',
          location: '鼓楼区青岛路 28 号',
          summary: '安静有插座，窗边是老梧桐树影，适合自习搭子、胶片交流或活动后顺路坐坐。',
          mapLabel: '青岛路咖啡屋',
          mapPos: { left: '54%', top: '31%' },
          worldPos: { x: 185, y: -68 },
          teams: [
            { id: 'tm-6', leader: '苏苏', time: '周日 14:00–17:00 自习拼杯', count: 2, cap: 4, joined: false },
          ],
        },
      ],
      peers: {
        '阿哲': { name: '阿哲', avatar: art.avMale, school: '南京大学 · 文学院 2026 届', mbti: 'ENFP', tags: ['夜爬日出', '飞盘', '手冲咖啡'], bio: '周末不宅宿舍，欢迎一起解锁南京冷门机位和桌游本！' },
        '小禾': { name: '小禾（你）', avatar: art.avFemale, school: '南京大学 · 2028 届', mbti: 'INFP', tags: ['户外散步', '摄影', '音乐'], bio: '喜欢散步、拍照，和有意思的人一起发现日常里小小的快乐。' },
        '小禾（你）': { name: '小禾（你）', avatar: art.avFemale, school: '南京大学 · 2028 届', mbti: 'INFP', tags: ['户外散步', '摄影', '音乐'], bio: '喜欢散步、拍照，和有意思的人一起发现日常里小小的快乐。' },
        '林小鹿': { name: '林小鹿', avatar: art.avFemale, school: '南京大学 · 计算机学院 2027 届', mbti: 'INFJ', tags: ['草坪民谣', '黑胶市集', '拍照'], bio: '吉他社常驻听众，胶片爱好者，社恐友好型搭子～' },
        '周周': { name: '周周', avatar: art.avSmile, school: '南京大学 · 新闻传播学院 2027 届', mbti: 'ISTP', tags: ['胶片扫街', '飞盘', '晚风散步'], bio: '随身带相机，周末随时约鼓楼/仙林扫街。' },
        '苏苏': { name: '苏苏', avatar: art.avFemale, school: '南京大学 · 建筑学院 2028 届', mbti: 'ENFJ', tags: ['甜点市集', '复古咖啡', '手作'], bio: '热衷探店和收集校园好看角落。' },
      },
      wishes: [
        {
          id: 'w2',
          mode: 'meetup', // 举手约局：小禾（本人）发起，已凑满 5/3 人 -> 发起人可直接点「去建群开局」
          title: '仙林操场新手友好飞盘局',
          school: '南京大学',
          author: '小禾',
          desc: '零基础纯欢乐局，自备 3 个飞盘和蓝牙音箱，教反手传盘再打轻松分组赛，认识同校新朋友。',
          votes: 5, target: 3, voted: true, official: false, officialStatus: 'normal',
          supporters: ['小禾', '阿哲', '林小鹿', '周周', '苏苏'],
          teams: [],
          comments: [
            { id: 'c2', author: '林小鹿', time: '35 分钟前', text: '完全没玩过飞盘也能来吗？凑够人快开局呀～' },
            { id: 'c3', author: '阿哲', time: '28 分钟前', text: '我带蓝牙音箱，随时可以进群约时间！' },
          ],
        },
        {
          id: 'w1',
          mode: 'meetup', // 举手约局：同学发起，2/3 人，点「想一起玩」可凑齐 3/3
          title: '周末紫金山夜爬看日出',
          school: '南京大学',
          author: '阿哲',
          desc: '想凑 4–6 位同学凌晨从天文台方向轻松慢爬，带热可可和拍立得，山顶看完日出一起吃早茶！',
          votes: 2, target: 3, voted: false, official: false, officialStatus: 'normal',
          supporters: ['阿哲', '周周'],
          teams: [],
          comments: [
            { id: 'c1', author: '周周', time: '12 分钟前', text: '凌晨 4 点半出发最舒服，山顶风大记得带防风外套！' },
          ],
        },
        {
          id: 'w3',
          mode: 'official', // 喊官方安排：求官方/平台洽谈引进，按钮「投一票」
          title: '校园复古黑胶与手作市集',
          school: '南京大学',
          author: '林小鹿',
          desc: '希望学校草坪能有黑胶试听摊位 + 独立插画手作 + 手冲咖啡，周末大家一起逛摊交换歌单！',
          votes: 48, target: 50, voted: false, official: true, officialStatus: 'negotiating',
          supporters: ['林小鹿', '苏苏', '小禾', '阿哲', '周周'],
          teams: [],
          comments: [
            { id: 'c4', author: '苏苏', time: '1 小时前', text: '已经冲到 48 票啦！听说平台正在对接独立咖啡摊位～' },
          ],
        },
        {
          id: 'w4',
          mode: 'official', // 喊官方安排：普通征集中，投票推进官方安排
          title: '校内草坪露天脱口秀专场',
          school: '南京大学',
          author: '苏苏',
          desc: '期中周后太需要大笑一场了，希望平台和校园剧社联合请几位南京本地脱口秀演员来草坪开场！',
          votes: 29, target: 50, voted: false, official: false, officialStatus: 'normal',
          supporters: ['苏苏', '林小鹿', '阿哲'],
          teams: [],
          comments: [
            { id: 'c5', author: '阿哲', time: '2 小时前', text: '投一票！草坪露天场氛围一定超棒！' },
          ],
        },
        {
          id: 'w5',
          mode: 'meetup', // 举手约局：已由发起人开局成群，同学可一键进群聊
          title: '周五晚鼓楼校园电影与夜宵局',
          school: '南京大学',
          author: '周周',
          desc: '看完露天电影顺路去青岛路吃碗热馄饨，适合周五晚上不想一个人待在宿舍的同学～',
          votes: 4, target: 3, voted: false, official: false, officialStatus: 'normal',
          supporters: ['周周', '林小鹿', '阿哲', '苏苏'],
          teams: [
            { id: 'wt-1', leader: '周周', time: '12月27日（周日） 19:00–21:30 · 鼓楼北大楼草坪', count: 3, cap: 6, joined: false, members: ['周周', '林小鹿', '阿哲'] },
          ],
          comments: [
            { id: 'c6', author: '林小鹿', time: '40 分钟前', text: '已经建好群啦，欢迎同校同学直接进群聊～' },
          ],
        },
      ],
      icebreakerThemes: [
        {
          id: 'campus',
          name: '校园慢热局',
          desc: '轻轻松松聊作息、食堂与周末偏好',
          spectrum: [
            { q: '周末聚会你更偏向哪种节奏？', left: '安静晒太阳听歌', right: '热闹组队玩游戏' },
            { q: '选修课/早八前的生存状态？', left: '提前十分钟端坐前排', right: '卡点狂奔顺手带豆浆' },
          ],
          twoTruths: {
            author: '林小鹿',
            items: [
              '我在仙林二期操场夜跑时顺手拍过流星',
              '我能一口气背出南大所有食堂的隐藏菜单',
              '大一军训的时候我在草坪上睡着了十分钟',
            ],
            lieIdx: 1,
          },
          mostLikely: [
            '谁最有可能临时起意凌晨跑去紫金山看日出？',
            '谁最有可能点奶茶永远备注「三分糖去冰加双份波霸」？',
          ],
          oneWord: [
            { prompt: '用 1 个词形容你这周最期待的校园画面', seed: [['林小鹿', '晚风'], ['阿哲', '橘子汽水'], ['周周', '胶片感']] },
            { prompt: '用 1 个词接龙：草坪野餐绝对不能少的一样东西', seed: [['林小鹿', '蓝牙音箱'], ['阿哲', '冰美式'], ['周周', '可颂']] },
          ],
        },
        {
          id: 'meetup',
          name: '周末约玩局',
          desc: '适合出游、桌游与饭搭子群快速破冰',
          spectrum: [
            { q: '出门约玩你是规划派还是随缘派？', left: '提前排好分钟级攻略', right: '走到哪算哪惊喜优先' },
            { q: '桌游/剧本杀里你通常是什么角色？', left: '稳健盘逻辑的军师', right: '自带喜剧效果的氛围组' },
          ],
          twoTruths: {
            author: '阿哲',
            items: [
              '我曾经为了吃一家苍蝇馆子跨区骑了 12 公里单车',
              '我玩狼人杀从来没有连续两局拿过好人牌',
              '我收藏了超过 40 张南京各个校区的手绘明信片',
            ],
            lieIdx: 2,
          },
          mostLikely: [
            '谁最有可能出门永远当「活地图」带大家找小店？',
            '谁最有可能说好「AA 吃简餐」最后偷偷端上三盘甜点？',
          ],
          oneWord: [
            { prompt: '用 1 个词剧透你本次见面最想聊的话题', seed: [['林小鹿', '宝藏小店'], ['阿哲', '冷笑话'], ['周周', '旅行清单']] },
          ],
        },
        {
          id: 'brainstorm',
          name: '脑洞轻松局',
          desc: '社恐友好无压力，热更新轻松脑洞题',
          spectrum: [
            { q: '如果宿舍楼下突然长出一棵魔法树，你希望它结什么？', left: '早八免迟到通行证', right: '无限续杯热拿铁' },
          ],
          twoTruths: {
            author: '周周',
            items: [
              '我手机里存了超过 200 张校园晚霞和流浪猫照片',
              '我大学四年从来没点过凌晨两点以后的外卖',
              '我曾经在图书馆角落跟一只橘猫对视了五分钟',
            ],
            lieIdx: 1,
          },
          mostLikely: [
            '谁最有可能跟校园里的橘猫聊得像老朋友一样？',
          ],
          oneWord: [
            { prompt: '用 1 个词给咱们这个小群起个暗号代号', seed: [['林小鹿', '落日派'], ['阿哲', '绿豆沙'], ['周周', '星轨组']] },
          ],
        },
      ],
      activityNotices: [
        {
          id: 'an-wish-1',
          kind: 'wish_launch',
          wishId: 'w5',
          title: '活动通知 · 「周周」为心愿开了新团',
          desc: '「周五晚鼓楼校园电影与夜宵局」12月27日 19:00 · 点击一键参团自动进群',
          cta: '去参团',
          unread: true,
        },
      ],
      dynamics: [
        {
          id: 'd1',
          author: '林小鹿',
          avatar: art.avFemale,
          school: '南京大学 · 刚刚',
          body: '草坪民谣夜的橙色气球和柠檬气泡饮太出片啦，和刚认识的同校搭子聊到熄灯！',
          vibeTag: '晚风治愈',
          linkedId: 'club-nju-guitar',
          linkedTitle: '南大吉他社 · 操场草坪民谣夜',
          photos: [art.lawnConcert, art.concertDrink, art.dessertTable],
        },
      ],
      // 默契盲盒 3 题 + 超过 90% 全部匹配用户（不限数量）+ 共同打卡任务
      quizQuestions: [
        { q: '周五晚 8 点，更想和同校搭子去哪放松？', opts: ['操场听草坪民谣', '青岛路喝杯热手冲'] },
        { q: '第一次和同校新朋友见面，哪种局最自在？', opts: ['4–6 人轻松桌游/野餐', '2 人散步拍照慢慢聊'] },
        { q: '这学期最想在南京顺手完成的一件小事是？', opts: ['去北大楼拍秋日胶片', '周末约人逛校园甜点市集'] },
      ],
      highMatchPeers: [
        { id: 'mp1', name: '林小鹿', avatar: art.avFemale, major: '计算机学院 · 2027 届', score: 98, tags: ['草坪民谣', '拍照散步'] },
        { id: 'mp2', name: '阿哲', avatar: art.avMale, major: '文学院 · 2026 届', score: 95, tags: ['轻松野餐', '热手冲'] },
        { id: 'mp3', name: '周周', avatar: art.avSmile, major: '新闻传播学院 · 2027 届', score: 92, tags: ['胶片扫街', '晚风散步'] },
        { id: 'mp4', name: '苏苏', avatar: art.avFemale, major: '建筑学院 · 2028 届', score: 91, tags: ['甜点市集', '慢节奏'] },
      ],
      matchQuests: [
        { id: 'mq1', title: '共赴「仙林草坪秋日野餐」并合影打卡', linkedId: 'ev-lawn-picnic', reward: '点亮双人星迹票根', done: false },
        { id: 'mq2', title: '去青岛路复古咖啡屋点 2 杯拿铁碰杯留痕', linkedId: 'gp-coffee', reward: '收录进回忆相册', done: false },
      ],
      starFriends: [
        {
          id: 'sf1', name: '林小鹿', avatar: art.avFemale, meets: 3, orbit: 1, angle: -35,
          memories: [
            { kind: 'activity', title: '南大吉他社 · 操场草坪民谣夜', date: '12月20日 · 仙林二期操场', cover: art.lawnConcert, vibe: '晚风治愈', note: '满天橙色气球配吉他合唱，举起柠檬汽水的那一刻太难忘啦。' },
            { kind: 'activity', title: '林间推理馆拼本局', date: '12月14日 · 学则路', cover: art.loungeGame, vibe: '社恐友好', note: '6 个人推理到最后反转笑到停不下来，约好下个月再刷第二本！' },
            { kind: 'mate', typeLabel: '散步喝咖啡搭子', title: '考完试顺路去青岛路喝热拿铁', date: '12月06日 · 鼓楼青岛路', note: '没有封面图的小搭子局，坐在窗边聊了一个下午的毕业计划。' },
          ],
        },
        {
          id: 'sf2', name: '阿哲', avatar: art.avMale, meets: 2, orbit: 2, angle: 142,
          memories: [
            { kind: 'activity', title: '青岛路复古咖啡与胶片屋自习', date: '12月15日 · 青岛路 28 号', cover: art.cafeCups, vibe: '氛围超赞', note: '三杯拿铁拼成一朵花，互相督促把期末论文大纲全写完啦。' },
            { kind: 'mate', typeLabel: '操场飞盘搭子', title: '仙林操场新手友好飞盘局', date: '12月09日 · 二期操场', note: '第一次丢飞盘就被夸进步快，出了一身汗超级解压。' },
          ],
        },
        {
          id: 'sf3', name: '周周', avatar: art.avSmile, meets: 1, orbit: 3, angle: 34,
          memories: [
            { kind: 'activity', title: '鼓楼北大楼秋日胶片扫街', date: '12月02日 · 鼓楼校区', cover: art.campusBeidalou, vibe: '下次还去', note: '一路边走边拍，抓拍到落日洒在爬山虎上的光影！' },
          ],
        },
      ],
    };

    /* =====================================================================
     * 3. 统一全屏子页 + 底部实色抽屉 + 轻 Toast 宿主
     * ===================================================================== */
    const overlay = document.createElement('section');
    overlay.className = 'rc-overlay';
    overlay.hidden = true;
    phone.append(overlay);

    const sheetBg = document.createElement('div');
    sheetBg.className = 'rc-sheet-bg';
    sheetBg.hidden = true;
    sheetBg.innerHTML = `<div class="rc-sheet" role="dialog" aria-modal="true"></div>`;
    phone.append(sheetBg);
    const sheetEl = sheetBg.querySelector('.rc-sheet');

    const toastEl = document.createElement('div');
    toastEl.className = 'rc-toast';
    phone.append(toastEl);

    let toastTimer = null;
    const toast = (msg) => {
      toastEl.textContent = msg;
      toastEl.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2100);
    };

    const closeSheet = () => { sheetBg.hidden = true; sheetEl.innerHTML = ''; };
    const closeOverlay = () => { overlay.hidden = true; overlay.innerHTML = ''; };
    sheetBg.addEventListener('click', (e) => { if (e.target === sheetBg) closeSheet(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!sheetBg.hidden) closeSheet();
        else if (!overlay.hidden) closeOverlay();
      }
    });

    const openSheet = (title, bodyHtml, onBind) => {
      sheetEl.innerHTML = `<div class="rc-sheet-bar"></div><div class="rc-sheet-head"><h3>${esc(title)}</h3><button type="button" class="rc-ov-iconbtn" data-rc-close-sheet aria-label="关闭">${IC.close}</button></div>${bodyHtml}`;
      sheetBg.hidden = false;
      sheetEl.querySelector('[data-rc-close-sheet]').onclick = closeSheet;
      if (onBind) onBind(sheetEl);
    };

    const openOverlay = (title, bodyHtml, footHtml, rightHtml, onBind) => {
      closeSheet();
      const titleText = typeof title === 'object' && title ? title.title : title;
      const subText = typeof title === 'object' && title ? title.subtitle : '';
      overlay.innerHTML = `
        <header class="rc-ov-head">
          <button type="button" class="rc-ov-iconbtn" data-rc-close-ov aria-label="返回">${IC.back}</button>
          <div style="flex:1;min-width:0;text-align:center">
            <h2 style="margin:0;font:700 16px/1.3 yuan,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(titleText)}</h2>
            ${subText ? `<small class="rc-chat-sub">${esc(subText)}</small>` : ''}
          </div>
          ${rightHtml || '<span style="width:36px"></span>'}
        </header>
        <div class="rc-ov-body">${bodyHtml}</div>
        ${footHtml ? `<footer class="rc-ov-foot">${footHtml}</footer>` : ''}`;
      overlay.hidden = false;
      overlay.querySelector('[data-rc-close-ov]').onclick = closeOverlay;
      if (onBind) onBind(overlay);
    };

    /* =====================================================================
     * 4. 默契盲盒后续闭环：≥90% 全部匹配用户（不限数量）+ 推荐活动 + 双人打卡留痕
     * ===================================================================== */
    const openMatchRevealOverlay = () => {
      const render = () => {
        openOverlay('今日默契匹配揭晓', `
          <div class="rc-match-hero">
            <span class="rc-badge school">${IC.spark} 同校默契回答率 ≥ 90%</span>
            <b>为你找到 ${state.highMatchPeers.length} 位高默契同校拍档</b>
            <small>所有回答一致率超过 90% 的同学都会完整呈现（不限人数）</small>
          </div>

          <div style="display:flex;flex-direction:column;gap:9px">
            ${state.highMatchPeers.map((p) => `
              <div class="rc-match-row">
                ${avHtml(p.avatar, 42, p.score >= 95)}
                <div style="flex:1;min-width:0">
                  <div style="display:flex;align-items:center;gap:6px">
                    <b style="font-size:13.5px">${esc(p.name)}</b>
                    <span class="rc-match-score">默契 ${p.score}%</span>
                  </div>
                  <small style="display:block;font-size:10.5px;opacity:.68;margin-top:2px">${esc(p.major)} · 共鸣：${esc(p.tags.join(' / '))}</small>
                </div>
                <button type="button" class="rc-btn soft sm" data-rc-mp-hi="${esc(p.name)}">约一下</button>
              </div>
            `).join('')}
          </div>

          <div class="rc-quest-card">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <b style="font-size:13.5px">${IC.spark} 推荐一起玩的活动与打卡任务</b>
              <small style="font-size:10.5px;opacity:.68">完成即留痕入回忆相册</small>
            </div>
            ${state.matchQuests.map((q) => `
              <div class="rc-team-row">
                <div style="min-width:0;flex:1">
                  <b>${esc(q.title)}</b>
                  <small>${esc(q.reward)}</small>
                </div>
                ${q.done
                  ? `<span class="rc-badge school">${IC.check} 已打卡留痕</span>`
                  : `<div style="display:flex;gap:6px;flex:none">
                      <button type="button" class="rc-btn soft xs" data-rc-mq-go="${esc(q.linkedId)}">看活动</button>
                      <button type="button" class="rc-btn primary xs" data-rc-mq-done="${esc(q.id)}">打卡留痕</button>
                    </div>`}
              </div>
            `).join('')}
          </div>
        `, `
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-mq-again>再抽一组盲盒</button>
            <button type="button" class="rc-btn primary" data-rc-mq-starmap>去回忆相册看留痕</button>
          </div>
        `, '', (ov) => {
          ov.querySelectorAll('[data-rc-mp-hi]').forEach((b) => {
            b.onclick = () => openChatRoom(`${b.dataset.rcMpHi} · 默契拍档`);
          });
          ov.querySelectorAll('[data-rc-mq-go]').forEach((b) => {
            b.onclick = () => openDetail(b.dataset.rcMqGo);
          });
          ov.querySelectorAll('[data-rc-mq-done]').forEach((b) => {
            b.onclick = () => {
              const q = state.matchQuests.find((x) => x.id === b.dataset.rcMqDone);
              if (!q) return;
              q.done = true;
              const f = state.starFriends[0];
              if (f && !f.memories.some((m) => m.id === 'mq-' + q.id)) {
                f.meets += 1;
                f.memories.unshift({
                  id: 'mq-' + q.id,
                  kind: 'activity',
                  title: q.title,
                  date: '刚刚 · 默契任务打卡',
                  cover: q.linkedId === 'gp-coffee' ? art.cafeCups : art.lawnPicnic,
                  vibe: '默契 98%',
                  note: '和默契盲盒匹配到的同校拍档一起完成打卡任务，留下一张超开心快照！',
                });
              }
              render();
              toast('打卡留痕成功！已自动存入「我的校园星图 · 回忆相册」');
            };
          });
          ov.querySelector('[data-rc-mq-again]').onclick = () => {
            state.quizStep = 0;
            state.quizAnswers = [];
            closeOverlay();
            refreshSquare();
          };
          ov.querySelector('[data-rc-mq-starmap]').onclick = () => openFullStarMap();
        });
      };
      render();
    };

    /* =====================================================================
     * 5. 核心详情页：严格区分「单群自发组织活动」vs「多小队社团/好去处」
     * ===================================================================== */
    const openDetail = (itemId) => {
      const item = state.items.find((x) => x.id === itemId);
      if (!item) return;

      // ① 个人/官方自己组织的活动 → 真机同款单群活动详情（已确认人数 + 成员头像 + 流程 + 唯一群聊！）
      if (item.kind === 'event') {
        const renderEvent = () => {
          openOverlay('活动详情', `
            <div style="border-radius:18px;overflow:hidden;background:color-mix(in srgb,var(--primary) 5%,var(--surface))">
              <img src="${item.cover}" alt="" style="width:100%;aspect-ratio:1.68;object-fit:cover;display:block"/>
              <div style="padding:13px 14px">
                <div style="display:flex;align-items:center;gap:7px;margin-bottom:8px">
                  ${avHtml(item.avatar, 24)}
                  <small style="font:600 11.5px yuan,sans-serif;opacity:.82">${esc(item.org)}</small>
                  <span class="rc-badge school" style="margin-left:auto">${item.confirmed}/${item.capacity} 人已确认</span>
                </div>
                <h3 style="margin:0;font:700 17px/1.35 yuan,sans-serif">${esc(item.title)}</h3>
              </div>
            </div>

            <div class="rc-detail-grid">
              <div class="rc-detail-kv"><small>活动时间</small><b>${esc(item.time)}</b></div>
              <div class="rc-detail-kv"><small>活动费用</small><b>${esc(item.feeText)}</b></div>
              <div class="rc-detail-kv" style="grid-column:1 / -1"><small>活动地点</small><b>${esc(item.location)}</b></div>
            </div>

            <div class="rc-member-strip">
              <div class="rc-av-stack">
                ${avHtml(art.avFemale, 28)}
                ${avHtml(art.avMale, 28, true)}
                ${avHtml(art.avSmile, 28)}
              </div>
              <div style="flex:1;min-width:0">
                <b style="display:block;font-size:12.5px">已确认加入 ${item.confirmed} 人（上限 ${item.capacity} 人）</b>
                <small style="display:block;font-size:10.5px;opacity:.68">报名通过后直接进入本活动专属群聊</small>
              </div>
            </div>

            <div style="padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));font-size:12.5px;line-height:1.65">
              <b style="display:block;font-size:13px;margin-bottom:5px">活动介绍与安排</b>
              <p style="margin:0 0 8px">${esc(item.summary)}</p>
              ${item.itinerary.map((st) => `<div style="font-size:11.5px;opacity:.78;margin-top:4px">· ${esc(st)}</div>`).join('')}
            </div>
          `, `
            <div class="rc-actions">
              <button type="button" class="rc-btn soft" data-rc-ev-chat>${IC.chat} ${item.joined ? '进入活动群聊' : '咨询发起人'}</button>
              <button type="button" class="rc-btn ${item.joined ? 'disabled' : 'primary'}" data-rc-ev-join>${item.joined ? '已报名确认' : '我要报名'}</button>
            </div>
          `, '', (ov) => {
            ov.querySelector('[data-rc-ev-chat]').onclick = () => openChatRoom(`${item.title.slice(0, 10)} · 活动群`);
            ov.querySelector('[data-rc-ev-join]').onclick = () => {
              if (item.joined) return;
              item.joined = true;
              item.confirmed = Math.min(item.capacity, item.confirmed + 1);
              renderEvent();
              refreshSquare();
              toast('报名已确认！现在可直接进入活动群聊');
            };
          });
        };
        renderEvent();
        return;
      }

      // ② 采集的「校园新报」聚合信息 &「周边好去处」→ 同行小队 / 拼团闭环
      const isGoodPlace = item.kind === 'good_place';
      // 严格权限：仅「已报名参与 && 活动已结束 && 尚未点亮」才呈现点亮按钮！
      const showTopLit = Boolean(item.ended && item.joined && !state.trailLit);
      const render = () => {
        openOverlay(isGoodPlace ? '周边好去处' : '校园新报详情', `
          <div style="border-radius:18px;overflow:hidden;background:color-mix(in srgb,var(--primary) 5%,var(--surface))">
            <img src="${item.cover}" alt="" style="width:100%;aspect-ratio:1.72;object-fit:cover;display:block"/>
            <div style="padding:13px 14px">
              <h3 style="margin:0;font:700 17px/1.35 yuan,sans-serif">${esc(item.title)}</h3>
              ${isGoodPlace ? `<div style="margin-top:9px;padding:8px 10px;border-radius:11px;background:color-mix(in srgb,var(--accent) 18%,var(--surface));color:#2A2317;font:600 11.5px yuan,sans-serif">${esc(item.priceHint)}</div>` : ''}
            </div>
          </div>

          <div class="rc-detail-grid">
            <div class="rc-detail-kv"><small style="display:inline-flex;align-items:center;gap:4px">${IC.clock} ${isGoodPlace ? '营业时间' : '活动时间'}</small><b>${esc(isGoodPlace ? item.hours : item.time)}</b></div>
            <div class="rc-detail-kv"><small style="display:inline-flex;align-items:center;gap:4px">${IC.pin} 距你距离</small><b>${esc(item.distance)}</b></div>
            <div class="rc-detail-kv" style="grid-column:1 / -1"><small style="display:inline-flex;align-items:center;gap:4px">${IC.pin} ${isGoodPlace ? '门店地点' : '活动地点'}</small><b>${esc(item.location)}</b></div>
          </div>

          <div style="padding:12px 14px;border-radius:16px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));font-size:12.5px;line-height:1.65">
            ${esc(item.summary)}
            ${!isGoodPlace ? `<div style="display:flex;align-items:center;justify-content:space-between;margin-top:9px;padding-top:8px;border-top:1px solid color-mix(in srgb,var(--primary) 8%,transparent);font-size:11px;opacity:.68">
              <span>社团公示来源：${esc(item.sourceUrl)}</span>
              <button type="button" class="rc-btn quiet xs" data-rc-err style="min-height:26px;padding:0 6px">信息纠错</button>
            </div>` : ''}
          </div>

          <div class="rc-team-box">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <b style="font-size:13.5px">同行小队 / 拼团（${item.teams.length}）</b>
              <small style="font-size:11px;opacity:.68">学生团长自建 · 单群上限 30 人</small>
            </div>
            ${item.teams.map((tm) => `
              <div class="rc-team-row">
                <div style="min-width:0;flex:1">
                  <b>团长 · ${esc(tm.leader)}</b>
                  <small>${esc(tm.time)} · ${tm.count}/${tm.cap} 人</small>
                </div>
                ${tm.joined
                  ? `<button type="button" class="rc-btn primary sm" data-rc-enter-group="${esc(tm.id)}">进入团群聊</button>`
                  : `<button type="button" class="rc-btn soft sm" data-rc-join-team="${esc(tm.id)}">一键参团</button>`}
              </div>
            `).join('')}
          </div>
        `, `
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-detail-nav>${IC.pin} 看地图定位</button>
            <button type="button" class="rc-btn primary" data-rc-launch-team>发起新拼团</button>
          </div>
        `, showTopLit ? `
          <button type="button" class="rc-act-litdot" data-rc-top-lit style="padding:6px 10px;font-size:11px"><i></i>点亮星迹 ✦</button>
        ` : '', (ov) => {
          const topLit = ov.querySelector('[data-rc-top-lit]');
          if (topLit) topLit.onclick = () => openStarTrailModal(item.id);
          const errBtn = ov.querySelector('[data-rc-err]');
          if (errBtn) errBtn.onclick = () => toast('已收到信息纠错，会尽快核实更正');
          ov.querySelectorAll('[data-rc-join-team]').forEach((b) => {
            b.onclick = () => {
              const tm = item.teams.find((x) => x.id === b.dataset.rcJoinTeam);
              if (tm) { tm.joined = true; tm.count = Math.min(tm.cap, tm.count + 1); }
              render();
              toast('参团成功，现在可以直接进团群聊');
            };
          });
          ov.querySelectorAll('[data-rc-enter-group]').forEach((b) => {
            b.onclick = () => openChatRoom(`${item.title.slice(0, 10)} · 同行小队`);
          });
          ov.querySelector('[data-rc-detail-nav]').onclick = () => toast(`已定位：${item.location}`);
          ov.querySelector('[data-rc-launch-team]').onclick = () => openTeamLaunchForm({
            defaultTitle: item.title,
            defaultLoc: item.location,
            subtitle: '发布后自动同步到搭子地图与本详情页',
            onSubmit: ({ time, loc, cap }) => {
              item.teams.unshift({ id: 'tm-' + Date.now(), leader: '小禾（你）', time: `${time} · ${loc}`, count: 1, cap, joined: true });
              render();
              refreshSquare();
              toast('新拼团已发起并同步到搭子地图');
            },
          });
        });
      };
      render();
    };

    /* --- 其余通用子流程：点亮星迹、聊天日历、开团表单、外部链接、扫码、出码、全屏星图 --- */
    const openStarTrailModal = (actId = 'club-nju-guitar') => {
      const act = state.items.find((x) => x.id === actId) || state.items[1];
      const vibePool = ['氛围超赞', '社恐友好', '晚风治愈', '下次还去', '组织很用心'];
      let pickedVibes = ['晚风治愈'];
      let syncDynamic = true;

      const render = () => {
        openSheet('点亮本次星迹', `
          <div style="display:flex;align-items:center;gap:10px;padding:10px 11px;border-radius:14px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))">
            <img src="${act.cover}" alt="" style="width:46px;height:46px;border-radius:10px;object-fit:cover;flex:none"/>
            <div style="min-width:0;flex:1">
              <b style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(act.title)}</b>
              <small style="display:block;font-size:11px;opacity:.68;margin-top:2px">同游伙伴：林小鹿、阿哲 · 收录进回忆相册</small>
            </div>
          </div>
          <div class="rc-field">
            <span class="rc-label">选 1–2 个活动体验词</span>
            <div style="display:flex;flex-wrap:wrap;gap:7px">
              ${vibePool.map((v) => `<button type="button" class="rc-pill" data-rc-vibe="${esc(v)}" aria-pressed="${pickedVibes.includes(v)}">✦ ${esc(v)}</button>`).join('')}
            </div>
          </div>
          <div class="rc-field">
            <span class="rc-label">现场留影</span>
            <div class="rc-dyn-photos">
              <div class="rc-dyn-photo"><img src="${art.lawnConcert}" alt=""/></div>
              <div class="rc-dyn-photo"><img src="${art.concertDrink}" alt=""/></div>
              <div class="rc-dyn-photo"><img src="${art.dessertTable}" alt=""/></div>
            </div>
          </div>
          <button type="button" data-rc-sync-toggle style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border:0;border-radius:12px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));color:var(--primary);font:600 12px yuan,sans-serif;cursor:pointer">
            <span>同步发布到广场 · 动态（底部附口碑胶囊）</span>
            <span style="padding:3px 9px;border-radius:999px;background:${syncDynamic ? 'var(--primary)' : 'color-mix(in srgb,var(--primary) 16%,var(--surface))'};color:${syncDynamic ? 'var(--on-primary,var(--surface))' : 'var(--primary)'};font-size:11px">${syncDynamic ? '已开启' : '仅存星图'}</span>
          </button>
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-cancel>稍后再说</button>
            <button type="button" class="rc-btn primary" data-rc-confirm-trail>点亮星迹</button>
          </div>
        `, (el) => {
          el.querySelectorAll('[data-rc-vibe]').forEach((b) => {
            b.onclick = () => {
              const v = b.dataset.rcVibe;
              if (pickedVibes.includes(v)) { if (pickedVibes.length > 1) pickedVibes = pickedVibes.filter((x) => x !== v); }
              else pickedVibes = [...pickedVibes.slice(-1), v];
              render();
            };
          });
          el.querySelector('[data-rc-sync-toggle]').onclick = () => { syncDynamic = !syncDynamic; render(); };
          el.querySelector('[data-rc-cancel]').onclick = closeSheet;
          el.querySelector('[data-rc-confirm-trail]').onclick = () => {
            state.trailLit = true;
            // 收录新星迹进「林小鹿」相册置顶，同时准备星图落星入轨动效
            const targetFriend = state.starFriends[0];
            if (targetFriend && !targetFriend.memories.some((m) => m.id === 'mem-just-lit')) {
              targetFriend.meets += 1;
              targetFriend.memories.unshift({
                id: 'mem-just-lit', kind: 'activity', title: act.title, date: '刚刚点亮 · 仙林校区',
                cover: act.cover, vibe: pickedVibes.join(' · '),
                note: '晚风配上现场合唱太治愈啦，星迹已化作一颗崭新的金色圆角星星落入你的校园星图！',
              });
            }
            if (syncDynamic && !state.dynamics.some((d) => d.id === 'd-lit-new')) {
              state.dynamics.unshift({
                id: 'd-lit-new', author: '小禾（你）', avatar: art.avFemale, school: '南京大学 · 刚刚',
                body: '晚风配上操场吉他合唱太治愈啦，认识了好几个同校新朋友～',
                vibeTag: pickedVibes.join(' · '), linkedId: act.id, linkedTitle: act.title,
                photos: [art.lawnConcert, art.concertDrink, art.dessertTable],
              });
            }
            closeSheet();
            refreshAllViews();
            spawnStarFall();
            toast(syncDynamic ? '✦ 星迹点亮成功！正在落入你的校园星图…' : '✦ 星迹已化作星星落入星图…');
            setTimeout(() => openFullStarMap({ justLitId: targetFriend?.id || 'sf1' }), 560);
          };
        });
      };
      render();
    };

    const openChatRoom = (title, opts = {}) => {
      const inferredGroup = typeof opts.isGroup === 'boolean'
        ? opts.isGroup
        : !(/^与\s|私聊/.test(String(title || '')));
      const isGroup = Boolean(inferredGroup);
      const memberCount = opts.memberCount || (isGroup ? 6 : 2);
      const JOKES = [
        '大家好，我是乐乐～专治各种「进群不敢说话」的破冰逗乐小能手！听说大学生加群后 90% 都在潜伏等别人先发表情包，剩下 10% 在等我出来救场～先别潜水啦，直接来一局小游戏还是听我再整一个梗？',
        '再来一个校园冷笑话：为什么早八教室最后一排总是满的？因为大家都想离知识远一点，离午饭近一点～ 祝大家今天都没早八！',
        '南大同学周末约出门只有两种人设：要么在操场吹风狂奔，要么在去喝冰美式的路上！你们今天属于哪一派？',
        '友情提示：和同校搭子第一次见面，手里拿一杯奶茶能瞬间降低 50% 的尴尬值，因为不知道聊啥的时候可以先吸一口～',
      ];
      let themeIdx = 0;
      const getTheme = () => state.icebreakerThemes[themeIdx % state.icebreakerThemes.length];
      let jokeCursor = 0;
      const chatMsgs = isGroup ? [
        { kind: 'msg', me: false, text: '林小鹿：周六下午 2 点半在二期草坪见，我带了野餐垫和气泡饮～' },
        { kind: 'msg', me: true, text: '太棒了，我在右上角日历核对了集合位置，准时到！' },
        { kind: 'msg', me: false, text: '阿哲：收到，咱们群里大家都好聊，新人随便冒泡哈～' },
        { kind: 'lele_host', jokeIdx: 0 },
      ] : [
        { kind: 'msg', me: false, text: '你好呀～刚看到你打招呼，这周末打算怎么安排呀？' },
        { kind: 'msg', me: true, text: '嗨！正想约个轻松的校园散步或者喝杯咖啡～' },
      ];

      let scrollEl = null;
      let inputEl = null;
      let wingmanStyle = '破冰';
      let chatMascotCtrl = null;

      const buildWingmanReplies = (style, customHint) => {
        const activeGame = [...chatMsgs].reverse().find((m) => m.kind === 'lele_game');
        if (customHint) {
          return [
            { tag: '温和版', text: `哈哈方便问下大家，${customHint}呀？我第一次参加有点好奇～` },
            { tag: '轻松版', text: `举手问一句，关于「${customHint}」咱们这边怎么安排呀，提前做个功课！` },
          ];
        }
        if (style === '游戏' && activeGame) {
          if (activeGame.game === 'spectrum') {
            return [
              { tag: '接站队', text: '我选偏右一点的位置！平时话不多但人齐了很爱跟着大家笑哈哈～' },
              { tag: '拉同频', text: '哇好几个同学跟我在同一档！到时候现场直接坐一桌～' },
            ];
          }
          if (activeGame.game === 'two_truths') {
            return [
              { tag: '猜真假', text: '我直觉第 2 句太细节了反而是编的！有没有一起押 2 号的？' },
              { tag: '自爆', text: '轮到我出的话我肯定把最离谱的那件写成真的哈哈～' },
            ];
          }
          if (activeGame.game === 'most_likely') {
            return [
              { tag: '投票梗', text: '这题我闭眼投阿哲！行动力太强了感觉随时能出发～' },
              { tag: '谦虚版', text: '别投我别投我，我属于嘴上说走起身体还在宿舍躺平的那种哈哈！' },
            ];
          }
          return [
            { tag: '接龙梗', text: '我接的词是不是有点暴露吃货属性了哈哈，大家还带啥？' },
            { tag: '夸接龙', text: '乐乐串出来的那句话莫名很合理是怎么回事！' },
          ];
        }
        if (style === '幽默') {
          return isGroup ? [
            { tag: '接梗', text: '野餐垫和气泡饮都有了，那我负责带一张好胃口和一颗社牛的心到位！' },
            { tag: '活跃', text: '报道报道！听说这群含糖量很高，我带点小零食给各位投喂一下～' },
            { tag: '约伴', text: '@乐乐 再来个搞笑一点的破冰话题把气氛烘起来～' },
          ] : [
            { tag: '轻松接梗', text: '那太巧了，我刚好也在找能边散步边喝咖啡的搭子，绝不让你冷场！' },
            { tag: '顺路约', text: '周末我有空，如果顺路的话咱们可以一起逛逛再找家店坐坐～' },
          ];
        }
        return isGroup ? [
          { tag: '破冰', text: '大家好呀～我是刚进群的同学，第一次参加，还请多多关照！' },
          { tag: '确认细节', text: '收到啦！请问需要提前自备什么吗，我也想顺路带点小零食分给大家～' },
          { tag: '叫主持人', text: '@乐乐 来帮我们出个轻松的小问题破破冰吧～' },
        ] : [
          { tag: '温和约时间', text: '我这周六下午刚好有空，你方便的话我们可以约在校园里见呀～' },
          { tag: '聊兴趣', text: '我也挺喜欢拍照和逛校园小店的，平时你在哪个校区多一点呀？' },
        ];
      };

      const renderGameCard = (m, msgIdx) => {
        const tm = state.icebreakerThemes.find((x) => x.id === m.themeId) || getTheme();
        if (m.game === 'spectrum') {
          const item = tm.spectrum[m.qIdx % tm.spectrum.length];
          const pins = [
            { name: '周周', pct: 22, me: false },
            { name: '林小鹿', pct: 74, me: false },
            { name: '阿哲', pct: 90, me: false },
          ];
          if (typeof m.picked === 'number') pins.push({ name: '我', pct: m.picked, me: true });
          const alignText = typeof m.picked === 'number'
            ? (m.picked >= 65 ? '和林小鹿、阿哲靠得很近，待会儿可以直接坐一桌～' : m.picked <= 35 ? '和周周一样偏静谧系，散步慢慢聊最舒服～' : '刚好落在中间过渡带，两边节奏都能接得住！')
            : '';
          return `
            <div class="rc-game-card" data-rc-gcard="${msgIdx}">
              <div class="rc-game-card-top">
                <b>${IC.spectrum} 光谱站队 · <span class="rc-ai-badge">${esc(tm.name)}</span></b>
                <button type="button" class="rc-btn quiet xs" data-rc-g-next="${msgIdx}">换一题</button>
              </div>
              <p style="margin:0;font:700 12.5px/1.45 yuan,sans-serif">${esc(item.q)}</p>
              <div class="rc-spec-poles"><span>← ${esc(item.left)}</span><span>${esc(item.right)} →</span></div>
              <div class="rc-spec-wrap">
                ${pins.map((p) => `
                  <div class="rc-spec-pin${p.me ? ' me' : ''}" style="left:${p.pct}%">
                    <span>${esc(p.name)}</span><i></i>
                  </div>`).join('')}
                <div class="rc-spec-bar"></div>
                <input type="range" min="4" max="96" value="${typeof m.picked === 'number' ? m.picked : 50}" class="rc-spec-range" data-rc-spec-range="${msgIdx}" aria-label="在光谱进度条上滑动或点击选择立场"/>
              </div>
              ${typeof m.picked === 'number'
                ? `<small style="font-size:11px;opacity:.8">乐乐：小禾落在了 ${m.picked}% 的位置，${alignText}</small>`
                : `<small style="font-size:10.5px;opacity:.65">点按或拖动光谱进度条，把自己的气泡放到对应位置</small>`}
            </div>`;
        }
        if (m.game === 'two_truths') {
          const data = m.customData || tm.twoTruths;
          const isMine = data.author === '小禾（我）';
          return `
            <div class="rc-game-card" data-rc-gcard="${msgIdx}">
              <div class="rc-game-card-top">
                <b>${IC.mask} 两真一假 · ${esc(data.author)} 出题</b>
                <button type="button" class="rc-btn soft xs" data-rc-tt-new>我也出一题</button>
              </div>
              <small style="font-size:11px;opacity:.72">${isMine ? '已发到群里，等群友来猜哪句是假的：' : `${esc(data.author)} 写了 3 句话，点击你认为「假的那句」：`}</small>
              <div style="display:flex;flex-direction:column;gap:6px">
                ${data.items.map((txt, idx) => {
                  const guessed = m.picked !== undefined;
                  const isLie = idx === data.lieIdx;
                  const showReveal = isMine || guessed;
                  const cls = showReveal ? (isLie ? (isMine ? 'wrong' : 'correct') : m.picked === idx ? 'wrong' : '') : '';
                  const tag = isMine
                    ? (isLie ? '我设的假话' : '真经历')
                    : guessed
                      ? (isLie ? '真相：这句是假的' : m.picked === idx ? '这句是真的哦' : '真')
                      : '猜这句';
                  return `<button type="button" class="rc-truth-opt ${cls}" ${isMine ? 'disabled' : `data-rc-tt-pick="${msgIdx}:${idx}"`}>
                    <span>${idx + 1}. ${esc(txt)}</span><em style="font-style:normal;font-size:10px;font-weight:700;white-space:nowrap;opacity:.8">${tag}</em>
                  </button>`;
                }).join('')}
              </div>
              ${isMine
                ? `<small style="font-size:11px;opacity:.8">${m.peerGuesses || '林小鹿猜第 2 句、阿哲猜第 1 句，快看看谁猜中啦～'}</small>`
                : (m.picked !== undefined ? `<small style="font-size:11px;opacity:.8">乐乐：${m.picked === data.lieIdx ? '火眼金睛！一眼就被你识破啦～' : `差一点点！第 ${data.lieIdx + 1} 句才是 ${esc(data.author)} 编的哈哈～`}</small>` : '')}
            </div>`;
        }
        if (m.game === 'most_likely') {
          const prompt = tm.mostLikely[m.qIdx % tm.mostLikely.length];
          const tally = { '林小鹿': 1, '阿哲': 2, '周周': 1, '小禾': 0, ...(m.votes || {}) };
          if (m.picked) tally[m.picked] = (tally[m.picked] || 0) + 1;
          const topName = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0];
          return `
            <div class="rc-game-card" data-rc-gcard="${msgIdx}">
              <div class="rc-game-card-top">
                <b>${IC.crown} 谁最有可能 · <span class="rc-ai-badge">${esc(tm.name)}</span></b>
                <button type="button" class="rc-btn quiet xs" data-rc-g-next="${msgIdx}">换一题</button>
              </div>
              <p style="margin:0;font:700 12.5px/1.45 yuan,sans-serif">${esc(prompt)}</p>
              <div class="rc-vote-grid">
                ${['林小鹿', '阿哲', '周周', '小禾'].map((name) => `
                  <button type="button" class="rc-vote-btn" data-rc-ml="${msgIdx}:${esc(name)}" aria-pressed="${m.picked === name}">
                    <span>${esc(name === '小禾' ? '小禾（我）' : name)}</span>
                    <small style="font-size:10px;opacity:.78">${tally[name]} 票</small>
                  </button>`).join('')}
              </div>
              ${m.picked ? `<small style="font-size:11px;opacity:.8">乐乐：全票走向聚焦「${esc(topName)}」（${tally[topName]} 票）！现场记得给大家表演一个～</small>` : `<small style="font-size:10.5px;opacity:.65">点击投票选出最符合描述的群友</small>`}
            </div>`;
        }
        // one_word
        const ow = tm.oneWord[m.qIdx % tm.oneWord.length];
        const words = m.words || ow.seed;
        return `
          <div class="rc-game-card" data-rc-gcard="${msgIdx}">
            <div class="rc-game-card-top">
              <b>${IC.chain} 一人一词 · <span class="rc-ai-badge">${esc(tm.name)}</span></b>
              <button type="button" class="rc-btn quiet xs" data-rc-g-next="${msgIdx}">换一题</button>
            </div>
            <p style="margin:0;font:700 12.5px/1.45 yuan,sans-serif">${esc(ow.prompt)}</p>
            <div class="rc-word-chain">
              ${words.map(([who, word]) => `<span class="rc-word-pill"><small>${esc(who)}</small>${esc(word)}</span>`).join('')}
            </div>
            ${m.summary ? `<small style="font-size:11px;opacity:.84;line-height:1.45">乐乐串词：${esc(m.summary)}</small>` : `
              <div class="rc-ai-input-row">
                <input data-rc-ow-in="${msgIdx}" maxlength="8" placeholder="接 1 个词（最多 8 字）"/>
                <button type="button" data-rc-ow-go="${msgIdx}">接龙</button>
              </div>`}
          </div>`;
      };

      const renderStream = () => {
        if (!scrollEl) return;
        const leleImg = art.leleHappy || art.leleNew || art.leleIcon;
        scrollEl.innerHTML = `
          ${!state.trailLit && isGroup ? `
          <div class="rc-chat-banner" style="margin-bottom:10px">
            <div><b>「操场草坪民谣夜」已结束</b><small>点亮本次星迹，收录进回忆相册</small></div>
            <button type="button" class="rc-btn primary sm" data-rc-chat-lit>点亮星迹</button>
          </div>` : ''}
          <div style="display:flex;flex-direction:column;gap:10px;padding-bottom:84px" data-rc-chat-list>
            ${chatMsgs.map((m, idx) => {
              if (m.kind === 'lele_host') {
                return `
                  <div class="rc-lele-card">
                    <div class="rc-lele-head">
                      <img src="${leleImg}" alt="乐乐"/>
                      <div class="rc-lele-head-meta">
                        <b>乐乐</b>
                      </div>
                    </div>
                    <p class="rc-lele-text">${esc(JOKES[m.jokeIdx % JOKES.length])}</p>
                    <div class="rc-lele-pills">
                      <button type="button" class="rc-btn primary sm" data-rc-open-games>${IC.dice} 来局破冰游戏</button>
                      <button type="button" class="rc-btn soft sm" data-rc-next-joke="${idx}">${IC.laugh} 再讲一个</button>
                    </div>
                    <span class="rc-lele-tip">聊天里输入 @ 可以随时点名乐乐接话</span>
                  </div>`;
              }
              if (m.kind === 'lele_reply') {
                return `
                  <div class="rc-lele-card" style="gap:7px">
                    <div class="rc-lele-head">
                      <img src="${leleImg}" alt="乐乐"/>
                      <div class="rc-lele-head-meta"><b>乐乐</b></div>
                    </div>
                    <p class="rc-lele-text">${esc(m.text)}</p>
                    ${m.withPills ? `<div class="rc-lele-pills">
                      <button type="button" class="rc-btn primary sm" data-rc-open-games>${IC.dice} 来局破冰游戏</button>
                      <button type="button" class="rc-btn soft sm" data-rc-next-joke="${idx}">${IC.laugh} 再讲一个</button>
                    </div>` : ''}
                  </div>`;
              }
              if (m.kind === 'lele_game') return renderGameCard(m, idx);
              return `<div class="rc-msg-bubble${m.me ? ' me' : ''}">${esc(m.text)}</div>`;
            }).join('')}
          </div>`;

        const litBtn = scrollEl.querySelector('[data-rc-chat-lit]');
        if (litBtn) litBtn.onclick = () => openStarTrailModal('club-nju-guitar');

        scrollEl.querySelectorAll('[data-rc-open-games]').forEach((b) => {
          b.onclick = () => openIcebreakerSheet();
        });
        scrollEl.querySelectorAll('[data-rc-next-joke]').forEach((b) => {
          b.onclick = () => {
            jokeCursor = (jokeCursor + 1) % JOKES.length;
            chatMsgs.push({ kind: 'lele_reply', text: JOKES[jokeCursor], withPills: true });
            renderStream();
          };
        });
        scrollEl.querySelectorAll('[data-rc-g-next]').forEach((b) => {
          b.onclick = () => {
            const m = chatMsgs[Number(b.dataset.rcGNext)];
            if (!m) return;
            m.qIdx = (m.qIdx || 0) + 1;
            m.picked = undefined;
            m.words = undefined;
            m.summary = '';
            renderStream();
          };
        });
        scrollEl.querySelectorAll('[data-rc-spec-range]').forEach((rng) => {
          rng.onchange = () => {
            const idx = Number(rng.dataset.rcSpecRange);
            if (chatMsgs[idx]) { chatMsgs[idx].picked = Number(rng.value); renderStream(); }
          };
        });
        scrollEl.querySelectorAll('[data-rc-tt-new]').forEach((b) => {
          b.onclick = () => openTwoTruthsComposer();
        });
        scrollEl.querySelectorAll('[data-rc-tt-pick]').forEach((b) => {
          b.onclick = () => {
            const [i, idx] = b.dataset.rcTtPick.split(':').map(Number);
            if (chatMsgs[i] && chatMsgs[i].picked === undefined) { chatMsgs[i].picked = idx; renderStream(); }
          };
        });
        scrollEl.querySelectorAll('[data-rc-ml]').forEach((b) => {
          b.onclick = () => {
            const [i, name] = b.dataset.rcMl.split(':');
            const m = chatMsgs[Number(i)];
            if (m) { m.picked = name; renderStream(); }
          };
        });
        scrollEl.querySelectorAll('[data-rc-ow-go]').forEach((b) => {
          b.onclick = () => {
            const i = Number(b.dataset.rcOwGo);
            const m = chatMsgs[i];
            const inp = scrollEl.querySelector(`[data-rc-ow-in="${i}"]`);
            const val = (inp?.value || '').trim();
            if (!m || !val) { toast('输入 1 个关键词再接龙～'); return; }
            const tm = state.icebreakerThemes.find((x) => x.id === m.themeId) || getTheme();
            const ow = tm.oneWord[m.qIdx % tm.oneWord.length];
            const base = m.words || ow.seed;
            m.words = [...base, ['小禾', val]];
            const tailWords = m.words.map((x) => x[1]);
            m.summary = `今天这局从「${tailWords[0]}」一路歪到「${tailWords[tailWords.length - 1]}」，集齐「${tailWords.join(' + ')}」就能原地开张啦！`;
            renderStream();
          };
        });
        scrollEl.scrollTop = scrollEl.scrollHeight;
      };

      const openTwoTruthsComposer = () => {
        let lieIdx = 1;
        let items = [
          '我大一时在图书馆通宵刷完过一整季纪录片',
          '我曾经在校园操场偶遇过乐队主唱路演',
          '我一口气能吃下三碗学校食堂的麻辣烫',
        ];
        const renderEdit = () => {
          openSheet('我来出题 · 两真一假', `
            <p style="margin:0;font-size:11.5px;opacity:.72">写 3 句关于自己的小事（2 真 1 假），发到群里让大家猜猜哪句是编的～</p>
            <div class="rc-field"><span class="rc-label">第 1 句 <span class="rc-req">*</span></span><input class="rc-input" data-rc-ttc-in="0" value="${esc(items[0])}"/></div>
            <div class="rc-field"><span class="rc-label">第 2 句 <span class="rc-req">*</span></span><input class="rc-input" data-rc-ttc-in="1" value="${esc(items[1])}"/></div>
            <div class="rc-field"><span class="rc-label">第 3 句 <span class="rc-req">*</span></span><input class="rc-input" data-rc-ttc-in="2" value="${esc(items[2])}"/></div>
            <div class="rc-field">
              <span class="rc-label">哪句是假的（仅你可见答案）</span>
              <div style="display:flex;gap:7px">
                ${[0, 1, 2].map((idx) => `<button type="button" class="rc-pill" data-rc-ttc-lie="${idx}" aria-pressed="${lieIdx === idx}">第 ${idx + 1} 句是假</button>`).join('')}
              </div>
            </div>
            <div class="rc-actions">
              <button type="button" class="rc-btn soft" data-rc-ttc-back>换个游戏</button>
              <button type="button" class="rc-btn primary" data-rc-ttc-send>发到群里让大家猜</button>
            </div>
          `, (sh) => {
            const syncDraft = () => { items = [...sh.querySelectorAll('[data-rc-ttc-in]')].map((inp) => inp.value); };
            sh.querySelectorAll('[data-rc-ttc-lie]').forEach((b) => {
              b.onclick = () => { syncDraft(); lieIdx = Number(b.dataset.rcTtcLie); renderEdit(); };
            });
            sh.querySelector('[data-rc-ttc-back]').onclick = () => openIcebreakerSheet();
            sh.querySelector('[data-rc-ttc-send]').onclick = () => {
              syncDraft();
              const clean = items.map((s) => s.trim() || '神秘校园经历');
              chatMsgs.push({
                kind: 'lele_game',
                game: 'two_truths',
                themeId: getTheme().id,
                qIdx: 0,
                customData: { author: '小禾（我）', items: clean, lieIdx },
              });
              closeSheet();
              renderStream();
              toast('两真一假已发到群里，等大家来猜！');
            };
          });
        };
        renderEdit();
      };

      const startGameInChat = (gameKey) => {
        if (gameKey === 'two_truths') {
          openTwoTruthsComposer();
          return;
        }
        const tm = getTheme();
        chatMsgs.push({ kind: 'lele_game', game: gameKey, themeId: tm.id, qIdx: 0 });
        closeSheet();
        renderStream();
      };

      const openIcebreakerSheet = () => {
        const renderSheet = () => {
          const tm = getTheme();
          openSheet('来局群聊破冰小游戏', `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <small style="font-size:11px;opacity:.72">切换热更新主题题库（当前：${esc(tm.name)}）</small>
              <span class="rc-badge school">题库已热更新</span>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${state.icebreakerThemes.map((t, i) => `<button type="button" class="rc-pill" data-rc-ib-theme="${i}" aria-pressed="${i === themeIdx}">${esc(t.name)}</button>`).join('')}
            </div>
            <small style="font-size:11px;opacity:.68;margin-top:-4px">${esc(tm.desc)}</small>
            <div class="rc-game-grid">
              <button type="button" class="rc-game-tile warm" data-rc-pick-game="spectrum">
                <span class="rc-game-ico">${IC.spectrum}</span>
                <b>光谱站队</b>
                <small>乐乐出题 · 拖光谱条看同频</small>
              </button>
              <button type="button" class="rc-game-tile" data-rc-pick-game="two_truths">
                <span class="rc-game-ico">${IC.mask}</span>
                <b>两真一假</b>
                <small>你来写 3 句经历，大家猜真假</small>
              </button>
              <button type="button" class="rc-game-tile" data-rc-pick-game="most_likely">
                <span class="rc-game-ico">${IC.crown}</span>
                <b>谁最有可能</b>
                <small>乐乐出题 · 群内投票选 TA</small>
              </button>
              <button type="button" class="rc-game-tile warm" data-rc-pick-game="one_word">
                <span class="rc-game-ico">${IC.chain}</span>
                <b>一人一词</b>
                <small>乐乐出题 · 每人 1 词接龙</small>
              </button>
            </div>
          `, (sh) => {
            sh.querySelectorAll('[data-rc-ib-theme]').forEach((b) => {
              b.onclick = () => { themeIdx = Number(b.dataset.rcIbTheme); renderSheet(); };
            });
            sh.querySelectorAll('[data-rc-pick-game]').forEach((b) => {
              b.onclick = () => startGameInChat(b.dataset.rcPickGame);
            });
          });
        };
        renderSheet();
      };

      const activeCount = state.chatActivities.filter((a) => a.status === 'active').length;
      const subtitle = isGroup
        ? `${memberCount} 位同校同学`
        : '一对一私聊';

      const atMembers = isGroup ? [
        { name: '乐乐', avatar: art.leleNew || art.leleIcon, isAi: true, tag: 'AI 破冰' },
        { name: '林小鹿', avatar: art.avFemale, isAi: false },
        { name: '阿哲', avatar: art.avMale, isAi: false },
        { name: '周周', avatar: art.avSmile, isAi: false },
      ] : [];
      let voiceMode = false;

      openOverlay({ title, subtitle }, `<div data-rc-chat-scroll style="height:100%;overflow:auto"></div>`, `
        <div class="rc-at-menu" data-rc-at-menu hidden>
          ${atMembers.map((m) => `
            <button type="button" class="rc-at-item ${m.isAi ? 'ai' : ''}" data-rc-at-pick="${esc(m.name)}">
              <img src="${m.avatar}" alt=""/>
              <span>@${esc(m.name)}</span>
              ${m.tag ? `<small style="font-size:9.5px;opacity:.75">${esc(m.tag)}</small>` : ''}
            </button>`).join('')}
        </div>
        <div style="display:flex;gap:7px;align-items:center">
          <button type="button" class="rc-mic-btn" data-rc-mic aria-label="切换语音或文字输入">${IC.mic}</button>
          <button type="button" class="rc-voice-hold" data-rc-voice-hold hidden>按住说话 · 语音消息（点左侧切回文字）</button>
          <input class="rc-input" data-rc-chat-input placeholder="${isGroup ? '和大家聊聊，输入 @ 可点名乐乐或群友…' : '和对方打个招呼…'}" style="flex:1;min-height:40px;padding:8px 12px"/>
          <button type="button" class="rc-btn primary sm" data-rc-send-demo>发送</button>
        </div>
      `, `
        <button type="button" class="rc-ov-iconbtn" data-rc-open-cal aria-label="关联活动日历" style="position:relative">
          ${IC.calendar}
          ${activeCount ? `<span style="position:absolute;top:5px;right:5px;width:7px;height:7px;border-radius:50%;background:var(--accent)"></span>` : ''}
        </button>
      `, (ov) => {
        scrollEl = ov.querySelector('[data-rc-chat-scroll]');
        inputEl = ov.querySelector('[data-rc-chat-input]');
        const micBtn = ov.querySelector('[data-rc-mic]');
        const voiceHoldBtn = ov.querySelector('[data-rc-voice-hold]');
        const sendBtn = ov.querySelector('[data-rc-send-demo]');
        const atMenu = ov.querySelector('[data-rc-at-menu]');
        const bodyHost = ov.querySelector('.rc-ov-body');
        if (bodyHost) bodyHost.style.overflow = 'hidden';

        if (micBtn && voiceHoldBtn && inputEl && sendBtn) {
          micBtn.onclick = () => {
            voiceMode = !voiceMode;
            micBtn.innerHTML = voiceMode ? IC.keyboard : IC.mic;
            voiceHoldBtn.hidden = !voiceMode;
            inputEl.hidden = voiceMode;
            sendBtn.hidden = voiceMode;
            if (atMenu) atMenu.hidden = true;
          };
          voiceHoldBtn.onclick = () => {
            chatMsgs.push({ kind: 'msg', me: true, text: '[语音消息 4″] 大家好呀，我周六下午准时到！' });
            renderStream();
          };
        }

        const refreshAtMenu = () => {
          if (!atMenu || !inputEl || !isGroup) return;
          const v = inputEl.value;
          const show = /(^|\s)@[^\s@]*$/.test(v);
          atMenu.hidden = !show;
        };
        if (inputEl) {
          inputEl.addEventListener('input', refreshAtMenu);
          inputEl.addEventListener('focus', refreshAtMenu);
        }
        if (atMenu) {
          atMenu.querySelectorAll('[data-rc-at-pick]').forEach((b) => {
            b.onclick = () => {
              if (!inputEl) return;
              const name = b.dataset.rcAtPick;
              inputEl.value = inputEl.value.replace(/@[^\s@]*$/, `@${name} `);
              if (!inputEl.value.includes(`@${name}`)) inputEl.value = `${inputEl.value}@${name} `;
              atMenu.hidden = true;
              inputEl.focus();
            };
          });
        }

        const sendNow = () => {
          const val = (inputEl?.value || '').trim();
          if (!val) { toast('先输入一句话或点左下角「哒哒嘴替」帮你挑一句～'); return; }
          chatMsgs.push({ kind: 'msg', me: true, text: val });
          inputEl.value = '';
          if (atMenu) atMenu.hidden = true;
          if (chatMascotCtrl) chatMascotCtrl.close();
          renderStream();
          if (isGroup && /@乐乐/.test(val)) {
            setTimeout(() => {
              if (!overlay.hidden && scrollEl?.isConnected) {
                let rep = '';
                let pills = false;
                if (/笑话|段子/.test(val)) {
                  jokeCursor = (jokeCursor + 1) % JOKES.length;
                  rep = JOKES[jokeCursor];
                  pills = true;
                } else if (/游戏|破冰|玩/.test(val)) {
                  rep = '收到召唤！这四款小游戏每局只要 1 分钟，点下面直接选一个开局吧～';
                  pills = true;
                } else {
                  rep = `乐乐收到！顺着「${val.replace(/@乐乐/g, '').trim().slice(0, 14) || '刚刚的话题'}」聊，我先抛个小问题：大家平时周末更爱睡到自然醒还是早起出门晒太阳呀？`;
                  pills = true;
                }
                chatMsgs.push({ kind: 'lele_reply', text: rep, withPills: pills });
                renderStream();
              }
            }, 320);
          }
        };

        ov.querySelector('[data-rc-send-demo]').onclick = sendNow;
        if (inputEl) inputEl.onkeydown = (e) => { if (e.key === 'Enter') sendNow(); };
        ov.querySelector('[data-rc-open-cal]').onclick = () => openChatCalendarSheet(() => openChatRoom(title, opts));

        // 聊天页左侧悬浮态 · 哒哒私人嘴替（复用活体 2D 网格浮台，与广场哒哒一致！）
        const styleChips = isGroup ? ['温和破冰', '轻松接梗', '接游戏话茬'] : ['温和破冰', '轻松接梗'];
        mountLivingMascot(
          ov, 'dada', 'pos-chat-dada', 'from-chat-left',
          isGroup ? '仅自己可见：不知道群里咋接话？点下面一句直接填入输入框，或告诉我你想表达啥～' : '仅自己可见：想好怎么自然回复 TA 了吗？点一句直接填入，也可以让我帮你润色～',
          styleChips,
          `<button type="button" class="rc-btn soft sm" data-rc-wm-refresh>换一组建议</button>
           <button type="button" class="rc-btn primary sm" data-rc-wm-close>收起嘴替</button>`,
          (bubble, helpers) => {
            chatMascotCtrl = helpers;
            const renderWmOptions = (customHint = '') => {
              const list = buildWingmanReplies(wingmanStyle, customHint);
              const box = bubble.querySelector('[data-rc-ai-thread]');
              if (!box) return;
              box.hidden = false;
              box.innerHTML = list.map((o) => `
                <button type="button" class="rc-chat-dada-opt" data-rc-wm-pick="${esc(o.text)}">
                  <span>${esc(o.text)}</span><em>${esc(o.tag)}</em>
                </button>`).join('');
              box.querySelectorAll('[data-rc-wm-pick]').forEach((btn) => {
                btn.onclick = (ev) => {
                  ev.stopPropagation();
                  if (inputEl) { inputEl.value = btn.dataset.rcWmPick || ''; inputEl.focus(); }
                  helpers.close();
                  toast('已填入输入框，点「发送」就能发出去');
                };
              });
            };
            bubble.querySelectorAll('[data-rc-ai-q]').forEach((chip) => {
              chip.onclick = (ev) => {
                ev.stopPropagation();
                const label = chip.dataset.rcAiQ || '';
                wingmanStyle = label.includes('游戏') ? '游戏' : label.includes('幽默') || label.includes('接梗') ? '幽默' : '破冰';
                renderWmOptions('');
              };
            });
            bubble.querySelector('[data-rc-wm-refresh]').onclick = (ev) => {
              ev.stopPropagation();
              wingmanStyle = wingmanStyle === '破冰' ? '幽默' : '破冰';
              renderWmOptions('');
            };
            bubble.querySelector('[data-rc-wm-close]').onclick = (ev) => {
              ev.stopPropagation();
              helpers.close();
            };
            renderWmOptions('');
          },
          {
            podiumLabel: '哒哒嘴替',
            headerTitle: '✦ 哒哒 · 私人嘴替',
            headerBadge: '仅自己可见',
            inputPlaceholder: '告诉哒哒你想表达的意思（如：问下费用）',
            sendLabel: '润色',
            onBubbleOpen: (bubble) => {
              const box = bubble.querySelector('[data-rc-ai-thread]');
              if (box) {
                const list = buildWingmanReplies(wingmanStyle, '');
                box.hidden = false;
                box.innerHTML = list.map((o) => `
                  <button type="button" class="rc-chat-dada-opt" data-rc-wm-pick="${esc(o.text)}">
                    <span>${esc(o.text)}</span><em>${esc(o.tag)}</em>
                  </button>`).join('');
                box.querySelectorAll('[data-rc-wm-pick]').forEach((btn) => {
                  btn.onclick = (ev) => {
                    ev.stopPropagation();
                    if (inputEl) { inputEl.value = btn.dataset.rcWmPick || ''; inputEl.focus(); }
                    if (chatMascotCtrl) chatMascotCtrl.close();
                    toast('已填入输入框，点「发送」就能发出去');
                  };
                });
              }
            },
            onCustomAsk: (hint, bubble, helpers) => {
              const list = buildWingmanReplies(wingmanStyle, hint);
              const box = bubble.querySelector('[data-rc-ai-thread]');
              if (!box) return;
              box.hidden = false;
              box.innerHTML = list.map((o) => `
                <button type="button" class="rc-chat-dada-opt" data-rc-wm-pick="${esc(o.text)}">
                  <span>${esc(o.text)}</span><em>${esc(o.tag)}</em>
                </button>`).join('');
              box.querySelectorAll('[data-rc-wm-pick]').forEach((btn) => {
                btn.onclick = (ev) => {
                  ev.stopPropagation();
                  if (inputEl) { inputEl.value = btn.dataset.rcWmPick || ''; inputEl.focus(); }
                  helpers.close();
                  toast('已填入输入框，点「发送」就能发出去');
                };
              });
            },
          }
        );

        renderStream();
      });
    };

    const openChatCalendarSheet = (onChanged) => {
      const render = () => {
        openSheet('会话关联活动', `
          <p style="margin:0;font-size:11.5px;opacity:.7">单聊、搭子群与活动群统一从右上角日历查看；已结束记录可随时移除。</p>
          ${state.chatActivities.length ? state.chatActivities.map((a) => `
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:14px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))">
              <div style="min-width:0;flex:1">
                <b style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(a.title)}</b>
                <small style="display:block;font-size:11px;opacity:.68;margin-top:3px">${esc(a.time)} · ${esc(a.location)}</small>
              </div>
              ${a.status === 'active'
                ? `<button type="button" class="rc-btn soft sm" data-rc-cal-go="ev-lawn-picnic">去详情</button>`
                : `<button type="button" class="rc-btn quiet xs" data-rc-cal-del="${esc(a.id)}">${IC.trash} 移除</button>`}
            </div>
          `).join('') : `<p style="text-align:center;padding:18px 0;opacity:.6;font-size:12px">已清空全部历史活动记录</p>`}
        `, (el) => {
          el.querySelectorAll('[data-rc-cal-go]').forEach((b) => { b.onclick = () => { closeSheet(); openDetail(b.dataset.rcCalGo); }; });
          el.querySelectorAll('[data-rc-cal-del]').forEach((b) => {
            b.onclick = () => {
              state.chatActivities = state.chatActivities.filter((x) => x.id !== b.dataset.rcCalDel);
              toast('已移除该条历史活动记录');
              render();
              if (onChanged) onChanged();
            };
          });
        });
      };
      render();
    };

    const openPeerProfile = (name) => {
      const p = state.peers[name] || { name, avatar: art.avSmile, school: '南京大学 · 已认证同学', mbti: 'ENFP', tags: ['校园探索', '找搭子'], bio: '一起去探索校园里有趣的新活动吧～' };
      openSheet('同校同学主页', `
        <div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))">
          ${avHtml(p.avatar, 52, true)}
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:6px"><b style="font-size:15px">${esc(p.name)}</b><span class="rc-badge school">${esc(p.mbti)}</span></div>
            <small style="display:block;font-size:11.5px;opacity:.72;margin-top:3px">${esc(p.school)}</small>
          </div>
        </div>
        <p style="margin:0;font-size:12.5px;line-height:1.6;opacity:.86">${esc(p.bio)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${p.tags.map((tg) => `<span class="rc-badge shop">${esc(tg)}</span>`).join('')}</div>
        <div class="rc-actions">
          <button type="button" class="rc-btn soft" data-rc-pp-close>关闭</button>
          <button type="button" class="rc-btn primary" data-rc-pp-chat>${IC.chat} 和 TA 打招呼</button>
        </div>
      `, (sh) => {
        sh.querySelector('[data-rc-pp-close]').onclick = closeSheet;
        sh.querySelector('[data-rc-pp-chat]').onclick = () => { closeSheet(); openChatRoom(`与 ${p.name} 私聊`, { isGroup: false, memberCount: 2 }); };
      });
    };

    const isWishOfficial = (w) => (w.mode || 'meetup') === 'official';

    const openWishDetail = (wishId) => {
      const w = state.wishes.find((x) => x.id === wishId);
      if (!w) return;
      const render = () => {
        const officialMode = isWishOfficial(w);
        const isInitiator = w.author === '小禾';
        const ready = w.votes >= w.target;
        const pct = Math.min(100, Math.round((w.votes / w.target) * 100));
        const authorPeer = state.peers[w.author] || { avatar: art.avMale, school: state.userSchool };
        const st = w.officialStatus || (w.official ? 'negotiating' : 'normal');
        const badgeCls = officialMode
          ? (st === 'landed' ? 'school' : st === 'negotiating' ? 'pending' : 'shop')
          : (w.teams.length > 0 ? 'school' : ready ? 'pending' : 'shop');
        const badgeText = officialMode
          ? (st === 'landed' ? '官方已引进落地' : st === 'negotiating' ? '官方洽谈引进中' : `距引进目标还差 ${Math.max(0, w.target - w.votes)} 票`)
          : (w.teams.length > 0 ? `已建群开局（${w.teams.length} 群）` : ready ? `已凑齐 ${w.votes}/${w.target} 人 · 可建群开局` : `还差 ${Math.max(0, w.target - w.votes)} 人凑齐`);

        openOverlay(officialMode ? '官方安排心愿详情' : '举手约局心愿详情', `
          <div style="padding:14px;border-radius:18px;background:color-mix(in srgb,var(--primary) 5%,var(--surface));display:flex;flex-direction:column;gap:9px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:6px">
                <span class="rc-wish-mode-pill ${officialMode ? 'official' : 'meetup'}">${officialMode ? `${IC.megaphone} 喊官方安排` : `${IC.hand} 举手约局`}</span>
                <span class="rc-badge ${badgeCls}">${badgeText}</span>
              </div>
              <small style="font-size:11px;opacity:.68">${officialMode ? `${w.votes} 票支持` : `${w.votes}/${w.target} 人想玩`}</small>
            </div>
            <h3 style="margin:0;font:700 17px/1.35 yuan,sans-serif">${esc(w.title)}</h3>
            <button type="button" class="rc-av-btn" data-rc-peer="${esc(w.author)}">
              ${avHtml(authorPeer.avatar, 24)}
              <span style="font-size:12px;font-weight:700">${esc(w.author)}${isInitiator ? '（你）' : ''}</span>
              <small style="font-size:11px;opacity:.66">· ${esc(w.school || state.userSchool)} · 看主页 ›</small>
            </button>
            <p style="margin:0;font-size:12.5px;line-height:1.6;opacity:.86">${esc(w.desc || (officialMode ? '同校一起投票，票数越高越快进入官方洽谈与校内落地排期～' : '同校一起举手凑人，凑齐后发起人点「去建群开局」，一键自动拉群开聊～'))}</p>
          </div>

          <div style="padding:12px 13px;border-radius:16px;background:color-mix(in srgb,var(--primary) 5%,var(--surface))">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <b style="font-size:13px">${officialMode ? `投过票的同学（${w.votes}）` : `举手想一起玩的同学（${w.votes}）`}</b>
              <small style="font-size:10.5px;opacity:.65">点头像看 TA 主页</small>
            </div>
            <div class="rc-peer-strip">
              ${(w.supporters || [w.author]).map((name) => {
                const p = state.peers[name] || { avatar: art.avSmile };
                return `<button type="button" class="rc-peer-chip" data-rc-peer="${esc(name)}">${avHtml(p.avatar, 38)}<span>${esc(name.replace('（你）', ''))}</span></button>`;
              }).join('')}
            </div>
          </div>

          ${officialMode ? `
            <div class="rc-team-box">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <b style="font-size:13.5px">官方引进进度</b>
                <small style="font-size:10.5px;opacity:.68">仅官方/平台统一排期落地</small>
              </div>
              <div class="rc-team-row">
                <div style="min-width:0;flex:1">
                  <b>${st === 'landed' ? '已成功引进并上线广场活动' : st === 'negotiating' ? '平台团队正在对接校方与场地合作方' : `已收集 ${w.votes}/${w.target} 票，满票优先排期`}</b>
                  <small>${st === 'landed' ? '全部投过票的同学已收到「活动通知」，可直接约伴报名' : '此类大型专场由官方统筹安排，暂不支持个人建群'}</small>
                </div>
                ${st === 'landed' ? `<button type="button" class="rc-btn primary sm" data-rc-wd-landed>看活动</button>` : ''}
              </div>
            </div>
          ` : `
            <div class="rc-team-box">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <b style="font-size:13.5px">已开约局小群（${w.teams.length}）</b>
                <small style="font-size:10.5px;opacity:.68">免审核 · 点参团自动进群</small>
              </div>
              ${w.teams.length ? w.teams.map((tm) => {
                const members = tm.members || [tm.leader];
                const isFull = tm.count >= tm.cap && !tm.joined;
                return `
                  <div style="padding:11px 12px;border-radius:14px;background:color-mix(in srgb,var(--surface) 92%,transparent);display:flex;flex-direction:column;gap:8px">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                      <button type="button" class="rc-av-btn" data-rc-peer="${esc(tm.leader)}" style="min-width:0;flex:1">
                        ${avHtml((state.peers[tm.leader] || {}).avatar || art.avMale, 28, true)}
                        <div style="min-width:0"><b style="display:block;font-size:12.5px">局主 · ${esc(tm.leader)}</b><small style="display:block;font-size:10.5px;opacity:.7;margin-top:2px">${esc(tm.time)}</small></div>
                      </button>
                      ${tm.joined
                        ? `<button type="button" class="rc-btn primary sm" data-rc-wd-chat="${esc(tm.id)}">进入群聊</button>`
                        : isFull
                          ? `<button type="button" class="rc-btn disabled sm" disabled>已满员</button>`
                          : `<button type="button" class="rc-btn soft sm" data-rc-wd-join="${esc(tm.id)}">一键进群</button>`}
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--primary) 7%,transparent)">
                      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
                        ${members.map((m) => `<button type="button" class="rc-av-btn" data-rc-peer="${esc(m)}" title="查看 ${esc(m)} 主页">${avHtml((state.peers[m] || {}).avatar || art.avSmile, 24)}</button>`).join('')}
                      </div>
                      <small style="font-size:11px;font-weight:700;opacity:.72">${tm.count}/${tm.cap} 人 · 单群上限 30 人</small>
                    </div>
                  </div>`;
              }).join('') : `<p style="margin:2px 0;font-size:12px;opacity:.68">${isInitiator ? '人已凑齐啦！点击底部「去建群开局」设好时间和集合点，系统会自动建群并通知全部想玩的同学～' : `还没有人建群，先点「想一起玩」凑人，凑齐 ${w.target} 人后发起人即可建群开局～`}</p>`}
            </div>
          `}

          <div style="display:flex;flex-direction:column;gap:8px">
            <b style="font-size:13.5px">讨论与约时间（${(w.comments || []).length}）</b>
            <div class="rc-cmt-list">
              ${(w.comments || []).map((c) => {
                const cp = state.peers[c.author] || { avatar: art.avSmile };
                return `
                  <div class="rc-cmt-item">
                    <button type="button" class="rc-av-btn" data-rc-peer="${esc(c.author)}">${avHtml(cp.avatar, 30)}</button>
                    <div class="rc-cmt-body">
                      <button type="button" class="rc-av-btn" data-rc-peer="${esc(c.author)}"><b>${esc(c.author)}</b><small>${esc(c.time)}</small></button>
                      <p>${esc(c.text)}</p>
                    </div>
                  </div>`;
              }).join('')}
            </div>
            <div style="display:flex;gap:7px;align-items:center;margin-top:2px">
              <input class="rc-input" id="rc-wish-cmt-in" placeholder="聊聊方便的时间、偏好或补充想法…" style="flex:1;min-height:40px;padding:8px 12px"/>
              <button type="button" class="rc-btn soft sm" data-rc-wish-cmt-send style="min-height:40px">${IC.send} 发送</button>
            </div>
          </div>
        `, officialMode ? `
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-wd-share>转发拉票</button>
            ${st === 'landed'
              ? `<button type="button" class="rc-btn primary" data-rc-wd-landed>查看落地活动</button>`
              : `<button type="button" class="rc-btn ${w.voted ? 'disabled' : 'primary'}" data-rc-wd-vote>${w.voted ? `已投一票（${w.votes}）` : `投一票（${w.votes}）`}</button>`}
          </div>
        ` : `
          <div class="rc-actions">
            ${isInitiator
              ? `<button type="button" class="rc-btn soft" data-rc-wd-share>叫人来凑</button>`
              : `<button type="button" class="rc-btn ${w.voted ? 'disabled' : 'soft'}" data-rc-wd-vote>${w.voted ? `已想一起玩（${w.votes}）` : `想一起玩（${w.votes}）`}</button>`}
            ${isInitiator
              ? `<button type="button" class="rc-btn primary" data-rc-wd-lead>${w.teams.length ? '再建一个局' : '去建群开局'}</button>`
              : w.teams.length
                ? `<button type="button" class="rc-btn primary" data-rc-wd-chat="${esc(w.teams[0].id)}">${w.teams[0].joined ? '进入群聊' : '进群一起玩'}</button>`
                : ready
                  ? `<button type="button" class="rc-btn primary" data-rc-wd-lead>我来开一局</button>`
                  : `<button type="button" class="rc-btn disabled" disabled>还差 ${Math.max(0, w.target - w.votes)} 人开局</button>`}
          </div>
        `, officialMode ? `<button type="button" class="rc-btn soft xs" data-rc-wish-admin title="仅 admin 角色可见">管理</button>` : '', (ov) => {
          const adminBtn = ov.querySelector('[data-rc-wish-admin]');
          if (adminBtn) adminBtn.onclick = () => openWishAdminSheet(w, render);
          ov.querySelectorAll('[data-rc-peer]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); openPeerProfile(b.dataset.rcPeer); }; });
          ov.querySelectorAll('[data-rc-wd-landed]').forEach((b) => { b.onclick = () => { closeOverlay(); openDetail('ev-lawn-picnic'); }; });
          const shareBtn = ov.querySelector('[data-rc-wd-share]');
          if (shareBtn) shareBtn.onclick = () => toast(officialMode ? '已复制拉票卡片，可分享给同校好友投票' : '已复制约局邀请，可发给同校群凑人');
          ov.querySelectorAll('[data-rc-wd-join]').forEach((b) => {
            b.onclick = () => {
              const tm = w.teams.find((x) => x.id === b.dataset.rcWdJoin);
              if (!tm || tm.joined) return;
              tm.joined = true;
              tm.count = Math.min(tm.cap, tm.count + 1);
              if (!tm.members) tm.members = [tm.leader];
              if (!tm.members.includes('小禾')) tm.members.push('小禾');
              render();
              refreshSquare();
              toast('已免审核自动加入群聊，可直接进群沟通！');
            };
          });
          ov.querySelectorAll('[data-rc-wd-chat]').forEach((b) => {
            b.onclick = () => {
              const tm = w.teams.find((x) => x.id === b.dataset.rcWdChat);
              if (tm && !tm.joined) {
                tm.joined = true;
                tm.count = Math.min(tm.cap, tm.count + 1);
                if (!tm.members) tm.members = [tm.leader];
                if (!tm.members.includes('小禾')) tm.members.push('小禾');
                refreshSquare();
              }
              openChatRoom(`${w.title.slice(0, 10)} · 约局群`, { isGroup: true, memberCount: Math.max(3, (tm?.count || 4)) });
            };
          });
          const sendBtn = ov.querySelector('[data-rc-wish-cmt-send]');
          if (sendBtn) sendBtn.onclick = () => {
            const inp = ov.querySelector('#rc-wish-cmt-in');
            const val = inp?.value?.trim();
            if (!val) { toast('先写一句再发送吧'); return; }
            if (!w.comments) w.comments = [];
            w.comments.push({ id: 'c-' + Date.now(), author: '小禾', time: '刚刚', text: val });
            render();
            toast('评论已发布');
          };
          const voteBtn = ov.querySelector('[data-rc-wd-vote]');
          if (voteBtn && !w.voted) voteBtn.onclick = () => {
            w.voted = true; w.votes += 1;
            if (!w.supporters) w.supporters = [];
            if (!w.supporters.includes('小禾')) w.supporters.unshift('小禾');
            refreshSquare(); render();
            toast(officialMode
              ? '已投一票！官方推进洽谈或落地后会给你发通知'
              : (w.votes >= w.target ? '已举手凑齐人数！发起人可去建群开局啦' : '已加入「想一起玩」，开局后会收到活动通知'));
          };
          const leadBtn = ov.querySelector('[data-rc-wd-lead]');
          if (leadBtn) leadBtn.onclick = () => openTeamLaunchForm({
            defaultTitle: w.title, defaultLoc: `${state.userSchool}仙林校区东门`,
            subtitle: `来自许愿池（${w.votes} 位同校想玩）· 发布后自动建群并向想玩的人发「活动通知」`,
            onSubmit: ({ time, loc, cap }) => {
              w.teams.unshift({ id: 'wt-' + Date.now(), leader: '小禾', time: `${time} · ${loc}`, count: 1, cap, joined: true, members: ['小禾'] });
              state.activityNotices.unshift({
                id: 'an-' + Date.now(), kind: 'wish_launch', wishId: w.id,
                title: `活动通知 · 「小禾」为「${w.title.slice(0, 10)}」建群开局啦`,
                desc: `${time} · ${loc} · 点击直接进群聊时间`,
                cta: '进群', unread: true,
              });
              refreshAllViews();
              openWishDetail(w.id);
              toast('建群开局成功！已向想玩的同学发「活动通知」');
            },
          });
        });
      };
      render();
    };

    const openWishComposer = () => {
      let mode = 'meetup';
      let target = 3;
      const render = () => {
        const isOff = mode === 'official';
        openSheet(`向 ${state.userSchool} 许个愿`, `
          <div class="rc-field">
            <span class="rc-label">选择心愿类型 <span class="rc-req">*</span></span>
            <div class="rc-wish-mode-grid">
              <button type="button" class="rc-wish-mode-opt" data-rc-wm="official" aria-pressed="${isOff}">
                <b>${IC.megaphone} 喊官方安排</b>
                <small>希望平台/学校引进的大型专场、市集或演出</small>
              </button>
              <button type="button" class="rc-wish-mode-opt" data-rc-wm="meetup" aria-pressed="${!isOff}">
                <b>${IC.hand} 举手约局</b>
                <small>同学自己凑人组小局，人齐就能建群开玩</small>
              </button>
            </div>
          </div>
          <div class="rc-field"><span class="rc-label">${isOff ? '想求官方安排什么' : '想约大家玩什么'} <span class="rc-req">*</span></span><input class="rc-input" id="rc-nw-title" value="${isOff ? '校园草坪星空露营音乐节' : '周五晚鼓楼校区胶片夜拍'}"/></div>
          <div class="rc-field"><span class="rc-label">补充想法</span><textarea class="rc-textarea" id="rc-nw-desc">${isOff ? '希望请校园乐队和民谣社团来二期大草坪办一场秋夜专场～' : '一起在鼓楼北大楼附近散步拍夜景胶片，拍完去青岛路喝杯热的～'}</textarea></div>
          ${!isOff ? `
            <div class="rc-field">
              <span class="rc-label">凑够几人可建群开局（2–30 人）</span>
              <div class="rc-stepper">
                <button type="button" data-rc-wtgt-step="-1" aria-label="减少人数">−</button>
                <input type="number" class="rc-stepper-in" id="rc-wtgt-in" min="2" max="30" value="${target}" aria-label="成局人数"/>
                <span style="font:700 13px yuan,sans-serif;margin-left:-6px">人</span>
                <button type="button" data-rc-wtgt-step="1" aria-label="增加人数">＋</button>
              </div>
            </div>
          ` : ''}
          <div class="rc-actions"><button type="button" class="rc-btn soft" data-rc-w-cancel>取消</button><button type="button" class="rc-btn primary" data-rc-w-add>${isOff ? '发起投票心愿' : '发布举手约局'}</button></div>
        `, (sh) => {
          sh.querySelectorAll('[data-rc-wm]').forEach((b) => { b.onclick = () => { mode = b.dataset.rcWm; render(); }; });
          const tgtInp = sh.querySelector('#rc-wtgt-in');
          if (tgtInp) {
            tgtInp.onchange = () => {
              const v = Number.parseInt(tgtInp.value, 10);
              target = Number.isFinite(v) ? Math.max(2, Math.min(30, v)) : 3;
              tgtInp.value = String(target);
            };
          }
          sh.querySelectorAll('[data-rc-wtgt-step]').forEach((b) => {
            b.onclick = () => {
              const cur = Number.parseInt(sh.querySelector('#rc-wtgt-in')?.value || target, 10);
              target = Math.max(2, Math.min(30, (Number.isFinite(cur) ? cur : 3) + Number(b.dataset.rcWtgtStep)));
              if (tgtInp) tgtInp.value = String(target);
            };
          });
          sh.querySelector('[data-rc-w-cancel]').onclick = closeSheet;
          sh.querySelector('[data-rc-w-add]').onclick = () => {
            const title = sh.querySelector('#rc-nw-title')?.value?.trim() || (isOff ? '校园草坪星空露营音乐节' : '周五晚鼓楼校区胶片夜拍');
            const desc = sh.querySelector('#rc-nw-desc')?.value?.trim() || '';
            const rawTgt = Number.parseInt(sh.querySelector('#rc-wtgt-in')?.value || target, 10);
            const finalTarget = Number.isFinite(rawTgt) ? Math.max(2, Math.min(30, rawTgt)) : target;
            state.wishes.unshift({
              id: 'w-' + Date.now(), mode, title, desc, school: state.userSchool, author: '小禾',
              votes: 1, target: isOff ? 50 : finalTarget, voted: true, official: false, officialStatus: 'normal',
              supporters: ['小禾'], teams: [], comments: [],
            });
            state.wishModeFilter = 'all';
            closeSheet();
            refreshSquare();
            toast(isOff ? '已发布到「喊官方安排」心愿榜' : '已发布「举手约局」，快叫同学来举手吧');
          };
        });
      };
      render();
    };

    const openTeamLaunchForm = ({ defaultTitle, defaultLoc = '南京大学仙林校区东门', subtitle = '', onSubmit }) => {
      const dateOpts = ['今天 12/24', '明天 12/25', '周六 12/26', '周日 12/27', '下周三 12/30'];
      const startOpts = ['05:00', '09:00', '10:30', '14:00', '14:30', '16:00', '16:30', '19:00', '19:30'];
      const endOpts = ['08:30', '11:30', '12:30', '16:30', '17:30', '18:30', '19:00', '21:30', '22:00'];
      let pickedDate = '周日 12/27';
      let startIdx = 4; // 14:30
      let endIdx = 4;   // 17:30
      let cap = 6;
      const render = () => {
        const startT = startOpts[startIdx];
        const endT = endOpts[Math.max(startIdx, endIdx)];
        openOverlay('发起同校小队', `
          <div style="padding:11px 13px;border-radius:14px;background:color-mix(in srgb,var(--primary) 7%,var(--surface))">
            <b style="display:block;font-size:13px">${esc(defaultTitle)}</b>
            <small style="display:block;font-size:11px;opacity:.7;margin-top:3px">${esc(subtitle)}</small>
          </div>
          <div class="rc-field">
            <span class="rc-label">选择日期与起止时间（复用时间选择器）<span class="rc-req">*</span></span>
            <div style="display:flex;gap:6px;overflow:auto;scrollbar-width:none;padding-bottom:2px">
              ${dateOpts.map((d) => `<button type="button" class="rc-pill" data-rc-ldate="${esc(d)}" aria-pressed="${pickedDate === d}">${esc(d)}</button>`).join('')}
            </div>
            <div class="rc-time-row">
              <select class="rc-time-select" id="rc-lt-start" aria-label="开始时间">
                ${startOpts.map((t, i) => `<option value="${i}" ${i === startIdx ? 'selected' : ''}>开始 ${t}</option>`).join('')}
              </select>
              <span style="font-weight:700;opacity:.55">—</span>
              <select class="rc-time-select" id="rc-lt-end" aria-label="结束时间">
                ${endOpts.map((t, i) => `<option value="${i}" ${i === Math.max(startIdx, endIdx) ? 'selected' : ''} ${i < startIdx ? 'disabled' : ''}>结束 ${t}</option>`).join('')}
              </select>
            </div>
            <small style="font-size:11px;opacity:.68">已选：${esc(pickedDate)} ${startT}–${endT}</small>
          </div>
          <div class="rc-field"><span class="rc-label">集合地点 <span class="rc-req">*</span></span><input class="rc-input" id="rc-lt-loc" value="${esc(defaultLoc)}"/></div>
          <div class="rc-field">
            <span class="rc-label">招募人数（单群上限 30 人）<span class="rc-req">*</span></span>
            <div class="rc-stepper"><button type="button" data-rc-lcap="-2">−</button><b>${cap} 人</b><button type="button" data-rc-lcap="2">＋</button></div>
            <small style="font-size:11px;opacity:.68">发布后自动创建小队群聊并向支持者发「活动通知」，同校参团免审核直接进群沟通。</small>
          </div>
          <div class="rc-field"><span class="rc-label">给同行伙伴留句话</span><textarea class="rc-textarea">新手友好，准时出发，进群后一起商量细节～</textarea></div>
        `, `
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-lt-cancel>返回</button>
            <button type="button" class="rc-btn primary" data-rc-lt-go>发布开团并建群</button>
          </div>
        `, '', (ov) => {
          ov.querySelectorAll('[data-rc-ldate]').forEach((b) => { b.onclick = () => { pickedDate = b.dataset.rcLdate; render(); }; });
          ov.querySelector('#rc-lt-start').onchange = (e) => { startIdx = Number(e.target.value); if (endIdx < startIdx) endIdx = startIdx; render(); };
          ov.querySelector('#rc-lt-end').onchange = (e) => { endIdx = Number(e.target.value); render(); };
          ov.querySelectorAll('[data-rc-lcap]').forEach((b) => { b.onclick = () => { cap = Math.max(2, Math.min(30, cap + Number(b.dataset.rcLcap))); render(); }; });
          ov.querySelector('[data-rc-lt-cancel]').onclick = closeOverlay;
          ov.querySelector('[data-rc-lt-go]').onclick = () => {
            const loc = ov.querySelector('#rc-lt-loc')?.value?.trim() || defaultLoc;
            const timeRange = `${pickedDate} ${startOpts[startIdx]}–${endOpts[Math.max(startIdx, endIdx)]}`;
            closeOverlay();
            if (onSubmit) onSubmit({ time: timeRange, loc, cap });
          };
        });
      };
      render();
    };

    const openExternalMateSheet = () => {
      openSheet('外部链接一键约同校搭子', `
        <div class="rc-ext-card">
          <img src="${art.lawnConcert}" alt=""/>
          <div class="rc-ext-copy"><b>2026 南京森林民谣专场音乐会</b><small>猫眼演出 · 自动解析标题与封面</small></div>
          <span class="rc-badge school">已解析</span>
        </div>
        <div class="rc-field"><span class="rc-label">集合与想法 <span class="rc-req">*</span></span><textarea class="rc-textarea" readonly>想找 2–3 位同校同学周六晚一起拼车去听民谣专场，散场一起回仙林～</textarea></div>
        <div class="rc-field"><span class="rc-label">招募人数（单群上限 30 人）</span><div class="rc-stepper"><b>4 人</b><span style="font-size:11px;opacity:.68">落点：找搭子地图 + 我的搭子</span></div></div>
        <div class="rc-actions">
          <button type="button" class="rc-btn soft" data-rc-ext-cancel>先不约</button>
          <button type="button" class="rc-btn primary" data-rc-ext-pub>发布到搭子地图</button>
        </div>
      `, (el) => {
        el.querySelector('[data-rc-ext-cancel]').onclick = closeSheet;
        el.querySelector('[data-rc-ext-pub]').onclick = () => {
          state.clipDismissed = true; updateClipBanner(); closeSheet();
          openOverlay('搭子详情', `
            <div class="rc-ext-card"><img src="${art.lawnConcert}" alt=""/><div class="rc-ext-copy"><b>2026 南京森林民谣专场音乐会</b><small>来自猫眼演出 · 点击查看原页面 ›</small></div></div>
            <div style="padding:13px 14px;border-radius:16px;background:color-mix(in srgb,var(--primary) 6%,var(--surface))">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">${avHtml(art.avFemale, 26)}<b>小禾 · 南京大学</b></div>
              <p style="margin:0;font-size:12.5px;line-height:1.6">想找 2–3 位同校同学周六晚一起拼车去听民谣专场，散场一起回仙林～</p>
            </div>
          `, `<button type="button" class="rc-btn primary" style="width:100%" data-rc-ext-done>进入搭子群聊</button>`, '', (ov) => {
            ov.querySelector('[data-rc-ext-done]').onclick = () => openChatRoom('民谣专场拼车小队');
          });
          toast('已发布到找搭子地图');
        };
      });
    };

    const openOnsiteScanFlow = () => {
      let step = 'scan';
      let year = '2027';
      const render = () => {
        if (step === 'scan') {
          openOverlay('现场扫码认证', `
            <div class="rc-scan-box" data-rc-sim-scan title="点此模拟扫码成功">
              <div class="rc-scan-frame"><div class="rc-scan-line"></div>${IC.qr}</div>
              <small style="font-size:11.5px;opacity:.76">对准现场屏幕上的 60 秒动态码（点击模拟扫码）</small>
            </div>
            <div class="rc-inline-code">
              <span class="rc-label">或者直接输入屏幕下方 6 位短码</span>
              <div class="rc-inline-code-row">
                <input class="rc-input" id="rc-qr-code-in" value="${esc(state.onsiteCode)}" maxlength="6" placeholder="输入 6 位数字短码" style="flex:1;font:700 17px monospace;letter-spacing:4px;text-align:center;min-height:44px"/>
                <button type="button" class="rc-btn primary" data-rc-code-verify style="min-width:96px">确认核验</button>
              </div>
            </div>
          `, '', '', (ov) => {
            ov.querySelector('[data-rc-sim-scan]').onclick = () => { step = 'confirm'; render(); };
            ov.querySelector('[data-rc-code-verify]').onclick = () => {
              if ((ov.querySelector('#rc-qr-code-in')?.value?.trim() || '').length < 6) { toast('请输入完整的 6 位短码'); return; }
              step = 'confirm'; render();
            };
          });
        } else if (step === 'confirm') {
          openOverlay('确认学校信息', `
            <div style="padding:14px;border-radius:16px;background:color-mix(in srgb,var(--primary) 8%,var(--surface))">
              <span class="rc-badge school">${IC.shield} 现场动态码已核验</span>
              <h3 style="margin:8px 0 4px;font:700 16px yuan,sans-serif">即将完成 南京大学 现场核验</h3>
              <small style="opacity:.7">核验通过后立即解锁本校校园社团与回忆星图</small>
            </div>
            <div class="rc-field">
              <span class="rc-label">预计毕业年份 <span class="rc-req">*</span></span>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${['2026', '2027', '2028', '2029'].map((y) => `<button type="button" class="rc-pill" data-rc-yr="${y}" aria-pressed="${year === y}">${y} 届</button>`).join('')}
              </div>
            </div>
            <div class="rc-field"><span class="rc-label">学院</span><input class="rc-input" value="计算机学院" readonly/></div>
            <div class="rc-field"><span class="rc-label">专业</span><input class="rc-input" value="软件工程" readonly/></div>
          `, `
            <div class="rc-actions">
              <button type="button" class="rc-btn soft" data-rc-back-scan>上一步</button>
              <button type="button" class="rc-btn primary" data-rc-finish-qr>确认完成认证</button>
            </div>
          `, '', (ov) => {
            ov.querySelectorAll('[data-rc-yr]').forEach((b) => { b.onclick = () => { year = b.dataset.rcYr; render(); }; });
            ov.querySelector('[data-rc-back-scan]').onclick = () => { step = 'scan'; render(); };
            ov.querySelector('[data-rc-finish-qr]').onclick = () => { step = 'done'; render(); };
          });
        } else {
          openOverlay('现场认证通过', `
            <div style="text-align:center;padding:24px 8px">
              <div class="rc-ov-iconbtn" style="width:56px;height:56px;margin:0 auto">${IC.check}</div>
              <h3 style="margin:10px 0 6px;font:700 18px yuan,sans-serif">欢迎回家，南京大学同学</h3>
              <p style="margin:0;font-size:12.5px;opacity:.72">已完成南京大学现场认证，本校社团活动已全部解锁。</p>
            </div>
          `, `<button type="button" class="rc-btn primary" style="width:100%" data-rc-done-close>去逛校园社团</button>`, '', (ov) => {
            ov.querySelector('[data-rc-done-close]').onclick = () => { closeOverlay(); switchToSquare('activities', 'club'); };
          });
        }
      };
      render();
    };

    const openAdminOnsiteQR = () => {
      let showScreen = false;
      const qrSvg = `<svg class="rc-qr-svg" viewBox="0 0 100 100" fill="#2A4D45"><rect x="6" y="6" width="24" height="24" rx="4" fill="none" stroke="#2A4D45" stroke-width="5"/><rect x="13" y="13" width="10" height="10" rx="2"/><rect x="70" y="6" width="24" height="24" rx="4" fill="none" stroke="#2A4D45" stroke-width="5"/><rect x="77" y="13" width="10" height="10" rx="2"/><rect x="6" y="70" width="24" height="24" rx="4" fill="none" stroke="#2A4D45" stroke-width="5"/><rect x="13" y="77" width="10" height="10" rx="2"/><rect x="40" y="10" width="8" height="8" rx="1.5"/><rect x="52" y="18" width="8" height="8" rx="1.5"/><rect x="40" y="34" width="10" height="10" rx="2"/><rect x="56" y="38" width="12" height="8" rx="2"/><rect x="12" y="42" width="16" height="8" rx="2"/><rect x="34" y="54" width="14" height="10" rx="2"/><rect x="56" y="56" width="10" height="10" rx="2"/><rect x="74" y="44" width="16" height="10" rx="2"/><rect x="42" y="74" width="12" height="14" rx="2"/><rect x="62" y="72" width="10" height="10" rx="2"/><rect x="76" y="74" width="14" height="14" rx="2.5"/></svg>`;
      const render = () => {
        openOverlay('现场认证出码（管理员）', showScreen ? `
          <div class="rc-screen-demo">
            <span class="rc-sd-badge">路演大屏投屏页预览 · dalexing-starfun.site/onsite-screen/nj8x</span>
            <h3>南京大学 · 现场 10 秒校园认证</h3>
            ${qrSvg}
            <div class="rc-sd-code">${esc(state.onsiteCode)}</div>
            <small style="opacity:.78;font-size:11px">每 60 秒自动轮换 · 剩余 ${state.onsiteTokenSec} 秒</small>
            <div class="rc-sd-ticker">本场已认证 ${state.onsitePassed.length} 位同学：${state.onsitePassed.map((x) => esc(x.name)).join('、') || '等待首位同学扫码'}</div>
          </div>
          <button type="button" class="rc-btn soft" style="width:100%" data-rc-toggle-screen>返回管理员手机控制台</button>
        ` : `
          <div class="rc-qr-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px">
              <span class="rc-badge school">南京大学 · 出码进行中</span>
              <small style="font-size:11px;opacity:.7">每 60 秒轮换（余 ${state.onsiteTokenSec}s）</small>
            </div>
            ${qrSvg}
            <div class="rc-code-big">${esc(state.onsiteCode)}</div>
            <div class="rc-actions" style="margin-top:10px">
              <button type="button" class="rc-btn soft sm" data-rc-refresh-code>立即刷新码</button>
              <button type="button" class="rc-btn accent sm" data-rc-toggle-screen>${IC.screen} 路演大屏预览</button>
            </div>
          </div>
          <div class="rc-team-box">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <b style="font-size:13px">本场已通过名单（${state.onsitePassed.length}）</b>
              <button type="button" class="rc-btn quiet xs" data-rc-copy-screen>复制大屏投屏链接</button>
            </div>
            ${state.onsitePassed.map((p) => `
              <div class="rc-team-row"><div><b>${esc(p.name)}</b><small>${esc(p.year)} · ${esc(p.time)}</small></div><button type="button" class="rc-btn quiet xs" data-rc-revoke="${esc(p.id)}">撤销</button></div>
            `).join('') || '<p style="margin:6px 0;font-size:11.5px;opacity:.6;text-align:center">暂无记录</p>'}
          </div>
        `, `
          <div class="rc-actions">
            <button type="button" class="rc-btn soft" data-rc-end-qr>结束并作废</button>
            <button type="button" class="rc-btn primary" data-rc-copy-screen-foot>复制大屏链接</button>
          </div>
        `, '', (ov) => {
          const toggle = ov.querySelector('[data-rc-toggle-screen]');
          if (toggle) toggle.onclick = () => { showScreen = !showScreen; render(); };
          const ref = ov.querySelector('[data-rc-refresh-code]');
          if (ref) ref.onclick = () => { state.onsiteCode = String(100000 + Math.floor(Math.random() * 899999)); state.onsiteTokenSec = 60; render(); toast('已刷新 60 秒动态码'); };
          ov.querySelectorAll('[data-rc-copy-screen],[data-rc-copy-screen-foot]').forEach((b) => { b.onclick = () => toast('已复制大屏投屏链接'); });
          ov.querySelectorAll('[data-rc-revoke]').forEach((b) => { b.onclick = () => { state.onsitePassed = state.onsitePassed.filter((x) => x.id !== b.dataset.rcRevoke); render(); toast('已撤销该条现场扫码认证'); }; });
          ov.querySelector('[data-rc-end-qr]').onclick = () => { closeOverlay(); toast('本场出码已结束并作废'); };
        });
      };
      render();
    };

    // 圆润可爱五角星 SVG 路径（星角柔和圆化，不再用普通圆点！）
    const cuteStarSvg = (size, fill, stroke = 'none') => {
      const r = size / 2;
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="display:block"><path d="M16 3.5c1.1 0 2 .6 2.5 1.6l2.4 4.8c.4.8 1.1 1.3 2 1.4l5.2.8c2.2.3 3.1 3 1.5 4.6l-3.8 3.7c-.6.6-.9 1.5-.8 2.4l.9 5.2c.4 2.2-1.9 3.9-3.9 2.8l-4.7-2.5c-.8-.4-1.8-.4-2.6 0L10 30.8c-2 1.1-4.3-.6-3.9-2.8l.9-5.2c.1-.9-.2-1.8-.8-2.4l-3.8-3.7c-1.6-1.6-.7-4.3 1.5-4.6l5.2-.8c.9-.1 1.6-.6 2-1.4l2.4-4.8c.5-1 1.4-1.6 2.5-1.6Z" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
    };

    const spawnStarFall = () => {
      const layer = document.createElement('div');
      layer.className = 'rc-starfall-layer';
      const colors = ['#F6CA56', '#FBD974', '#E8B94A', '#FFE499', '#CBE1C8'];
      for (let i = 0; i < 16; i += 1) {
        const s = document.createElement('div');
        s.className = 'rc-fall-star';
        s.style.left = (6 + Math.random() * 88).toFixed(1) + '%';
        s.style.setProperty('--dur', (0.85 + Math.random() * 0.65).toFixed(2) + 's');
        s.style.setProperty('--del', (Math.random() * 0.35).toFixed(2) + 's');
        s.style.setProperty('--rot', ((Math.random() > 0.5 ? 1 : -1) * (90 + Math.random() * 140)).toFixed(0) + 'deg');
        s.innerHTML = cuteStarSvg(14 + Math.round(Math.random() * 14), colors[i % colors.length]);
        layer.append(s);
      }
      phone.append(layer);
      setTimeout(() => layer.remove(), 1800);
    };

    // 胖嘟嘟圆角五角星 <path> 供星图 SVG 复用（居中于 0,0，半径 r）
    const roundedStarPath = (cx, cy, sc = 1) => `transform="translate(${cx} ${cy}) scale(${sc}) translate(-16 -16)"`;
    const STAR_D = 'M16 3.5c1.1 0 2 .6 2.5 1.6l2.4 4.8c.4.8 1.1 1.3 2 1.4l5.2.8c2.2.3 3.1 3 1.5 4.6l-3.8 3.7c-.6.6-.9 1.5-.8 2.4l.9 5.2c.4 2.2-1.9 3.9-3.9 2.8l-4.7-2.5c-.8-.4-1.8-.4-2.6 0L10 30.8c-2 1.1-4.3-.6-3.9-2.8l.9-5.2c.1-.9-.2-1.8-.8-2.4l-3.8-3.7c-1.6-1.6-.7-4.3 1.5-4.6l5.2-.8c.9-.1 1.6-.6 2-1.4l2.4-4.8c.5-1 1.4-1.6 2.5-1.6Z';

    const openFullStarMap = (opts = {}) => {
      // null = 「全部回忆」手账本；传好友 id = 点星图看与某人的「专属回忆录」
      let selectedId = opts.justLitId || null;
      let animateDropId = opts.justLitId || null;
      let bookOpen = Boolean(opts.justLitId); // 默认展示精致可合拢封面（刚点亮落星时直接翻开到最新页！）
      let pageIdx = 0;
      let flipDir = null;

      const getAllMemories = () => state.starFriends.flatMap((f) =>
        f.memories.map((m) => ({ ...m, friendName: f.name, friendAvatar: f.avatar, friendId: f.id }))
      );

      const render = () => {
        const cx = 160, cy = 110;
        const radii = { 1: 45, 2: 73, 3: 98 };
        const nodes = state.starFriends.map((f) => {
          const r = radii[f.orbit] || 94;
          const rad = (f.angle * Math.PI) / 180;
          return { ...f, x: (cx + Math.cos(rad) * r).toFixed(1), y: (cy + Math.sin(rad) * r * 0.80).toFixed(1) };
        });
        const curFriend = selectedId ? state.starFriends.find((x) => x.id === selectedId) : null;
        const memories = curFriend
          ? curFriend.memories.map((m) => ({ ...m, friendName: curFriend.name, friendAvatar: curFriend.avatar, friendId: curFriend.id }))
          : getAllMemories();
        const totalPages = Math.max(1, memories.length);
        if (pageIdx >= totalPages) pageIdx = 0;
        const curMem = memories[pageIdx] || memories[0];

        const bookTitle = curFriend ? `与 ${curFriend.name} 的星迹回忆录` : '小禾的校园星迹手账';
        const bookSub = curFriend
          ? `共同行 ${curFriend.meets} 次 · 专属双人回忆（${totalPages} 页）`
          : `收录与 ${state.starFriends.length} 位同校伙伴的全部回忆（${totalPages} 页）`;

        const bookBodyHtml = !bookOpen ? `
          <button type="button" class="rc-book-closed" data-rc-book-open>
            <span class="rc-book-clasp">翻开 ▸</span>
            <span class="rc-book-cover-badge">${cuteStarSvg(13, '#F6CA56')} ${curFriend ? '双人专属回忆录' : '全校星迹总册'}</span>
            <h4>${esc(bookTitle)}</h4>
            <small>${esc(bookSub)}</small>
            <div style="display:flex;align-items:center;gap:5px;margin-top:11px">
              ${(curFriend ? [curFriend] : state.starFriends).map((f) => avHtml(f.avatar, 24)).join('')}
            </div>
            <div class="rc-book-cover-foot">
              <span>2026 · 南京大学</span>
              <span>点击封面翻开手账 ›</span>
            </div>
          </button>
        ` : `
          <div class="rc-book-open" data-rc-book-spread>
            ${flipDir ? `<div class="rc-flip-sheet ${flipDir}"></div>` : ''}
            <div class="rc-book-leaf left" data-rc-book-prev title="点左页翻上一页">
              <div class="rc-washi-tape"></div>
              <div style="display:flex;align-items:center;gap:5px;margin-top:6px">
                ${avHtml(curMem.friendAvatar, 22)}
                <small style="font-size:10px;font-weight:700;opacity:.78">与 ${esc(curMem.friendName)}</small>
              </div>
              <div class="rc-receipt">
                <small>${esc(curMem.date)}</small>
                <b>${esc(curMem.title)}</b>
                ${curMem.vibe ? `<span class="rc-badge pending" style="align-self:flex-start;margin-top:2px;font-size:9.5px;padding:2px 6px">✦ ${esc(curMem.vibe)}</span>` : `<span class="rc-badge school" style="align-self:flex-start;margin-top:2px;font-size:9.5px;padding:2px 6px">${esc(curMem.typeLabel || '搭子回忆')}</span>`}
              </div>
              <p class="rc-scrap-note">“${esc(curMem.note)}”</p>
              <div class="rc-book-pgnum">‹ 点左页回翻</div>
            </div>
            <div class="rc-book-leaf right" data-rc-book-next title="点右页翻下一页">
              <div class="rc-washi-tape" style="transform:translateX(-50%) rotate(4deg);background:rgba(164,200,156,.62)"></div>
              ${curMem.cover ? `
                <div class="rc-scrap-photo">
                  <img src="${curMem.cover}" alt=""/>
                  <span>✦ ${esc(curMem.vibe || '校园留影')}</span>
                </div>
              ` : `
                <div class="rc-scrap-photo" style="padding:14px 10px;background:linear-gradient(135deg,#FFF9EA,#EDF5EA);transform:rotate(-1.2deg)">
                  <div style="display:flex;justify-content:center;margin-bottom:6px">${cuteStarSvg(32, '#F6CA56')}</div>
                  <b style="display:block;text-align:center;font-size:11.5px;color:#2F554A">${esc(curMem.typeLabel || '同行搭子明信片')}</b>
                  <span style="margin-top:5px">无封面小局 · 同样值得珍藏</span>
                </div>
              `}
              <div class="rc-book-pgnum">P.${String(pageIdx + 1).padStart(2, '0')} / ${String(totalPages).padStart(2, '0')} ›</div>
            </div>
          </div>
          <div class="rc-book-controls">
            <button type="button" class="rc-btn soft xs" data-rc-book-prev>‹ 上一页</button>
            <div class="rc-book-dots">
              ${memories.map((_, idx) => `<button type="button" class="rc-book-dot ${idx === pageIdx ? 'on' : ''}" data-rc-book-go="${idx}" aria-label="第 ${idx + 1} 页"></button>`).join('')}
            </div>
            <button type="button" class="rc-btn soft xs" data-rc-book-next>下一页 ›</button>
          </div>
        `;

        openOverlay('我的校园星图', `
          <div class="rc-starmap-stage">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
              <small style="font-size:11px;opacity:.75">${animateDropId ? '✦ 一颗新星刚刚落入你的星轨！' : '点中心「我」看全部手账 · 点好友星星看专属回忆录'}</small>
              <span class="rc-badge school">仅自己可见</span>
            </div>
            <svg class="rc-starmap-svg" viewBox="0 0 320 220" role="img" aria-label="我的校园星图">
              <ellipse cx="${cx}" cy="${cy}" rx="45" ry="36" fill="none" stroke="currentColor" stroke-opacity=".16" stroke-dasharray="3 3"/>
              <ellipse cx="${cx}" cy="${cy}" rx="73" ry="58" fill="none" stroke="currentColor" stroke-opacity=".13" stroke-dasharray="3 3"/>
              <ellipse cx="${cx}" cy="${cy}" rx="98" ry="78" fill="none" stroke="currentColor" stroke-opacity=".10" stroke-dasharray="3 3"/>
              ${nodes.map((n) => `<line x1="${cx}" y1="${cy}" x2="${n.x}" y2="${n.y}" stroke="var(--accent)" stroke-opacity="${!selectedId || n.id === selectedId ? '.85' : '.24'}" stroke-width="${n.id === selectedId ? '2.4' : '1.3'}" stroke-linecap="round"/>`).join('')}
              <!-- 中心「我」：点击切回全部回忆总册 -->
              <g data-rc-star-all style="cursor:pointer">
                <g ${roundedStarPath(cx, cy, selectedId ? 1.38 : 1.54)}>
                  <path d="${STAR_D}" fill="var(--primary)" fill-opacity="${selectedId ? '.14' : '.26'}" transform="scale(1.25) translate(-3.2 -3.2)"/>
                  <path d="${STAR_D}" fill="var(--primary)"/>
                </g>
                <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="var(--on-primary,var(--surface))" font-size="10" font-weight="700">我</text>
              </g>
              ${nodes.map((n) => {
                const active = n.id === selectedId;
                const isDropping = animateDropId === n.id;
                const sc = active ? 0.98 : 0.74;
                return `<g data-rc-star-node="${esc(n.id)}" style="cursor:pointer">
                  ${isDropping ? `<circle cx="${n.x}" cy="${n.y}" r="10" fill="none" stroke="var(--accent)" class="rc-new-star-ripple"/>` : ''}
                  <g class="${isDropping ? 'rc-new-star-drop' : ''}">
                    <g ${roundedStarPath(n.x, n.y, sc * 1.42)}><path d="${STAR_D}" fill="var(--accent)" fill-opacity="${active ? '.36' : '.18'}"/></g>
                    <g ${roundedStarPath(n.x, n.y, sc)}><path d="${STAR_D}" fill="${active ? '#F6CA56' : 'var(--accent)'}"/></g>
                  </g>
                  <text x="${n.x}" y="${Number(n.y) < cy ? Number(n.y) - 18 : Number(n.y) + 23}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="${active ? '700' : '600'}">${esc(n.name)} · ${n.meets}次</text>
                </g>`;
              }).join('')}
            </svg>
          </div>

          <div class="rc-book-head">
            <div style="display:flex;align-items:center;gap:6px;min-width:0">
              <button type="button" class="rc-pill" data-rc-star-all aria-pressed="${!selectedId}" style="min-height:28px;padding:0 10px;font-size:11px">全部回忆</button>
              ${curFriend ? `<span class="rc-badge pending">${esc(curFriend.name)} 专属</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              ${curFriend ? `<button type="button" class="rc-btn soft xs" data-rc-mem-chat>约下局</button>` : ''}
              <button type="button" class="rc-btn ${bookOpen ? 'soft' : 'primary'} xs" data-rc-book-toggle>${bookOpen ? '合上相册' : '翻开相册'}</button>
            </div>
          </div>

          <div class="rc-book-stage">${bookBodyHtml}</div>
        `, '', '', (ov) => {
          ov.querySelectorAll('[data-rc-star-all]').forEach((el) => {
            el.onclick = () => { selectedId = null; animateDropId = null; pageIdx = 0; flipDir = null; render(); };
          });
          ov.querySelectorAll('[data-rc-star-node]').forEach((g) => {
            g.onclick = () => { selectedId = g.dataset.rcStarNode; animateDropId = null; pageIdx = 0; bookOpen = true; flipDir = 'next'; render(); };
          });
          const chatBtn = ov.querySelector('[data-rc-mem-chat]');
          if (chatBtn && curFriend) chatBtn.onclick = () => openChatRoom(curFriend.name);
          const openBtn = ov.querySelector('[data-rc-book-open]');
          if (openBtn) openBtn.onclick = () => { bookOpen = true; flipDir = 'next'; render(); };
          ov.querySelector('[data-rc-book-toggle]').onclick = () => { bookOpen = !bookOpen; flipDir = bookOpen ? 'next' : null; render(); };
          ov.querySelectorAll('[data-rc-book-prev]').forEach((b) => {
            b.onclick = () => { pageIdx = (pageIdx - 1 + totalPages) % totalPages; flipDir = 'prev'; render(); };
          });
          ov.querySelectorAll('[data-rc-book-next]').forEach((b) => {
            b.onclick = () => { pageIdx = (pageIdx + 1) % totalPages; flipDir = 'next'; render(); };
          });
          ov.querySelectorAll('[data-rc-book-go]').forEach((b) => {
            b.onclick = () => { const ni = Number(b.dataset.rcBookGo); flipDir = ni >= pageIdx ? 'next' : 'prev'; pageIdx = ni; render(); };
          });
          // 清理一次性翻页片动画标，避免重复触发
          flipDir = null;
        });
      };
      render();
    };

    const openActivityPublishForm = () => {
      let count = 20;
      const render = () => {
        openOverlay('发布活动', `
          <div class="rc-field"><span class="rc-label">活动名称 <span class="rc-req">*</span></span><input class="rc-input" value="仙林草坪秋日野餐与甜点局" readonly/></div>
          <div class="rc-field">
            <span class="rc-label">招募人数 <span class="rc-req">*</span></span>
            <div style="display:flex;align-items:center;gap:10px">
              <div class="rc-stepper"><button type="button" data-rc-cnt="-10">−</button><b>${count > 100 ? '不限' : count + ' 人'}</b><button type="button" data-rc-cnt="15">＋</button></div>
              <button type="button" class="rc-pill" data-rc-cnt-set="50" aria-pressed="${count > 30}">试填 50 人</button>
            </div>
            ${count > 30 ? `<div class="rc-hint-warn">目前单个站内群聊最多承载 30 人；超过 30 人的大型活动建议在详情里上传微信群二维码或外部报名码承接。</div>` : ''}
          </div>
          <div class="rc-field"><span class="rc-label">活动时间与地点 <span class="rc-req">*</span></span><input class="rc-input" value="本周六 14:30 · 仙林校区二期草坪" readonly/></div>
          <div class="rc-field"><span class="rc-label">活动介绍 <span class="rc-req">*</span></span><textarea class="rc-textarea" readonly>欢迎带上野餐垫或小零食来草坪坐坐，报名通过后进入活动专属群。</textarea></div>
        `, `
          <div class="rc-actions"><button type="button" class="rc-btn soft" data-rc-draft>存草稿</button><button type="button" class="rc-btn primary" data-rc-pub-act>发布活动</button></div>
        `, '', (ov) => {
          ov.querySelectorAll('[data-rc-cnt]').forEach((b) => { b.onclick = () => { count = Math.max(2, count + Number(b.dataset.rcCnt)); render(); }; });
          ov.querySelector('[data-rc-cnt-set]').onclick = () => { count = count > 30 ? 20 : 50; render(); };
          ov.querySelector('[data-rc-draft]').onclick = () => { closeOverlay(); toast('已存入草稿箱'); };
          ov.querySelector('[data-rc-pub-act]').onclick = () => { closeOverlay(); toast('活动发布预览完成'); };
        });
      };
      render();
    };

    const openGoodPlacePublishForm = () => {
      openOverlay('发布周边好去处', `
        <div class="rc-field"><span class="rc-label">门店 / 好去处名称 <span class="rc-req">*</span></span><input class="rc-input" value="林间推理馆 · 仙林大学城店" readonly/></div>
        <div class="rc-field"><span class="rc-label">门店实拍图（1–6 张）<span class="rc-req">*</span></span><div class="rc-dyn-photos"><div class="rc-dyn-photo"><img src="${art.storeFront}" alt=""/></div><div class="rc-dyn-photo"><img src="${art.loungeGame}" alt=""/></div><div class="rc-dyn-photo"><img src="${art.cafeCups}" alt=""/></div></div></div>
        <div class="rc-field"><span class="rc-label">地点选点 <span class="rc-req">*</span></span><input class="rc-input" value="栖霞区学则路地铁站步行 6 分钟" readonly/></div>
        <div class="rc-field"><span class="rc-label">营业时间</span><input class="rc-input" value="每日 13:00–23:00" readonly/></div>
        <div class="rc-field"><span class="rc-label">费用与优惠说明</span><input class="rc-input" value="在校生凭证 8 折 · 6 人拼场 49 元/人" readonly/></div>
        <div class="rc-field"><span class="rc-label">好去处亮点简介 <span class="rc-req">*</span></span><textarea class="rc-textarea" readonly>20+ 校园硬核与欢乐情感本，全屋暖木森林风包间，适合周末约同校小队破冰。</textarea></div>
      `, `<div class="rc-actions"><button type="button" class="rc-btn soft" data-rc-gp-draft>存草稿</button><button type="button" class="rc-btn primary" data-rc-gp-pub>发布好去处</button></div>`, '', (ov) => {
        ov.querySelector('[data-rc-gp-draft]').onclick = () => { closeOverlay(); toast('好去处草稿已保存'); };
        ov.querySelector('[data-rc-gp-pub]').onclick = () => { closeOverlay(); switchToSquare('activities', 'good_place'); toast('好去处已上架广场与真实世界地图'); };
      });
    };

    const openPublishLauncher = () => {
      const render = () => {
        openSheet('发点什么好玩的事？', `
          <div class="rc-pub-grid ${state.isMerchant ? 'cols-4' : ''}">
            <button type="button" class="rc-pub-tile" data-rc-pub="mate"><span class="rc-pt-ico">${IC.users}</span><b>发搭子</b><small>找同校一起玩</small></button>
            <button type="button" class="rc-pub-tile" data-rc-pub="dynamic"><span class="rc-pt-ico">${IC.edit}</span><b>发动态</b><small>分享日常返图</small></button>
            <button type="button" class="rc-pub-tile" data-rc-pub="activity"><span class="rc-pt-ico">${IC.event}</span><b>发活动</b><small>组织单次局</small></button>
            ${state.isMerchant ? `<button type="button" class="rc-pub-tile merchant" data-rc-pub="good_place"><span class="rc-pt-ico">${IC.store}</span><b>发周边好去处</b><small>长期门店拼团</small></button>` : ''}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:6px;border-top:1px solid color-mix(in srgb,var(--primary) 8%,transparent)">
            <button type="button" class="rc-btn soft xs" data-rc-try-link>${IC.link} 试一下猫眼链接约搭子</button>
            <button type="button" class="rc-pill" data-rc-toggle-merchant aria-pressed="${state.isMerchant}">${state.isMerchant ? '当前：已认证商家' : '切商家身份看第 4 项'}</button>
          </div>
        `, (el) => {
          el.querySelector('[data-rc-toggle-merchant]').onclick = () => { state.isMerchant = !state.isMerchant; render(); };
          el.querySelector('[data-rc-try-link]').onclick = () => { closeSheet(); openExternalMateSheet(); };
          el.querySelectorAll('[data-rc-pub]').forEach((b) => {
            b.onclick = () => {
              const kind = b.dataset.rcPub; closeSheet();
              if (kind === 'activity') openActivityPublishForm();
              else if (kind === 'good_place') openGoodPlacePublishForm();
              else if (kind === 'mate') openExternalMateSheet();
              else toast('发动态：支持活动后从星迹一键同步');
            };
          });
        });
      };
      render();
    };

    const openWishAdminSheet = (w, onChanged) => {
      const status = w.officialStatus || (w.official ? 'negotiating' : 'normal');
      openSheet('许愿官方状态管理', `
        <p style="margin:0;font-size:11.5px;opacity:.7">「${esc(w.title)}」当前 ${w.votes} 人想去 · 切换后全校心愿榜实时同步。</p>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" class="rc-btn ${status === 'normal' ? 'primary' : 'soft'}" data-rc-wa="normal">普通心愿（学生自主开团）</button>
          <button type="button" class="rc-btn ${status === 'negotiating' ? 'primary' : 'soft'}" data-rc-wa="negotiating">榜首 · 标记「官方洽谈引进中」</button>
          <button type="button" class="rc-btn ${status === 'landed' ? 'primary' : 'soft'}" data-rc-wa="landed">已引进落地（关联活动并向全部支持者发活动通知）</button>
          <button type="button" class="rc-btn quiet" style="color:#B95443" data-rc-wa="remove">${IC.trash} 下架该条违规心愿</button>
        </div>
      `, (sh) => {
        sh.querySelectorAll('[data-rc-wa]').forEach((b) => {
          b.onclick = () => {
            const act = b.dataset.rcWa;
            if (act === 'remove') {
              state.wishes = state.wishes.filter((x) => x.id !== w.id);
              closeSheet(); closeOverlay(); refreshSquare(); toast('管理员已下架该心愿');
              return;
            }
            w.officialStatus = act;
            w.official = act === 'negotiating';
            if (act === 'landed') {
              state.activityNotices.unshift({
                id: 'an-land-' + Date.now(), kind: 'wish_landed', wishId: w.id,
                title: `活动通知 · 你许愿的「${w.title.slice(0, 10)}」已正式落地！`,
                desc: '官方已成功引进本校专场，点击查看活动详情与组队', cta: '去看看', unread: true,
              });
              toast('已标记落地，并向全部支持者推送「活动通知」');
            } else {
              toast(act === 'negotiating' ? '已标记为「官方洽谈引进中」' : '已恢复为普通心愿');
            }
            closeSheet(); refreshAllViews();
            if (onChanged) onChanged();
          };
        });
      });
    };

    const openAdminWishBoard = () => {
      const render = () => {
        const sorted = [...state.wishes].sort((a, b) => b.votes - a.votes);
        openOverlay('许愿池热度榜管理（管理员）', `
          <p style="margin:0;font-size:12px;opacity:.72">按同校想去人数从高到低排序，点击任意心愿可标记「官方洽谈引进中」或「已引进落地」。</p>
          <div class="rc-team-box">
            ${sorted.map((w, idx) => {
              const st = w.officialStatus || (w.official ? 'negotiating' : 'normal');
              const stLabel = st === 'landed' ? '已引进落地' : st === 'negotiating' ? '官方洽谈引进中' : '普通心愿';
              return `
                <div class="rc-team-row">
                  <div style="min-width:0;flex:1">
                    <b>#${idx + 1} ${esc(w.title)}</b>
                    <small>${w.votes} 人想去 · 当前：${stLabel}</small>
                  </div>
                  <button type="button" class="rc-btn soft sm" data-rc-awb="${esc(w.id)}">调整状态</button>
                </div>`;
            }).join('')}
          </div>
        `, '', '', (ov) => {
          ov.querySelectorAll('[data-rc-awb]').forEach((b) => {
            b.onclick = () => {
              const w = state.wishes.find((x) => x.id === b.dataset.rcAwb);
              if (w) openWishAdminSheet(w, render);
            };
          });
        });
      };
      render();
    };

    const openGuideShell = () => {
      const dImg = art.dadaNew || art.dadaIcon;
      const lImg = art.leleNew || art.leleIcon;
      openSheet('哒哒 & 乐乐 · AI 智能助手', `
        <div style="display:flex;gap:10px">
          <div style="flex:1;padding:10px;border-radius:15px;background:color-mix(in srgb,var(--primary) 7%,var(--surface));display:flex;align-items:center;gap:8px">
            <img src="${dImg}" alt="哒哒" style="width:42px;height:42px;object-fit:contain;flex:none"/>
            <div style="min-width:0"><b style="display:block;font-size:12px">哒哒 · 淡定学长</b><small style="display:block;font-size:10px;opacity:.7;margin-top:2px">广场聊活动推荐 · 聊天会话当嘴替</small></div>
          </div>
          <div style="flex:1;padding:10px;border-radius:15px;background:color-mix(in srgb,var(--accent) 16%,var(--surface));display:flex;align-items:center;gap:8px">
            <img src="${lImg}" alt="乐乐" style="width:42px;height:42px;object-fit:contain;flex:none"/>
            <div style="min-width:0"><b style="display:block;font-size:12px">乐乐 · 校园大使</b><small style="display:block;font-size:10px;opacity:.7;margin-top:2px">地图找附近好局 · 自由聊天陪玩</small></div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          <button type="button" class="rc-btn primary" style="justify-content:flex-start" data-rc-g="chatroom">${IC.chat} 进群聊体验：乐乐破冰主持 + 哒哒嘴替</button>
          <button type="button" class="rc-btn soft" style="justify-content:flex-start" data-rc-g="match">${IC.spark} 乐乐推荐：今日默契盲盒（找找你的同频搭子）</button>
          <button type="button" class="rc-btn soft" style="justify-content:flex-start" data-rc-g="club">${IC.star} 哒哒推荐：逛逛本校最新「校园新报」</button>
        </div>
      `, (el) => {
        el.querySelector('[data-rc-g="chatroom"]').onclick = () => { closeSheet(); openChatRoom('二期草坪野餐小队', { isGroup: true, memberCount: 6 }); };
        el.querySelector('[data-rc-g="match"]').onclick = () => { closeSheet(); openMatchRevealOverlay(); };
        el.querySelector('[data-rc-g="club"]').onclick = () => { closeSheet(); switchToSquare('activities', 'club'); };
      });
    };

    /* =====================================================================
     * 6. 地图 Tab 原地对齐真机 R5
     * ===================================================================== */
    const clipBanner = document.createElement('div');
    clipBanner.className = 'rc-clip-banner';
    clipBanner.hidden = true;
    clipBanner.innerHTML = `<img src="${art.lawnConcert}" alt=""/><div class="rc-cb-copy"><b>检测到猫眼演出链接 · 一键约同校？</b><small>2026 南京森林民谣专场音乐会</small></div><button type="button" class="rc-btn primary xs" data-rc-cb-go>去约人</button><button type="button" class="rc-ov-iconbtn" data-rc-cb-x style="width:28px;height:28px" aria-label="忽略">${IC.close}</button>`;
    phone.append(clipBanner);
    clipBanner.querySelector('[data-rc-cb-go]').onclick = () => openExternalMateSheet();
    clipBanner.querySelector('[data-rc-cb-x]').onclick = () => { state.clipDismissed = true; updateClipBanner(); };

    const updateClipBanner = () => {
      const mapActive = document.querySelector('.bottom-nav button[data-tab="地图"]')?.classList.contains('active');
      clipBanner.hidden = state.clipDismissed || !mapActive;
    };

    /* =====================================================================
     * 5B. 活体 2D 网格呼吸双 IP 智能助手（乐乐驻守地图左下 · 哒哒驻守广场右下）
     *     点击立即开心大笑 + 弹跳 + 开口对话推荐或发布，零生硬圆框！
     * ===================================================================== */
    const loadImg = (src) => { const im = new Image(); im.src = src; return im; };
    const mascotSprites = {
      lele: { idle: loadImg(art.leleNew || art.leleIcon), blink: loadImg(art.leleBlink || art.leleNew), happy: loadImg(art.leleHappy || art.leleNew) },
      dada: { idle: loadImg(art.dadaNew || art.dadaIcon), blink: loadImg(art.dadaBlink || art.dadaNew), happy: loadImg(art.dadaHappy || art.dadaNew) },
    };

    const mountLivingMascot = (host, kind, posClass, bubbleAlign, speech, chips, actionsHtml, onBindBubble, customOpts = {}) => {
      if (!host || host.querySelector(`.rc-live-mascot.${posClass}`)) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `rc-live-mascot ${posClass}`;
      btn.setAttribute('aria-label', customOpts.podiumLabel ? `点击${customOpts.podiumLabel}` : (kind === 'lele' ? '点击乐乐助手' : '点击哒哒助手'));
      // 明确悬浮于屏幕表层的磨砂玻璃浮台底座，与底层地图清晰分层！
      const podium = document.createElement('div');
      podium.className = 'rc-mascot-podium';
      podium.innerHTML = `<span>${esc(customOpts.podiumLabel || (kind === 'lele' ? '乐乐助手' : '哒哒助手'))}</span>`;
      const cv = document.createElement('canvas');
      cv.width = 128; cv.height = 148;
      btn.append(podium, cv);

      const bubble = document.createElement('div');
      bubble.className = `rc-mascot-bubble ${bubbleAlign}`;
      bubble.hidden = true;
      bubble.innerHTML = `
        <div class="rc-mb-head">
          <span>${esc(customOpts.headerTitle || (kind === 'lele' ? '✦ 乐乐 · 校园大使' : '✦ 哒哒 · 淡定学长'))} <b class="rc-ai-badge">${esc(customOpts.headerBadge || 'AI')}</b></span>
          <button type="button" class="rc-ov-iconbtn" data-rc-mb-x style="width:24px;height:24px" aria-label="收起">${IC.close}</button>
        </div>
        <p data-rc-mb-speech></p>
        <div class="rc-ai-thread" data-rc-ai-thread hidden></div>
        <div class="rc-ai-chips" data-rc-ai-chips>
          ${chips.map((c) => `<button type="button" class="rc-ai-chip" data-rc-ai-q="${esc(c)}">${esc(c)}</button>`).join('')}
        </div>
        <div class="rc-ai-input-row">
          <input data-rc-ai-input placeholder="${esc(customOpts.inputPlaceholder || (kind === 'lele' ? '问乐乐或随便聊聊…' : '问哒哒挑活动或聊聊…'))}"/>
          <button type="button" data-rc-ai-send>${esc(customOpts.sendLabel || '发送')}</button>
        </div>
        <div class="rc-mb-acts">${actionsHtml}</div>`;
      const speechEl = bubble.querySelector('[data-rc-mb-speech]');
      const threadEl = bubble.querySelector('[data-rc-ai-thread]');
      const inputEl = bubble.querySelector('[data-rc-ai-input]');
      const closeBubble = () => { bubble.hidden = true; talkingLeft = 0; clearTimeout(startTalkTimer); clearInterval(typeTimer); };
      bubble.querySelector('[data-rc-mb-x]').onclick = closeBubble;

      const starLayer = document.createElement('div');
      starLayer.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:visible;z-index:3';
      btn.append(starLayer);

      host.append(btn, bubble);

      // 两段式真实演绎：0~0.6s 举手眯眼开心打招呼 → 0.6s 起睁眼正视用户 + 逐字吐字同步张口说话动画！
      // 连点触发组合弹跳：越点跳得越高（可直冲手机框顶部再落回底座），并向四周散落自然 bling-bling 小星星！
      const ctx = cv.getContext('2d');
      let cheerHold = 0, talkingLeft = 0, bounceVel = 0, bounceY = 0;
      let blinkTimer = 1.6 + Math.random() * 2.4, blinkHold = 0;
      let startTalkTimer = null, typeTimer = null;
      let lastTapAt = 0, comboCount = 0;
      const starParticles = [];
      const STAR_GLYPHS = ['✦', '✧', '⋆', '✦'];
      const STAR_COLORS = ['#F6CA56', '#FFE58F', '#FFF7CC', '#F4B942'];

      const spawnStars = (count, originY) => {
        for (let i = 0; i < count; i += 1) {
          const angle = (-Math.PI * 0.92) + (Math.PI * 0.84) * (i / Math.max(1, count - 1)) + (Math.random() - 0.5) * 0.35;
          const speed = 55 + Math.random() * 75 + Math.min(4, comboCount) * 10;
          const el = document.createElement('span');
          el.textContent = STAR_GLYPHS[i % STAR_GLYPHS.length];
          el.style.cssText = `position:absolute;left:50%;bottom:44px;font-size:${9 + Math.floor(Math.random() * 6)}px;line-height:1;color:${STAR_COLORS[i % STAR_COLORS.length]};text-shadow:0 0 6px rgba(246,202,86,0.55);pointer-events:none;will-change:transform,opacity;`;
          starLayer.append(el);
          starParticles.push({
            el,
            x: (Math.random() - 0.5) * 20,
            y: originY - 18 + (Math.random() - 0.5) * 16,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 35,
            rot: (Math.random() - 0.5) * 40,
            vrot: (Math.random() - 0.5) * 220,
            life: 0,
            maxLife: 0.48 + Math.random() * 0.28,
          });
        }
      };

      // 实测精确嘴部坐标：直接截取 set.happy（笑脸帧）原生手绘张嘴贴片，在笑脸原位置上下自然张合（零下移、零异形、零描边！）
      const MOUTH = kind === 'dada'
        ? {
            u: 0.495, topV: 0.558, coverV: 0.582, coverRx: 0.080, coverRy: 0.024,
            skin: '#FEF4E8',
            src: { x: 82, y: 121, w: 23, h: 14 }, // dada-smile.webp (197x220) 原生微笑张嘴像素框
          }
        : {
            u: 0.484, topV: 0.568, coverV: 0.591, coverRx: 0.068, coverRy: 0.020,
            skin: '#FCFBF4',
            src: { x: 72, y: 124, w: 21, h: 13 }, // lele-smile.webp (167x220) 原生微笑张嘴像素框
          };

      const simulateAiReply = (query) => {
        const q = query.trim();
        const items = state.items || [];
        let reply = '';
        let rec = null;
        if (/桌游|咖啡|好去处|店|喝/.test(q)) {
          rec = items.find((x) => x.kind === 'good_place') || items[0];
          reply = kind === 'dada'
            ? '懂你！仙林和鼓楼周边这几家氛围很松弛，给你挑了一家同校常去的好去处，现在还有拼团：'
            : '刚帮你看了地图附近，这家合作好店离得很近，可以直接拼个桌游/咖啡搭子！';
        } else if (/社恐|轻松|安静|草坪|音乐|民谣|活动|周末|玩/.test(q)) {
          rec = items.find((x) => x.kind === 'club') || items.find((x) => x.kind === 'event') || items[0];
          reply = '社恐友好局必须安排！这场氛围轻松不用硬聊，直接跟着大家听歌晒太阳就很舒服：';
        } else if (/无聊|累|心情|聊聊|陪我|压力|ddl|学习/i.test(q)) {
          reply = kind === 'dada'
            ? '辛苦啦同学～赶完这波别硬扛，下楼在梧桐道吹吹风或者约个半小时奶茶局缓一缓，我都陪你聊着。'
            : '抱抱！今天要是累了就先放空十分钟，想吐槽直接跟我说，想出门透透气我随时帮你摇同校搭子～';
        } else {
          rec = items[kind === 'lele' ? 0 : Math.min(1, items.length - 1)];
          reply = `收到「${q.slice(0, 14)}」～我结合南大这周的热门局帮你挑了一个挺合拍的，点下面就能看详情：`;
        }
        threadEl.hidden = false;
        const userDiv = document.createElement('div');
        userDiv.className = 'rc-ai-msg me';
        userDiv.textContent = q;
        const botDiv = document.createElement('div');
        botDiv.className = 'rc-ai-msg';
        botDiv.textContent = reply;
        if (rec) {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'rc-ai-rec';
          card.innerHTML = `<div style="min-width:0;flex:1"><b>${esc(rec.title)}</b><small>${esc(rec.time || rec.distance || '南京大学周边')}</small></div><span class="rc-ai-go">去看看 ▸</span>`;
          card.onclick = () => { bubble.hidden = true; openDetail(rec.id); };
          botDiv.append(card);
        }
        threadEl.append(userDiv, botDiv);
        threadEl.scrollTop = threadEl.scrollHeight;
        talkingLeft = Math.min(3.2, reply.length * 0.045 + 0.4);
      };

      bubble.querySelectorAll('[data-rc-ai-q]').forEach((chip) => {
        chip.onclick = (ev) => { ev.stopPropagation(); simulateAiReply(chip.dataset.rcAiQ || ''); };
      });
      const sendChat = () => {
        const val = (inputEl?.value || '').trim();
        if (!val) return;
        inputEl.value = '';
        if (customOpts.onCustomAsk) {
          customOpts.onCustomAsk(val, bubble, { ask: simulateAiReply, close: closeBubble });
          talkingLeft = 1.4;
        } else {
          simulateAiReply(val);
        }
      };
      bubble.querySelector('[data-rc-ai-send]').onclick = (ev) => { ev.stopPropagation(); sendChat(); };
      if (inputEl) inputEl.onkeydown = (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); sendChat(); } };
      if (onBindBubble) onBindBubble(bubble, { ask: simulateAiReply, close: closeBubble });

      btn.onclick = (e) => {
        e.stopPropagation();
        const nowTap = performance.now();
        const isRapid = nowTap - lastTapAt < 480;
        lastTapAt = nowTap;

        if (isRapid) {
          comboCount = Math.min(8, comboCount + 1);
        } else {
          comboCount = 1;
          if (!bubble.hidden) {
            clearTimeout(startTalkTimer);
            clearInterval(typeTimer);
            bubble.hidden = true;
            talkingLeft = 0;
            return;
          }
        }

        // 每次点击都触发组合弹跳与星光散落；连点时跳得越来越高，直冲手机框顶部后再自然落回底座
        bounceVel = Math.max(-1320, -(260 + comboCount * 145));
        cheerHold = 0.56;
        spawnStars(4 + Math.min(3, comboCount), bounceY);

        if (bubble.hidden) {
          clearTimeout(startTalkTimer);
          clearInterval(typeTimer);
          bubble.hidden = false;
          if (customOpts.onBubbleOpen) customOpts.onBubbleOpen(bubble);
          speechEl.textContent = '';
          speechEl.classList.add('typing');
          const chars = [...speech];
          let idx = 0;
          // 举手打招呼结束瞬间开始逐字吐字，嘴巴同步开合说话！
          startTalkTimer = setTimeout(() => {
            if (bubble.hidden) return;
            talkingLeft = chars.length * 0.055 + 0.25;
            typeTimer = setInterval(() => {
              if (bubble.hidden) { clearInterval(typeTimer); talkingLeft = 0; return; }
              idx += 1;
              speechEl.textContent = chars.slice(0, idx).join('');
              if (idx >= chars.length) {
                clearInterval(typeTimer);
                speechEl.classList.remove('typing');
                talkingLeft = 0.15;
              }
            }, 52);
          }, 540);
        } else {
          talkingLeft = Math.max(talkingLeft, 1.4);
        }
      };

      const startT = performance.now();
      let lastT = startT;
      const tick = (now) => {
        if (!btn.isConnected) return;
        const dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        const t = (now - startT) / 1000;

        cheerHold = Math.max(0, cheerHold - dt);
        talkingLeft = Math.max(0, talkingLeft - dt);
        if (bounceY < 0 || bounceVel < 0) {
          bounceVel += 1450 * dt;
          bounceY += bounceVel * dt;
          if (bounceY < -440) {
            bounceY = -440;
            if (bounceVel < 0) bounceVel *= 0.2;
          }
          if (bounceY > 0) {
            bounceY = 0;
            bounceVel = 0;
            if (performance.now() - lastTapAt > 520) comboCount = 0;
          }
        }
        cv.style.transform = bounceY < -0.5 ? `translateY(${bounceY.toFixed(1)}px)` : '';

        for (let i = starParticles.length - 1; i >= 0; i -= 1) {
          const p = starParticles[i];
          p.life += dt;
          if (p.life >= p.maxLife) {
            p.el.remove();
            starParticles.splice(i, 1);
            continue;
          }
          const progress = p.life / p.maxLife;
          p.vy += 180 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
          const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
          const sc = 0.45 + Math.sin(progress * Math.PI) * 0.75;
          p.el.style.opacity = alpha.toFixed(2);
          p.el.style.transform = `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) rotate(${p.rot.toFixed(0)}deg) scale(${sc.toFixed(2)})`;
        }
        blinkTimer -= dt;
        if (blinkTimer <= 0 && cheerHold <= 0) { blinkHold = 0.14; blinkTimer = 2.4 + Math.random() * 2.8; }
        blinkHold = Math.max(0, blinkHold - dt);

        const isTalking = cheerHold <= 0 && talkingLeft > 0;
        const set = mascotSprites[kind];
        const img = cheerHold > 0 ? set.happy : blinkHold > 0 ? set.blink : set.idle;
        ctx.clearRect(0, 0, cv.width, cv.height);
        if (img && img.complete && img.naturalWidth > 0) {
          const breath = Math.sin(t * 2.9 + (kind === 'dada' ? 1.3 : 0));
          const talkNod = isTalking ? Math.abs(Math.sin(t * 5.2)) * 0.018 : 0;
          const sway = Math.sin(t * 1.5) * 0.03 + (cheerHold > 0 ? Math.sin(t * 12) * 0.06 : isTalking ? Math.sin(t * 4.2) * 0.022 : 0);
          const airSquash = bounceY < -2 ? 0.07 : 0;
          const sx = 1 - breath * 0.022 - airSquash * 0.7 - talkNod * 0.5;
          const sy = 1 + breath * 0.028 + airSquash + talkNod;
          const drawH = 118;
          const drawW = drawH * (img.naturalWidth / img.naturalHeight);
          ctx.save();
          ctx.translate(cv.width * 0.5, cv.height * 0.94);
          ctx.rotate(sway);
          ctx.scale(sx, sy);
          ctx.drawImage(img, -drawW / 2, -drawH, drawW, drawH);

          // 逐字吐字阶段：直接在笑脸原位置，用原生微笑张嘴贴片做柔和上下张合说话（绝不往下跳、绝不重画怪嘴）
          if (isTalking && set.happy && set.happy.complete && set.happy.naturalWidth > 0) {
            const wave = Math.sin(t * 7.4) * 0.5 + 0.5; // 舒缓自然的说话张合频率
            const open = Math.pow(wave, 1.25);
            if (open > 0.14) {
              const mx = (MOUTH.u - 0.5) * drawW;
              const coverY = -(1 - MOUTH.coverV) * drawH;
              const topY = -(1 - MOUTH.topV) * drawH;
              // 仅在张口帧用原脸肤色柔和盖住静态闭嘴弧线（闭口节拍自动露出原本的闭合笑嘴）
              ctx.fillStyle = MOUTH.skin;
              ctx.beginPath();
              ctx.ellipse(mx, coverY, drawW * MOUTH.coverRx, drawH * MOUTH.coverRy, 0, 0, Math.PI * 2);
              ctx.fill();
              // 按笑脸原尺寸与原位置绘制手绘微笑嘴，仅上下平滑张合（scaleY: 0.28 → 1.0）
              const s = MOUTH.src;
              const dw = (s.w / set.happy.naturalWidth) * drawW;
              const dhFull = (s.h / set.happy.naturalHeight) * drawH;
              const dh = dhFull * (0.28 + 0.72 * open);
              ctx.drawImage(set.happy, s.x, s.y, s.w, s.h, mx - dw / 2, topY, dw, dh);
            }
          }

          // 举手打招呼瞬间冒出两颗闪耀小星星
          if (cheerHold > 0) {
            ctx.fillStyle = '#F6CA56';
            const sp = Math.sin(t * 10) * 3;
            ctx.font = 'bold 18px sans-serif';
            ctx.fillText('✦', drawW * 0.34, -drawH * 0.78 + sp);
            ctx.font = 'bold 13px sans-serif';
            ctx.fillText('✦', -drawW * 0.44, -drawH * 0.62 - sp);
          }
          ctx.restore();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const enhanceMapDOM = () => {
      const t2Root = phone.querySelector('#t2-root, .t2-root');
      if (!t2Root) return;
      if (t2Root.dataset.controls !== 'arc') {
        const arcBtn = document.querySelector('[data-t2-controls="arc"]');
        if (arcBtn) { try { arcBtn.click(); } catch {} }
      }
      const t2Menu = t2Root.querySelector('.t2-menu');
      if (t2Menu && !t2Menu.querySelector('[data-rc-map-qr]')) {
        const filterBtn = t2Menu.querySelector('.t2-open-filter');
        const qrItem = document.createElement('button');
        qrItem.type = 'button'; qrItem.className = 't2-menu-item'; qrItem.setAttribute('data-rc-map-qr', '1');
        qrItem.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px">${IC.qr} 现场扫码认证</span><small style="opacity:.68">10 秒通过 ▸</small>`;
        qrItem.onclick = () => { t2Menu.hidden = true; openOnsiteScanFlow(); };
        if (filterBtn) filterBtn.after(qrItem); else t2Menu.prepend(qrItem);
      }

      // 地图页左下：活体 2D 网格乐乐直接出现，支持 AI 自由对话 + 附近好局推荐 + 一键发布！
      mountLivingMascot(
        t2Root, 'lele', 'pos-map-lele', 'from-left',
        '嗨～想聊两句还是找附近好局？直接告诉我，我帮你挑活动或者约搭子！',
        ['附近有啥好玩的？', '找咖啡/桌游好店', '有点累陪我聊聊'],
        `<button type="button" class="rc-btn primary sm" data-rc-mb="pub">帮我发帖约人</button>
         <button type="button" class="rc-btn soft sm" data-rc-mb="more">${IC.spark} 换一批推荐</button>`,
        (b, helpers) => {
          b.querySelector('[data-rc-mb="pub"]').onclick = () => { b.hidden = true; openPublishLauncher(); };
          b.querySelector('[data-rc-mb="more"]').onclick = () => { helpers?.ask('换一批附近好局推荐'); };
        }
      );

      // 广场页右下：活体 2D 网格哒哒驻守（专注活动推荐与日常对话；智能嘴替已移入消息聊天会话页！）
      mountLivingMascot(
        square, 'dada', 'pos-sq-dada', 'from-right',
        '我是哒哒～想随便聊聊天，还是告诉我周末想玩啥，我直接给你挑靠谱活动？',
        ['社恐适合去什么局？', '推荐个咖啡/桌游局', '赶ddl有点累聊聊'],
        `<button type="button" class="rc-btn primary sm" data-rc-mb="pub">AI 帮发帖（约伴/活动/许愿）</button>
         <button type="button" class="rc-btn soft sm" data-rc-mb="hot">${IC.star} 看看今日热局</button>`,
        (b) => {
          b.querySelector('[data-rc-mb="pub"]').onclick = () => { b.hidden = true; openPublishLauncher(); };
          b.querySelector('[data-rc-mb="hot"]').onclick = () => { b.hidden = true; switchToSquare('activities', 'club'); };
        }
      );

      // 地图店铺房子：挂载至世界坐标投影回调，彻底钉死在虚拟地图草地位置（平移缩放跟随地形，绝不跟屏幕飘！）
      let shopLayer = t2Root.querySelector('.rc-real-shops');
      const shops = state.items.filter((x) => x.kind === 'good_place');
      if (!shopLayer) {
        shopLayer = document.createElement('div'); shopLayer.className = 'rc-real-shops is-forest';
        shopLayer.innerHTML = shops.map((s) => `
          <button type="button" class="rc-shop-pin" data-rc-shop="${esc(s.id)}" title="按真实坐标映射附近 10 公里以内合作店铺">
            <span class="rc-house-art">${IC.forestCottage}</span>
            <span class="rc-house-tag"><span>${esc(s.mapLabel)}</span><small>${s.teams.length} 团</small></span>
            <span class="rc-ground-dot"></span>
          </button>`).join('');
        shopLayer.addEventListener('click', (e) => { const btn = e.target.closest('[data-rc-shop]'); if (btn) openDetail(btn.dataset.rcShop); });
        t2Root.append(shopLayer);
      }

      const pinNodes = shops.map((s) => ({ shop: s, el: shopLayer.querySelector(`[data-rc-shop="${s.id}"]`) })).filter((x) => x.el);
      window._rcSyncWorldPins = (project) => {
        let isReal = false;
        pinNodes.forEach(({ shop, el }) => {
          const p = project(shop.worldPos.x, shop.worldPos.y);
          if (!p) { el.style.display = 'none'; return; }
          isReal = !!p.real;
          const out = p.x < -60 || p.x > p.W + 60 || p.y < 86 || p.y > p.H - 72;
          el.style.display = out ? 'none' : 'flex';
          if (!out) {
            const sc = Math.max(0.76, Math.min(1.06, p.k * 1.05));
            el.style.transform = `translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,0) translate(-50%,-100%) scale(${sc.toFixed(3)})`;
          }
        });
        shopLayer.classList.toggle('is-real', isReal);
        shopLayer.classList.toggle('is-forest', !isReal);
      };
    };

    /* =====================================================================
     * 7. 广场 Tab：全部 / 校园社团 / 周边好去处 + 完整默契盲盒闭环
     * ===================================================================== */
    const sqTabs = square.querySelector('.main-tabs');
    const sqSearch = square.querySelector('.page-search');
    const oldFilters = square.querySelector('#square-filters');
    const oldActs = square.querySelector('#square-activities');
    const oldPosts = square.querySelector('#square-posts');

    if (sqSearch && !sqSearch.querySelector('[data-rc-sq-filter-btn]')) {
      sqSearch.querySelectorAll('button').forEach((b) => { b.style.display = 'none'; });
      const fBtn = document.createElement('button');
      fBtn.type = 'button'; fBtn.setAttribute('data-rc-sq-filter-btn', '1'); fBtn.setAttribute('aria-label', '展开高级筛选');
      fBtn.style.cssText = 'border:0;background:transparent;color:var(--primary);display:inline-flex;align-items:center;gap:3px;padding:4px 6px;border-radius:999px;cursor:pointer;font:600 11px yuan,sans-serif;white-space:nowrap';
      fBtn.innerHTML = `${IC.filter}<span>筛选</span>`;
      fBtn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); state.filterPanelOpen = !state.filterPanelOpen; refreshSquare(); };
      sqSearch.append(fBtn);
    }

    const rcSquareHost = document.createElement('div');
    rcSquareHost.id = 'rc-square-host';
    if (oldFilters) oldFilters.before(rcSquareHost); else square.append(rcSquareHost);
    if (oldFilters) oldFilters.hidden = true;
    if (oldActs) oldActs.hidden = true;
    if (oldPosts) oldPosts.hidden = true;

    const rebuildSquareTabs = () => {
      if (!sqTabs) return;
      sqTabs.innerHTML = `
        <button type="button" class="${state.squareTab === 'activities' ? 'on' : ''}" data-rc-sqtab="activities" role="tab" aria-selected="${state.squareTab === 'activities'}">活动</button>
        <button type="button" class="${state.squareTab === 'wishes' ? 'on' : ''}" data-rc-sqtab="wishes" role="tab" aria-selected="${state.squareTab === 'wishes'}">许愿池</button>
        <button type="button" class="${state.squareTab === 'posts' ? 'on' : ''}" data-rc-sqtab="posts" role="tab" aria-selected="${state.squareTab === 'posts'}">动态</button>`;
      sqTabs.querySelectorAll('[data-rc-sqtab]').forEach((b) => {
        b.onclick = () => { state.squareTab = b.dataset.rcSqtab; state.filterPanelOpen = false; rebuildSquareTabs(); refreshSquare(); };
      });
    };

    const switchToSquare = (tab = 'activities', scope = null) => {
      const sqNavBtn = document.querySelector('.bottom-nav button[data-tab="广场"]');
      if (sqNavBtn) sqNavBtn.click();
      state.squareTab = tab;
      if (scope) {
        state.activityScope = scope;
        state.minorChip = scope === 'good_place' ? 'gp-all' : scope === 'club' ? 'club-all' : 'recommend';
      }
      rebuildSquareTabs();
      refreshSquare();
    };

    const refreshSquare = () => {
      const sqFilterBtn = sqSearch?.querySelector('[data-rc-sq-filter-btn]');
      // 筛选按钮按频道自适应：「校园新报」隐藏复杂筛选，保留纯关键词搜索
      const hideFilterBtn = state.squareTab !== 'activities' || state.activityScope === 'club';
      if (sqFilterBtn) sqFilterBtn.style.display = hideFilterBtn ? 'none' : 'inline-flex';
      if (hideFilterBtn) state.filterPanelOpen = false;
      if (sqSearch) sqSearch.style.borderRadius = state.filterPanelOpen ? '19px 19px 0 0' : '';

      if (state.squareTab === 'activities') {
        const quizDone = state.quizStep >= state.quizQuestions.length;
        const curQ = state.quizQuestions[Math.min(state.quizStep, state.quizQuestions.length - 1)];

        const dailyHtml = state.dailyCollapsed
          ? `<div class="rc-daily-mini"><span>✦ 今日默契盲盒 · 找找你的同频搭子</span><button type="button" data-rc-daily-expand>展开</button></div>`
          : quizDone
            ? `<div class="rc-daily-card">
                <div class="rc-daily-head">
                  <span class="rc-daily-tag">${IC.spark} 默契匹配完成 · 找到 ${state.highMatchPeers.length} 位 ≥90% 拍档</span>
                  <div class="rc-daily-tools"><button type="button" data-rc-daily-fold>收起</button></div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:4px">
                  <div class="rc-av-stack">${state.highMatchPeers.slice(0, 4).map((p, idx) => avHtml(p.avatar, 30, idx === 0)).join('')}</div>
                  <button type="button" class="rc-btn primary sm" data-rc-open-match>看全部拍档与打卡任务 ›</button>
                </div>
              </div>`
            : `<div class="rc-daily-card">
                <div class="rc-daily-head">
                  <span class="rc-daily-tag">${IC.spark} 今日默契盲盒（${state.quizStep + 1}/${state.quizQuestions.length}）</span>
                  <div class="rc-daily-tools">
                    <button type="button" data-rc-open-match>看匹配结果</button>
                    <button type="button" data-rc-daily-fold>收起</button>
                  </div>
                </div>
                <p class="rc-daily-q">${esc(curQ.q)}</p>
                <div class="rc-daily-opts">
                  ${curQ.opts.map((opt, idx) => `
                    <button type="button" class="rc-daily-opt" data-rc-quiz-pick="${idx}">
                      ${esc(opt)}
                      <small>${state.quizStep === 2 ? '选完揭晓 ≥90% 拍档' : '点击进入下一题'}</small>
                    </button>`).join('')}
                </div>
              </div>`;

        // 筛选面板按当前频道自适应：「周边好去处」展示距离+业态+拼团状态；「全部」保留完整活动筛选
        const fusedPanelHtml = state.activityScope === 'good_place' ? `
          <div class="rc-fused-panel" ${state.filterPanelOpen ? '' : 'hidden'}>
            <div class="rc-fp-sec"><b>距离范围</b><div class="rc-fp-chips">${[['any', '不限'], ['1', '1 km 内'], ['3', '3 公里内'], ['5', '5 km 内'], ['10', '10 km 内']].map(([k, l]) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="distance" data-rc-fp-v="${k}" aria-pressed="${state.advFilter.distance === k}">${l}</button>`).join('')}</div></div>
            <div class="rc-fp-sec"><b>好店业态</b><div class="rc-fp-chips">${['', '桌游推理', '咖啡自习', '运动场馆', '美食探店', '手作·体验'].map((c) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="category" data-rc-fp-v="${c}" aria-pressed="${state.advFilter.category === c}">${c || '全部业态'}</button>`).join('')}</div></div>
            <div class="rc-fp-sec"><b>拼团状态</b><div class="rc-fp-chips">${[['any', '全部门店'], ['has_team', '仅看有进行中拼团']].map(([k, l]) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="fee" data-rc-fp-v="${k}" aria-pressed="${state.advFilter.fee === k}">${l}</button>`).join('')}</div></div>
            <div class="rc-actions"><button type="button" class="rc-btn soft sm" data-rc-fp-reset>重置</button><button type="button" class="rc-btn primary sm" data-rc-fp-apply>完成筛选</button></div>
          </div>` : `
          <div class="rc-fused-panel" ${state.filterPanelOpen ? '' : 'hidden'}>
            <div class="rc-fp-sec"><b>距离</b><div class="rc-fp-chips">${[['any', '不限'], ['1', '1 km'], ['3', '3 km'], ['5', '5 km'], ['10', '10 km']].map(([k, l]) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="distance" data-rc-fp-v="${k}" aria-pressed="${state.advFilter.distance === k}">${l}</button>`).join('')}</div></div>
            <div class="rc-fp-sec"><b>活动分类</b><div class="rc-fp-chips">${['', '演出·音乐', '市集·节庆', '户外', '桌游推理', '咖啡自习', '运动', '讲座·分享'].map((c) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="category" data-rc-fp-v="${c}" aria-pressed="${state.advFilter.category === c}">${c || '不限'}</button>`).join('')}</div></div>
            <div class="rc-fp-sec"><b>收费情况</b><div class="rc-fp-chips">${[['any', '不限'], ['free', '免费'], ['aa', 'AA 制'], ['custom', '自费']].map(([k, l]) => `<button type="button" class="rc-fp-chip" data-rc-fp-k="fee" data-rc-fp-v="${k}" aria-pressed="${state.advFilter.fee === k}">${l}</button>`).join('')}</div></div>
            <div class="rc-actions"><button type="button" class="rc-btn soft sm" data-rc-fp-reset>重置</button><button type="button" class="rc-btn primary sm" data-rc-fp-apply>完成筛选</button></div>
          </div>`;

        // 「校园新报」聚合全校活动/培训/讲座/公告，彻底取消子标签行！
        const minorList = state.activityScope === 'good_place'
          ? [['gp-all', '全部好店'], ['gp-board', '桌游推理'], ['gp-cafe', '咖啡自习'], ['gp-near', '3 公里内']]
          : state.activityScope === 'club'
            ? []
            : [['recommend', '推荐'], ['today', '今天'], ['tomorrow', '明天'], ['weekend', '周末'], ['nearby', '附近']];

        const visibleItems = state.items.filter((it) => {
          if (state.activityScope === 'club' && it.kind !== 'club') return false;
          if (state.activityScope === 'good_place' && it.kind !== 'good_place') return false;
          if (state.activityScope !== 'club') {
            if (state.advFilter.distance !== 'any' && parseFloat(it.distance) > Number(state.advFilter.distance)) return false;
            if (state.advFilter.category && it.category !== state.advFilter.category) return false;
            if (state.activityScope === 'good_place') {
              if (state.advFilter.fee === 'has_team' && !(it.teams && it.teams.length > 0)) return false;
            } else if (state.advFilter.fee !== 'any' && it.feeTag !== state.advFilter.fee) return false;
          }
          if (state.activityScope === 'good_place') {
            if (state.minorChip === 'gp-board' && it.gpTag !== 'gp-board') return false;
            if (state.minorChip === 'gp-cafe' && it.gpTag !== 'gp-cafe') return false;
            if (state.minorChip === 'gp-near' && parseFloat(it.distance) > 3.0) return false;
          } else if (state.activityScope === 'all' && ['today', 'tomorrow', 'weekend'].includes(state.minorChip)) {
            if (it.dayTag !== state.minorChip) return false;
          }
          return true;
        });

        const gridHtml = visibleItems.length ? `<div class="rc-act-grid">${visibleItems.map((it) => {
          const isEvent = it.kind === 'event';
          const isGP = it.kind === 'good_place';
          // 严格权限：只有「已报名参与 && 活动已结束 && 尚未点亮」的用户才看到点亮按钮！
          const showCardLit = Boolean(it.ended && it.joined && !state.trailLit);
          const cornerCount = isEvent ? `${it.confirmed}/${it.capacity} 人` : isGP ? `${it.teams.length} 个拼团` : `${it.teams.length} 支小队`;
          return `
            <article class="rc-act-card" data-rc-open-detail="${esc(it.id)}">
              <div class="rc-act-visual">
                <img src="${it.cover}" alt=""/>
                <div class="rc-act-topmeta">
                  <span class="rc-act-chip">${esc(it.shortTime)} · ${esc(it.distance)}</span>
                  ${showCardLit ? `<button type="button" class="rc-act-litdot" data-rc-card-lit="${esc(it.id)}"><i></i>点亮</button>` : ''}
                </div>
                <span class="rc-act-cnt">${cornerCount}</span>
              </div>
              <div class="rc-act-info">
                <h4>${esc(it.title)}</h4>
                <div class="rc-act-org">${avHtml(it.avatar, 18)}<span>${esc(it.org)}</span></div>
                <p class="rc-act-desc">${esc(isGP ? it.priceHint : it.summary)}</p>
              </div>
            </article>`;
        }).join('')}</div>` : `<div style="text-align:center;padding:28px 12px;opacity:.65;font-size:12px">当前筛选条件下暂无内容，切换其他标签看看吧</div>`;

        rcSquareHost.innerHTML = `
          ${fusedPanelHtml}
          <div class="rc-sq-scope">
            <button type="button" class="rc-pill" data-rc-scope="all" aria-pressed="${state.activityScope === 'all'}">全部</button>
            <button type="button" class="rc-pill" data-rc-scope="club" aria-pressed="${state.activityScope === 'club'}">校园新报</button>
            <button type="button" class="rc-pill" data-rc-scope="good_place" aria-pressed="${state.activityScope === 'good_place'}">周边好去处</button>
          </div>
          ${minorList.length ? `<div class="rc-minor-row">
            ${minorList.map(([id, label]) => `<button type="button" class="rc-minor-chip" data-rc-minor="${id}" aria-pressed="${state.minorChip === id}">${label}</button>`).join('')}
          </div>` : ''}
          ${dailyHtml}
          ${gridHtml}`;

        rcSquareHost.querySelectorAll('[data-rc-fp-k]').forEach((b) => { b.onclick = () => { state.advFilter[b.dataset.rcFpK] = b.dataset.rcFpV; refreshSquare(); }; });
        const fpReset = rcSquareHost.querySelector('[data-rc-fp-reset]');
        if (fpReset) fpReset.onclick = () => { state.advFilter = { distance: 'any', category: '', fee: 'any' }; refreshSquare(); };
        const fpApply = rcSquareHost.querySelector('[data-rc-fp-apply]');
        if (fpApply) fpApply.onclick = () => { state.filterPanelOpen = false; refreshSquare(); };
        rcSquareHost.querySelectorAll('[data-rc-scope]').forEach((b) => {
          b.onclick = () => {
            state.activityScope = b.dataset.rcScope;
            state.advFilter = { distance: 'any', category: '', fee: 'any' };
            state.filterPanelOpen = false;
            state.minorChip = state.activityScope === 'good_place' ? 'gp-all' : 'recommend';
            refreshSquare();
          };
        });
        rcSquareHost.querySelectorAll('[data-rc-minor]').forEach((b) => { b.onclick = () => { state.minorChip = b.dataset.rcMinor; refreshSquare(); }; });
        const fBtn = rcSquareHost.querySelector('[data-rc-daily-fold]');
        if (fBtn) fBtn.onclick = () => { state.dailyCollapsed = true; refreshSquare(); };
        const eBtn = rcSquareHost.querySelector('[data-rc-daily-expand]');
        if (eBtn) eBtn.onclick = () => { state.dailyCollapsed = false; refreshSquare(); };
        rcSquareHost.querySelectorAll('[data-rc-quiz-pick]').forEach((b) => {
          b.onclick = () => {
            state.quizAnswers.push(Number(b.dataset.rcQuizPick));
            state.quizStep += 1;
            refreshSquare();
            if (state.quizStep >= state.quizQuestions.length) openMatchRevealOverlay();
          };
        });
        rcSquareHost.querySelectorAll('[data-rc-open-match]').forEach((b) => { b.onclick = openMatchRevealOverlay; });
        rcSquareHost.querySelectorAll('[data-rc-card-lit]').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); openStarTrailModal(b.dataset.rcCardLit); }; });
        rcSquareHost.querySelectorAll('[data-rc-open-detail]').forEach((c) => { c.onclick = () => openDetail(c.dataset.rcOpenDetail); });
      } else if (state.squareTab === 'wishes') {
        const visibleWishes = state.wishes.filter((w) => {
          if (state.wishModeFilter === 'official') return isWishOfficial(w);
          if (state.wishModeFilter === 'meetup') return !isWishOfficial(w);
          return true;
        });
        rcSquareHost.innerHTML = `
          <div class="rc-wish-head">
            <div><b>${esc(state.userSchool)} · 活动许愿池</b><small>喊官方引进投一票 · 举手约局人齐开群玩</small></div>
            <button type="button" class="rc-btn primary sm" data-rc-new-wish>＋ 许个愿</button>
          </div>
          <div class="rc-sq-scope">
            <button type="button" class="rc-pill" data-rc-wmode="all" aria-pressed="${state.wishModeFilter === 'all'}">全部心愿</button>
            <button type="button" class="rc-pill" data-rc-wmode="official" aria-pressed="${state.wishModeFilter === 'official'}">喊官方安排</button>
            <button type="button" class="rc-pill" data-rc-wmode="meetup" aria-pressed="${state.wishModeFilter === 'meetup'}">举手约局</button>
          </div>
          <div class="rc-feed-list">
            ${visibleWishes.map((w) => {
              const officialMode = isWishOfficial(w);
              const isInitiator = w.author === '小禾';
              const ready = w.votes >= w.target;
              const pct = Math.min(100, Math.round((w.votes / w.target) * 100));
              const st = w.officialStatus || (w.official ? 'negotiating' : 'normal');
              const badgeCls = officialMode
                ? (st === 'landed' ? 'school' : st === 'negotiating' ? 'pending' : 'shop')
                : (w.teams.length > 0 ? 'school' : ready ? 'pending' : 'shop');
              const badgeTxt = officialMode
                ? (st === 'landed' ? '已引进落地' : st === 'negotiating' ? '官方洽谈引进中' : '征集投票中')
                : (w.teams.length > 0 ? `已建群（${w.teams.length} 局）` : ready ? `凑齐 ${w.votes}/${w.target} 人` : `还差 ${Math.max(0, w.target - w.votes)} 人`);
              const leftBtn = officialMode
                ? `<button type="button" class="rc-btn soft sm" data-rc-wish-detail="${esc(w.id)}">看详情 (${(w.comments || []).length})</button>`
                : isInitiator
                  ? `<button type="button" class="rc-btn soft sm" data-rc-wish-detail="${esc(w.id)}">看讨论 (${(w.comments || []).length})</button>`
                  : `<button type="button" class="rc-btn ${w.voted ? 'disabled' : (w.teams.length ? 'soft' : 'primary')} sm" data-rc-vote="${esc(w.id)}">${w.voted ? `已举手（${w.votes}）` : `想一起玩（${w.votes}）`}</button>`;
              const rightBtn = officialMode
                ? (st === 'landed'
                    ? `<button type="button" class="rc-btn primary sm" data-rc-wish-landed="${esc(w.id)}">去看活动</button>`
                    : `<button type="button" class="rc-btn ${w.voted ? 'disabled' : 'primary'} sm" data-rc-vote="${esc(w.id)}">${w.voted ? `已投一票（${w.votes}）` : `投一票（${w.votes}）`}</button>`)
                : isInitiator
                  ? (w.teams.length
                      ? `<button type="button" class="rc-btn primary sm" data-rc-wish-chat="${esc(w.id)}">进入群聊</button>`
                      : `<button type="button" class="rc-btn primary sm" data-rc-lead="${esc(w.id)}">去建群开局</button>`)
                  : (w.teams.length
                      ? `<button type="button" class="rc-btn primary sm" data-rc-wish-chat="${esc(w.id)}">${w.teams[0].joined ? '进入群聊' : '进群开玩'}</button>`
                      : ready
                        ? `<button type="button" class="rc-btn soft sm" data-rc-lead="${esc(w.id)}">我来开一局</button>`
                        : `<button type="button" class="rc-btn soft sm" data-rc-wish-detail="${esc(w.id)}">先聊时间</button>`);
              return `
                <article class="rc-wish-card" data-rc-open-wish="${esc(w.id)}" style="cursor:pointer">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <div style="display:flex;align-items:center;gap:5px;min-width:0">
                      <span class="rc-wish-mode-pill ${officialMode ? 'official' : 'meetup'}">${officialMode ? `${IC.megaphone} 喊官方安排` : `${IC.hand} 举手约局`}</span>
                      <span class="rc-badge ${badgeCls}">${badgeTxt}</span>
                    </div>
                    <span style="font-size:11px;font-weight:700;opacity:.72;white-space:nowrap">${esc(w.author)}${isInitiator ? '（你）' : ''} ›</span>
                  </div>
                  <h4 style="margin:0;font:700 14.5px yuan,sans-serif">${esc(w.title)}</h4>
                  ${w.desc ? `<p class="rc-wish-desc">${esc(w.desc)}</p>` : ''}
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <div class="rc-av-stack">${(w.supporters || [w.author]).slice(0, 4).map((m) => avHtml((state.peers[m] || {}).avatar || art.avSmile, 22)).join('')}</div>
                    <small style="font-size:11px;opacity:.68">${officialMode ? `${w.votes}/${w.target} 票推进排期` : `${w.votes}/${w.target} 人想一起玩`}</small>
                  </div>
                  <div class="rc-actions">${leftBtn}${rightBtn}</div>
                </article>`;
            }).join('')}
          </div>`;
        rcSquareHost.querySelector('[data-rc-new-wish]').onclick = openWishComposer;
        rcSquareHost.querySelectorAll('[data-rc-wmode]').forEach((b) => {
          b.onclick = () => { state.wishModeFilter = b.dataset.rcWmode; refreshSquare(); };
        });
        rcSquareHost.querySelectorAll('[data-rc-open-wish]').forEach((card) => {
          card.onclick = (e) => {
            if (e.target.closest('button')) return;
            openWishDetail(card.dataset.rcOpenWish);
          };
        });
        rcSquareHost.querySelectorAll('[data-rc-wish-detail]').forEach((b) => {
          b.onclick = (e) => { e.stopPropagation(); openWishDetail(b.dataset.rcWishDetail); };
        });
        rcSquareHost.querySelectorAll('[data-rc-wish-landed]').forEach((b) => {
          b.onclick = (e) => { e.stopPropagation(); openDetail('ev-lawn-picnic'); };
        });
        rcSquareHost.querySelectorAll('[data-rc-wish-chat]').forEach((b) => {
          b.onclick = (e) => {
            e.stopPropagation();
            const w = state.wishes.find((x) => x.id === b.dataset.rcWishChat);
            const tm = w?.teams?.[0];
            if (tm && !tm.joined) {
              tm.joined = true;
              tm.count = Math.min(tm.cap, tm.count + 1);
              if (!tm.members) tm.members = [tm.leader];
              if (!tm.members.includes('小禾')) tm.members.push('小禾');
              refreshSquare();
            }
            openChatRoom(`${w.title.slice(0, 10)} · 约局群`, { isGroup: true, memberCount: Math.max(3, tm?.count || 4) });
          };
        });
        rcSquareHost.querySelectorAll('[data-rc-vote]').forEach((b) => {
          b.onclick = (e) => {
            e.stopPropagation();
            const w = state.wishes.find((x) => x.id === b.dataset.rcVote);
            if (!w || w.voted) return;
            w.voted = true; w.votes += 1;
            if (!w.supporters) w.supporters = [];
            if (!w.supporters.includes('小禾')) w.supporters.unshift('小禾');
            refreshSquare();
            toast(isWishOfficial(w)
              ? '已投一票！官方洽谈或落地时会通过消息通知你'
              : (w.votes >= w.target ? '已举手凑齐人数！发起人可去建群开局啦' : '已加入「想一起玩」，建群后会收到活动通知'));
          };
        });
        rcSquareHost.querySelectorAll('[data-rc-lead]').forEach((b) => {
          b.onclick = (e) => {
            e.stopPropagation();
            const w = state.wishes.find((x) => x.id === b.dataset.rcLead);
            if (!w) return;
            openTeamLaunchForm({
              defaultTitle: w.title, defaultLoc: `${state.userSchool}仙林校区东门`,
              subtitle: `来自许愿池（${w.votes} 位同校想玩）· 发布即自动建群并向想玩的人发「活动通知」`,
              onSubmit: ({ time, loc, cap }) => {
                w.teams.unshift({ id: 'wt-' + Date.now(), leader: '小禾', time: `${time} · ${loc}`, count: 1, cap, joined: true, members: ['小禾'] });
                state.activityNotices.unshift({
                  id: 'an-' + Date.now(), kind: 'wish_launch', wishId: w.id,
                  title: `活动通知 · 「小禾」为「${w.title.slice(0, 10)}」建群开局啦`,
                  desc: `${time} · ${loc} · 点击直接进群聊时间`,
                  cta: '进群', unread: true,
                });
                refreshAllViews();
                openWishDetail(w.id);
                toast('建群开局成功！已自动建群并推送「活动通知」');
              },
            });
          };
        });
      } else {
        rcSquareHost.innerHTML = state.dynamics.map((d) => `
          <article class="rc-dyn-card">
            <div class="rc-dyn-author">${avHtml(d.avatar, 32)}<div><b>${esc(d.author)}</b><small>${esc(d.school)}</small></div></div>
            <p class="rc-dyn-body">${esc(d.body)}</p>
            <div class="rc-dyn-photos">${d.photos.map((src) => `<div class="rc-dyn-photo"><img src="${src}" alt=""/></div>`).join('')}</div>
            <button type="button" class="rc-vibe-chip" data-rc-dyn-go="${esc(d.linkedId)}">${IC.spark} <span>${esc(d.vibeTag)} · ${esc(d.linkedTitle)} ›</span></button>
          </article>`).join('');
        rcSquareHost.querySelectorAll('[data-rc-dyn-go]').forEach((b) => { b.onclick = () => openDetail(b.dataset.rcDynGo); });
      }
    };

    /* =====================================================================
     * 8. 消息 Tab & 我的 Tab（2×2 快捷方格融入「校园星图」，零双横条堆叠！）
     * ===================================================================== */
    const msgProgressSlot = document.createElement('div');
    msgProgressSlot.id = 'rc-msg-trail-slot';
    const mgRegion = messages.querySelector('.mg-region');
    if (mgRegion) mgRegion.prepend(msgProgressSlot); else messages.prepend(msgProgressSlot);

    const refreshMessages = () => {
      // 原「报名进展」分类统一更名为「活动通知」（合并承载报名进展 + 许愿池开团通知 + 活动结束点亮星迹）
      const tw = document.createTreeWalker(messages, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = tw.nextNode())) {
        if (node.nodeValue && node.nodeValue.includes('报名进展')) {
          node.nodeValue = node.nodeValue.replace(/报名进展/g, '活动通知');
        }
      }

      const noticeHtml = state.activityNotices.slice(0, 2).map((n) => `
        <div style="margin:6px 0 8px;padding:11px 12px;border-radius:16px;background:color-mix(in srgb,var(--primary) 8%,var(--surface));display:flex;align-items:center;gap:10px;cursor:pointer" data-rc-an="${esc(n.id)}">
          <span style="position:relative;flex:none;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--surface) 92%,transparent);color:var(--primary)">${IC.users}${n.unread ? `<i style="position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:#B95443;border:2px solid var(--surface)"></i>` : ''}</span>
          <div style="flex:1;min-width:0"><b style="display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(n.title)}</b><small style="display:block;font-size:11px;opacity:.72;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(n.desc)}</small></div>
          <span class="rc-btn primary xs">${esc(n.cta)}</span>
        </div>`).join('');

      const trailHtml = !state.trailLit ? `
        <div style="margin:6px 0 10px;padding:11px 12px;border-radius:16px;background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 22%,var(--surface)),color-mix(in srgb,var(--primary) 7%,var(--surface)));display:flex;align-items:center;gap:10px;cursor:pointer" data-rc-msg-lit>
          <span style="position:relative;flex:none;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:color-mix(in srgb,var(--primary) 12%,var(--surface));color:var(--primary)">${IC.spark}<i style="position:absolute;top:-2px;right:-2px;width:8px;height:8px;border-radius:50%;background:#B95443;border:2px solid var(--surface)"></i></span>
          <div style="flex:1;min-width:0"><b style="display:block;font-size:12.5px">活动通知 · 操场草坪民谣夜已结束</b><small style="display:block;font-size:11px;opacity:.72;margin-top:2px">点亮星迹收录进回忆相册，红点双端同步结案</small></div>
          <span class="rc-btn primary xs">去点亮</span>
        </div>` : '';

      msgProgressSlot.innerHTML = noticeHtml + trailHtml;
      msgProgressSlot.querySelectorAll('[data-rc-an]').forEach((row) => {
        row.onclick = () => {
          const n = state.activityNotices.find((x) => x.id === row.dataset.rcAn);
          if (!n) return;
          n.unread = false;
          refreshMessages();
          if (n.wishId) openWishDetail(n.wishId);
        };
      });
      const litRow = msgProgressSlot.querySelector('[data-rc-msg-lit]');
      if (litRow) litRow.onclick = () => openStarTrailModal('club-nju-guitar');
    };

    messages.addEventListener('click', (e) => {
      const conv = e.target.closest('#thread-list .conversation');
      if (!conv) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const tId = conv.dataset.thread;
      const tTitle = conv.querySelector('.thread-title span')?.textContent?.trim() || '同行小队群聊';
      const isGrp = tId === 'group' || /草坪|群|小队/.test(tTitle);
      openChatRoom(tTitle, { isGroup: isGrp, memberCount: isGrp ? 6 : 2 });
    }, true);

    const refreshProfile = () => {
      const grid = profile.querySelector('#sia-me-inject .sia-slots');
      if (!grid) return;

      // 统一替换为真机同款 44px 紧凑无描边双色图标 + 单行标题（去预览室旧描边图标形状）
      grid.querySelectorAll('.sia-slot-card').forEach((card) => {
        const t = card.querySelector('.sia-slot-t');
        if (!t) return;
        const label = t.textContent.trim();
        const oldSvg = card.querySelector('svg');
        if (label === '认证中心' && oldSvg) {
          oldSvg.outerHTML = IC.slotCert;
        } else if (label === '加入我们' && oldSvg) {
          oldSvg.outerHTML = IC.slotJoin;
        } else if ((label === '许愿池' || label === '产品建议') && oldSvg) {
          t.textContent = '产品建议';
          card.dataset.meToast = '产品建议';
          oldSvg.outerHTML = IC.slotSuggest;
        }
      });

      // 把「校园星图」自然融为 44px 2×2 的第 2 格
      let starTile = grid.querySelector('[data-rc-starmap-tile]');
      if (!starTile) {
        starTile = document.createElement('button');
        starTile.type = 'button';
        starTile.className = 'sia-slot-card';
        starTile.setAttribute('data-rc-starmap-tile', '1');
        starTile.onclick = (e) => { e.preventDefault(); e.stopPropagation(); openFullStarMap(); };
        const firstCard = grid.querySelector('.sia-slot-card');
        if (firstCard) firstCard.after(starTile); else grid.append(starTile);
      }
      starTile.innerHTML = `${IC.slotStar}<span class="sia-slot-t">校园星图</span>`;
    };

    const settingsBtn = profile.querySelector('#profile-settings');
    if (settingsBtn) {
      settingsBtn.addEventListener('click', (e) => {
        e.preventDefault(); e.stopImmediatePropagation();
        openOverlay('设置', `
          <div class="rc-team-box"><b style="font-size:12px;opacity:.65">常规与安全</b><div class="rc-team-row"><div><b>账号与安全</b><small>绑定 / 换绑手机号</small></div><span style="opacity:.45">›</span></div><div class="rc-team-row"><div><b>个性化推荐</b><small>已开启 · 隐私与安全</small></div><span style="opacity:.45">›</span></div></div>
          <div class="rc-team-box"><b style="font-size:12px;opacity:.65">管理员入口</b><div class="rc-team-row" data-rc-open-admin-qr style="cursor:pointer;background:linear-gradient(125deg,color-mix(in srgb,var(--accent) 22%,var(--surface)),var(--surface))"><div><b>现场认证出码 & 路演大屏</b><small>60 秒动态二维码 · 6 位短码 · 实时撤销</small></div><span class="rc-btn primary xs">进入</span></div><div class="rc-team-row" data-rc-open-admin-wish style="cursor:pointer"><div><b>许愿池热度榜管理</b><small>标记「官方洽谈引进中」/「已引进落地」</small></div><span class="rc-btn soft xs">管理</span></div><div class="rc-team-row"><div><b>内容与举报审核台</b><small>既有管理员审核入口</small></div><span style="opacity:.45">›</span></div></div>
        `, '', '', (ov) => {
          ov.querySelector('[data-rc-open-admin-qr]').onclick = openAdminOnsiteQR;
          ov.querySelector('[data-rc-open-admin-wish]').onclick = openAdminWishBoard;
        });
      }, true);
    }

    const pubBtn = phone.querySelector('.bottom-nav .publish');
    if (pubBtn) pubBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); openPublishLauncher(); }, true);

    const nav = phone.querySelector('.bottom-nav');
    if (nav) {
      nav.addEventListener('click', () => {
        closeSheet(); closeOverlay();
        setTimeout(() => { enhanceMapDOM(); refreshMessages(); refreshProfile(); updateClipBanner(); }, 40);
      }, true);
    }

    const refreshAllViews = () => {
      rebuildSquareTabs(); refreshSquare(); refreshMessages(); refreshProfile(); enhanceMapDOM(); updateClipBanner();
    };
    refreshAllViews();
    setTimeout(refreshAllViews, 450);
    setTimeout(refreshAllViews, 1100);

    window.roadshowColdstartPreview = {
      switchToSquare, openPublishLauncher, openActivityPublishForm, openGoodPlacePublishForm,
      openOnsiteScanFlow, openAdminOnsiteQR, openDetail, openWishDetail, openWishComposer, openPeerProfile,
      openChatRoom, openStarTrailModal, openGuideShell, openFullStarMap, openMatchRevealOverlay,
      openMapMascot: () => {
        window.switchPage?.('map');
        setTimeout(() => {
          const btn = phone.querySelector('.rc-live-mascot.pos-map-lele');
          const bubble = btn?.parentElement?.querySelector('.rc-mascot-bubble.from-left');
          if (bubble && bubble.hidden && btn) btn.click();
        }, 60);
      },
      openGroupChatWingman: () => {
        window.switchPage?.('messages');
        openChatRoom('周末一起去草坪 · 活动群', { isGroup: true, memberCount: 6 });
        setTimeout(() => {
          const btn = phone.querySelector('.rc-live-mascot.pos-chat-dada');
          const bubble = btn?.parentElement?.querySelector('.rc-mascot-bubble.from-chat-left');
          if (bubble && bubble.hidden && btn) btn.click();
        }, 120);
      },
      setMerchant: (v) => { state.isMerchant = !!v; },
    };

    // 绑定左侧作品集导览快捷按钮
    document.querySelectorAll('.guide [data-tour]').forEach((btn) => {
      btn.onclick = () => {
        closeSheet();
        closeOverlay();
        document.querySelectorAll('.rc-mascot-bubble').forEach((b) => { b.hidden = true; });
        const t = btn.dataset.tour;
        if (t === 'lele') {
          window.campus?.reset?.();
          window.roadshowColdstartPreview?.openMapMascot?.();
        } else if (t === 'fly') {
          window.switchPage?.('map');
          window.campus?.zoomWorldOverview?.();
        } else if (t === 'wish') {
          switchToSquare('wishes');
          setTimeout(() => {
            const btnSq = phone.querySelector('.rc-live-mascot.pos-sq-dada');
            const bubble = btnSq?.parentElement?.querySelector('.rc-mascot-bubble.from-right');
            if (bubble && bubble.hidden && btnSq) btnSq.click();
          }, 90);
        } else if (t === 'chat') {
          window.roadshowColdstartPreview?.openGroupChatWingman?.();
        } else if (t === 'star') {
          window.switchPage?.('profile');
          openFullStarMap();
        } else if (t === 'reset') {
          window.switchPage?.('map');
          window.campus?.reset?.();
        }
      };
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 60), { once: true });
  else setTimeout(boot, 60);
  window.addEventListener('load', () => setTimeout(boot, 120));
})();
