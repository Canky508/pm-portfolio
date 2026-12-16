// Interactive portfolio walkthrough. Only predefined fixtures are shown; state dies with the iframe.
const phone = document.querySelector('#phone');
const sheet = document.querySelector('#sheet');
const requests = new Map();
let post = '';
const action = (name, text, cls = 'choice') => `<button class="${cls}" data-route="${name}">${text}</button>`;
const item = id => campus.entries().find(m => m.id === id);
function page(name, html) {
  phone.dataset.currentPage = name;
  sheet.hidden = name === 'map';
  sheet.innerHTML = html || '';
  sheet.scrollTop = 0;
  document.querySelectorAll('[data-page]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.page === name)));
}
function openMap() {
  page('map');
  campus.reset();
}
window.hasRequest = id => requests.has(id);
window.requestSeat = m => {
  const status = requests.get(m.id);
  let content;
  if (!status) {
    content = `<p>${m.when} · ${m.school} · ${m.cur}/${m.max} 人</p><p>先聊聊不会占位。报名后需要对方同意，再由你确认参加。</p>${action('apply:'+m.id, '提交报名申请', 'solid')}`;
  } else if (status === 'pending') {
    content = `<p>申请已提交，等待 ${m.nick} 回复。现在还没有占用名额。</p>${action('accept:'+m.id, '模拟对方同意 →', 'solid')}`;
  } else if (status === 'approved') {
    content = `<p>${m.nick} 同意了你的申请。${m.when}，你能按时到场吗？</p>${action('confirm:'+m.id, '确认参加', 'solid')}`;
  } else {
    content = `<p>已确认参加 · ${m.when}</p><p>双方都已确认。你可以在「我的」里找到这次安排。</p>${action('profile','查看我的组局','solid')}`;
  }
  page('messages', `${action('detail:'+m.id,'← 返回邀约','back')}<small>报名流程 · 模拟体验</small><h2>${m.title}</h2>${content}${status ? action('cancel:'+m.id, status === 'confirmed' ? '退出组局' : '撤销申请') : ''}`);
};
function route(target) {
  const [name,id] = target.split(':');
  const m = item(id);
  if (['apply','accept','confirm','cancel','progress'].includes(name) && m) {
    if (name === 'cancel') { requests.delete(id); return route('detail:'+id); }
    if (name !== 'progress') requests.set(id, {apply:'pending',accept:'approved',confirm:'confirmed'}[name]);
    return window.requestSeat(m);
  }
  if (name === 'detail' && m) { page('map'); campus.detail(id); return; }
  if (name === 'map') return openMap();
  if (['invite','world','list'].includes(name)) {
    openMap();
    if (name === 'invite') campus.openMapCard('m1');
    if (name === 'world') campus.zoomWorldOverview();
    if (name === 'list') campus.setView('list');
    return;
  }
  if (name === 'square') {
    const entries = campus.entries().filter(m => m.cur < m.max);
    page(name, `<small>STARFUN　/　校园活动</small><h2>广场</h2><p>发现同校同学正在发起的邀约。</p>` + entries.slice(0,6).map((m,i) => action('detail:'+m.id,`${i<2 ? `<img src="${i ? 'photoPicnic':'photoCrowd'}.webp" alt="校园活动配图">`:''}${m.title}<small>${m.nick} · ${m.when}　${m.cur}/${m.max} 人</small>`)).join('') + action('list','筛选更多邀约 →'));
    return;
  }
  if (name === 'create' || name === 'choose') {
    const choices = ['操场夜跑','图书馆自习','校园摄影'];
    page('create', `<small>发起组局 · 本地示例</small><h2>想找人一起做什么？</h2>` + (name === 'create' ? choices.map((c,i) => action('choose:'+i,c+' →')).join('') : `<p>${choices[id]} · 明天 18:00 · 还差 2 人</p>${action('publish:'+id,'模拟发布','solid')}${action('create','重新选择')}`));
    return;
  }
  if (name === 'publish') { post = ['操场夜跑','图书馆自习','校园摄影'][id]; return route('profile'); }
  if (name === 'profile' || name === 'messages') {
    const rows = [...requests].map(([key,state]) => action('progress:'+key,`${item(key)?.title || '校园活动'}<small>${{pending:'等待对方同意',approved:'待我确认',confirmed:'已确认参加'}[state]} →</small>`));
    page(name, `<small>STARFUN　/　校园组局</small><h2>${name==='profile'?'我的组局':'报名消息'}</h2>${post && name==='profile' ? `<p>我发起的：${post} · 明天 18:00</p>` : ''}${rows.join('') || '<p>还没有报名。试试点开地图上的邀约，选择「去看看」再申请加入。</p>'}${action('invite','查看羽毛球邀约 →','solid')}${action('list','看看附近还有谁')}`);
  }
}
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-page],[data-route]');
  if (trigger) route(trigger.dataset.page || trigger.dataset.route);
});
