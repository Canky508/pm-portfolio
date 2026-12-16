// Each cover uses its own visual evidence. Product screens and posters are local exports.
function cover(key) {
  const img = (file, alt = '') => `<img loading="lazy" decoding="async" src="${file}" alt="${alt}">`;
  const shot = (name, alt) => img(`assets/${name}.webp`, alt);
  const device = (name, alt) => `<span class="device">${shot(name, alt)}</span>`;
  switch (key) {
    case 'nuola': return `<span class="pulse"></span>${device('nuola-price-before', '现行价格页')}${device('nuola-price-after', '会员页重构设计稿')}<span class="bell">${shot('icon-nuola')}<b>挪啦</b>重要短信提醒</span>`;
    case 'starfun': return `${shot('sf-map', '设计室新版校园地图')}${device('sf-event', '地图中的羽毛球邀约')}${device('sf-list', '搭子列表')}`;
    case 'cards': return `<span class="constellation">✦　 ·　 ✧</span>${shot('card-koi', '今日求职锦鲤签海报')}${shot('card-gift', '快来拆你的圣诞礼物海报')}`;
    case 'yaya': return `${img('demo/yaya/assets/mina.webp')}${device('yaya-comic', '漫画中的语境猜义')}${img('demo/yaya/assets/leo.webp')}<span class="speech">evidence of ...</span>${img('demo/yaya/assets/stickers/01-hello-book.png')}`;
    case 'jinling': return `<span class="bar-title">JINLING<br><i>After Hours</i></span>${img('demo/jinling/assets/ip-party-share.png','金灵酒鬼调酒师形象')}${device('jl-home', '拍照识酒入口')}`;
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

