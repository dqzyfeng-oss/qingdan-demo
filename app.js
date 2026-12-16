/* 轻单 · 微任务悬赏（演示版 v0.1）
 * 原创前端演示：零依赖、纯前端、数据仅存本机 localStorage，不连接任何服务器、不涉及真实资金。
 */
'use strict';

/* ================= 常量与种子数据 ================= */
const STORE_KEY = 'qingdan_v1';
const CATS = ['全部', '拍照采集', '问卷调研', '试用体验', '内容标注', '门店巡检'];
const CAT_META = {
  '拍照采集': { ico: '📷', bg: '#E8F1EA' },
  '问卷调研': { ico: '📝', bg: '#EEF0F9' },
  '试用体验': { ico: '✨', bg: '#FBF1DE' },
  '内容标注': { ico: '🏷️', bg: '#EAF4F2' },
  '门店巡检': { ico: '🏪', bg: '#F6ECE6' },
};
const WITHDRAW_MIN = 10;

function seedTasks() {
  return [
    {
      id: 't1', title: '连锁门店门头招牌拍照核验', cat: '拍照采集', price: 3.0, need: 2, hours: 24,
      total: 60, taken: 41, hot: 328, minCredit: 60, tags: ['就近', '10分钟'],
      steps: ['到达任务指定的门店门口', '拍一张正对门头的清晰照片（招牌名称要完整）', '再拍一张含门牌号或周边参照物的照片', '上传两张照片并填写到店时间'],
      desc: '我们需要核验合作门店的门头招牌是否按最新版本更换。请在白天营业时间到店拍摄，避免反光、遮挡与夜间拍摄。',
      privacy: '照片仅用于本次招牌核验，不会用于其他用途，也不会向第三方提供。'
    },
    {
      id: 't2', title: '商超货架新品陈列拍照', cat: '拍照采集', price: 2.5, need: 2, hours: 24,
      total: 80, taken: 52, hot: 265, minCredit: 60, tags: ['就近', '需开闪光'],
      steps: ['找到指定商超的饮料货架', '拍一张整排货架全景', '再拍一张新品所在位置的近景', '标注新品所在层数与位置'],
      desc: '核验新品饮料是否已上架并摆放在黄金层。若未找到新品，请拍下货架全景并在备注中说明。',
      privacy: '照片仅用于陈列核验，请避免拍到其他顾客的清晰面部。'
    },
    {
      id: 't3', title: '新品饮料口味问卷（约3分钟）', cat: '问卷调研', price: 1.5, need: 0, hours: 12,
      total: 500, taken: 388, hot: 1260, minCredit: 60, tags: ['手机完成', '12道题'],
      steps: ['认真阅读问卷开头说明', '按真实感受完成 12 道选择题', '在备注里填写一个你认为可以改进的点'],
      desc: '一份关于新品饮料口味与包装的简短调研，答案没有对错，请按真实感受填写。乱填会被审核驳回。',
      privacy: '问卷不收集姓名、身份证号等身份信息，答案仅用于产品研究。'
    },
    {
      id: 't4', title: 'App 新版本界面体验并截图', cat: '试用体验', price: 4.0, need: 3, hours: 48,
      total: 40, taken: 20, hot: 412, minCredit: 80, tags: ['需认真', '三步截图'],
      steps: ['按任务说明完成注册并进入首页', '依次进入「我的」「消息」「设置」三个页面并截图', '在备注中写出至少两条真实体验感受'],
      desc: '体验一款效率类 App 的新版本，帮我们找出界面上的小问题。请使用真实手机号注册，截图需完整清晰。',
      privacy: '截图前请打码或避开个人敏感信息，我们只用于界面问题排查。'
    },
    {
      id: 't5', title: '商品价签与吊牌价格核对', cat: '拍照采集', price: 1.8, need: 1, hours: 12,
      total: 120, taken: 77, hot: 190, minCredit: 60, tags: ['10分钟内'],
      steps: ['找到任务指定的商品', '拍一张同时能看清吊牌价与货架价签的照片', '在备注中填写两个价格，若不一致请说明'],
      desc: '核对线上活动价与门店实际标价是否一致。',
      privacy: '照片仅用于价格核对。'
    },
    {
      id: 't6', title: '街边餐饮店堂食环境拍摄', cat: '门店巡检', price: 5.0, need: 3, hours: 24,
      total: 30, taken: 12, hot: 540, minCredit: 85, tags: ['高单价', '需到店'],
      steps: ['到店后在营业时间内的堂食区', '分别拍摄：门面、堂食区整体、一份已上桌的餐品', '备注用餐高峰时段的人流情况'],
      desc: '为本地生活专题收集真实门店素材，要求自然光下拍摄，不摆拍、不修图。',
      privacy: '请避免拍到其他顾客的清晰面部；素材仅用于内容研究，不对外发布。'
    },
    {
      id: 't7', title: '语音短句朗读录制（30句）', cat: '内容标注', price: 6.0, need: 1, hours: 48,
      total: 25, taken: 9, hot: 288, minCredit: 85, tags: ['安静环境', '需朗读'],
      steps: ['在安静房间内用手机自带录音机录音', '逐句朗读任务说明中的 30 个短句，语速自然', '录成一条完整音频后，截图显示录音时长并上传'],
      desc: '用于语音识别语料的采集，请用普通话自然朗读，不刻意变调、不漏句。',
      privacy: '音频仅用于算法训练，匿名化处理，不包含姓名与联系方式。'
    },
    {
      id: 't8', title: '快递驿站包裹外包装拍照', cat: '拍照采集', price: 2.0, need: 2, hours: 24,
      total: 100, taken: 66, hot: 233, minCredit: 60, tags: ['就近'],
      steps: ['到指定驿站取件', '拍摄包裹六个面中的正面与外箱标签（面单请打码）', '上传并备注取件时间'],
      desc: '核对包裹外包装是否完好，用于物流包装改进调研。',
      privacy: '面单上的姓名、电话、地址请务必打码后再上传。'
    },
    {
      id: 't9', title: '共享单车停放点巡检', cat: '门店巡检', price: 3.5, need: 2, hours: 24,
      total: 50, taken: 30, hot: 175, minCredit: 70, tags: ['就近', '户外'],
      steps: ['到任务指定路口', '拍摄停放点整体照片（能看到停车线）', '估计停放数量并填写在备注中'],
      desc: '记录指定区域共享单车的停放秩序，判断是否需要调度。',
      privacy: '照片仅用于调度分析。'
    },
    {
      id: 't10', title: '本地商户营业时间核实', cat: '问卷调研', price: 1.2, need: 1, hours: 12,
      total: 200, taken: 121, hot: 301, minCredit: 60, tags: ['可电话核实'],
      steps: ['在地图上找到任务指定商户', '拍一张门店张贴的营业时间牌或电话核实后截图', '填写核实到的营业时间'],
      desc: '核实本地商户的营业时间是否与地图标注一致。',
      privacy: '不收集商户负责人个人信息。'
    },
  ];
}

/* ================= 状态 ================= */
let S = null;
function blankUser(phone) {
  return {
    phone, nick: '用户' + phone.slice(-4), credit: 80, balance: 0, pending: 0, withdrawn: 0,
    applied: 0, passed: 0, createdAt: Date.now(),
  };
}
function newState() {
  return { user: null, tasks: seedTasks(), apps: [], msgs: [], withdrawals: [], feedbacks: [], publishReqs: [], settings: { push: true }, v: 1 };
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      if (s && s.v === 1 && Array.isArray(s.tasks) && s.tasks.length) { S = s; return; }
    }
  } catch (e) { /* 忽略损坏数据，重建 */ }
  S = newState();
  save();
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); }
  catch (e) { toast('本机存储已满，请到「我的 → 设置」清理缓存'); }
}
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmtMoney = (n) => Number(n || 0).toFixed(2);
const fmtTime = (ts) => {
  const d = new Date(ts), p = (x) => String(x).padStart(2, '0');
  return `${d.getMonth() + 1}月${d.getDate()}日 ${p(d.getHours())}:${p(d.getMinutes())}`;
};
const maskPhone = (p) => p ? p.slice(0, 3) + ' **** ' + p.slice(-4) : '';
function pushMsg(title, body) {
  S.msgs.unshift({ id: uid('m'), title, body, ts: Date.now(), read: false });
}
const unreadCount = () => S.msgs.filter((m) => !m.read).length;
const taskById = (id) => S.tasks.find((t) => t.id === id);

/* ================= 小工具 ================= */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let toastTimer = null;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1900);
}
function go(hash) { location.hash = hash; }
function sheet(html) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="sheet-mask" id="sheet-mask"><div class="sheet">${html}</div></div>`;
  $('#sheet-mask').addEventListener('click', (e) => { if (e.target.id === 'sheet-mask') closeSheet(); });
}
function closeSheet() { $('#modal-root').innerHTML = ''; }

/* ================= 图标 ================= */
const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8.5h8M8 12.5h8M8 16.5h5"/></svg>',
  mine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1.2-3.6 4.1-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/></svg>',
  back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
};

/* ================= 路由 ================= */
function parseHash() {
  const h = (location.hash || '#/home').replace(/^#\/?/, '');
  const [name, arg] = h.split('/');
  return { name: name || 'home', arg: arg || '' };
}

function render() {
  const { name } = parseHash();
  const view = $('#view'), top = $('#topbar'), tab = $('#tabbar');
  document.body.dataset.route = name;
  let out = { top: '', body: '', tab: null, tabbar: true };
  switch (name) {
    case 'task': out = viewTask(parseHash().arg); break;
    case 'apply': out = viewApply(); break;
    case 'submit': out = viewSubmit(parseHash().arg); break;
    case 'mine': out = viewMine(); break;
    case 'withdraw': out = viewWithdraw(); break;
    case 'login': out = viewLogin(parseHash().arg); break;
    case 'messages': out = viewMessages(); break;
    case 'settings': out = viewSettings(); break;
    case 'about': out = viewAbout(); break;
    case 'legal': out = viewLegal(); break;
    case 'feedback': out = viewFeedback(); break;
    case 'publish': out = viewPublish(); break;
    default: out = viewHome();
  }
  top.className = 'topbar' + (out.topLine ? ' line' : '');
  top.innerHTML = out.top;
  view.innerHTML = `<div class="page page-${name}">${out.body}</div>`;
  tab.className = 'tabbar' + (out.tabbar ? ' show' : '');
  if (out.tabbar) {
    const on = name === 'home' ? 'home' : (name === 'apply' || name === 'submit' || name === 'task') ? 'apply' : (name === 'mine' || name === 'withdraw' || name === 'messages' || name === 'settings' || name === 'about' || name === 'feedback' || name === 'publish') ? 'mine' : 'home';
    tab.innerHTML = [
      ['home', ICON.home, '首页', '#/home'],
      ['apply', ICON.list, '报名', '#/apply'],
      ['mine', ICON.mine, '我的', '#/mine'],
    ].map(([k, i, label, h]) => `<button class="${on === k ? 'on' : ''}" data-go="${h}">${i}<span>${label}${k === 'apply' && liveCount() ? '' : ''}</span></button>`).join('');
  } else {
    tab.innerHTML = '';
  }
  view.scrollTop = 0;
  window.scrollTo(0, 0);
  if (typeof out.after === 'function') out.after();
}
function liveCount() { return S.apps.filter((a) => a.status === '待提交').length; }

/* ================= 顶栏组件 ================= */
function topBack(title, right = '') {
  return `<button class="back" data-back aria-label="返回">${ICON.back}</button><div class="title">${title}</div><div class="right">${right}</div>`;
}

/* ================= 首页 ================= */
let homeFilter = { q: '', cat: '全部', sort: 'new' };
function viewHome() {
  const top = `
    <div class="row" style="flex:1">
      <div class="logo">轻</div>
      <div style="line-height:1.25">
        <div class="bold" style="font-size:17px">轻单</div>
        <div class="tiny muted">做点小事，赚点零花</div>
      </div>
      <div class="right">
        <button class="btn ghost small" data-go="#/publish">发布悬赏</button>
      </div>
    </div>`;
  return { top, topLine: false, tabbar: true, body: `
    <div class="hero" style="padding-top:0">
      <div class="searchbar" style="flex:1">${ICON.search}
        <input id="q" placeholder="搜任务：拍照、问卷、巡检…" value="${esc(homeFilter.q)}">
      </div>
    </div>
    <div class="scroll-x" id="cats">
      ${CATS.map((c) => `<button class="pill ${homeFilter.cat === c ? 'on' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>
    <div class="segment" id="sortseg">
      ${[['new', '最新'], ['price', '价格'], ['hot', '人气']].map(([k, l]) => `<button class="${homeFilter.sort === k ? 'on' : ''}" data-sort="${k}">${l}</button>`).join('')}
    </div>
    <div id="tasklist">${taskListHtml()}</div>
    <div class="demo-banner">演示版：全部数据只保存在这台设备的浏览器里，不连接服务器、不涉及真实资金。</div>
  `, after: bindHome };
}
function filteredTasks() {
  const q = homeFilter.q.trim().toLowerCase();
  let arr = S.tasks.filter((t) => (homeFilter.cat === '全部' || t.cat === homeFilter.cat)
    && (!q || (t.title + ' ' + t.tags.join(' ') + ' ' + t.cat).toLowerCase().includes(q)));
  if (homeFilter.sort === 'price') arr.sort((a, b) => b.price - a.price);
  else if (homeFilter.sort === 'hot') arr.sort((a, b) => b.hot - a.hot);
  else arr.sort((a, b) => a.id.localeCompare(b.id, 'zh', { numeric: true }));
  return arr;
}
function taskListHtml() {
  const arr = filteredTasks();
  if (!arr.length) return `<div class="empty"><div class="big">🔍</div>没有符合条件的悬赏<br><span class="small">换个关键词或分类试试</span></div>`;
  return arr.map((t) => {
    const m = CAT_META[t.cat] || CAT_META['拍照采集'];
    const left = Math.max(0, t.total - t.taken);
    return `<button class="task" data-go="#/task/${t.id}">
      <div class="ico" style="background:${m.bg}">${m.ico}</div>
      <div class="body">
        <div class="name">${esc(t.title)}</div>
        <div class="meta">
          <span class="chip">${t.cat}</span>
          ${t.tags.map((g) => `<span class="chip gray">${esc(g)}</span>`).join('')}
        </div>
        <div class="meta" style="margin-top:6px">
          <span>已领 ${t.taken} · 剩 ${left}/${t.total}</span><span>人气 ${t.hot}</span>
        </div>
      </div>
      <div class="side">
        <div class="price">¥${fmtMoney(t.price)}<span class="unit">/单</span></div>
        <div class="tiny muted" style="margin-top:4px">${t.need ? `交${t.need}张图` : '纯文字'}</div>
      </div>
    </button>`;
  }).join('');
}
function bindHome() {
  const q = $('#q');
  if (q) q.addEventListener('input', () => { homeFilter.q = q.value; $('#tasklist').innerHTML = taskListHtml(); });
  $('#cats').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    homeFilter.cat = b.dataset.cat; render();
  });
  $('#sortseg').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sort]'); if (!b) return;
    homeFilter.sort = b.dataset.sort; render();
  });
}

/* ================= 任务详情 ================= */
function appFor(taskId) {
  return S.apps.find((a) => a.taskId === taskId && a.status !== '已过期' && a.status !== '已放弃');
}
function viewTask(id) {
  const t = taskById(id);
  const top = topBack('悬赏详情');
  if (!t) return { top, body: `<div class="empty">任务不存在或已下线</div>` };
  const mine = appFor(t.id);
  const logged = !!S.user;
  const creditOk = logged && S.user.credit >= t.minCredit;
  const left = Math.max(0, t.total - t.taken);

  let cta = '';
  if (mine) {
    if (mine.status === '待提交') cta = `<button class="btn ghost" data-go="#/apply">查看报名</button><button class="btn primary" data-go="#/submit/${mine.id}">去提交</button>`;
    else if (mine.status === '已驳回') cta = `<button class="btn ghost" data-go="#/apply">查看报名</button><button class="btn primary" data-go="#/submit/${mine.id}">补充提交</button>`;
    else if (mine.status === '审核中' || mine.status === '申诉中') cta = `<button class="btn primary" data-go="#/apply">已提交，查看进度</button>`;
    else cta = `<button class="btn ghost" disabled>本单已结束</button>${left > 0 ? '<button class="btn primary" data-apply>再报名一次</button>' : ''}`;
  } else if (left <= 0) {
    cta = `<button class="btn primary" disabled>名额已抢完</button>`;
  } else if (!logged) {
    cta = `<button class="btn primary" data-apply>立即报名（需登录）</button>`;
  } else if (!creditOk) {
    cta = `<button class="btn primary" disabled>信用分不足 ${t.minCredit}</button>`;
  } else {
    cta = `<button class="btn primary" data-apply>立即报名</button>`;
  }

  const body = `
    <div class="detail-head">
      <span class="tag">${t.cat}${t.minCredit > 60 ? ' · 需信用分 ' + t.minCredit : ''}</span>
      <h1>${esc(t.title)}</h1>
      <div class="row" style="align-items:baseline"><div style="font-size:26px;font-weight:800">¥${fmtMoney(t.price)}</div><div class="small" style="color:#B9CFC0">/单 · 验收即付</div></div>
      <div class="grid">
        <div><strong>${left}</strong>剩余名额</div>
        <div><strong>${t.taken}</strong>已领取</div>
        <div><strong>${t.hours}h</strong>领取后有效期</div>
      </div>
    </div>

    <div class="section-title">任务步骤</div>
    <div class="card"><ol class="steps">${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div>

    <div class="section-title">任务说明</div>
    <div class="card"><div class="small" style="line-height:1.7">${esc(t.desc)}</div></div>

    <div class="section-title">信息采集说明</div>
    <div class="card"><div class="notice">${esc(t.privacy)}<br><br>提交前请确认已阅读：你上传的内容仅用于完成本任务；请自行遮挡他人面部、手机号、地址等敏感信息。</div></div>

    <div class="section-title">报名须知</div>
    <div class="card"><ul class="notice" style="margin:0;padding-left:18px">
      <li>需登录后才能抢单，每个任务同一时间只能有一笔进行中的报名。</li>
      <li>领取后需在 ${t.hours} 小时内提交，超时自动过期并释放名额。</li>
      <li>提交后由发单方审核：通过奖金即到「可提现」；被驳回可<strong>补充提交 1 次</strong>，并可<strong>申诉 1 次</strong>。</li>
      <li>信用分：通过 +5，驳回 -2，放弃 -3；低于 60 分只能接基础悬赏。</li>
    </ul></div>

    <div class="footer-cta">${cta}</div>`;
  return { top, topLine: true, tabbar: true, body, after: () => {
    const btn = $('[data-apply]');
    if (btn) btn.addEventListener('click', () => openApplySheet(t.id));
  } };
}

/* ================= 报名确认弹层 ================= */
function openApplySheet(taskId) {
  const t = taskById(taskId);
  if (!t) return;
  if (!S.user) { go('#/login/task/' + taskId); return; }
  if (S.user.credit < t.minCredit) { toast(`信用分不足（需 ${t.minCredit}，当前 ${S.user.credit}）`); return; }
  const left = Math.max(0, t.total - t.taken);
  if (left <= 0) { toast('名额已抢完'); return; }
  sheet(`
    <h3>确认报名</h3>
    <p>「${esc(t.title)}」<br>奖金 <strong>¥${fmtMoney(t.price)}</strong> · 需在 ${t.hours} 小时内提交${t.need ? ` · 需上传 ${t.need} 张图` : ''}<br>报名后名额为你锁定，超时会自动过期。</p>
    <div class="acts">
      <button class="btn ghost" id="s-cancel">再想想</button>
      <button class="btn primary" id="s-ok">确认报名</button>
    </div>`);
  $('#s-cancel').addEventListener('click', closeSheet);
  $('#s-ok').addEventListener('click', () => {
    closeSheet();
    doApply(t);
  });
}
function doApply(t) {
  const left = Math.max(0, t.total - t.taken);
  if (left <= 0) { toast('名额已抢完'); return; }
  t.taken += 1; t.hot += 1;
  S.user.applied += 1;
  S.apps.unshift({
    id: uid('a'), taskId: t.id, status: '待提交', createdAt: Date.now(),
    expireAt: Date.now() + t.hours * 3600e3, images: [], note: '', submittedAt: null,
    supplementUsed: 0, appealUsed: 0, reviewedAt: null,
  });
  pushMsg('报名成功', `你已领取「${t.title}」，请在 ${t.hours} 小时内提交，超时自动过期。`);
  save();
  toast('报名成功，名额已锁定');
  applyTab = 'live';
  go('#/apply');
}

/* ================= 报名列表 ================= */
let applyTab = 'live';
const TABS = [['live', '进行中'], ['review', '审核中'], ['done', '已结束']];
const STATUS_META = {
  '待提交': { cls: 'blue', label: '待提交' },
  '审核中': { cls: 'gold', label: '审核中' },
  '已通过': { cls: '', label: '已完成' },
  '已驳回': { cls: 'red', label: '已驳回' },
  '申诉中': { cls: 'gold', label: '申诉中' },
  '已过期': { cls: 'gray', label: '已过期' },
  '已放弃': { cls: 'gray', label: '已放弃' },
};
function appGroup(a) {
  if (a.status === '待提交') return 'live';
  if (a.status === '已驳回' && a.supplementUsed === 0 && !a.appealUsed) return 'live';
  if (a.status === '审核中' || a.status === '申诉中') return 'review';
  return 'done';
}
function expireApps() {
  const now = Date.now(); let changed = false;
  S.apps.forEach((a) => {
    if (a.status === '待提交' && a.expireAt < now) {
      a.status = '已过期'; changed = true;
      const t = taskById(a.taskId); if (t) t.taken = Math.max(0, t.taken - 1);
      if (S.user) S.user.credit = Math.max(0, S.user.credit - 3);
      pushMsg('任务已过期', '你领取的任务超时未提交，名额已释放，信用分 -3。');
    }
  });
  if (changed) save();
}
function hleft(ts) {
  const ms = ts - Date.now();
  if (ms <= 0) return '已超时';
  const h = Math.floor(ms / 3600e3), m = Math.floor((ms % 3600e3) / 60e3);
  return h > 0 ? `剩 ${h} 小时 ${m} 分` : `剩 ${m} 分钟`;
}
function viewApply() {
  expireApps();
  const top = `<div class="title">我的报名</div><div class="right">${S.apps.length ? '共 ' + S.apps.length + ' 条' : ''}</div>`;
  if (!S.user) return { top, topLine: true, tabbar: true, body: `<div class="empty"><div class="big">🔐</div>登录后查看你的报名记录<br><button class="btn primary small" style="margin-top:12px" data-go="#/login">去登录</button></div>` };
  const groups = { live: [], review: [], done: [] };
  S.apps.forEach((a) => groups[appGroup(a)].push(a));
  const list = groups[applyTab];
  const body = `
    <div class="segment">${TABS.map(([k, l]) => `<button class="${applyTab === k ? 'on' : ''}" data-tab="${k}">${l}${groups[k].length ? ' · ' + groups[k].length : ''}</button>`).join('')}</div>
    ${applyTab === 'review' ? '<div class="demo-banner">演示：真实环境由发单方审核。这里点卡片上的「模拟通过 / 模拟驳回」体验后续流程。</div>' : ''}
    ${applyTab === 'live' ? '<div class="demo-banner">领取后请在有效期内「去提交」；被驳回的可在下方补交一次或申诉。</div>' : ''}
    <div id="applist">${list.length ? list.map(appCardHtml).join('') : `<div class="empty"><div class="big">🗂️</div>${applyTab === 'live' ? '还没有正在进行的报名<br><span class="small">去首页挑一个悬赏试试</span>' : applyTab === 'review' ? '没有等待审核的提交' : '还没有结束的记录'}</div>`}</div>`;
  return { top, topLine: true, tabbar: true, body, after: () => {
    $('#view').querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => { applyTab = b.dataset.tab; render(); }));
  } };
}
function appCardHtml(a) {
  const t = taskById(a.taskId) || { title: '（任务已下线）', price: 0 };
  const sm = STATUS_META[a.status] || { cls: 'gray', label: a.status };
  const left = hleft(a.expireAt);
  let acts = '';
  if (a.status === '待提交') {
    acts = `<button class="btn primary small" data-go="#/submit/${a.id}">去提交</button><button class="btn ghost small" data-act="giveup" data-id="${a.id}">放弃</button><button class="btn ghost small" data-go="#/task/${a.taskId}">看任务</button>`;
  } else if (a.status === '审核中') {
    acts = `<button class="btn primary small" data-act="pass" data-id="${a.id}">模拟通过</button><button class="btn danger small" data-act="reject" data-id="${a.id}">模拟驳回</button><button class="btn ghost small" data-go="#/task/${a.taskId}">看任务</button>`;
  } else if (a.status === '申诉中') {
    acts = `<button class="btn primary small" data-act="pass" data-id="${a.id}">模拟申诉通过</button><button class="btn danger small" data-act="reject" data-id="${a.id}">模拟申诉驳回</button>`;
  } else if (a.status === '已驳回' && a.supplementUsed === 0) {
    acts = `<button class="btn primary small" data-go="#/submit/${a.id}">补充提交（1次）</button>${a.appealUsed ? '' : `<button class="btn ghost small" data-act="appeal" data-id="${a.id}">申诉</button>`}<button class="btn ghost small" data-act="giveup" data-id="${a.id}">放弃</button>`;
  } else if (a.status === '已通过') {
    acts = `<span class="chip">奖金已入账 ¥${fmtMoney(t.price)}</span>`;
  } else if (a.status === '已驳回') {
    acts = `<span class="chip red">驳回原因：${esc(a.rejectReason || '内容不符合要求')}</span>`;
  }
  return `<div class="appcard">
    <div class="top">
      <div>
        <div class="title">${esc(t.title)}</div>
        <div class="tiny muted" style="margin-top:4px">${fmtTime(a.createdAt)} 领取 · 奖金 <span class="price">¥${fmtMoney(t.price)}</span></div>
      </div>
      <span class="chip ${sm.cls}">${sm.label}</span>
    </div>
    ${a.status === '待提交' ? `<div class="tiny" style="margin-top:8px;color:${left.includes('分钟') || left === '已超时' ? '#B42318' : '#6B7A72'}">⏱ ${left}</div>` : ''}
    ${a.status === '已驳回' && a.rejectReason ? `<div class="tiny muted" style="margin-top:8px">驳回说明：${esc(a.rejectReason)}（你还可以补交 1 次）</div>` : ''}
    <div class="acts">${acts}</div>
    <div class="idline"><span>编号 ${a.id.slice(-8).toUpperCase()}</span><span>${a.submittedAt ? '提交于 ' + fmtTime(a.submittedAt) : '未提交'}</span></div>
  </div>`;
}
function bindApplyActions() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = S.apps.find((x) => x.id === b.dataset.id); if (!a) return;
    const t = taskById(a.taskId) || { title: '', price: 0 };
    const act = b.dataset.act;
    if (act === 'giveup') {
      sheet(`<h3>放弃这个任务？</h3><p>放弃后名额释放，信用分 -3，且无法恢复本次报名。</p><div class="acts"><button class="btn ghost" id="s-cancel">不放弃</button><button class="btn danger" id="s-ok">确认放弃</button></div>`);
      $('#s-cancel').addEventListener('click', closeSheet);
      $('#s-ok').addEventListener('click', () => {
        closeSheet(); a.status = '已放弃'; if (t.id || a.taskId) { const tt = taskById(a.taskId); if (tt) tt.taken = Math.max(0, tt.taken - 1); }
        if (S.user) S.user.credit = Math.max(0, S.user.credit - 3);
        pushMsg('已放弃任务', `你放弃了「${t.title}」，信用分 -3。`); save(); render(); toast('已放弃');
      });
    } else if (act === 'appeal') {
      sheet(`<h3>提交申诉（仅 1 次）</h3><p>说明你认为驳回不合理的原因，发单方会复核。</p>
        <textarea id="s-text" class="field" style="width:100%;height:96px" placeholder="例如：照片已按要求拍摄，可能是角度问题，请复核"></textarea>
        <div class="acts" style="margin-top:12px"><button class="btn ghost" id="s-cancel">取消</button><button class="btn primary" id="s-ok">提交申诉</button></div>`);
      $('#s-cancel').addEventListener('click', closeSheet);
      $('#s-ok').addEventListener('click', () => {
        const txt = $('#s-text').value.trim();
        if (txt.length < 5) return toast('请写清楚申诉理由');
        a.appealUsed = 1; a.status = '申诉中'; a.appealText = txt;
        pushMsg('申诉已提交', `「${t.title}」的申诉已提交，等待复核。`);
        closeSheet(); save(); render(); toast('申诉已提交');
      });
    } else if (act === 'pass' || act === 'reject') {
      const pass = act === 'pass';
      if (pass) {
        a.status = '已通过'; a.reviewedAt = Date.now();
        if (S.user) { S.user.balance += t.price; S.user.passed += 1; S.user.credit = Math.min(100, S.user.credit + 5); }
        pushMsg('审核通过', `「${t.title}」审核通过，奖金 ¥${fmtMoney(t.price)} 已进入可提现余额。`);
      } else {
        a.status = '已驳回'; a.reviewedAt = Date.now();
        a.rejectReason = a.appealUsed ? '申诉未通过：内容仍不符合要求' : '照片不清晰 / 缺少要求的凭证';
        if (S.user) S.user.credit = Math.max(0, S.user.credit - 2);
        pushMsg('审核被驳回', `「${t.title}」被驳回：${a.rejectReason}。${a.supplementUsed === 0 ? '你还有 1 次补充提交机会。' : ''}`);
      }
      save(); render(); toast(pass ? '已模拟通过，奖金入账' : '已模拟驳回');
    }
  });
}

/* ================= 提交任务 ================= */
let submitDraft = { images: [], note: '' };
function viewSubmit(appId) {
  const a = S.apps.find((x) => x.id === appId);
  const top = topBack('提交任务');
  if (!a) return { top, body: `<div class="empty">报名记录不存在</div>` };
  const t = taskById(a.taskId) || { title: '任务', price: 0, need: 0, steps: [] };
  const supplement = a.supplementUsed === 0 && a.status === '已驳回';
  submitDraft = { images: a.images ? a.images.slice() : [], note: a.note || '' };
  const body = `
    <div class="card" style="margin-top:6px">
      <div class="bold">${esc(t.title)}</div>
      <div class="tiny muted" style="margin-top:4px">奖金 <span class="price">¥${fmtMoney(t.price)}</span> · ${t.need ? `需上传 ${t.need} 张图` : '无需图片，填写文字即可'}</div>
      ${supplement ? '<div class="demo-banner" style="margin-top:10px">这是补充提交，仅此 1 次机会，请按驳回原因修改。</div>' : ''}
    </div>

    ${t.need ? `<div class="label">上传凭证（${submitDraft.images.length}/${t.need}）</div>
    <div class="uploads" id="uploads">
      ${submitDraft.images.map((src, i) => `<div class="u"><img src="${src}" alt="凭证${i + 1}"><button class="x" data-del="${i}">×</button></div>`).join('')}
      ${submitDraft.images.length < t.need ? `<button class="add" id="add-img"><span style="font-size:22px;line-height:1">＋</span>添加照片</button>` : ''}
    </div>
    <input type="file" id="file" accept="image/*" multiple hidden>` : ''}

    <div class="label">文字说明${t.need ? '（选填）' : ''}</div>
    <textarea id="note" class="field" style="width:100%;height:110px" placeholder="${t.need ? '例如：到店时间、遇到的情况…' : '请填写你的回答'}">${esc(submitDraft.note)}</textarea>

    <div class="label">任务要求回顾</div>
    <div class="card"><ul class="notice" style="margin:0;padding-left:18px">${t.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>

    <div class="footer-cta"><button class="btn primary" id="do-submit">提交审核</button></div>`;
  return { top, topLine: true, tabbar: false, body, after: () => bindSubmit(a, t) };
}
function bindSubmit(a, t) {
  const noteEl = $('#note');
  noteEl.addEventListener('input', () => { submitDraft.note = noteEl.value; });
  const fileEl = $('#file');
  const addBtn = $('#add-img');
  if (addBtn) addBtn.addEventListener('click', () => fileEl.click());
  if (fileEl) fileEl.addEventListener('change', async () => {
    const need = t.need - submitDraft.images.length;
    const files = Array.from(fileEl.files || []).slice(0, need);
    for (const f of files) {
      try {
        const data = await shrinkImage(f);
        if (submitDraft.images.length < t.need) submitDraft.images.push(data);
      } catch (e) { toast('图片读取失败，换一张试试'); }
    }
    fileEl.value = '';
    redrawUploads(t);
  });
  const up = $('#uploads');
  if (up) up.addEventListener('click', (e) => {
    const d = e.target.closest('[data-del]'); if (!d) return;
    submitDraft.images.splice(Number(d.dataset.del), 1); redrawUploads(t);
  });
  $('#do-submit').addEventListener('click', () => {
    submitDraft.note = noteEl.value.trim();
    if (t.need && submitDraft.images.length < t.need) return toast(`还差 ${t.need - submitDraft.images.length} 张照片`);
    if (!t.need && submitDraft.note.length < 5) return toast('请填写至少 5 个字的回答');
    const wasReject = a.status === '已驳回';
    a.images = submitDraft.images.slice();
    a.note = submitDraft.note;
    a.submittedAt = Date.now();
    a.status = '审核中';
    if (wasReject) { a.supplementUsed = 1; a.rejectReason = ''; }
    const tt = taskById(a.taskId); if (tt) tt.hot += 1;
    pushMsg('提交成功', `「${t.title}」已提交，等待发单方审核，进度可在「报名」页查看。`);
    save(); toast('提交成功，等待审核'); applyTab = 'review'; go('#/apply');
  });
}
function redrawUploads(t) {
  const up = $('#uploads'); if (!up) return;
  up.innerHTML = submitDraft.images.map((src, i) => `<div class="u"><img src="${src}" alt="凭证${i + 1}"><button class="x" data-del="${i}">×</button></div>`).join('')
    + (submitDraft.images.length < t.need ? `<button class="add" id="add-img"><span style="font-size:22px;line-height:1">＋</span>添加照片</button>` : '');
  const addBtn = $('#add-img'), fileEl = $('#file');
  if (addBtn) addBtn.addEventListener('click', () => fileEl.click());
  const label = document.querySelector('.page-submit .label');
  if (label) label.textContent = `上传凭证（${submitDraft.images.length}/${t.need}）`;
}
function shrinkImage(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('not image'));
    const reader = new FileReader();
    reader.onerror = () => reject(reader.error);
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('decode'));
      img.onload = () => {
        const max = 720;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(cv.toDataURL('image/jpeg', 0.7));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ================= 我的 ================= */
function viewMine() {
  const top = `<div class="title">我的</div>`;
  const u = S.user;
  if (!u) {
    return { top, topLine: true, tabbar: true, body: `
      <div class="me-card">
        <div class="row"><div class="avatar">?</div><div><div class="bold" style="font-size:16px">未登录</div><div class="small" style="color:#B9CFC0">登录后可抢单、提交、提现</div></div></div>
        <div class="balance-row"><div><div class="amt">¥0.00</div><div class="sub">可提现余额</div></div><button class="btn" data-go="#/login">手机号登录</button></div>
      </div>
      <div class="menu">
        <button data-go="#/about"><span class="ico">ℹ️</span>关于我们<span class="arrow">›</span></button>
        <button data-go="#/publish"><span class="ico">📣</span>发布悬赏（企业）<span class="arrow">›</span></button>
        <button data-go="#/settings"><span class="ico">⚙️</span>设置<span class="arrow">›</span></button>
      </div>
      <div class="demo-banner">演示版 v0.1 · 数据仅存本机浏览器 · 不涉及真实资金</div>` };
  }
  const rate = u.applied ? Math.round((u.passed / Math.max(1, u.applied)) * 100) : 0;
  const body = `
    <div class="me-card">
      <div class="row">
        <div class="avatar">${esc(u.nick.slice(0, 1))}</div>
        <div style="flex:1">
          <div class="bold" style="font-size:16px">${esc(u.nick)}</div>
          <div class="small" style="color:#B9CFC0">${maskPhone(u.phone)}</div>
        </div>
        <div class="chip gold">信用分 ${u.credit}</div>
      </div>
      <div class="balance-row">
        <div><div class="amt">¥${fmtMoney(u.balance)}</div><div class="sub">可提现余额 · 累计已提 ¥${fmtMoney(u.withdrawn)}</div></div>
        <button class="btn" data-go="#/withdraw">去提现</button>
      </div>
    </div>
    <div class="stats">
      <div><strong>${u.applied}</strong><span>已报名</span></div>
      <div><strong>${u.passed}</strong><span>已通过</span></div>
      <div><strong>${rate}%</strong><span>通过率</span></div>
    </div>
    <div class="menu">
      <button data-go="#/messages"><span class="ico">✉️</span>我的消息${unreadCount() ? `<span class="dot"></span>` : ''}<span class="arrow">›</span></button>
      <button data-go="#/withdraw"><span class="ico">💰</span>提现记录<span class="arrow">›</span></button>
      <button data-go="#/feedback"><span class="ico">💬</span>意见反馈<span class="arrow">›</span></button>
      <button data-go="#/publish"><span class="ico">📣</span>发布悬赏（企业）<span class="arrow">›</span></button>
      <button data-go="#/about"><span class="ico">ℹ️</span>关于我们<span class="arrow">›</span></button>
      <button data-go="#/legal"><span class="ico">📄</span>用户协议与隐私政策<span class="arrow">›</span></button>
      <button data-go="#/settings"><span class="ico">⚙️</span>设置<span class="arrow">›</span></button>
    </div>
    <div class="demo-banner">演示版：本应用为独立开发的原创界面，数据仅保存在本机浏览器，不连接任何服务器。</div>`;
  return { top, topLine: true, tabbar: true, body };
}

/* ================= 提现 ================= */
function viewWithdraw() {
  const top = topBack('提现');
  if (!S.user) return { top, tabbar: true, body: `<div class="empty"><div class="big">🔐</div>请先登录<br><button class="btn primary small" style="margin-top:12px" data-go="#/login">去登录</button></div>` };
  const u = S.user;
  const body = `
    <div class="card" style="margin-top:6px;text-align:center;padding:22px 16px">
      <div class="small muted">可提现金额（元）</div>
      <div style="font-size:34px;font-weight:800;letter-spacing:-1px;margin-top:4px;font-variant-numeric:tabular-nums">${fmtMoney(u.balance)}</div>
      <div class="tiny muted" style="margin-top:4px">已累计提现 ¥${fmtMoney(u.withdrawn)}</div>
    </div>

    <div class="label">真实姓名</div>
    <div class="field"><input id="w-name" placeholder="用于核对收款人" value="${esc(u.realName || '')}"></div>

    <div class="label">收款方式</div>
    <div class="field"><select id="w-method"><option>支付宝</option><option>微信零钱</option><option>银行卡</option></select></div>

    <div class="label">收款账号</div>
    <div class="field"><input id="w-acc" placeholder="支付宝 / 微信绑定手机号 或 银行卡号" value="${esc(u.payAccount || '')}"></div>

    <div class="label">提现金额</div>
    <div class="field row"><span style="color:#9AA69F">¥</span><input id="w-amt" type="number" inputmode="decimal" step="0.01" min="0" placeholder="最低 ${WITHDRAW_MIN} 元" style="flex:1"><button class="suffix" id="w-all">全部</button></div>

    <div class="card" style="margin-top:14px">
      <div class="small bold" style="margin-bottom:6px">提现规则</div>
      <ul class="notice" style="margin:0;padding-left:18px">
        <li>最低提现 ${WITHDRAW_MIN} 元，每人每日可申请 1 次。</li>
        <li>提交后进入「待结算」，T+1 审核打款（演示版不会真实打款）。</li>
        <li>真实运营需由平台代扣代缴劳务报酬个人所得税。</li>
      </ul>
    </div>

    <button class="btn primary block" id="w-submit" style="margin-top:16px">申请提现</button>

    <div class="section-title">提现记录</div>
    ${S.withdrawals.length ? S.withdrawals.map((w) => `<div class="card" style="margin-top:8px"><div class="between"><div><div class="bold">¥${fmtMoney(w.amount)} <span class="chip gray">待结算</span></div><div class="tiny muted" style="margin-top:4px">${esc(w.method)} · ${esc(w.account)} · ${fmtTime(w.ts)}</div></div></div></div>`).join('') : `<div class="empty" style="padding:24px 0">还没有提现记录</div>`}`;
  return { top, topLine: true, tabbar: true, body, after: () => {
    $('#w-all').addEventListener('click', () => { $('#w-amt').value = fmtMoney(S.user.balance); });
    $('#w-submit').addEventListener('click', () => {
      const name = $('#w-name').value.trim(), acc = $('#w-acc').value.trim(), method = $('#w-method').value;
      const amt = Math.round(Number($('#w-amt').value) * 100) / 100;
      if (name.length < 2) return toast('请输入真实姓名');
      if (acc.length < 5) return toast('请输入收款账号');
      if (!(amt > 0)) return toast('请输入提现金额');
      if (amt < WITHDRAW_MIN) return toast(`最低提现 ${WITHDRAW_MIN} 元`);
      if (amt > S.user.balance) return toast('余额不足');
      const today = new Date().toDateString();
      if (S.withdrawals.some((w) => new Date(w.ts).toDateString() === today)) return toast('今日已申请过，明天再来');
      S.user.balance -= amt; S.user.withdrawn += amt; S.user.realName = name; S.user.payAccount = acc;
      S.withdrawals.unshift({ id: uid('w'), amount: amt, method, account: acc.slice(0, 3) + '****' + acc.slice(-4), name, ts: Date.now(), status: '待结算' });
      pushMsg('提现申请已提交', `¥${fmtMoney(amt)} 已提交，预计 T+1 打款到 ${method}（演示版不会真实打款）。`);
      save(); toast('提现申请已提交'); render();
    });
  } };
}

/* ================= 登录 ================= */
let loginTimer = null;
function viewLogin(arg) {
  const backTo = (arg || '').replace(/^task\//, '');
  const top = topBack('登录');
  const body = `
    <div style="text-align:center;padding:26px 0 10px">
      <div class="logo" style="margin:0 auto;width:56px;height:56px;border-radius:18px;font-size:24px">轻</div>
      <h1 style="font-size:20px;margin-top:14px">欢迎来到轻单</h1>
      <div class="small muted" style="margin-top:4px">未注册的手机号将自动创建账号</div>
    </div>
    <div class="label">手机号</div>
    <div class="field"><input id="l-phone" inputmode="numeric" maxlength="11" placeholder="请输入 11 位手机号"></div>
    <div class="label">验证码</div>
    <div class="field row"><input id="l-code" inputmode="numeric" maxlength="6" placeholder="6 位验证码" style="flex:1"><button class="suffix" id="l-send">获取验证码</button></div>
    <label class="row small" style="margin-top:14px;align-items:flex-start;gap:8px">
      <input type="checkbox" id="l-agree" style="margin-top:3px"><span class="muted">我已阅读并同意 <a href="#/legal">《用户协议》</a> 和 <a href="#/legal">《隐私政策》</a></span>
    </label>
    <button class="btn primary block" id="l-submit" style="margin-top:18px">登录</button>
    <div class="demo-banner">演示提示：不会真的发送短信，验证码固定为 <strong>123456</strong>；数据仅保存在本机浏览器。</div>`;
  return { top, tabbar: false, body, after: () => {
    const phoneEl = $('#l-phone'), codeEl = $('#l-code'), sendBtn = $('#l-send');
    sendBtn.addEventListener('click', () => {
      const p = phoneEl.value.trim();
      if (!/^1\d{10}$/.test(p)) return toast('请输入正确的 11 位手机号');
      let n = 60; sendBtn.disabled = true; sendBtn.style.opacity = '.5'; sendBtn.textContent = `${n}s 后重发`;
      toast('验证码已发送（演示：123456）');
      clearInterval(loginTimer);
      loginTimer = setInterval(() => {
        n -= 1; if (n <= 0) { clearInterval(loginTimer); sendBtn.disabled = false; sendBtn.style.opacity = '1'; sendBtn.textContent = '获取验证码'; }
        else sendBtn.textContent = `${n}s 后重发`;
      }, 1000);
    });
    $('#l-submit').addEventListener('click', () => {
      const p = phoneEl.value.trim(), c = codeEl.value.trim();
      if (!/^1\d{10}$/.test(p)) return toast('请输入正确的 11 位手机号');
      if (c !== '123456') return toast('验证码错误（演示：123456）');
      if (!$('#l-agree').checked) return toast('请先勾选同意用户协议与隐私政策');
      S.user = blankUser(p);
      pushMsg('欢迎加入轻单', '完成手机号绑定即可开始抢单。任务通过审核后奖金立即进入可提现余额。');
      save(); toast('登录成功');
      go(backTo ? '#/task/' + backTo : '#/home');
    });
  } };
}

/* ================= 消息 / 设置 / 关于 / 协议 / 反馈 / 发布 ================= */
function viewMessages() {
  const top = topBack('我的消息', S.msgs.length ? '全部已读' : '');
  if (!S.msgs.length) return { top, topLine: true, tabbar: true, body: `<div class="empty"><div class="big">📭</div>消息空空如也～</div>` };
  const body = S.msgs.map((m) => `<div class="card" style="margin-top:10px;${m.read ? 'opacity:.72' : ''}">
      <div class="between"><div class="bold" style="font-size:14.5px">${m.read ? '' : '<span style="color:#B42318">● </span>'}${esc(m.title)}</div><div class="tiny muted">${fmtTime(m.ts)}</div></div>
      <div class="small muted" style="margin-top:6px;line-height:1.65">${esc(m.body)}</div>
    </div>`).join('');
  return { top, topLine: true, tabbar: true, body, after: () => {
    setTimeout(() => { S.msgs.forEach((m) => { m.read = true; }); save(); }, 600);
    const r = document.querySelector('.topbar .right');
    if (r && S.msgs.length) r.addEventListener('click', () => { S.msgs.forEach((m) => { m.read = true; }); save(); toast('已全部标为已读'); render(); });
  } };
}
function viewSettings() {
  const top = topBack('设置');
  const u = S.user;
  const body = `
    <div class="menu" style="margin-top:12px">
      <button id="s-push"><span class="ico">🔔</span>消息通知<span class="arrow" style="margin-left:auto">${S.settings.push ? '已开启' : '已关闭'}</span></button>
      <button id="s-clear"><span class="ico">🧹</span>清除缓存（本地数据）<span class="arrow">›</span></button>
      <button data-go="#/about"><span class="ico">ℹ️</span>关于我们<span class="arrow">›</span></button>
      <button data-go="#/legal"><span class="ico">📄</span>用户协议与隐私政策<span class="arrow">›</span></button>
    </div>
    ${u ? `<button class="btn ghost block" id="s-logout" style="margin-top:16px">退出登录</button>
    <button class="btn danger block" id="s-cancel" style="margin-top:10px">注销账号</button>` : ''}
    <div class="demo-banner">演示版：没有接入任何第三方统计、推送或广告 SDK。</div>`;
  return { top, topLine: true, tabbar: false, body, after: () => {
    $('#s-push').addEventListener('click', () => { S.settings.push = !S.settings.push; save(); render(); toast(S.settings.push ? '通知已开启' : '通知已关闭'); });
    $('#s-clear').addEventListener('click', () => {
      sheet(`<h3>清除本地数据？</h3><p>将清空报名记录、余额、消息等本机数据（不可恢复），并回到未登录状态。</p><div class="acts"><button class="btn ghost" id="s-no">取消</button><button class="btn danger" id="s-yes">确认清除</button></div>`);
      $('#s-no').addEventListener('click', closeSheet);
      $('#s-yes').addEventListener('click', () => { closeSheet(); localStorage.removeItem(STORE_KEY); S = newState(); save(); toast('已清除'); go('#/home'); });
    });
    const lo = $('#s-logout');
    if (lo) lo.addEventListener('click', () => {
      sheet(`<h3>退出当前账号？</h3><p>退出后本机仍保留你的报名记录，再次用同一手机号登录即可恢复。</p><div class="acts"><button class="btn ghost" id="s-no">取消</button><button class="btn primary" id="s-yes">退出登录</button></div>`);
      $('#s-no').addEventListener('click', closeSheet);
      $('#s-yes').addEventListener('click', () => { const keep = { apps: S.apps, tasks: S.tasks, msgs: S.msgs, withdrawals: S.withdrawals }; S.user = null; Object.assign(S, keep); save(); closeSheet(); toast('已退出登录'); go('#/mine'); });
    });
    const ca = $('#s-cancel');
    if (ca) ca.addEventListener('click', () => {
      sheet(`<h3>确认注销账号？</h3><p>注销后该手机号下的报名记录、余额、消息将被全部清空，且无法恢复。</p><div class="acts"><button class="btn ghost" id="s-no">取消</button><button class="btn danger" id="s-yes">确认注销</button></div>`);
      $('#s-no').addEventListener('click', closeSheet);
      $('#s-yes').addEventListener('click', () => { closeSheet(); localStorage.removeItem(STORE_KEY); S = newState(); save(); toast('账号已注销'); go('#/home'); });
    });
  } };
}
function viewAbout() {
  const top = topBack('关于我们');
  const body = `
    <div style="text-align:center;padding:22px 0 6px">
      <div class="logo" style="margin:0 auto;width:56px;height:56px;border-radius:18px;font-size:24px">轻</div>
      <div class="bold" style="margin-top:10px;font-size:17px">轻单</div>
      <div class="tiny muted">微任务悬赏 · 演示版 v0.1.0</div>
    </div>
    <div class="card">
      <div class="small" style="line-height:1.75">
        轻单是一个「发悬赏—接任务—交凭证—验收付」的微任务平台演示：企业发单，个人就近接单，平台托管赏金并在验收后即时到账。<br><br>
        本演示版为<strong>独立原创实现</strong>：界面、文案、代码均为新写；不包含任何第三方统计、推送或广告 SDK；不连接任何服务器，所有数据只保存在本机浏览器；不涉及真实资金、真实支付与真实提现。
      </div>
    </div>
    <div class="section-title">改动与合规说明</div>
    <div class="card"><ul class="notice" style="margin:0;padding-left:18px">
      <li>赏金托管 + 验收即付 + 提现规则公开（满 10 元、T+1）。</li>
      <li>信用分体系：通过 +5、驳回 -2、放弃/过期 -3，高分可接高价单。</li>
      <li>审核驳回后可补交 1 次，并可申诉 1 次。</li>
      <li>隐私最小化：不采集设备标识（IDFA/IDFV），不接埋点，上传图片在本地压缩。</li>
      <li>发单方须企业实名认证；禁止刷单炒信、虚假交易类任务。</li>
    </ul></div>
    <div class="section-title">联系客服</div>
    <div class="card"><div class="small">客服邮箱：support@qingdan.example（演示占位）<br>工作时间：工作日 10:00–18:00</div></div>`;
  return { top, topLine: true, tabbar: true, body };
}
function viewLegal() {
  const top = topBack('协议与隐私');
  const body = `
    <div class="card" style="margin-top:6px"><div class="legal"><strong>用户协议（演示版摘要）</strong>
1. 本应用为演示产品，不提供真实的悬赏、结算、提现服务。
2. 演示版数据仅存储在你当前设备的浏览器中，清除浏览器数据即视为注销。
3. 禁止利用本产品结构从事刷单炒信、虚假评价、买卖个人信息等违法违规活动。
4. 你在真实运营环境中使用本产品结构时，须自行取得相应经营资质并履行平台责任。</div></div>
    <div class="card" style="margin-top:12px"><div class="legal"><strong>隐私政策（演示版摘要）</strong>
1. 我们只在本机保存：手机号、昵称、报名记录、你主动上传的凭证图片与文字说明。
2. 不采集设备标识符（IDFA / IDFV / MAC），不做行为埋点，不接入任何第三方 SDK。
3. 上传的图片会先在本地压缩再保存，仅用于本演示的展示。
4. 你可以随时在「我的 → 设置 → 清除缓存 / 注销账号」删除本机全部数据。</div></div>
    <div class="demo-banner">以上为演示摘要，不构成法律文件。真实上线前须由法务按《个人信息保护法》《网络安全法》《网络交易监督管理办法》等出具正式文本。</div>`;
  return { top, topLine: true, tabbar: false, body };
}
function viewFeedback() {
  const top = topBack('意见反馈');
  const body = `
    <div class="label">反馈内容</div>
    <textarea id="f-text" class="field" style="width:100%;height:140px" placeholder="请描述你遇到的问题或建议（至少 5 个字）"></textarea>
    <div class="label">联系方式（选填）</div>
    <div class="field"><input id="f-contact" placeholder="手机号或邮箱"></div>
    <button class="btn primary block" id="f-submit" style="margin-top:16px">提交</button>
    ${S.feedbacks.length ? `<div class="section-title">我的反馈记录</div>${S.feedbacks.map((f) => `<div class="card" style="margin-top:8px"><div class="small">${esc(f.text)}</div><div class="tiny muted" style="margin-top:6px">${fmtTime(f.ts)} · ${f.contact ? esc(f.contact) : '未留联系方式'}</div></div>`).join('')}` : ''}`;
  return { top, topLine: true, tabbar: false, body, after: () => {
    $('#f-submit').addEventListener('click', () => {
      const txt = $('#f-text').value.trim();
      if (txt.length < 5) return toast('请至少写 5 个字');
      S.feedbacks.unshift({ id: uid('f'), text: txt, contact: $('#f-contact').value.trim(), ts: Date.now() });
      save(); toast('提交成功，感谢你的反馈'); render();
    });
  } };
}
function viewPublish() {
  const top = topBack('发布悬赏');
  const body = `
    <div class="card" style="margin-top:6px">
      <div class="bold">悬赏任务仅限企业发布</div>
      <div class="small muted" style="margin-top:6px;line-height:1.7">企业发布需完成实名与资质审核（营业执照、对公账户），审核通过后由商务开通发单权限。个人暂不支持发布悬赏。</div>
    </div>
    <div class="label">公司名称</div>
    <div class="field"><input id="p-company" placeholder="营业执照上的全称"></div>
    <div class="label">联系人 / 手机号</div>
    <div class="field"><input id="p-contact" placeholder="联系人姓名与手机号"></div>
    <div class="label">需求说明</div>
    <textarea id="p-desc" class="field" style="width:100%;height:110px" placeholder="例如：需要 50 家门店的门头拍照核验，每单预算 3 元，3 天内完成"></textarea>
    <div class="label">单笔预算（元）</div>
    <div class="field"><input id="p-budget" type="number" inputmode="decimal" placeholder="例如 3"></div>
    <button class="btn primary block" id="p-submit" style="margin-top:16px">提交合作意向</button>
    <div class="demo-banner">演示版不会真正提交，只在本机记录。</div>
    ${S.publishReqs.length ? `<div class="section-title">已提交的合作意向</div>${S.publishReqs.map((r) => `<div class="card" style="margin-top:8px"><div class="small bold">${esc(r.company)}</div><div class="tiny muted" style="margin-top:4px">${esc(r.contact)} · 预算 ¥${esc(r.budget)} · ${fmtTime(r.ts)}</div></div>`).join('')}` : ''}`;
  return { top, topLine: true, tabbar: true, body, after: () => {
    $('#p-submit').addEventListener('click', () => {
      const company = $('#p-company').value.trim(), contact = $('#p-contact').value.trim(), desc = $('#p-desc').value.trim(), budget = $('#p-budget').value.trim();
      if (company.length < 2) return toast('请填写公司名称');
      if (contact.length < 5) return toast('请填写联系人及手机号');
      if (desc.length < 5) return toast('请简单描述需求');
      S.publishReqs.unshift({ id: uid('p'), company, contact, desc, budget: budget || '面议', ts: Date.now() });
      save(); toast('已提交，商务将在 1 个工作日内联系（演示）'); render();
    });
  } };
}

/* ================= 全局事件 ================= */
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); go(g.dataset.go); return; }
  const bk = e.target.closest('[data-back]');
  if (bk) { e.preventDefault(); history.length > 1 ? history.back() : go('#/home'); }
});
window.addEventListener('hashchange', render);

/* ================= 启动 ================= */
load();
expireApps();
bindApplyActions();
if (!location.hash) location.hash = '#/home';
render();
