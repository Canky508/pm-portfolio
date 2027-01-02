// Each cover uses its own visual evidence. Product screens and posters are local exports.
function cover(key) {
  const img = (file, alt = '') => `<img decoding="async" fetchpriority="low" src="${file}" alt="${alt}">`;
  const shot = (name, alt) => img(`assets/${name}.webp${name.startsWith('yaya-') ? '?v=20261229a' : name.startsWith('yilianqiu-') ? '?v=20270103b' : ''}`, alt);
  const device = (name, alt) => `<span class="device">${shot(name, alt)}</span>`;
  switch (key) {
    case 'nuola': return `<span class="pulse"></span>${device('nuola-price-before', '现行价格页')}${device('nuola-price-after', '会员页重构设计稿')}<span class="bell">${shot('icon-nuola')}<b>挪啦</b>重要短信提醒</span>`;
    case 'starfun': return `${shot('sf-map', '设计室新版校园地图')}${device('sf-event', '地图中的羽毛球邀约')}${device('sf-list', '搭子列表')}`;
    case 'tuanzi': return `
      <span class="tuanzi-gingham" aria-hidden="true"></span>
      ${device('tuanzi-home', '团子 AI 求职 Agent 界面')}
      <span class="tuanzi-bubble">🐾 92% 匹配 · 语音对练</span>
      <svg class="tuanzi-ip" viewBox="0 0 220 245" aria-hidden="true">
        <ellipse cx="108" cy="230" rx="58" ry="11" fill="rgba(45,80,20,0.22)"/>
        <ellipse cx="108" cy="190" rx="52" ry="44" fill="#fff6e6"/>
        <path d="M80 158q28 20 56 0l-8 24q-20 10-40 0z" fill="#e5503a"/>
        <circle cx="96" cy="170" r="2.5" fill="#fff3dc"/><circle cx="110" cy="176" r="2.5" fill="#fff3dc"/><circle cx="124" cy="170" r="2.5" fill="#fff3dc"/>
        <path d="M108 206v-34" stroke="#5ba23e" stroke-width="4" stroke-linecap="round"/>
        <g transform="translate(108 164)"><g fill="#fff"><circle cx="0" cy="-9" r="6"/><circle cx="9" cy="-3" r="6"/><circle cx="6" cy="8" r="6"/><circle cx="-6" cy="8" r="6"/><circle cx="-9" cy="-3" r="6"/></g><circle r="5.5" fill="#f7cd4d"/></g>
        <ellipse cx="90" cy="198" rx="12" ry="9" fill="#fff3dc"/><ellipse cx="126" cy="198" rx="12" ry="9" fill="#fff3dc"/>
        <path d="M64 82q-36 4-32 50q2 24 24 17q16-6 14-42z" fill="#7a4a2e"/>
        <path d="M156 82q36 4 32 50q-2 24-24 17q-16-6-14-42z" fill="#7a4a2e"/>
        <ellipse cx="110" cy="112" rx="54" ry="48" fill="#fff3dc"/>
        <ellipse cx="84" cy="102" rx="21" ry="19" fill="#8a5632"/>
        <ellipse cx="110" cy="130" rx="23" ry="16" fill="#fffaf0"/>
        <ellipse cx="110" cy="122" rx="8.5" ry="5.8" fill="#4a2c1c"/>
        <path d="M110 127v6M110 133q-7 7-15 1M110 133q7 7 15 1" stroke="#4a2c1c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <circle cx="70" cy="126" r="8.5" fill="#f6a5a5" opacity="0.55"/><circle cx="150" cy="126" r="8.5" fill="#f6a5a5" opacity="0.55"/>
        <circle cx="88" cy="108" r="6.6" fill="#3a2418"/><circle cx="132" cy="108" r="6.6" fill="#3a2418"/>
        <circle cx="90" cy="105.5" r="2.2" fill="#fff"/><circle cx="134" cy="105.5" r="2.2" fill="#fff"/>
        <ellipse cx="110" cy="72" rx="78" ry="17" fill="#f2d28c"/>
        <path d="M62 70q0-48 48-48t48 48z" fill="#f7dfa5"/>
        <path d="M62 70h96v-14q-48 10-96 0z" fill="#e8836a"/>
        <circle cx="150" cy="60" r="7" fill="#fff"/><circle cx="150" cy="60" r="3" fill="#f7cd4d"/>
      </svg>`;
    case 'cards': return `<span class="constellation">✦　 ·　 ✧</span>${shot('card-koi', '今日求职锦鲤签海报')}${shot('card-gift', '快来拆你的圣诞礼物海报')}`;
    case 'yilianqiu': return `<span class="harvest-sun" aria-hidden="true"></span>${shot('yilianqiu-cover', '刀个大瓜游戏封面')}${shot('yilianqiu-fields', '刀个大瓜六关金秋农场画面')}<span class="harvest-badge">${shot('yilianqiu-icon', '刀个大瓜图标')}<b>6 关 · 可试玩</b></span>`;
    case 'yaya': return `${img('demo/yaya/episode-01/book-cover.jpg', '斯居戴里小姐封面')}${device('yaya-comic', '第一话漫画听读')}${img('demo/yaya/episode-01/reading-cat.png', '芽芽陪读形象')}`;
    case 'jinling': return `<span class="bar-title">JINLING<br><i>After Hours</i></span>${img('assets/ip-jinling.webp','金灵酒鬼调酒师形象')}${device('jl-home', '拍照识酒入口')}`;
    case 'review': return `<span class="graph-label">知识图谱<small>13 个议题<br>30 条跨议题连线</small></span>${shot('review-graph', '服务企业国际化研究中的 13 个议题及其联系')}`;
    case 'yanji': return `${shot('yanji-overview', '研迹分析总览')}${shot('yanji-topics', '研迹主题聚类')}`;
    case 'tea': return `<span class="tea-title">新会<br>柑普茶<small>XINHUI　/　2022</small></span>
      <svg viewBox="0 0 320 300" aria-hidden="true"><defs>
        <radialGradient id="rind" cx="30%" cy="20%" r="85%"><stop stop-color="#ffce54"/><stop offset=".6" stop-color="#f79123"/><stop offset="1" stop-color="#bd4a17"/></radialGradient>
        <pattern id="pores" patternUnits="userSpaceOnUse" width="12" height="12"><circle cx="2" cy="7" r="1.1" fill="#8d3a15" opacity=".38"/><circle cx="8" cy="3" r=".9" fill="white" opacity=".48"/></pattern>
      </defs>
      <ellipse cx="169" cy="270" rx="123" ry="17" fill="#c37232" opacity=".24"/>
      <g transform="rotate(-12 165 171)"><ellipse cx="165" cy="177" rx="117" ry="99" fill="url(#rind)"/><ellipse cx="165" cy="177" rx="117" ry="99" fill="url(#pores)"/>
      <ellipse cx="167" cy="109" rx="70" ry="30" fill="#562918" stroke="#ffd67a" stroke-width="8"/>
      <path d="m116 111 29-3-13 14 19-4m2-19 26 8-24 5m14 11 19-9m-3-14 19 12 12-4m-24 14 11-4" fill="none" stroke="#ad6838" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(16 190 50)"><path d="M122 53Q195 -9 265 56Q193 91 122 53" fill="#eb7d1c"/><ellipse cx="194" cy="55" rx="71" ry="16" fill="#ffc35b"/>
      <path d="M191 31Q156 -17 80 24Q132 56 191 31" fill="#235f48"/><path d="M188 31Q151 13 105 24" fill="none" stroke="#f9d38a" stroke-width="2"/></g></g></svg>`;
    case 'field': return `<span class="archive"></span><span class="survey"><small>新会区　/　居民消费调研</small><b>1,151<em> 份问卷</em></b><span>○　家庭收入</span><span>○　消费环境评价</span><span>○　渠道偏好</span></span><span class="clip"></span><span class="stamp">实地调研</span>`;
  }
}

