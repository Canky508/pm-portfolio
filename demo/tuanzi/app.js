(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const all = (s, r = document) => Array.from(r.querySelectorAll(s));

  function buildBackdrop() {
    const NS = 'http://www.w3.org/2000/svg';
    let seed = 7;
    const rng = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    const meadow = $('#meadow-svg');
    if (meadow) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 240; i++) {
        const x = rng() * 1600, y = rng() * 1000, l = 4 + rng() * 9;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x.toFixed(1)} ${y.toFixed(1)} q${(rng() * 4 - 2).toFixed(1)} ${(-l * 0.6).toFixed(1)} ${(rng() * 6 - 3).toFixed(1)} ${(-l).toFixed(1)}`);
        p.setAttribute('stroke', rng() > 0.5 ? '#5ba23e' : '#b8dd72');
        p.setAttribute('stroke-width', '2'); p.setAttribute('fill', 'none'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('opacity', '0.55');
        frag.appendChild(p);
      }
      const cols = ['#fffdf2', '#fffdf2', '#f7cd4d', '#f4a8b8', '#fff', '#9cc8f0', '#f2a46b'];
      for (let i = 0; i < 110; i++) {
        const x = rng() * 1600, y = rng() * 1000, s = 3.5 + rng() * 5.5, c = cols[(rng() * cols.length) | 0];
        const g = document.createElementNS(NS, 'g');
        g.setAttribute('transform', `translate(${x.toFixed(0)} ${y.toFixed(0)})`);
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * Math.PI * 2;
          const cir = document.createElementNS(NS, 'circle');
          cir.setAttribute('cx', (Math.cos(a) * s * 0.8).toFixed(1));
          cir.setAttribute('cy', (Math.sin(a) * s * 0.8).toFixed(1));
          cir.setAttribute('r', (s * 0.62).toFixed(1));
          cir.setAttribute('fill', c);
          g.appendChild(cir);
        }
        const ctr = document.createElementNS(NS, 'circle');
        ctr.setAttribute('r', (s * 0.42).toFixed(1));
        ctr.setAttribute('fill', c === '#f7cd4d' ? '#f2a46b' : '#f7cd4d');
        g.appendChild(ctr);
        frag.appendChild(g);
      }
      meadow.appendChild(frag);
    }

    const fg = $('#fg-svg');
    if (fg) {
      const cols = ['#3f8f3a', '#5ba23e', '#33803a', '#7cbc45'];
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 140; i++) {
        const x = i * 11.4 + rng() * 5, ht = 22 + rng() * 34, w = 4 + rng() * 4.5;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('class', 'b'); p.setAttribute('style', `animation-delay:${(rng() * -5).toFixed(1)}s`);
        p.setAttribute('fill', cols[i % cols.length]);
        p.setAttribute('d', `M${x.toFixed(1)} 74 Q${(x + w * 0.3).toFixed(1)} ${(74 - ht * 0.6).toFixed(1)} ${(x + rng() * 8 - 2).toFixed(1)} ${(74 - ht).toFixed(1)} Q${(x + w).toFixed(1)} ${(74 - ht * 0.5).toFixed(1)} ${(x + w * 1.4).toFixed(1)} 74z`);
        frag.appendChild(p);
      }
      fg.appendChild(frag);
    }

    const bunting = $('#bunting');
    const patterns = [
      'background:#a9d8f5',
      'background:#f9b8c4 repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 8px,transparent 8px 16px),repeating-linear-gradient(0deg,rgba(255,255,255,.55) 0 8px,transparent 8px 16px)',
      'background:#f7cd4d radial-gradient(circle at 50% 40%,#fff6cf 0 8px,transparent 9px)',
      'background:#bfe0a0 repeating-linear-gradient(45deg,rgba(255,255,255,.6) 0 5px,transparent 5px 12px)',
      'background:#f5a86e radial-gradient(circle at 50% 45%,#fff3dc 0 7px,transparent 8px)',
    ];
    function renderBunting() {
      if (!bunting) return;
      const W = Math.max(320, window.innerWidth), n = Math.ceil(W / 60), sag = 24;
      const yFn = (t) => 5 + sag * 4 * t * (1 - t);
      let d = `M0 ${yFn(0)}`;
      for (let i = 1; i <= 36; i++) d += ` L${(W * i) / 36} ${yFn(i / 36)}`;
      let html = `<svg class="str" viewBox="0 0 ${W} 78" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#9a7248" stroke-width="2.2"/></svg>`;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n;
        html += `<div class="flag" style="left:${(t * W - 21).toFixed(1)}px;top:${yFn(t).toFixed(1)}px;--r:${((1 - 2 * t) * 8).toFixed(1)}deg;animation-delay:${(-i * 0.37).toFixed(2)}s;${patterns[i % patterns.length]}"></div>`;
      }
      bunting.innerHTML = html;
      all('.flag', bunting).forEach((el) => {
        el.onclick = (e) => {
          el.classList.remove('flutter'); void el.offsetWidth; el.classList.add('flutter');
          emitBurst(e.clientX, e.clientY, 'confetti', 8);
        };
      });
    }
    renderBunting();
    window.addEventListener('resize', renderBunting);
  }

  const particles = [];
  function emitBurst(x, y, kind = 'petal', count = 10) {
    const cols = kind === 'confetti' ? ['#e5503a', '#f7cd4d', '#8ec5ee', '#f4a8b8', '#8cc152', '#fff'] : ['#f4a8b8', '#fff', '#f7cd4d', '#fff3dc', '#f2a46b'];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, s = 1.5 + Math.random() * (kind === 'confetti' ? 5.5 : 3.2);
      particles.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2,
        g: kind === 'confetti' ? 0.14 : 0.05, kind,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.25,
        life: 0, max: 40 + Math.random() * 24, sz: 4 + Math.random() * 5,
        c: cols[(Math.random() * cols.length) | 0],
      });
    }
  }

  function startFxCanvas() {
    const canvas = $('#fx');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = window.innerWidth, H = window.innerHeight;
    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * d; canvas.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    resize(); window.addEventListener('resize', resize);
    const butterflies = [{ x: W * 0.25, y: 180, t: 0.4, c: '#f4a8b8' }, { x: W * 0.72, y: 240, t: 3.1, c: '#f7cd4d' }];
    function loop() {
      ctx.clearRect(0, 0, W, H);
      if (!document.body.classList.contains('paused')) {
        for (const b of butterflies) {
          b.t += 0.018; b.x = (b.x + Math.cos(b.t) * 0.9 + W) % W; b.y += Math.sin(b.t * 1.9) * 0.55;
          const flap = Math.abs(Math.sin(b.t * 9));
          ctx.save(); ctx.translate(b.x, b.y); ctx.fillStyle = b.c; ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.ellipse(-4 * flap, -2, 6 * flap + 1, 4, -0.4, 0, 6.28); ctx.fill();
          ctx.beginPath(); ctx.ellipse(4 * flap, -2, 6 * flap + 1, 4, 0.4, 0, 6.28); ctx.fill();
          ctx.restore();
        }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]; p.life++;
        if (p.life > p.max) { particles.splice(i, 1); continue; }
        p.vy += p.g; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.globalAlpha = 1 - p.life / p.max; ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.kind === 'petal') { ctx.beginPath(); ctx.ellipse(0, 0, p.sz, p.sz * 0.55, 0, 0, 6.28); ctx.fill(); }
        else ctx.fillRect(-p.sz / 2, -p.sz / 3, p.sz, p.sz * 0.65);
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  const PROFILE = {
    name: '谭倩琪 · Canky',
    school: '南京大学 · 企业管理硕士 · 2028 届',
    email: 'canky@example.com（演示脱敏）',
    trait: '先和真实用户聊透问题，再用原型、内容与数据把想法跑通',
    skills: [
      { label: 'AI 工作流', text: '场景化 Agent 设计、Prompt 工程、本地 RAG 与多模态流程搭建' },
      { label: '数据分析', text: 'SQL 转化路径还原、Excel/Python 分群统计与实验复盘' },
      { label: '产品交付', text: '完整 PRD 编写、高保真交互原型设计与前后端协作落地' },
    ],
  };

  const FACTS = [
    {
      id: 'starfun', name: '哒乐星 · StarFun', role: '项目发起人 · AI 产品负责人', tags: ['AI Agent', '2.5D 原型', '61 名内测'],
      brief: '基于 87 份问卷与 5 平台讨论拆解校园社交痛点，构建「活动先行·不占位」机制与多角色场景智能体，完成 61 名内测迭代。',
      bullets: [
        { label: '机制重构', text: '拆分搭子贴与活动双模型，降低 50.57% 受访者担心的「先聊后约」社交压力。' },
        { label: '智能体落地', text: '设计导览 Grounding、意图路由与群聊嘴替破冰 Agent，衔接发现到成局闭环。' },
      ],
      tailoredBullets: [
        { label: '智能体闭环', text: '围绕校园社交冷启动构建 Copilot + Workflow Agent，将对话意图直接结构化为活动草稿并加入确定性兜底。' },
        { label: '内测验证', text: '主导 2.5D 交互原型与 Spec 驱动协作交付，招募 61 名内测用户完成多轮体验迭代。' },
      ],
    },
    {
      id: 'nuola', name: '挪啦 · 重要短信提醒 App', role: '联合发起人 · 产品运营与商业化', tags: ['86 人回访', 'GEO 获客', 'SQL 复盘'],
      brief: '回访 86 名用户发现 42 人来自 AI 推荐，据此转向 GEO 与场景长尾内容，并用 SQL 还原付费路径重构价格页。',
      bullets: [
        { label: '用户洞察与 GEO', text: '回访 86 位用户捕捉 42 人通过豆包/元宝推荐发现产品，按城市+场景构建内容矩阵。' },
        { label: 'SQL 付费复盘', text: '定位终身套餐以 9.52% 订单贡献 50.81% 金额，输出新版价格页分层重构方案。' },
      ],
      tailoredBullets: [
        { label: 'AI 渠道增长', text: '从 86 人回访中识别 48.8% AI 推荐线索，推动 GEO 长尾词与多平台内容工作流分发。' },
        { label: '商业化洞察', text: '用 SQL 对比自然/受邀用户付费率（10.86% vs 2.07%），用使用深度指标指导运营节奏。' },
      ],
    },
    {
      id: 'yaya', name: '漫芽学英语', role: '产品发起人 · 教研与多模态生产', tags: ['536 条洞察', '本地 RAG', '小程序已上线'],
      brief: '梳理 536 条英语学习痛点，搭建 15,636 块本地 BM25 教研知识库与多模态漫画生产流，微信小程序第一话已上线。',
      bullets: [
        { label: '教研 RAG', text: '构建 10 来源 15,636 检索块本地知识库与人工签核门禁，保障词义与真题出处可追溯。' },
        { label: '多模态上线', text: '打通 35 屏彩图与 29 句配音流水线，推进原生微信小程序第一话正式发布。' },
      ],
      tailoredBullets: [
        { label: 'AIGC 质量门禁', text: '针对教学严谨性建立本地 BM25 RAG + 签核门禁，运行时不直连黑盒大模型保障内容准确率。' },
      ],
    },
    {
      id: 'tea', name: '新会柑普茶消费洞察', role: '项目队长 · 正大杯国赛三等奖', tags: ['602 份问卷', '10,840 条评论', '核心期刊'],
      brief: '整合 602 份问卷、13 场深访与上万条电商评论，用 K-Means 聚类识别三类客群并提出线上获客建议。',
      bullets: [{ label: '定量+定性互证', text: '结合 K-Means、决策树与 10,840 条评论词频分析，定位熟人传播与包装痛点。' }],
      tailoredBullets: [{ label: '实证分析', text: '融合 602 份问卷与万级电商评论完成分群定价研究，以一作在《统计与管理》发表论文。' }],
    },
  ];

  const JOBS = [
    {
      id: 'j1', co: '星跃 AI', role: 'AI 产品运营实习生', city: '杭州', pay: '220/天', sector: 'AI应用',
      score: 92, tag: '值得看', stage: 0,
      why: '强需求「Agent 场景拆解 + 用户访谈转方案 + 数据复盘」，与哒乐星智能体闭环及挪啦 86 人回访高度重合。',
      matches: [
        { need: '设计 AI 智能体核心交互场景与兜底逻辑', exp: '哒乐星 · StarFun', detail: '主导导览 Grounding、意图路由与群聊破冰 Agent 设计，并落地确定性规则兜底。' },
        { need: '通过用户访谈与数据指标推动产品迭代', exp: '挪啦 App', detail: '回访 86 名用户提炼 GEO 获客方向，并用 SQL 还原首购/复购转化漏斗。' },
        { need: '推进多模态 AIGC 内容生产或质量评估', exp: '漫芽学英语', detail: '搭建 15,636 块本地教研 RAG 与人机签核门禁，交付 35 屏上线内容。' },
      ],
      greets: {
        brief: '您好！我是南京大学研一的谭倩琪。看到星跃 AI 在招 AI 产品运营实习生，我发起过校园 AI 社交产品「哒乐星」（落地导览/破冰智能体并完成 61 人内测），也在「挪啦 App」中通过 86 人回访与 SQL 分析推动内容增长与付费页重构，很希望能把 AI 场景化落地的经验带到团队！',
        data: '您好，我是谭倩琪（南大企管硕士在读）。和贵司岗位最契合的三组实证：① 哒乐星 AI：87 份问卷拆解需求，上线场景智能体并完成 61 名内测迭代；② 挪啦 App：86 人回访中发现 42 人源于 AI 推荐，据此调整 GEO 增长，并用 SQL 定位 9.52% 订单贡献 50.81% 金额；③ 漫芽学英语：15,636 块本地教研 RAG 推进首话上线。期待有机会沟通！',
        story: '您好！我一直很关注把大模型能力融进真实痛点的产品。做「哒乐星」时我发现大家不是不想交朋友，而是怕进群冷场，于是设计了破冰智能体；做「挪啦」回访时听到用户说在豆包里搜到我们，让我第一次直观感受到 AI 分发的变化。很希望加入星跃 AI 一起打磨让用户真正用起来的产品！',
      },
    },
    {
      id: 'j2', co: '灵犀互动', role: '用户增长与内容策略实习生', city: '上海', pay: '200/天', sector: '内容增长',
      score: 88, tag: '值得看', stage: 1,
      why: '侧重「内容点击率诊断 + 多平台分发 + 转化漏斗归因」，挪啦多平台矩阵与兴趣卡 CTR 调优可直接对口。',
      matches: [
        { need: '多渠道内容分发与 AI 推荐生态获客（GEO/SEO）', exp: '挪啦 App', detail: '围绕地域+场景构建内容矩阵，在豆包/元宝引用与多平台分发上实现持续获客。' },
        { need: '通过定量归因发现低效渠道并优化转化', exp: '挪啦 App', detail: '对比自然与受邀付费率（10.86% vs 2.07%），及时砍掉低质拉新转向内容获客。' },
      ],
      greets: {
        brief: '您好，我是谭倩琪（南大硕士在读）。做「挪啦 App」增长时我用 SQL 排查出自然用户付费率是邀请流量的 5 倍，并把重心转向城市+场景的内容矩阵与 GEO 获客，很匹配灵犀互动的增长策略岗位，期待交流！',
        data: '您好！我是谭倩琪，过往做过两个可直接复用的增长案例：挪啦 86 人回访+SQL 漏斗分析（自然付费率 10.86%，复购率 33.85%）；漫芽学英语从 536 条学习问题切入完成首话上线。每周可稳定到岗，希望能参加面试！',
        story: '您好！我很享受从用户原话里找增长杠杆的过程——比如从 86 个用户回访里挖出 AI 搜索引用规律，再通过数据验证把资源集中到高留存渠道。很期待有机会加入灵犀互动！',
      },
    },
    {
      id: 'j3', co: '云栖智能', role: 'AI 应用产品经理实习生', city: '北京', pay: '240/天', sector: 'AI应用',
      score: 81, tag: '再看看', stage: 2,
      why: '需要从 0 到 1 写 PRD、画原型并协调研发落地，哒乐星双模型 PRD 与本求职 Agent 均具备全链路实操经验。',
      matches: [
        { need: '独立输出完整 PRD、状态机与数据埋点', exp: '哒乐星 · StarFun', detail: '编写含用户故事、异常流与埋点的完整 PRD，与 5 名队友按 Spec 推进前后端上线。' },
        { need: '理解本地知识库检索与 AI 工程边界', exp: '漫芽学英语', detail: '搭建本地 BM25 检索库与人机签核门禁，平衡生成灵活性与内容准确率。' },
      ],
      greets: {
        brief: '您好！我是谭倩琪，发起并主导过 AI 校园社交「哒乐星」与 AI 学习产品「漫芽学英语」，具备完整 PRD 编写、原型设计与前后端协作交付经验，期待应聘云栖智能 AI 产品实习生！',
        data: '您好，我是南大硕士在读的谭倩琪。过往独立输出过含状态机/异常流的完整 PRD，搭建过 15,636 检索块的本地教研 RAG，并带队完成 61 人内测迭代，希望能进一步聊聊贵司 AI 应用岗位！',
        story: '您好！我喜欢既能坐在用户对面聊需求，又能自己把原型和 AI 工作流跑起来的节奏。做完哒乐星和漫芽后，更想在云栖智能这样深耕 AI 应用的团队里继续打磨产品基本功！',
      },
    },
  ];

  const HUNTS = [
    { id: 'h1', name: '智谱 AI · MaaS 生态与产品组', city: '北京 / 杭州', reason: '契合你在智能体工作流与本地知识库上的落地经验，大厂氛围且校招转正率高', collected: false },
    { id: 'h2', name: 'MiniMax · 多模态产品体验组', city: '上海', reason: '聚焦语音合成与拟人陪伴交互，与「小团子」语音对练与「漫芽」多模态方向高度对口', collected: false },
    { id: 'h3', name: '月之暗面 · 用户增长与社区策略', city: '北京', reason: '重视真实用户反馈与 AI 搜索/内容生态获客，可直接复用「挪啦」GEO 实证方法', collected: false },
  ];

  const TEMPLATES = [
    { id: 'executive', name: '深色双栏' },
    { id: 'banner', name: '顶栏横幅' },
    { id: 'classic', name: '经典通栏' },
    { id: 'minimal', name: '极简灰线' },
    { id: 'card', name: '模块轻卡' },
  ];
  const THEMES = [
    { id: 'navy', name: '藏青鎏金', color: '#13294B' },
    { id: 'royal', name: '宝石亮蓝', color: '#0B4DBB' },
    { id: 'sage', name: '森系墨绿', color: '#1C3D2E' },
    { id: 'charcoal', name: '极简石墨', color: '#1F242B' },
  ];
  const STAGES = ['待投递', '已投递', '邀面·一面', '二面', 'Offer'];
  const CHEERS = [
    '别急，好机会正在慢慢发芽。你的每段经历我都帮你认真记着呢！',
    '被卡住的时候先喝口水～我们先把最亮眼的项目置顶给面试官看。',
    '投出去的每一份认真打磨过的简历，都会在某个时刻被认真读到！',
    '今天只要往前一小步就够啦，剩下的陪练和整理交给团子～',
  ];

  const state = {
    view: 'home', dockId: 'home', filter: 'all', curJobId: 'j1', wtab: 'resume',
    tpl: 'executive', theme: 'navy', tailored: false, greetStyle: 'brief',
    drillStep: 0, drillMessages: [],
  };

  const player = new Audio();
  let currentPlayingTag = '';
  let typeTimer = 0;

  function setSpeakingUI(playing, label = '') {
    const wave = $('#audio-wave'), dog = $('#tuanzi-dog'), btn = $('#btn-bubble-voice');
    wave.hidden = !playing;
    if (playing && label) $('#audio-label').textContent = label;
    dog.classList.toggle('speaking', playing);
    btn.classList.toggle('playing', playing);
    btn.textContent = playing ? '⏹ 停止' : '▶';
  }
  function stopVoice() { player.pause(); player.currentTime = 0; currentPlayingTag = ''; setSpeakingUI(false); }
  function playVoice(file, tag, label, bubbleText) {
    if (currentPlayingTag === tag && !player.paused) { stopVoice(); return; }
    stopVoice();
    if (bubbleText) sayTypewriter(bubbleText);
    currentPlayingTag = tag;
    player.src = `assets/${file}`;
    setSpeakingUI(true, label);
    player.play().catch(() => setSpeakingUI(false));
  }
  player.addEventListener('ended', () => { currentPlayingTag = ''; setSpeakingUI(false); });

  function sayTypewriter(text) {
    clearInterval(typeTimer);
    const el = $('#tuanzi-said');
    let i = 0; el.textContent = '';
    typeTimer = setInterval(() => { i += 2; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(typeTimer); }, 18);
  }

  const DOCK_CLS = { home: 'go-home', factbank: 'go-ledger', ledger: 'go-ledger', resume: 'go-resume', greet: 'go-greet', hunt: 'go-hunt', week: 'go-week', set: 'go-set' };
  const DOCK_SAY = {
    home: '汪！回家啦，今天也慢慢挑岗位。',
    factbank: '小白兔抱着你的个人事实库：把经历和本地文档都收好，写简历才顺手！',
    ledger: '投递跟踪：每打一个钩，都是你往前走的一个脚印。',
    resume: '提篮打开了～左边看岗位要求，右边可以直接切换 5 套模板 × 4 套配色！',
    greet: '小鸡说：先礼貌打个招呼，剩下的交给你的经历。',
    hunt: '橘熊出发找宝藏公司啦，找到会冒小花告诉你。',
    week: '点亮小蜡烛：这周你比自己想的更努力。',
    set: '嘘……小狗睡着了。这里可以切换模型和试听团子音色。',
  };

  function selectDock(dockId) {
    state.dockId = dockId;
    if (dockId === 'home') state.view = 'home';
    else if (dockId === 'factbank') state.view = 'factbank';
    else if (dockId === 'ledger') state.view = 'track';
    else if (dockId === 'resume' || dockId === 'greet') { state.view = 'job'; state.wtab = dockId; }
    else if (dockId === 'hunt') state.view = 'hunt';
    else if (dockId === 'week') state.view = 'week';
    else if (dockId === 'set') state.view = 'settings';

    all('.dk').forEach((b) => {
      const isCur = b.dataset.id === dockId;
      if (isCur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      const ico = $('.ico', b); ico.className = 'ico';
      if (isCur && DOCK_CLS[dockId]) { void ico.offsetWidth; ico.classList.add(DOCK_CLS[dockId]); }
    });
    all('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${state.view}`));
    const titles = {
      home: ['今天的野餐布', '点击餐盘或岗位卡片，直接进工作台定制 A4 简历与招呼语'],
      factbank: ['个人事实库', '浏览器原生目录直读，所有个人资料零上传'],
      track: ['投递跟踪', '点击阶段按钮流转求职进度，上方餐盘同步更新'],
      job: ['一岗一策工作台', '在简历、招呼语和语音模拟对练之间一键切换'],
      hunt: ['企猎 · 宝藏公司雷达', '根据个人画像筛选的高口碑目标团队'],
      week: ['本周野餐小结', '记录本周求职推进，保持自己的节奏'],
      settings: ['设置与声音试听', '查看 BYO API Key 接入与团子克隆音色'],
    };
    $('#center-title').textContent = titles[state.view][0];
    $('#center-sub').textContent = titles[state.view][1];
    if (DOCK_SAY[dockId]) sayTypewriter(DOCK_SAY[dockId]);

    if (state.view === 'home') renderHome();
    if (state.view === 'factbank') renderFactBank();
    if (state.view === 'track') renderTrack();
    if (state.view === 'job') renderWorkspace();
    if (state.view === 'hunt') renderHunt();
    if (state.view === 'week') renderWeek();
  }

  const FOOD_SVGS = {
    sandwich: '<path d="M30 54q0-4 4-4h52q4 0 4 4v4H30z" fill="#efbf72"/><path d="M32 50q6 6 12 0t12 0 12 0 12 0 8 0v4H32z" fill="#8cc152"/><circle cx="46" cy="50" r="6" fill="#e5503a"/><circle cx="72" cy="50" r="6" fill="#e5503a"/><path d="M30 44q0-20 30-20t30 20z" fill="#f4cd86"/>',
    berry: '<path d="M60 28q22 0 22 20q0 14-22 20q-22-6-22-20q0-20 22-20z" fill="#e5503a"/><path d="M52 26q8-6 16 0q-4 6-8 4q-4 2-8-4z" fill="#3f8f3a"/><g fill="#f7cd4d"><circle cx="50" cy="42" r="1.6"/><circle cx="62" cy="38" r="1.6"/><circle cx="70" cy="48" r="1.6"/><circle cx="56" cy="52" r="1.6"/></g>',
    cake: '<path d="M42 52h36l-4 14q0 2-3 2H49q-3 0-3-2z" fill="#e5503a"/><path d="M38 52q-2-10 8-12q0-10 14-10t14 10q10 2 8 12z" fill="#fff3dc"/><path d="M44 48q16 6 32 0" stroke="#f4a8b8" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="60" cy="24" r="5" fill="#d9452f"/>',
    cookie: '<circle cx="60" cy="46" r="25" fill="#e2a860"/><circle cx="60" cy="46" r="20" fill="#ebb877"/><g fill="#6b4126"><circle cx="50" cy="40" r="3"/><circle cx="68" cy="38" r="3"/><circle cx="60" cy="50" r="3"/><circle cx="48" cy="52" r="2.5"/></g><path d="M80 30l2 4 4 1-3 3 .6 4-4-2-3.6 2 .8-4-3-3 4-1z" fill="#f7cd4d"/>',
  };

  function renderHome() {
    const todo = JOBS.filter((j) => j.stage === 0).length;
    const sent = JOBS.filter((j) => j.stage === 1).length;
    const iv = JOBS.filter((j) => j.stage >= 2).length;
    const huntN = HUNTS.length;
    $('#plates-row').innerHTML = [
      ['sandwich', todo, '待投递'],
      ['berry', sent, '已投递'],
      ['cake', iv, '邀面中'],
      ['cookie', huntN, '宝藏公司'],
    ].map(([food, n, lbl]) => `
      <button type="button" class="plate" data-plate="${food}">
        <svg viewBox="0 0 120 90" aria-hidden="true"><g filter="url(#gouache)"><ellipse cx="60" cy="58" rx="56" ry="32" fill="#e9dcc0"/><ellipse cx="60" cy="54" rx="56" ry="32" fill="#fff"/><ellipse cx="60" cy="54" rx="42" ry="22" fill="#fdf2dd"/>${FOOD_SVGS[food]}</g></svg>
        <span class="tag"><b>${n}</b><span>${lbl}</span></span>
      </button>`).join('');

    all('.plate').forEach((p) => {
      p.onclick = (e) => {
        p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop');
        emitBurst(e.clientX, e.clientY, 'petal', 8);
        if (p.dataset.plate === 'cookie') selectDock('hunt');
      };
    });

    const list = JOBS.filter((j) => (state.filter === 'high' ? j.score >= 85 : state.filter === 'ai' ? j.sector === 'AI应用' : true));
    $('#job-list').innerHTML = list.map((j) => `
      <article class="job ${j.stage >= 1 ? 'sent' : ''}">
        <div class="leaf ${j.score < 85 ? 'mid' : ''}">${j.score}%<small>匹配</small></div>
        <div>
          <h3>${j.co}<span>${j.role}</span><em class="s${j.stage}">${STAGES[j.stage]}</em></h3>
          <div class="meta"><i>${j.city}</i><i>${j.pay}</i><i>${j.sector}</i></div>
          <p class="why"><b>团子推荐：</b>${j.why}</p>
          <div class="acts">
            <button type="button" class="btn main" data-open-job="${j.id}">定制 A4 简历 →</button>
            <button type="button" class="btn" data-open-drill="${j.id}">📞 模拟语音对练</button>
          </div>
        </div>
        <div class="stamp">已投</div>
      </article>`).join('');

    all('[data-open-job]').forEach((b) => { b.onclick = () => { state.curJobId = b.dataset.openJob; selectDock('resume'); }; });
    all('[data-open-drill]').forEach((b) => {
      b.onclick = () => {
        state.curJobId = b.dataset.openDrill;
        state.view = 'job'; state.wtab = 'iv'; state.dockId = 'resume';
        selectDock('resume');
        state.wtab = 'iv'; renderWorkspace();
      };
    });
  }

  function renderFactBank() {
    $('#fact-grid').innerHTML = FACTS.map((f) => `
      <article class="fact-card">
        <h3>${f.name}</h3>
        <div class="fact-role">${f.role}</div>
        <p class="fact-brief">${f.brief}</p>
        <div class="fact-tags">${f.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      </article>`).join('');
  }

  function renderA4() {
    const job = JOBS.find((j) => j.id === state.curJobId) || JOBS[0];
    const sheet = $('#a4-sheet');
    sheet.className = `a4-sheet tpl-${state.tpl} theme-${state.theme}`;
    const projHtml = FACTS.slice(0, 3).map((p) => {
      const list = state.tailored && p.tailoredBullets ? p.tailoredBullets : p.bullets;
      return `<div class="a4-proj ${state.tpl === 'card' ? 'a4-card-block' : ''}"><div class="a4-proj-top"><span>${p.name}</span><span>${p.role}</span></div><ul>${list.map((b) => `<li><b>${b.label}</b>　${b.text}</li>`).join('')}</ul></div>`;
    }).join('');
    const skillHtml = PROFILE.skills.map((s) => `<div style="margin-bottom:4px"><b>${s.label}：</b>${s.text}</div>`).join('');
    const mainBody = `<div class="a4-sec-title">核心项目经历 ${state.tailored ? '<span class="a4-tailor-badge">已按 ' + job.co + ' JD 对齐排序</span>' : ''}</div>${projHtml}<div class="a4-sec-title">能力工具栈</div><div class="${state.tpl === 'card' ? 'a4-card-block' : ''}">${skillHtml}</div>`;

    if (state.tpl === 'executive') {
      sheet.innerHTML = `<div class="a4-exec"><div class="a4-exec-side"><h3>${PROFILE.name}</h3><div class="role-sub">求职意向：${job.role}</div><div class="a4-side-sec"><b>教育背景</b>${PROFILE.school}</div><div class="a4-side-sec"><b>联系方式</b>${PROFILE.email}</div><div class="a4-side-sec"><b>个人特质</b>${PROFILE.trait}</div></div><div class="a4-main">${mainBody}</div></div>`;
    } else if (state.tpl === 'banner') {
      sheet.innerHTML = `<div class="a4-banner-head"><div><h3>${PROFILE.name}</h3><small>${PROFILE.school} · 应聘 ${job.co}「${job.role}」</small></div><small>${PROFILE.email}</small></div><div class="a4-main">${mainBody}</div>`;
    } else {
      const headCls = state.tpl === 'minimal' ? 'a4-minimal-head' : 'a4-classic-head';
      sheet.innerHTML = `<div class="${headCls}"><h3>${PROFILE.name}</h3><div style="color:#555;font-size:11.5px">${PROFILE.school} ｜ 应聘：${job.co} · ${job.role} ｜ ${PROFILE.email}</div></div><div class="a4-main">${mainBody}</div>`;
    }
  }

  function renderWorkspace() {
    const job = JOBS.find((j) => j.id === state.curJobId) || JOBS[0];
    $('#ws-job-title').innerHTML = `${job.co} · ${job.role} <span>${job.score}% 匹配 · ${job.tag}</span>`;
    $('#ws-job-switcher').innerHTML = JOBS.map((j) => `<button type="button" class="btn ${j.id === job.id ? 'main' : ''}" style="height:28px;font-size:12px" data-sw-job="${j.id}">${j.co}</button>`).join('');
    all('[data-sw-job]').forEach((b) => { b.onclick = () => { state.curJobId = b.dataset.swJob; renderWorkspace(); }; });

    all('.tab').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.wtab === state.wtab)));
    all('.wtab-pane').forEach((p) => p.classList.toggle('active', p.id === `wtab-${state.wtab}`));

    $('#tpl-chips').innerHTML = TEMPLATES.map((t) => `<button type="button" class="tchip ${state.tpl === t.id ? 'active' : ''}" data-tpl="${t.id}">${t.name}</button>`).join('');
    all('[data-tpl]').forEach((b) => { b.onclick = () => { state.tpl = b.dataset.tpl; renderWorkspace(); }; });

    $('#theme-chips').innerHTML = THEMES.map((th) => `<button type="button" class="tchip ${state.theme === th.id ? 'active' : ''}" data-theme="${th.id}"><span class="swatch" style="background:${th.color}"></span>${th.name}</button>`).join('');
    all('[data-theme]').forEach((b) => { b.onclick = () => { state.theme = b.dataset.theme; renderWorkspace(); }; });

    renderA4();
    $('#match-grid').innerHTML = `<h3 style="margin:0 0 8px;font-size:14.5px">JD 匹配度拆解（${job.co}）</h3>` + job.matches.map((m) => `<div class="match-row"><div><b>JD 要求：</b>${m.need}</div><div style="margin-top:4px"><b>对应经历（${m.exp}）：</b>${m.detail}</div></div>`).join('');
    all('#greet-styles .btn').forEach((g) => g.classList.toggle('main', g.dataset.style === state.greetStyle));
    $('#greet-box').textContent = job.greets[state.greetStyle];
    renderDrill();
  }

  const DRILL_ROUNDS = [
    { choices: [
      { text: '我在做「挪啦 App」时累计回访了 86 名用户，发现其中 42 人是通过豆包、元宝等 AI 推荐找来的，于是推动了 GEO 内容调整。', replyText: '思路很清晰！那能再展开讲讲，你在做挪啦的时候，是怎么从用户回访里发现推荐线索并调整获客方向的吗？', file: 'voice-drill-1.mp3', label: '正在播放小团子第 1 轮追问…' },
      { text: '我在「哒乐星 · StarFun」里先收集了 87 份问卷，把“先聊熟再确定成局”拆成双模型，并用场景智能体帮助群聊破冰。', replyText: '思路很清晰！那能再展开讲讲，你在做挪啦的时候，是怎么从用户回访里发现推荐线索并调整获客方向的吗？', file: 'voice-drill-1.mp3', label: '正在播放小团子第 1 轮追问…' },
    ] },
    { choices: [{ text: '我先记录了每位用户找到产品的关键词，发现“城市+用车场景”的长尾词最容易被大模型引用；同时用 SQL 对比自然与受邀用户付费率（10.86% vs 2.07%），砍掉低质拉新、集中做内容获客。', replyText: '这个数据验证做得很扎实！如果是重来一次，在冷启动资源有限的情况下，你会优先保哪一条增长路径呢？', file: 'voice-drill-2.mp3', label: '正在播放小团子第 2 轮追问…' }] },
    { choices: [{ text: '我会优先保“高转化核心场景的内容分发 + 老客复购分层”，把有限的制作精力集中到已经被付费率验证过的长尾问题上。', replyText: '回答得非常稳！有现象洞察、有 SQL 归因也有取舍原则。完整本地版支持免按键连续对话和随时打断，这里先为你演示完整两轮节奏～', file: '', label: '' }] },
  ];

  function resetDrill() {
    state.drillStep = 0;
    state.drillMessages = [{ who: 'ai', text: '你好呀，我是求职小搭子团子！今天我们来模拟一面自我介绍与项目深挖。先挑一段你最拿手的经历展开说说吧？', file: 'voice-welcome.mp3', label: '正在播放小团子开场白…' }];
    renderDrill();
  }

  function renderDrill() {
    const box = $('#drill-chat'); if (!box) return;
    box.innerHTML = state.drillMessages.map((m, idx) => `<div class="chat-msg ${m.who}"><div class="chat-bubble">${m.text}</div>${m.file ? `<button type="button" class="chat-audio-btn" data-play-msg="${idx}">▶ 播放团子原声</button>` : ''}</div>`).join('');
    box.scrollTop = box.scrollHeight;
    all('[data-play-msg]').forEach((b) => {
      b.onclick = () => { const m = state.drillMessages[Number(b.dataset.playMsg)]; if (m?.file) playVoice(m.file, `msg-${b.dataset.playMsg}`, m.label || '正在播放小团子原声…', m.text); };
    });
    const round = DRILL_ROUNDS[state.drillStep], choicesBox = $('#drill-choices');
    if (!round) { choicesBox.innerHTML = `<div style="font-size:12.5px;color:#2f6a2a;font-weight:700">✓ 示范两轮模拟对练已完成！点右上角「↺ 重新对练」可再试一次。</div>`; return; }
    choicesBox.innerHTML = `<div style="font-size:12px;color:var(--ink-2);font-weight:700">选一句模拟你的回答（点击后小团子将用克隆音色追问）：</div>` + round.choices.map((c, idx) => `<button type="button" class="drill-choice" data-pick-choice="${idx}">🎙️ “${c.text}”</button>`).join('');
    all('[data-pick-choice]').forEach((b) => {
      b.onclick = () => {
        const picked = round.choices[Number(b.dataset.pickChoice)];
        state.drillMessages.push({ who: 'me', text: picked.text }, { who: 'ai', text: picked.replyText, file: picked.file, label: picked.label });
        state.drillStep += 1; renderDrill();
        if (picked.file) playVoice(picked.file, `round-${state.drillStep}`, picked.label, picked.replyText); else sayTypewriter(picked.replyText);
      };
    });
  }

  function renderTrack() {
    $('#track-list').innerHTML = JOBS.map((j) => `
      <div class="track-row">
        <div><strong>${j.co} · ${j.role}</strong><div style="font-size:12px;color:var(--ink-2)">${j.city} · ${j.pay} · ${j.score}% 匹配</div></div>
        <div class="stage-pills">${STAGES.map((s, idx) => `<button type="button" class="sp ${j.stage === idx ? 'active' : ''}" data-stage-job="${j.id}" data-stage-idx="${idx}">${s}</button>`).join('')}</div>
      </div>`).join('');
    all('[data-stage-job]').forEach((b) => {
      b.onclick = (e) => {
        const job = JOBS.find((x) => x.id === b.dataset.stageJob); if (!job) return;
        job.stage = Number(b.dataset.stageIdx); emitBurst(e.clientX, e.clientY, 'confetti', 10); renderTrack();
      };
    });
  }

  function renderHunt() {
    $('#hunt-list').innerHTML = HUNTS.map((h) => `
      <div class="hunt-row">
        <div><strong>${h.name}</strong> <span style="font-size:12px;color:var(--ink-2)">· ${h.city}</span><div style="font-size:12.5px;color:var(--ink-2);margin-top:3px">${h.reason}</div></div>
        <button type="button" class="btn ${h.collected ? 'done' : 'main'}" data-collect-hunt="${h.id}">${h.collected ? '✓ 已收进野餐篮' : '+ 收进野餐篮'}</button>
      </div>`).join('');
    all('[data-collect-hunt]').forEach((b) => {
      b.onclick = (e) => {
        const item = HUNTS.find((x) => x.id === b.dataset.collectHunt); if (!item) return;
        item.collected = !item.collected; emitBurst(e.clientX, e.clientY, 'confetti', 12); renderHunt();
      };
    });
  }

  function renderWeek() {
    const sent = JOBS.filter((j) => j.stage >= 1).length, iv = JOBS.filter((j) => j.stage >= 2).length, off = JOBS.filter((j) => j.stage === 4).length;
    $('#week-grid').innerHTML = [
      ['已投递', sent, '#eef6dc', '#2f5a2a'],
      ['面试中', iv, '#fff0c2', '#6a4a10'],
      ['Offer', off, '#ffd3cb', '#8a2a1a'],
      ['宝藏公司', HUNTS.length, '#f7ecd0', '#5a4630'],
    ].map(([lbl, n, bg, col]) => `<div class="week-tile" style="background:${bg};color:${col}"><b>${n}</b><span>${lbl}</span></div>`).join('');
    $('#week-msg').textContent = '🐾 团子打气：已经有面试机会在等你啦！用模拟对练把项目四问顺一遍，上场前记得喝口水。';
  }

  // 事件绑定
  all('.dk').forEach((b) => {
    b.onclick = (e) => {
      const r = b.getBoundingClientRect();
      emitBurst(r.left + r.width / 2, r.top + r.height / 2, 'petal', 8);
      selectDock(b.dataset.id);
    };
  });
  $('#btn-back-home').onclick = () => selectDock('home');
  $('#btn-week-back').onclick = () => selectDock('home');
  $('#btn-pause-wind').onclick = () => {
    const p = document.body.classList.toggle('paused');
    $('#btn-pause-wind').textContent = p ? '▶ 恢复微风' : '🌿 微风动效';
  };
  all('#home-filters .btn').forEach((b) => {
    b.onclick = () => { state.filter = b.dataset.filter; all('#home-filters .btn').forEach((x) => x.classList.toggle('main', x === b)); renderHome(); };
  });
  all('.tab').forEach((b) => {
    b.onclick = () => {
      state.wtab = b.dataset.wtab;
      if (state.wtab === 'resume' || state.wtab === 'greet') selectDock(state.wtab);
      else renderWorkspace();
    };
  });
  all('#greet-styles .btn').forEach((b) => { b.onclick = () => { state.greetStyle = b.dataset.style; renderWorkspace(); }; });
  $('#btn-copy-greet').onclick = async () => {
    try { await navigator.clipboard.writeText($('#greet-box').textContent || ''); $('#copy-tip').textContent = '✓ 已复制！'; } catch { $('#copy-tip').textContent = '可手动全选复制'; }
    setTimeout(() => { $('#copy-tip').textContent = ''; }, 2000);
  };
  $('#btn-ai-tailor').onclick = (e) => {
    state.tailored = !state.tailored;
    $('#btn-ai-tailor').textContent = state.tailored ? '✓ 已对齐 JD（点此还原）' : '✨ AI 对齐该 JD';
    renderA4(); emitBurst(e.clientX, e.clientY, 'confetti', 10);
    sayTypewriter(state.tailored ? '好啦！已把匹配当前 JD 的关键词和数据成果提到最前面，右侧简历已实时重排～' : '已还原为基础版项目描述。');
  };
  $('#btn-scan-ws').onclick = (e) => {
    const st = $('#ws-status'); st.textContent = '⏳ 正在客户端本地解析文档…';
    setTimeout(() => { st.textContent = '✓ 已本地直读 3 份文档，零上传提炼 4 段经历'; emitBurst(e.clientX, e.clientY, 'confetti', 10); sayTypewriter('本地目录解析完成！所有个人材料仅保留在浏览器内，不会上传到任何远端服务器。'); }, 500);
  };
  $('#btn-play-welcome').onclick = $('#btn-bubble-voice').onclick = $('#btn-set-voice-1').onclick = () => {
    playVoice('voice-welcome.mp3', 'welcome', '正在播放小团子迎宾原声…', '你好呀，我是求职小搭子团子！今天也辛苦啦，我已经把你的经历都整理好了，点上面的模板就能直接给心仪岗位换装简历哦。');
  };
  $('#btn-voice-resume').onclick = $('#btn-set-voice-2').onclick = () => {
    playVoice('voice-resume.mp3', 'resume', '正在播放小团子简历亮点建议…', '这个岗位很看重智能体落地和用户洞察，我帮你把哒乐星的智能体闭环和挪啦的 86 人回访数据置顶啦，这样面试官一眼就能看到重点！');
  };
  $('#btn-live-call').onclick = () => {
    state.view = 'job'; state.wtab = 'iv'; state.dockId = 'resume';
    selectDock('resume'); state.wtab = 'iv'; renderWorkspace();
    playVoice('voice-welcome.mp3', 'drill-open', '正在播放小团子对练开场…', '我们开始两轮模拟面试吧！先在左边挑一句你的回答试试看～');
  };
  $('#btn-reset-drill').onclick = resetDrill;

  $('#tuanzi-dog').onclick = (e) => {
    const dog = $('#tuanzi-dog'); dog.dataset.s = 'happy'; setTimeout(() => { dog.dataset.s = 'idle'; }, 1200);
    emitBurst(e.clientX, e.clientY, 'petal', 12); sayTypewriter(CHEERS[Math.floor(Math.random() * CHEERS.length)]);
  };

  all('[data-chip]').forEach((b) => {
    b.onclick = (e) => {
      const id = b.dataset.chip;
      if (id === 'voice') $('#btn-play-welcome').click();
      if (id === 'resume') { selectDock('resume'); $('#btn-voice-resume').click(); }
      if (id === 'drill') $('#btn-live-call').click();
      if (id === 'cheer') $('#tuanzi-dog').click();
      emitBurst(e.clientX, e.clientY, 'petal', 8);
    };
  });

  $('#btn-sim-mic').onclick = () => {
    const sample = '帮我看看这个 AI 产品运营岗位最该突出哪两段经历？';
    const ipt = $('#say-input'); ipt.value = ''; let i = 0;
    const t = setInterval(() => { i += 3; ipt.value = sample.slice(0, i); if (i >= sample.length) clearInterval(t); }, 35);
    sayTypewriter('🎙️ 已将语音识别结果填入下方输入框（仅填框不误发，确认后点「发送」即可）。');
  };

  $('#say-form').onsubmit = (e) => {
    e.preventDefault(); const ipt = $('#say-input'); const q = ipt.value.trim(); if (!q) return; ipt.value = '';
    if (/简历|模板|高亮|突出/.test(q)) { selectDock('resume'); state.tailored = true; renderWorkspace(); playVoice('voice-resume.mp3', 'resume', '正在播放小团子简历建议…', '收到！已经切到简历工作台并帮你把哒乐星和挪啦的数据亮点置顶啦～'); }
    else if (/面试|对练|语音/.test(q)) $('#btn-live-call').click();
    else sayTypewriter(`收到「${q.slice(0, 18)}」啦！完整本地版会结合你的本地资料库目录实时分析；现在可以先试试左侧 8 个图标和团子真声对练～`);
  };

  buildBackdrop();
  startFxCanvas();
  resetDrill();
  renderHome();
  renderFactBank();
  renderWorkspace();
  renderTrack();
  renderHunt();
  renderWeek();
})();
