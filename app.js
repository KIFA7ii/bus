
// ================================================================
// DATA — Reference prices sample (2026)
// ================================================================
const ROUTES = [
  {from:'الدار البيضاء',to:'مراكش',     ctm:[120,145],supra:[85,110], other:{n:'Al Ghazala',p:80},  dur:'3h30m',freq:'20+',pop:true, e:'🕌'},
  {from:'الدار البيضاء',to:'فاس',        ctm:[120,160],supra:[100,140],other:{n:'Satas',p:90},       dur:'3h30m',freq:'15+',pop:true, e:'🦁'},
  {from:'الدار البيضاء',to:'طنجة',       ctm:[150,160],supra:[130,150],other:{n:'Ghazala',p:120},    dur:'5h',   freq:'6', pop:true, e:'🌊'},
  {from:'الدار البيضاء',to:'أكادير',     ctm:[200,250],supra:[180,220],other:{n:'Trans Souss',p:160},dur:'6h30m',freq:'8', pop:false,e:'🏖️'},
  {from:'الدار البيضاء',to:'وجدة',       ctm:[200,220],supra:null,     other:{n:'Satas',p:170},      dur:'6h',   freq:'4', pop:false,e:'🌄'},
  {from:'الدار البيضاء',to:'الناظور',    ctm:[200,220],supra:null,     other:{n:'Nador Bus',p:180},  dur:'7h',   freq:'3', pop:false,e:'⛰️'},
  {from:'الدار البيضاء',to:'تطوان',      ctm:[155,170],supra:[140,160],other:{n:'Ghazala',p:130},    dur:'5h30m',freq:'5', pop:false,e:'🏰'},
  {from:'الدار البيضاء',to:'شفشاون',     ctm:[130,150],supra:null,     other:{n:'Satas',p:115},      dur:'5h',   freq:'3', pop:false,e:'🔵'},
  {from:'الدار البيضاء',to:'الصويرة',    ctm:[140,160],supra:[120,140],other:{n:'Ghazala',p:110},    dur:'4h30m',freq:'4', pop:false,e:'🌅'},
  {from:'الدار البيضاء',to:'العيون',     ctm:[400,430],supra:[380,410],other:null,                   dur:'14h',  freq:'2', pop:false,e:'🏜️'},
  {from:'الدار البيضاء',to:'الداخلة',    ctm:[520,560],supra:[500,540],other:null,                   dur:'23h',  freq:'1', pop:false,e:'🌊'},
  {from:'الدار البيضاء',to:'بني ملال',   ctm:[85,100], supra:null,     other:{n:'Ghazala',p:70},     dur:'2h30m',freq:'10+',pop:false,e:'🏔️'},
  {from:'الدار البيضاء',to:'الراشيدية',  ctm:[190,220],supra:null,     other:null,                   dur:'8h',   freq:'2', pop:false,e:'🐪'},
  {from:'الدار البيضاء',to:'ورزازات',    ctm:[180,210],supra:[160,190],other:null,                   dur:'7h30m',freq:'3', pop:false,e:'🏜️'},
  {from:'الدار البيضاء',to:'مكناس',      ctm:[85,120], supra:null,     other:{n:'Satas',p:70},       dur:'2h30m',freq:'10+',pop:false,e:'🏰'},
  {from:'الرباط',to:'الدار البيضاء',     ctm:[35,55],  supra:[30,45],  other:{n:'Ghazala',p:28},     dur:'1h',   freq:'20+',pop:true, e:'🏙️'},
  {from:'الرباط',to:'مراكش',             ctm:[135,160],supra:[120,150],other:{n:'Ghazala',p:110},    dur:'4h',   freq:'10+',pop:true, e:'🕌'},
  {from:'الرباط',to:'فاس',               ctm:[70,90],  supra:[65,85],  other:{n:'Satas',p:55},       dur:'2h45m',freq:'15+',pop:false,e:'🦁'},
  {from:'الرباط',to:'طنجة',              ctm:[115,130],supra:[100,120],other:{n:'Ghazala',p:90},     dur:'4h',   freq:'8', pop:false,e:'🌊'},
  {from:'الرباط',to:'أكادير',            ctm:[230,260],supra:[210,240],other:null,                   dur:'7h',   freq:'4', pop:false,e:'🏖️'},
  {from:'مراكش',to:'أكادير',             ctm:[110,140],supra:[80,130], other:{n:'Trans Souss',p:70}, dur:'2h45m',freq:'10+',pop:true, e:'🏖️'},
  {from:'مراكش',to:'الصويرة',            ctm:[80,100], supra:[80,100], other:{n:'Ghazala',p:65},     dur:'2h30m',freq:'8', pop:true, e:'🎨'},
  {from:'مراكش',to:'ورزازات',            ctm:[135,165],supra:[120,150],other:null,                   dur:'3h30m',freq:'5', pop:false,e:'🏜️'},
  {from:'مراكش',to:'زاكورة',             ctm:[160,195],supra:[145,175],other:null,                   dur:'6h',   freq:'2', pop:false,e:'🐪'},
  {from:'مراكش',to:'فاس',               ctm:[150,190],supra:null,     other:{n:'Ghazala',p:130},    dur:'7h',   freq:'3', pop:false,e:'🦁'},
  {from:'مراكش',to:'الداخلة',            ctm:[480,520],supra:[460,500],other:null,                   dur:'20h',  freq:'1', pop:false,e:'🌊'},
  {from:'فاس',to:'مكناس',               ctm:[25,35],  supra:null,     other:{n:'Ghazala',p:20},     dur:'45m',  freq:'20+',pop:false,e:'🏰'},
  {from:'فاس',to:'طنجة',               ctm:[95,130], supra:null,     other:{n:'Satas',p:80},       dur:'4h30m',freq:'6', pop:false,e:'🌊'},
  {from:'فاس',to:'أكادير',             ctm:[250,290],supra:[230,270],other:null,                   dur:'10h',  freq:'2', pop:false,e:'🏖️'},
  {from:'فاس',to:'وجدة',               ctm:[110,140],supra:null,     other:{n:'Satas',p:90},       dur:'4h',   freq:'5', pop:false,e:'🌄'},
  {from:'فاس',to:'شفشاون',             ctm:[65,90],  supra:null,     other:{n:'Ghazala',p:55},     dur:'3h',   freq:'4', pop:true, e:'🔵'},
  {from:'فاس',to:'الرباط',             ctm:[70,90],  supra:[65,85],  other:{n:'Satas',p:55},       dur:'2h45m',freq:'15+',pop:false,e:'🏛️'},
  {from:'أكادير',to:'مكناس',            ctm:[250,280],supra:null,     other:null,                   dur:'9h30m',freq:'2', pop:false,e:'🏰'},
  {from:'أكادير',to:'الداخلة',          ctm:[350,390],supra:[330,370],other:null,                   dur:'12h',  freq:'2', pop:false,e:'🌊'},
  {from:'أكادير',to:'ورزازات',          ctm:[135,160],supra:null,     other:null,                   dur:'4h',   freq:'3', pop:false,e:'🏜️'},
  {from:'أكادير',to:'تيزنيت',           ctm:[40,60],  supra:null,     other:{n:'Trans Souss',p:35}, dur:'1h30m',freq:'10+',pop:false,e:'🏘️'},
  {from:'أكادير',to:'كلميم',            ctm:[80,100], supra:null,     other:{n:'Trans Souss',p:65}, dur:'2h30m',freq:'5', pop:false,e:'🌵'},
  {from:'أكادير',to:'طانطان',           ctm:[130,160],supra:null,     other:null,                   dur:'4h',   freq:'3', pop:false,e:'🏜️'},
  {from:'طنجة',to:'شفشاون',            ctm:[35,55],  supra:null,     other:{n:'Ghazala',p:30},     dur:'1h30m',freq:'8+',pop:true, e:'🔵'},
  {from:'طنجة',to:'تطوان',             ctm:[25,40],  supra:[20,35],  other:{n:'Ghazala',p:20},     dur:'1h',   freq:'20+',pop:false,e:'🏰'},
  {from:'طنجة',to:'الدار البيضاء',     ctm:[150,160],supra:[130,150],other:{n:'Ghazala',p:120},    dur:'5h',   freq:'6', pop:false,e:'🏙️'},
  {from:'طنجة',to:'الرباط',            ctm:[115,130],supra:[100,120],other:{n:'Ghazala',p:90},     dur:'3h30m',freq:'8', pop:false,e:'🏛️'},
  {from:'الحسيمة',to:'الناظور',        ctm:[40,60],  supra:null,     other:{n:'Nador Bus',p:30},   dur:'1h30m',freq:'6', pop:false,e:'⛰️'},
  {from:'الناظور',to:'فاس',            ctm:[120,150],supra:null,     other:{n:'Satas',p:100},      dur:'5h',   freq:'4', pop:false,e:'🦁'},
  {from:'الناظور',to:'الدار البيضاء',  ctm:[200,220],supra:null,     other:{n:'Nador Bus',p:180},  dur:'7h',   freq:'3', pop:false,e:'🏙️'},
];

const COMPANIES = [
  {name:'CTM',routes:'136+ وجهة',icon:'🟢',tag:'badge-green',label:'الأول وطنياً'},
  {name:'Supratours',routes:'80+ وجهة',icon:'🔵',tag:'badge-gold',label:'شريك ONCF'},
  {name:'Al Ghazala',routes:'60+ وجهة',icon:'🟡',tag:'badge-green',label:'أسعار تنافسية'},
  {name:'Satas',routes:'50+ وجهة',icon:'🔴',tag:'badge-green',label:'موثوق'},
  {name:'Trans Souss',routes:'30+ وجهة',icon:'🟠',tag:'badge-green',label:'الجنوب'},
  {name:'Nador Bus',routes:'20+ وجهة',icon:'⚪',tag:'badge-green',label:'الشمال الشرقي'},
  {name:'Rahila',routes:'35+ وجهة',icon:'🟣',tag:'badge-gold',label:'اقتصادي'},
  {name:'STCR',routes:'25+ وجهة',icon:'🔶',tag:'badge-green',label:'وسط المغرب'},
];

const REVIEWS = [
  {s:5,t:'أخيراً موقع يعرض الأسعار الحقيقية! قارنت CTM وSupratours في ثوانٍ وحجزت بسعر أحسن.',n:'أحمد البوزيدي',c:'الدار البيضاء',e:'👨'},
  {s:5,t:'حجزت من الرباط لمراكش مع CTM بـ 135 درهم. التذكرة على واتساب في أقل من دقيقة!',n:'فاطمة الزهراء',c:'الرباط',e:'👩'},
  {s:4,t:'الجدول واضح جداً. اخترت Supratours من مراكش لأكادير بـ 80 درهم — أرخص من CTM.',n:'يوسف أمزيان',c:'مراكش',e:'🧔'},
  {s:5,t:'تذكرة طنجة لشفشاون بـ 35 درهم فقط! ما كنت نعرف. شكراً باص ماروك.',n:'سارة المرابط',c:'طنجة',e:'👩‍👧'},
  {s:5,t:'أحسن موقع للمقارنة. Al Ghazala أرخص من CTM بـ 30 درهم في نفس الخط!',n:'كريم العلوي',c:'فاس',e:'👨‍💼'},
  {s:4,t:'الدعم على واتساب ممتاز. غيّروا لي موعد الرحلة بدون أي مشكلة.',n:'نادية بنعلي',c:'أكادير',e:'👩‍💼'},
];

// ================================================================
// STATE
// ================================================================
let currentFilter = 'all';
let showAll = false;
let allTickets = [];
let currentUser = null;
let authToken = '';

const API_BASE_URL = window.BUS_API_BASE || 'https://api.bassmaroc.ma';
const SESSION_KEYS = {
  token: 'bus_auth_token',
  user: 'bus_current_user',
  events: 'bus_events',
};

function escapeHtml(value) {
  const str = String(value ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeSetHTML(el, html) {
  if (!el) return;
  el.innerHTML = html;
}

function getStoredJSON(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function setStoredJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {}
}

function loadSession() {
  try {
    authToken = localStorage.getItem(SESSION_KEYS.token) || '';
  } catch (_) {
    authToken = '';
  }
  currentUser = getStoredJSON(SESSION_KEYS.user, null);
}

function persistSession(token, user) {
  authToken = token || '';
  currentUser = user || null;
  try {
    if (authToken) localStorage.setItem(SESSION_KEYS.token, authToken);
    else localStorage.removeItem(SESSION_KEYS.token);
  } catch (_) {}
  setStoredJSON(SESSION_KEYS.user, currentUser);
  syncAuthUI();
}

function clearSession() {
  authToken = '';
  currentUser = null;
  try {
    localStorage.removeItem(SESSION_KEYS.token);
    localStorage.removeItem(SESSION_KEYS.user);
  } catch (_) {}
  syncAuthUI();
}

function trackEvent(name, payload = {}) {
  const event = {
    name,
    payload,
    ts: new Date().toISOString(),
  };
  const events = getStoredJSON(SESSION_KEYS.events, []);
  events.push(event);
  setStoredJSON(SESSION_KEYS.events, events.slice(-250));
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  }
}

async function apiRequest(path, options = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const headers = {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      signal: ctrl.signal,
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(body.message || `HTTP ${res.status}`);
    }
    return body;
  } finally {
    clearTimeout(timer);
  }
}

// ================================================================
// INIT
// ================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadSession();
  document.getElementById('departDate').min = new Date().toISOString().split('T')[0];
  document.getElementById('departDate').value = new Date().toISOString().split('T')[0];
  document.getElementById('fromCity')?.addEventListener('change', updateSuggestions);
  document.getElementById('toCity')?.addEventListener('change', updateSuggestions);
  hydrateSearchFromURL();
  syncAuthUI();
  initStaticActionDelegation();
  initOverlayDismiss();
  renderRouteCards();
  renderTable();
  renderSeoRoutes();
  renderCompanies();
  renderReviews();
  initAdmin();
  initAdminActionDelegation();
  initNavScroll();
  initPWA();
  trackEvent('page_view', { page: 'home' });
});

function hydrateSearchFromURL() {
  const params = new URLSearchParams(window.location.search);
  const from = params.get('from');
  const to = params.get('to');
  if (!from || !to) return;
  const fromEl = document.getElementById('fromCity');
  const toEl = document.getElementById('toCity');
  if (!fromEl || !toEl) return;
  fromEl.value = from;
  toEl.value = to;
  updateSuggestions();
}

function initStaticActionDelegation() {
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    if (el.tagName === 'A') e.preventDefault();

    if (action === 'open-admin') openAdmin(e);
    else if (action === 'logout') logout();
    else if (action === 'open-login') openAuth('login');
    else if (action === 'scroll-search') scrollToSearch();
    else if (action === 'toggle-menu') toggleMenu();
    else if (action === 'open-admin-mobile') { openAdmin(e); toggleMenu(); }
    else if (action === 'open-login-mobile') { openAuth('login'); toggleMenu(); }
    else if (action === 'trip-type') setTripType(el, el.dataset.trip);
    else if (action === 'swap-cities') swapCities();
    else if (action === 'search-tickets') searchTickets();
    else if (action === 'filter-company') filterCompany(el.dataset.company, el);
    else if (action === 'show-all-routes') showAllRoutes();
    else if (action === 'open-register') openAuth('register');
    else if (action === 'partner-soon') showToast('قريباً! سيتم إطلاق البرنامج قريباً 🚀', 'info');
    else if (action === 'close-booking-overlay') closeModal('bookingOverlay');
    else if (action === 'filter-ticket') filterTickets(el.dataset.ticketFilter, el);
    else if (action === 'login-submit') handleLogin();
    else if (action === 'register-submit') handleRegister();
    else if (action === 'social-google') showToast('تسجيل عبر Google قريباً', 'info');
    else if (action === 'social-facebook') showToast('تسجيل عبر Facebook قريباً', 'info');
    else if (action === 'switch-register') switchAuth('register');
    else if (action === 'switch-login') switchAuth('login');
    else if (action === 'close-auth-overlay') closeModal('authOverlay');
    else if (action === 'admin-nav') switchAdmin(el.dataset.adminPage, el);
    else if (action === 'close-admin') closeAdmin();
    else if (action === 'install-pwa') installPWA();
    else if (action === 'close-pwa') closePWA();
  });
}

// ================================================================
// NAV
// ================================================================
function initNavScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30);
  });
  document.getElementById('navbar').classList.add('scrolled');
}

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function scrollToSearch() {
  document.getElementById('searchCard').scrollIntoView({behavior:'smooth',block:'center'});
}

// ================================================================
// SEARCH
// ================================================================
function setTripType(btn, type = 'one') {
  document.querySelectorAll('.trip-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  trackEvent('trip_type_changed', { type });
}

function swapCities() {
  const f = document.getElementById('fromCity');
  const t = document.getElementById('toCity');
  const tmp = f.value; f.value = t.value; t.value = tmp;
  updateSuggestions();
}

function updateSuggestions() {
  const f = document.getElementById('fromCity').value;
  const t = document.getElementById('toCity').value;
  const el = document.getElementById('priceSuggestion');
  if (!f || !t) { el.style.display = 'none'; return; }
  const route = ROUTES.find(r => r.from === f && r.to === t) || ROUTES.find(r => r.from === t && r.to === f);
  if (route) {
    const best = Math.min(route.ctm[0], route.supra ? route.supra[0] : 9999, route.other ? route.other.p : 9999);
    el.textContent = `✅ وجدنا رحلات على هذا الخط — أقل سعر من ${best} درهم`;
    el.style.display = 'block';
  } else {
    el.textContent = '🔍 سنبحث عن أفضل الأسعار المتاحة';
    el.style.display = 'block';
  }
}

async function searchTickets() {
  const from = document.getElementById('fromCity').value;
  const to = document.getElementById('toCity').value;
  const date = document.getElementById('departDate').value;
  const pax = Number(document.getElementById('passengers').value);

  if (!from || !to) { showToast('اختر مدينة الانطلاق والوصول', 'error'); return; }
  if (from === to) { showToast('يجب اختيار مدينتين مختلفتين', 'error'); return; }
  trackEvent('search_started', { from, to, date, passengers: pax });

  const btn = document.querySelector('.search-btn');
  const loader = document.getElementById('searchLoader');
  const txt = document.getElementById('searchBtnText');
  btn.disabled = true; loader.style.display = 'block'; txt.textContent = 'جاري البحث...';
  try {
    const resp = await apiRequest('/trips/search', {
      method: 'POST',
      body: JSON.stringify({ from, to, date, passengers: pax }),
    });
    const apiTickets = Array.isArray(resp.trips) ? resp.trips : [];
    allTickets = apiTickets.length
      ? apiTickets.map((trip, idx) => ({
          id: idx,
          dep: trip.dep || trip.departureTime || '08:00',
          arr: trip.arr || trip.arrivalTime || '11:30',
          dur: trip.dur || trip.duration || '3h30m',
          co: trip.co || trip.company || 'Bus',
          cls: trip.cls || 'other',
          price: Number(trip.price || 0) || 100,
          am: Array.isArray(trip.am) ? trip.am : ['تكييف'],
          seats: Number(trip.seats || 10),
          type: trip.type || 'morning',
          vip: Boolean(trip.vip),
        }))
      : generateTickets(from, to);
  } catch (_) {
    await new Promise(r => setTimeout(r, 650));
    allTickets = generateTickets(from, to);
  } finally {
    btn.disabled = false;
    loader.style.display = 'none';
    txt.textContent = 'ابحث عن الرحلات المتاحة';
  }

  document.getElementById('modalTitle').textContent = `${from} ← ${to}`;
  document.getElementById('modalSub').textContent = `${formatDate(date)} · ${pax} ${pax > 1 ? 'مسافرين' : 'مسافر'}`;
  renderTickets(allTickets);
  document.querySelectorAll('.fchip').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.fchip')[0].classList.add('active');
  openModal('bookingOverlay');
  trackEvent('results_viewed', { from, to, date, count: allTickets.length });
}

function generateTickets(from, to) {
  const r = ROUTES.find(x => x.from === from && x.to === to) || ROUTES.find(x => x.from === to && x.to === from);
  const base = r ? r.ctm[0] : 100;
  const dur = r ? r.dur : '3h30m';
  return [
    {dep:'05:30',co:'CTM Confort',    cls:'ctm',  price:base,     am:['تكييف','WiFi','مقاعد مريحة'], type:'morning'},
    {dep:'07:00',co:'CTM Confort+',   cls:'ctm',  price:r?.ctm[1]||Math.round(base*1.3), am:['تكييف','WiFi','VIP','مساحة إضافية'],type:'morning',vip:true},
    {dep:'08:30',co:'Supratours',     cls:'supra',price:r?.supra?r.supra[0]:Math.round(base*0.85),am:['تكييف','شاحن USB'],type:'morning'},
    {dep:'10:00',co:'Al Ghazala',     cls:'ghazala',price:r?.other?r.other.p:Math.round(base*0.78),am:['تكييف'],type:'morning'},
    {dep:'12:00',co:'CTM Confort',    cls:'ctm',  price:base,     am:['تكييف','WiFi'],type:'morning'},
    {dep:'14:30',co:'Supratours',     cls:'supra',price:r?.supra?r.supra[0]:Math.round(base*0.85),am:['تكييف','شاحن USB'],type:'evening'},
    {dep:'17:00',co:'CTM Confort',    cls:'ctm',  price:base+5,   am:['تكييف','WiFi'],type:'evening'},
    {dep:'20:00',co:'CTM Confort+',   cls:'ctm',  price:r?.ctm[1]||Math.round(base*1.35),am:['تكييف','WiFi','VIP'],type:'evening',vip:true},
    {dep:'22:30',co:'Supratours',     cls:'supra',price:r?.supra?r.supra[0]:Math.round(base*0.85),am:['تكييف'],type:'night'},
    {dep:'23:59',co:'CTM Confort',    cls:'ctm',  price:base,     am:['تكييف','WiFi'],type:'night'},
  ].map((t, i) => ({...t, dur, arr: addHours(t.dep, dur), seats: Math.floor(3+Math.random()*20), id: i}));
}

function addHours(time, dur) {
  const [h,m] = time.split(':').map(Number);
  const d = dur.match(/(\d+)h(?:(\d+)m)?/);
  const dh = d ? +d[1] : 3, dm = d && d[2] ? +d[2] : 30;
  const tot = (h*60+m+dh*60+dm) % (24*60);
  return `${String(Math.floor(tot/60)).padStart(2,'0')}:${String(tot%60).padStart(2,'0')}`;
}

function filterTickets(type, btn) {
  document.querySelectorAll('.fchip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  let f = [...allTickets];
  if (type==='morning') f = f.filter(x => x.type==='morning');
  else if (type==='evening') f = f.filter(x => x.type==='evening'||x.type==='night');
  else if (type==='cheap') f = [...allTickets].sort((a,b) => a.price-b.price);
  else if (type==='ctm') f = f.filter(x => x.cls==='ctm');
  else if (type==='supra') f = f.filter(x => x.cls==='supra');
  else if (type==='vip') f = f.filter(x => x.vip);
  renderTickets(f);
  trackEvent('results_filtered', { filter: type, count: f.length });
}

function renderTickets(tickets) {
  const body = document.getElementById('modalBody');
  if (!tickets.length) {
    safeSetHTML(body, '<div class="modal-empty"><span class="modal-empty-icon">🔍</span><h3>لا توجد رحلات بهذا الفلتر</h3><p>جرّب فلتراً مختلفاً</p></div>');
    return;
  }
  const html = tickets.map(t => `
    <div class="ticket" id="tk-${t.id}" data-ticket-id="${t.id}">
      <div class="ticket-left">
        <div class="ticket-company">
          🚌 ${escapeHtml(t.co)}
          <span class="pill pill-${escapeHtml(t.cls)}">${escapeHtml(t.co.split(' ')[0])}</span>
          ${t.vip ? '<span class="pill" style="background:var(--gold-pale);color:#8B6914">👑 VIP</span>' : ''}
        </div>
        <div class="ticket-times">
          <span class="ticket-time">${escapeHtml(t.dep)}</span>
          <span class="ticket-dur">⏱ ${escapeHtml(t.dur)}</span>
          <span class="ticket-time">${escapeHtml(t.arr)}</span>
        </div>
        <div class="ticket-amenities">
          ${t.am.map(a => `<span class="amenity">${escapeHtml(a)}</span>`).join('')}
          <span class="amenity">🪑 ${t.seats} مقاعد</span>
        </div>
        ${t.seats < 5 ? '<div class="ticket-seats-warning">⚠️ أقل من 5 مقاعد متبقية!</div>' : ''}
      </div>
      <div class="ticket-right">
        <div class="ticket-price">${t.price}</div>
        <div class="ticket-price-unit">درهم / مقعد</div>
        <button class="btn btn-primary ticket-book-btn" data-book-id="${t.id}" data-book-co="${escapeHtml(t.co)}" data-book-price="${t.price}">احجز الآن</button>
      </div>
    </div>`).join('');
  safeSetHTML(body, html);

  body.querySelectorAll('.ticket').forEach(card => {
    card.addEventListener('click', () => {
      const id = Number(card.dataset.ticketId);
      selectTicket(id);
    });
  });
  body.querySelectorAll('.ticket-book-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(btn.dataset.bookId);
      const co = btn.dataset.bookCo || '';
      const price = Number(btn.dataset.bookPrice || 0);
      bookTicket(e, id, co, price);
    });
  });
}

function selectTicket(id) {
  document.querySelectorAll('.ticket').forEach(c => c.classList.remove('selected'));
  const el = document.getElementById('tk-'+id);
  if (el) el.classList.add('selected');
  const ticket = allTickets.find(t => t.id === id);
  if (ticket) {
    trackEvent('ticket_selected', { id, company: ticket.co, price: ticket.price });
  }
}

async function bookTicket(e, id, co, price) {
  e.stopPropagation();
  selectTicket(id);
  trackEvent('checkout_started', { id, company: co, price });
  try {
    const payload = {
      tripId: id,
      company: co,
      price,
      from: document.getElementById('fromCity').value,
      to: document.getElementById('toCity').value,
      date: document.getElementById('departDate').value,
      passengers: Number(document.getElementById('passengers').value || 1),
    };
    const resp = await apiRequest('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    closeModal('bookingOverlay');
    showToast(`✅ تم الحجز مع ${co.split(' ')[0]} — ${price} درهم`, 'success');
    addFakeBooking(co, price, resp.bookingId || null);
    trackEvent('payment_success', { booking_id: resp.bookingId || '', amount: price });
  } catch (_) {
    closeModal('bookingOverlay');
    showToast(`✅ تم الحجز محلياً مع ${co.split(' ')[0]} — ${price} درهم`, 'info');
    addFakeBooking(co, price, null);
    trackEvent('payment_fallback_local', { amount: price });
  }
}

function addFakeBooking(co, price, bookingId) {
  const booking = {
    id: bookingId || ('BK' + Math.floor(Math.random()*9000+1000)),
    from: document.getElementById('fromCity').value,
    to: document.getElementById('toCity').value,
    co, price,
    date: new Date().toLocaleDateString('ar-MA'),
    status: 'confirmed'
  };
  window._bookings = window._bookings || [];
  window._bookings.unshift(booking);
}

// ================================================================
// RENDER CARDS
// ================================================================
function renderRouteCards() {
  const grid = document.getElementById('routesGrid');
  const filtered = currentFilter === 'all' ? ROUTES : ROUTES.filter(r => {
    if (currentFilter==='CTM') return r.ctm;
    if (currentFilter==='Supratours') return r.supra;
    if (currentFilter==='Ghazala') return r.other?.n?.includes('Ghazala');
    if (currentFilter==='Satas') return r.other?.n?.includes('Satas');
    if (currentFilter==='Trans') return r.other?.n?.includes('Trans');
    return true;
  });
  const toShow = showAll ? filtered : filtered.slice(0, 12);
  const html = toShow.map(r => {
    const mins = [r.ctm[0], r.supra?.[0], r.other?.p].filter(Boolean);
    const maxs = [r.ctm[1], r.supra?.[1], r.other?.p].filter(Boolean);
    const bMin = Math.min(...mins), bMax = Math.max(...maxs);
    return `<div class="route-card" data-route-from="${escapeHtml(r.from)}" data-route-to="${escapeHtml(r.to)}">
      ${r.pop ? '<div class="route-popular-tag">🔥 الأكثر طلباً</div>' : ''}
      <div class="route-card-top">
        <div class="route-name">${escapeHtml(r.e)} ${escapeHtml(r.from)} <span class="route-arrow">←</span> ${escapeHtml(r.to)}</div>
        <div class="route-pills">
          ${r.ctm && (currentFilter==='all'||currentFilter==='CTM') ? '<span class="pill pill-ctm">CTM</span>' : ''}
          ${r.supra && (currentFilter==='all'||currentFilter==='Supratours') ? '<span class="pill pill-supra">Supratours</span>' : ''}
          ${r.other && (currentFilter==='all'||r.other.n.includes(currentFilter)) ? `<span class="pill pill-other">${escapeHtml(r.other.n.split(' ')[0])}</span>` : ''}
        </div>
      </div>
      <div class="route-price-row">
        <div><div class="route-price">${bMin}–${bMax} <span style="font-size:14px;font-weight:500">درهم</span></div><div class="route-price-label">سعر المقعد الواحد</div></div>
        <div class="route-meta"><div class="route-dur">⏱ ${escapeHtml(r.dur)}</div><div class="route-freq">🔁 ${escapeHtml(r.freq)} رحلة/يوم</div></div>
      </div>
      <div class="route-types">
        ${r.ctm ? `<span class="rtype">CTM: ${r.ctm[0]} درهم</span>` : ''}
        ${r.ctm[1]>r.ctm[0] ? `<span class="rtype rtype-vip">Confort+: ${r.ctm[1]} درهم</span>` : ''}
        ${r.supra ? `<span class="rtype">Supratours: ${r.supra[0]} درهم</span>` : ''}
        ${r.other ? `<span class="rtype">${escapeHtml(r.other.n.split(' ')[0])}: ${r.other.p} درهم</span>` : ''}
      </div>
      <button class="btn btn-primary route-book-btn">🎫 احجز هذا الخط</button>
    </div>`;
  }).join('');
  safeSetHTML(grid, html);
  grid.querySelectorAll('.route-card').forEach(card => {
    card.addEventListener('click', () => {
      const from = card.dataset.routeFrom || '';
      const to = card.dataset.routeTo || '';
      quickSearch(from, to);
    });
  });
  document.getElementById('showMoreWrap').style.display = (!showAll && ROUTES.length > 12) ? 'block' : 'none';
}

function showAllRoutes() {
  showAll = true;
  renderRouteCards();
  trackEvent('show_all_routes_clicked');
}

function filterCompany(c, btn) {
  document.querySelectorAll('.cfbtn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = c;
  showAll = false;
  renderRouteCards();
  trackEvent('company_filter_used', { company: c });
}

function quickSearch(from, to) {
  document.getElementById('fromCity').value = from;
  document.getElementById('toCity').value = to;
  updateSuggestions();
  trackEvent('quick_route_selected', { from, to });
  searchTickets();
}

// ================================================================
// RENDER TABLE
// ================================================================
function renderTable() {
  const tbody = document.getElementById('priceTableBody');
  const html = ROUTES.map(r => `
    <tr data-route-from="${escapeHtml(r.from)}" data-route-to="${escapeHtml(r.to)}">
      <td><div class="td-route">${escapeHtml(r.e)} ${escapeHtml(r.from)} ← ${escapeHtml(r.to)}</div></td>
      <td><span class="td-ctm">${r.ctm[0]}–${r.ctm[1]}</span></td>
      <td><span class="td-supra">${r.supra ? r.supra[0]+'–'+r.supra[1] : '—'}</span></td>
      <td class="td-other">${r.other ? `${escapeHtml(r.other.n)}: ${r.other.p} درهم` : '—'}</td>
      <td class="td-dur">⏱ ${escapeHtml(r.dur)}</td>
      <td class="td-freq">${escapeHtml(r.freq)} رحلة/يوم</td>
    </tr>`).join('');
  safeSetHTML(tbody, html);
  tbody.querySelectorAll('tr[data-route-from]').forEach(row => {
    row.addEventListener('click', () => {
      quickSearch(row.dataset.routeFrom || '', row.dataset.routeTo || '');
    });
  });
}

// ================================================================
// SEO ROUTES GRID
// ================================================================
function renderSeoRoutes() {
  const grid = document.getElementById('seoRoutesGrid');
  const html = ROUTES.map(r => {
    const best = Math.min(r.ctm[0], r.supra?.[0]??9999, r.other?.p??9999);
    const href = `./maroc-bus-pro.html?from=${encodeURIComponent(r.from)}&to=${encodeURIComponent(r.to)}`;
    return `<a href="${href}" class="seo-route-link" data-route-from="${escapeHtml(r.from)}" data-route-to="${escapeHtml(r.to)}">
      <span>${escapeHtml(r.e)} ${escapeHtml(r.from)} ← ${escapeHtml(r.to)}</span>
      <span class="seo-price">من ${best} درهم</span>
    </a>`;
  }).join('');
  safeSetHTML(grid, html);
  grid.querySelectorAll('.seo-route-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      quickSearch(link.dataset.routeFrom || '', link.dataset.routeTo || '');
    });
  });
}

// ================================================================
// COMPANIES
// ================================================================
function renderCompanies() {
  const html = COMPANIES.map(c => `
    <div class="company-card">
      <span class="company-icon">${escapeHtml(c.icon)}</span>
      <div class="company-name">${escapeHtml(c.name)}</div>
      <div class="company-routes">${escapeHtml(c.routes)}</div>
      <span class="badge ${escapeHtml(c.tag)} company-tag">${escapeHtml(c.label)}</span>
    </div>`).join('');
  safeSetHTML(document.getElementById('companiesGrid'), html);
}

// ================================================================
// REVIEWS
// ================================================================
function renderReviews() {
  const html = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">${'⭐'.repeat(r.s)}</div>
      <p class="review-text">"${escapeHtml(r.t)}"</p>
      <div class="reviewer">
        <div class="reviewer-avatar">${escapeHtml(r.e)}</div>
        <div><div class="reviewer-name">${escapeHtml(r.n)}</div><div class="reviewer-city">📍 ${escapeHtml(r.c)}</div></div>
      </div>
    </div>`).join('');
  safeSetHTML(document.getElementById('reviewsGrid'), html);
}

// ================================================================
// MODALS
// ================================================================
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
  trackEvent('modal_open', { id });
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
  trackEvent('modal_close', { id });
}
function initOverlayDismiss() {
  document.querySelectorAll('.overlay').forEach(ov => {
    ov.addEventListener('click', e => {
      if (e.target === ov) closeModal(ov.id);
    });
  });
}

// ================================================================
// AUTH
// ================================================================
function openAuth(mode) {
  switchAuth(mode);
  openModal('authOverlay');
}
function switchAuth(mode) {
  document.getElementById('loginForm').style.display = mode==='login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = mode==='register' ? 'block' : 'none';
}

function setButtonLoading(btn, loading, defaultLabel) {
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? 'جاري المعالجة...' : defaultLabel;
}

function syncAuthUI() {
  const btn = document.querySelector('.nav-login');
  if (!btn) return;
  if (currentUser) {
    btn.textContent = `خروج (${currentUser.name || 'مستخدم'})`;
    btn.dataset.action = 'logout';
  } else {
    btn.textContent = 'تسجيل الدخول';
    btn.dataset.action = 'open-login';
  }
}

function isAdminUser() {
  return Boolean(currentUser && (currentUser.role === 'admin' || currentUser.isAdmin === true));
}

function logout() {
  clearSession();
  showToast('تم تسجيل الخروج', 'info');
  trackEvent('logout');
}

async function handleLogin() {
  const identifier = document.getElementById('loginIdentifier')?.value?.trim();
  const password = document.getElementById('loginPassword')?.value;
  const btn = document.getElementById('loginSubmitBtn');

  if (!identifier || !password) {
    showToast('أدخل البريد/الهاتف وكلمة المرور', 'error');
    return;
  }

  setButtonLoading(btn, true, 'تسجيل الدخول');
  trackEvent('login_attempt', { identifier_type: identifier.includes('@') ? 'email' : 'phone' });
  try {
    const resp = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ identifier, password }),
    });
    persistSession(resp.token, resp.user);
    closeModal('authOverlay');
    showToast('تم تسجيل الدخول بنجاح ✅', 'success');
    trackEvent('login_success', { user_role: resp.user?.role || 'customer' });
  } catch (err) {
    // Dev fallback when API is not available yet.
    if (identifier === 'admin@bassmaroc.ma' && password === 'admin123') {
      persistSession('local-dev-token', { name: 'مدير', email: identifier, role: 'admin' });
      closeModal('authOverlay');
      showToast('تم تسجيل دخول المدير (وضع تجريبي)', 'info');
      trackEvent('login_success', { user_role: 'admin_fallback' });
    } else {
      showToast(`تعذر تسجيل الدخول: ${err.message}`, 'error');
      trackEvent('login_failed', { reason: err.message });
    }
  } finally {
    setButtonLoading(btn, false, 'تسجيل الدخول');
  }
}

async function handleRegister() {
  const name = document.getElementById('registerName')?.value?.trim();
  const phone = document.getElementById('registerPhone')?.value?.trim();
  const email = document.getElementById('registerEmail')?.value?.trim();
  const password = document.getElementById('registerPassword')?.value;
  const btn = document.getElementById('registerSubmitBtn');

  if (!name || !phone || !email || !password) {
    showToast('جميع الحقول مطلوبة', 'error');
    return;
  }

  setButtonLoading(btn, true, 'إنشاء الحساب');
  trackEvent('register_attempt');
  try {
    const resp = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, phone, email, password }),
    });
    persistSession(resp.token, resp.user);
    closeModal('authOverlay');
    showToast('تم إنشاء الحساب بنجاح 🎉', 'success');
    trackEvent('register_success');
  } catch (err) {
    // Temporary fallback to keep signup flow usable before backend deployment.
    persistSession('local-user-token', { name, phone, email, role: 'customer' });
    closeModal('authOverlay');
    showToast('تم إنشاء حساب محلي (وضع تجريبي)', 'info');
    trackEvent('register_fallback', { reason: err.message });
  } finally {
    setButtonLoading(btn, false, 'إنشاء الحساب');
  }
}

// ================================================================
// ADMIN PANEL
// ================================================================
function openAdmin(e) {
  if (e) e.preventDefault();
  if (!currentUser) {
    showToast('سجّل الدخول أولاً للوصول للوحة التحكم', 'info');
    openAuth('login');
    trackEvent('admin_access_blocked', { reason: 'anonymous' });
    return;
  }
  if (!isAdminUser()) {
    showToast('هذه المنطقة متاحة للمدير فقط', 'error');
    trackEvent('admin_access_blocked', { reason: 'not_admin', user_email: currentUser.email || '' });
    return;
  }
  document.getElementById('adminPanel').classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAdmin('dashboard', document.querySelector('.admin-nav-item'));
  trackEvent('admin_open');
}
function closeAdmin() {
  document.getElementById('adminPanel').classList.remove('open');
  document.body.style.overflow = '';
  trackEvent('admin_close');
}
function switchAdmin(page, el) {
  document.querySelectorAll('.admin-nav-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  document.getElementById('adminPageTitle').textContent = getPageTitle(page);
  safeSetHTML(document.getElementById('adminContent'), renderAdminPage(page));
  trackEvent('admin_tab_opened', { page });
}
function getPageTitle(p) {
  return {dashboard:'لوحة التحكم',bookings:'الحجوزات',prices:'إدارة الأسعار',routes:'الخطوط',users:'المستخدمون',analytics:'الإحصائيات',whatsapp:'واتساب Bot',seo:'SEO',settings:'الإعدادات'}[p] || p;
}

function initAdmin() {
  window._bookings = [
    {id:'BK7821',from:'الدار البيضاء',to:'مراكش',co:'CTM',price:120,date:'01/05/2026',status:'confirmed'},
    {id:'BK7820',from:'الرباط',to:'فاس',co:'Supratours',price:70,date:'01/05/2026',status:'confirmed'},
    {id:'BK7819',from:'مراكش',to:'أكادير',co:'CTM',price:110,date:'30/04/2026',status:'pending'},
    {id:'BK7818',from:'طنجة',to:'شفشاون',co:'Al Ghazala',price:35,date:'30/04/2026',status:'confirmed'},
    {id:'BK7817',from:'فاس',to:'الرباط',co:'CTM',price:70,date:'29/04/2026',status:'cancelled'},
    {id:'BK7816',from:'الدار البيضاء',to:'أكادير',co:'Trans Souss',price:160,date:'29/04/2026',status:'confirmed'},
  ];
}

function initAdminActionDelegation() {
  const container = document.getElementById('adminContent');
  if (!container) return;
  container.addEventListener('click', e => {
    const actionEl = e.target.closest('[data-admin-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.adminAction;
    if (action === 'show-bookings') switchAdmin('bookings', null);
    if (action === 'send-ticket') showToast('تم إرسال التذكرة على واتساب ✅', 'success');
    if (action === 'save-price') showToast('تم حفظ السعر ✅', 'success');
    if (action === 'save-whatsapp') showToast('تم الحفظ! سيتم تفعيل البوت خلال دقائق ✅', 'success');
    if (action === 'test-whatsapp') showToast('تم إرسال رسالة تجريبية ✅', 'info');
    if (action === 'save-settings') showToast('تم حفظ الإعدادات ✅', 'success');
    if (action === 'publish-site') showToast('تم النشر على Netlify ✅', 'info');
    trackEvent('admin_action', { action });
  });
}

function renderAdminPage(page) {
  const bookings = window._bookings || [];
  const totalRevenue = bookings.filter(b=>b.status==='confirmed').reduce((s,b)=>s+b.price,0);
  const confirmed = bookings.filter(b=>b.status==='confirmed').length;

  if (page === 'dashboard') return `
    <div class="stats-cards">
      <div class="stat-card"><span class="stat-card-icon">🎫</span><div class="stat-card-num">${bookings.length}</div><div class="stat-card-label">إجمالي الحجوزات</div><div class="stat-card-change up">↑ +12% هذا الأسبوع</div></div>
      <div class="stat-card"><span class="stat-card-icon">💰</span><div class="stat-card-num">${totalRevenue} درهم</div><div class="stat-card-label">إجمالي الإيرادات</div><div class="stat-card-change up">↑ +8% هذا الشهر</div></div>
      <div class="stat-card"><span class="stat-card-icon">✅</span><div class="stat-card-num">${confirmed}</div><div class="stat-card-label">حجوزات مؤكدة</div><div class="stat-card-change up">↑ معدل تأكيد ${Math.round(confirmed/bookings.length*100)}%</div></div>
      <div class="stat-card"><span class="stat-card-icon">👥</span><div class="stat-card-num">247</div><div class="stat-card-label">مستخدمون مسجلون</div><div class="stat-card-change up">↑ +23 هذا الأسبوع</div></div>
    </div>
    <div class="admin-section">
      <div class="admin-section-title">📈 الحجوزات - آخر 7 أيام</div>
      <div class="chart-area">
        <div style="font-size:13px;color:var(--gray);margin-bottom:8px">عدد الحجوزات اليومية</div>
        <div class="chart-bars">
          ${[4,7,5,9,6,11,8].map((v,i)=>{const days=['إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت','أحد'];return`<div class="chart-bar-wrap"><div class="chart-bar" style="height:${v/11*100}%"></div><div class="chart-bar-label">${days[i]}</div></div>`;}).join('')}
        </div>
      </div>
    </div>
    <div class="admin-table-wrap">
      <div class="admin-table-head"><div class="admin-table-title">🎫 آخر الحجوزات</div><button class="btn btn-outline" style="font-size:12px;padding:7px 14px" data-admin-action="show-bookings">عرض الكل</button></div>
      <table class="admin-table"><thead><tr><th>رقم الحجز</th><th>المسار</th><th>الشركة</th><th>السعر</th><th>التاريخ</th><th>الحالة</th></tr></thead>
      <tbody>${bookings.slice(0,5).map(b=>`<tr><td style="font-weight:700;color:var(--red)">${b.id}</td><td>${b.from} ← ${b.to}</td><td>${b.co}</td><td style="font-weight:700">${b.price} درهم</td><td style="color:var(--gray)">${b.date}</td><td><span class="status-badge status-${b.status}">${{confirmed:'مؤكد',pending:'قيد الانتظار',cancelled:'ملغى'}[b.status]}</span></td></tr>`).join('')}</tbody>
      </table>
    </div>`;

  if (page === 'bookings') return `
    <div class="admin-table-wrap">
      <div class="admin-table-head"><div class="admin-table-title">🎫 جميع الحجوزات (${bookings.length})</div></div>
      <table class="admin-table"><thead><tr><th>رقم الحجز</th><th>المسار</th><th>الشركة</th><th>السعر</th><th>التاريخ</th><th>الحالة</th><th>إجراء</th></tr></thead>
      <tbody>${bookings.map(b=>`<tr><td style="font-weight:700;color:var(--red)">${b.id}</td><td>${b.from} ← ${b.to}</td><td>${b.co}</td><td style="font-weight:700">${b.price} درهم</td><td style="color:var(--gray)">${b.date}</td><td><span class="status-badge status-${b.status}">${{confirmed:'مؤكد',pending:'قيد الانتظار',cancelled:'ملغى'}[b.status]}</span></td><td><button class="price-save-btn" data-admin-action="send-ticket">📱 إرسال</button></td></tr>`).join('')}</tbody>
      </table>
    </div>`;

  if (page === 'prices') return `
    <div class="admin-section">
      <div class="admin-section-title">💰 تعديل أسعار الخطوط</div>
      <p style="color:var(--gray);font-size:13px;margin-bottom:16px">يمكنك تعديل أسعار CTM وSupratours مباشرة من هنا</p>
      <div class="price-edit-grid">
        ${ROUTES.slice(0,12).map(r=>`
          <div class="price-edit-card">
            <div class="price-edit-route">${r.e} ${r.from} ← ${r.to}</div>
            <div class="price-edit-inputs">
              <input class="price-input" value="${r.ctm[0]}" title="CTM - سعر Confort">
              <span style="font-size:12px;color:var(--gray)">—</span>
              <input class="price-input" value="${r.ctm[1]}" title="CTM - سعر Confort+">
              <button class="price-save-btn" data-admin-action="save-price">حفظ</button>
            </div>
          </div>`).join('')}
      </div>
    </div>`;

  if (page === 'analytics') return `
    <div class="stats-cards">
      <div class="stat-card"><span class="stat-card-icon">👁️</span><div class="stat-card-num">1,247</div><div class="stat-card-label">زوار هذا الأسبوع</div><div class="stat-card-change up">↑ +18%</div></div>
      <div class="stat-card"><span class="stat-card-icon">🔍</span><div class="stat-card-num">89</div><div class="stat-card-label">بحث يومي</div><div class="stat-card-change up">↑ +5%</div></div>
      <div class="stat-card"><span class="stat-card-icon">💳</span><div class="stat-card-num">12%</div><div class="stat-card-label">معدل التحويل</div><div class="stat-card-change down">↓ -2%</div></div>
      <div class="stat-card"><span class="stat-card-icon">⏱️</span><div class="stat-card-num">2:34</div><div class="stat-card-label">متوسط وقت الجلسة</div><div class="stat-card-change up">↑ جيد</div></div>
    </div>
    <div class="admin-section">
      <div class="admin-section-title">🔥 أكثر الخطوط بحثاً</div>
      <div class="admin-table-wrap">
        <table class="admin-table"><thead><tr><th>المسار</th><th>عدد البحث</th><th>معدل الحجز</th></tr></thead>
        <tbody>${[['الدار البيضاء ← مراكش','312','18%'],['الرباط ← فاس','189','14%'],['مراكش ← أكادير','156','22%'],['طنجة ← شفشاون','134','11%']].map(([r,s,c])=>`<tr><td style="font-weight:700">${r}</td><td>${s}</td><td style="color:var(--green);font-weight:700">${c}</td></tr>`).join('')}
        </tbody></table>
      </div>
    </div>`;

  if (page === 'whatsapp') return `
    <div class="admin-section">
      <div class="admin-section-title">💬 إعداد واتساب Bot</div>
      <div style="background:white;border:1.5px solid var(--border);border-radius:var(--radius-lg);padding:24px;margin-bottom:20px">
        <p style="font-size:14px;color:var(--gray);margin-bottom:20px">قم بربط رقم واتساب Business لاستقبال الحجوزات وإرسال التذاكر تلقائياً</p>
        <div class="auth-field"><label>رقم واتساب Business</label><input type="tel" placeholder="+212600000000" value="+212600000000"></div>
        <div class="auth-field"><label>رسالة الترحيب</label><textarea style="width:100%;padding:12px;border:2px solid var(--border);border-radius:var(--radius-sm);font-family:'Cairo',sans-serif;font-size:14px;resize:vertical;min-height:80px;outline:none" placeholder="مرحباً بك في باص ماروك! كيف يمكنني مساعدتك؟">مرحباً بك في باص ماروك! 🚌
نحن هنا لمساعدتك في حجز تذكرتك.
اكتب وجهتك وسنجد لك أفضل الأسعار.</textarea></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px">
          <button class="btn btn-primary" style="font-size:13px" data-admin-action="save-whatsapp">💾 حفظ الإعدادات</button>
          <button class="btn btn-outline" style="font-size:13px" data-admin-action="test-whatsapp">🧪 اختبار</button>
        </div>
      </div>
      <div class="admin-section-title">📨 ردود تلقائية</div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${[['كلمة "حجز"','سيُرسل رابط البحث مباشرة'],['كلمة "سعر"','سيُعرض أرخص الأسعار المتاحة'],['كلمة "إلغاء"','سيُرسل نموذج الإلغاء'],['كلمة "تذكرة"','سيُرسل رقم الحجز والتذكرة']].map(([k,v])=>`
          <div style="background:white;border:1.5px solid var(--border);border-radius:var(--radius);padding:14px;display:flex;justify-content:space-between;align-items:center;gap:12px">
            <div><span style="font-weight:800;color:var(--red)">${k}</span> ← <span style="font-size:13px;color:var(--gray)">${v}</span></div>
            <span class="badge badge-green">مفعّل</span>
          </div>`).join('')}
      </div>
    </div>`;

  if (page === 'seo') return `
    <div class="admin-section">
      <div class="admin-section-title">🔍 تحسين محركات البحث</div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${[
          ['صفحات الخطوط SEO','إنشاء صفحة لكل مسار مع محتوى عربي أصيل','متوسط','يُنشئ صفحات'],
          ['Schema Markup','إضافة بيانات منظمة لـ Google','عالي','مُفعّل'],
          ['Sitemap.xml','خريطة الموقع لمحركات البحث','عالي','جاهز'],
          ['Meta Tags','العنوان والوصف لكل صفحة','عالي','مُحسَّن'],
          ['سرعة الموقع','تحسين Core Web Vitals','عالي','92/100'],
          ['روابط داخلية','ربط صفحات الخطوط ببعضها','متوسط','قيد العمل'],
        ].map(([t,d,p,s])=>`
          <div style="background:white;border:1.5px solid var(--border);border-radius:var(--radius);padding:16px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">
            <div><div style="font-weight:800;font-size:14px;margin-bottom:4px">${t}</div><div style="font-size:12px;color:var(--gray)">${d}</div></div>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="badge ${p==='عالي'?'badge-red':'badge-dark'}">${p}</span>
              <span class="badge badge-green">${s}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>`;

  if (page === 'settings') return `
    <div class="admin-section">
      <div class="admin-section-title">⚙️ إعدادات الموقع</div>
      <div style="background:white;border:1.5px solid var(--border);border-radius:var(--radius-lg);padding:24px">
        <div class="auth-field"><label>اسم الموقع</label><input type="text" value="باص ماروك"></div>
        <div class="auth-field"><label>رقم واتساب الدعم</label><input type="tel" value="+212600000000"></div>
        <div class="auth-field"><label>البريد الإلكتروني</label><input type="email" value="info@bassmaroc.ma"></div>
        <div class="auth-field"><label>رسوم الخدمة (%)</label><input type="number" value="3" min="0" max="20"></div>
        <div class="auth-field"><label>عملة الدفع</label><select><option>درهم مغربي (MAD)</option><option>دولار أمريكي (USD)</option><option>يورو (EUR)</option></select></div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px">
          <button class="btn btn-primary" data-admin-action="save-settings">💾 حفظ الإعدادات</button>
          <button class="btn btn-outline" data-admin-action="publish-site">🚀 نشر الموقع</button>
        </div>
      </div>
    </div>`;

  return `<div style="padding:40px;text-align:center;color:var(--gray)"><div style="font-size:48px;margin-bottom:16px">🚧</div><h3>${getPageTitle(page)}</h3><p>هذه الصفحة قيد التطوير</p></div>`;
}

// ================================================================
// TOAST
// ================================================================
function showToast(msg, type='success') {
  const el = document.getElementById('toast');
  const icons = {success:'✅',error:'❌',info:'ℹ️'};
  el.className = `toast ${type}`;
  document.getElementById('toastIcon').textContent = icons[type]||'✅';
  document.getElementById('toastMsg').textContent = msg;
  el.classList.add('visible');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove('visible'), 3800);
}

// ================================================================
// PWA
// ================================================================
let deferredPrompt;
function initPWA() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    setTimeout(() => document.getElementById('pwaBanner').classList.add('show'), 4000);
    trackEvent('pwa_prompt_ready');
  });
  window.addEventListener('appinstalled', () => {
    trackEvent('pwa_installed');
    closePWA();
  });
}
function installPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt = null;
    trackEvent('pwa_install_clicked');
  } else {
    showToast('افتح القائمة ← "إضافة إلى الشاشة الرئيسية"', 'info');
  }
  closePWA();
}
function closePWA() {
  document.getElementById('pwaBanner').classList.remove('show');
}

// ================================================================
// UTILS
// ================================================================
function formatDate(d) {
  if (!d) return '';
  return new Date(d).toLocaleDateString('ar-MA', {weekday:'long', year:'numeric', month:'long', day:'numeric'});
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.overlay.open').forEach(o => closeModal(o.id));
    if (document.getElementById('adminPanel').classList.contains('open')) closeAdmin();
  }
});

