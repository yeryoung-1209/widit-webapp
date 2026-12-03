'use strict';
/* =========================================================
   v5 — code-built screens that replace image screens
   s26 Recommend · s28 order confirmed · s29/s31 home + pick-up banner
   s30 order progress · s32 NFC tag · s33 talking to Widit · s34 journey map
   s35 nearby stores · s14 connected · NEW: pickdone (pick-up complete)
   Loaded after app.js (uses P, SCR, IMG, DEMO, go, toast, flyToCart, startWave …)
   ========================================================= */

/* ---------- extra products (from the Recommend tab) ---------- */
Object.assign(P, {
  pasta:    { b:'La Molisana', n:'Spaghetti Italian La Molisana', p:7990, img:'d_pasta', t:['#f7f4ee','#e9e1d2'], r:4.7, rc:684, d:'Bronze-drawn spaghettini made with 100% Italian durum wheat. Cooks al dente in 9 minutes.' },
  softener: { b:'Bouquet Garni', n:'Bouquet Garni Deep Perfume Fabric Softener', p:14990, img:'r_softener', t:['#eaf3fb','#cfe2f3'], r:4.6, rc:1210, d:'A deep, long-lasting cotton perfume that keeps laundry soft and fresh for days. Hypoallergenic formula.' },
  towel:    { b:'Vastly', n:'Guaranteed by Vastly Kitchen Towel', p:26990, o:33790, img:'d_towel', t:['#f6f3ec','#e6dfcf'], r:4.6, rc:402, d:'Thick 2-ply kitchen towels that soak up spills fast. 6 rolls, 120 sheets per roll.' },
  hera:     { b:'Hera', n:'Hera Refreshing Cleansing Foam Set', p:18990, o:22990, img:'d_hera', t:['#eef6fb','#d2e7f3'], r:4.7, rc:318, d:'Fine, creamy foam that cleans without tightness. 200g with two 50g travel tubes.' },
  hns:      { b:'Head & Shoulders', n:'H&S Ultra Cool Menthol Shampoo', p:11990, o:19990, img:'d_hns', t:['#edf3fb','#d3e1f4'], r:4.8, rc:2290, d:'Anti-dandruff shampoo with deep-sea minerals and a cooling menthol finish. 1,200ml pump.' },
});
['d_pasta','d_towel','d_hera','d_hns'].forEach(n => { const i = new Image(); i.src = A(n + '.webp'); });

/* ---------- shared state ---------- */
const PK = { mode: null };          // pick-up banner on Home: null | 'packing' | 'ready'
let STORE = 'Gangnam';
const ORDER = [['lacto', 2], ['blender', 1], ['crocs', 1], ['lamp', 1], ['tissue', 1]];
const SEPQ = Object.fromEntries(ORDER);
const ORDER_IMG = k => A((SPIMG[k] || P[k].img) + '.webp');
const orderTotal = () => ORDER.reduce((s, [k]) => s + P[k].p * SEPQ[k], 0);
const ico = {
  map: '<svg viewBox="0 0 24 24" width="24" height="24" fill="#171717"><path d="M2 5.5 8 3v16l-6 2.5zM9.5 3l5 2.2v16l-5-2.2zM16 5.2 22 3v16l-6 2.2z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 4.6h3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

/* ---------- s14 Connected — port of widit_connect_phone.mp4 (2026-11-03, widit_connect/source/scene.html) ---------- */
delete IMG.s14;
function connectScene(host) {
  const K = 402 / 262, W = 262, H = host.clientHeight / K, cy = H / 2;   // scene is authored in the video's 262pt units
  const scr = document.createElement('div'); scr.className = 'cg-scr'; Object.assign(scr.style, { width: W + 'px', height: H + 'px', transform: `scale(${K})` }); host.appendChild(scr);
  const el = (cls, css, parent = scr) => { const e = document.createElement('div'); if (cls) e.className = cls; Object.assign(e.style, css || {}); parent.appendChild(e); return e; };
  const g = { l: -2, t: -5, w: 266, h: H + 11, r: 30, op: .28, rx: '104.7%', ry: '47.2%', stops: [.40385, .55288, .70192, .85096, 1] }, st = g.stops;
  const grad = `radial-gradient(ellipse ${g.rx} ${g.ry} at 50% 50%, rgba(0,0,0,0) ${st[0] * 100}%, rgba(29,36,64,.25) ${st[1] * 100}%, rgba(58,72,128,.5) ${st[2] * 100}%, rgba(87,108,191,.75) ${st[3] * 100}%, rgba(116,144,255,1) ${st[4] * 100}%)`;
  const wash = el('cg-abs', { inset: 0, background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(116,144,255,.55), rgba(116,144,255,.18) 60%, rgba(116,144,255,0) 100%)', opacity: 0 });
  const orb = el('cg-abs', { left: '50%', top: cy + 'px', width: '210px', height: '210px', borderRadius: '50%', filter: 'blur(6px)', opacity: 0,
    background: 'radial-gradient(circle, rgba(140,165,255,.55) 0%, rgba(90,112,210,.28) 35%, rgba(58,72,128,.10) 58%, rgba(0,0,0,0) 72%)' });
  const BIRTH = [.45, 1.05, 1.65];
  const ripples = BIRTH.map(() => el('cg-ring', { top: cy + 'px', width: '640px', height: '640px', border: '1.5px solid rgba(160,180,255,.9)', boxShadow: '0 0 18px rgba(116,144,255,.55), inset 0 0 18px rgba(116,144,255,.35)', opacity: 0 }));
  const shock = el('cg-ring', { top: cy + 'px', width: '640px', height: '640px', border: '3px solid rgba(220,228,255,1)', boxShadow: '0 0 34px 4px rgba(116,144,255,.7), inset 0 0 34px 4px rgba(116,144,255,.45)', opacity: 0, filter: 'blur(1.5px)' });
  const glow = el('cg-glow', { left: g.l + 'px', top: g.t + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: g.r + 'px' }); glow.style.setProperty('--grad', grad); glow.style.setProperty('--gop', g.op);
  const flash = el('cg-abs', { left: g.l + 'px', top: g.t + 'px', width: g.w + 'px', height: g.h + 'px', borderRadius: g.r + 'px', opacity: 0, filter: 'blur(4px)',
    boxShadow: 'inset 0 0 28px 6px rgba(150,172,255,1), inset 0 0 70px 10px rgba(116,144,255,.8)', border: '3px solid rgba(225,232,255,.9)' });
  const rimWrap = el('cg-rimWrap'); const rim = el('cg-rim', { left: g.l + 2 + 'px', top: g.t + 2 + 'px', width: g.w - 4 + 'px', height: g.h - 4 + 'px', borderRadius: g.r + 'px' }, rimWrap);
  const label = el('cg-txt', { top: cy - 18 + 'px', fontSize: '16px', fontWeight: 500, color: '#c9d3ff' });
  const title = el('cg-txt', { top: cy - 32 + 'px', width: '151.16px', fontSize: '19.547px', fontWeight: 700, color: '#f0f0f0', lineHeight: '22.805px', whiteSpace: 'normal', marginLeft: '-1.38px' });
  title.innerHTML = 'Flow Widit A03<br>Connected';
  const sub = el('cg-txt', { top: cy + 20.13 + 'px', width: '151.16px', fontSize: '9.122px', color: '#919191', lineHeight: 1.5, marginLeft: '-1.38px' }); sub.textContent = 'Enjoy your shopping journey.';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, prog = (t, s, d) => clamp((t - s) / d);
  const outCubic = k => 1 - Math.pow(1 - k, 3), outQuart = k => 1 - Math.pow(1 - k, 4), outExpo = k => k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
  const inOutSine = k => -(Math.cos(Math.PI * k) - 1) / 2, inCubic = k => k * k * k, smooth = k => k * k * (3 - 2 * k);
  const spring = (t, f = 2.2, z = .55) => { if (t <= 0) return 0; const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t)); };
  const TC = 2.4;
  const enter = (n, t, s0, { blur = 14, dy = 14, sc = .965 } = {}) => { const k = prog(t, s0, .75), sp = spring(t - s0, 1.6, .72);
    n.style.opacity = outCubic(k); n.style.filter = `blur(${(1 - outExpo(k)) * blur}px)`; n.style.transform = `translate(-50%, ${(1 - sp) * dy}px) scale(${lerp(sc, 1, sp)})`; };
  const render = t => { const tc = t - TC;
    const orbIn = outCubic(prog(t, .15, .9)), collapse = prog(t, TC - .18, .22), breath = 1 + .07 * Math.sin(2 * Math.PI * (t - .15) / 1.2);
    orb.style.transform = `translate(-50%, -50%) scale(${lerp(.55, 1, orbIn) * breath * (1 - .6 * inCubic(collapse)) + .9 * outCubic(prog(t, TC, .35))})`;
    orb.style.opacity = orbIn * (1 - .25 * collapse) * (1 - smooth(prog(t, TC, .45)));
    ripples.forEach((r, i) => { const a = (t - BIRTH[i]) / 1.7; if (a < 0 || a > 1) { r.style.opacity = 0; return; }
      r.style.transform = `translate(-50%, -50%) scale(${lerp(.12, 1, outCubic(a))})`; r.style.opacity = .55 * smooth(clamp(a / .12)) * Math.pow(1 - a, 1.8); });
    if (tc >= 0) { const a = prog(tc, 0, 1); shock.style.transform = `translate(-50%, -50%) scale(${lerp(.08, 1.45, outQuart(a))})`; shock.style.opacity = smooth(clamp(tc / .05)) * Math.pow(1 - a, 1.6); } else shock.style.opacity = 0;
    const fl = tc < 0 ? 0 : smooth(clamp(tc / .08)) * Math.exp(-Math.max(0, tc - .08) / .32);
    wash.style.opacity = .32 * fl;
    const idle = lerp(.18, .5, inOutSine(prog(t, .2, 2))) * (1 + .12 * Math.sin(2 * Math.PI * (t - .15) / 1.2) * (1 - collapse));
    glow.style.opacity = clamp((tc < 0 ? idle : lerp(.5, 1, spring(tc, 1.1, .6))) * .75);
    glow.style.transform = `scale(${1 + .008 * Math.sin(Math.PI * clamp(tc / .6)) * (tc > 0 ? 1 : 0)})`;
    flash.style.opacity = .55 * fl;
    const ang = 90 + t * 200;
    rim.style.background = `conic-gradient(from ${ang}deg at 50% 50%, rgba(116,144,255,0) 0deg, rgba(140,162,255,.75) 40deg, rgba(190,204,255,.9) 62deg, rgba(116,144,255,0) 110deg, rgba(116,144,255,0) 180deg, rgba(140,162,255,.75) 220deg, rgba(190,204,255,.9) 242deg, rgba(116,144,255,0) 290deg, rgba(116,144,255,0) 360deg)`;
    rimWrap.style.opacity = .5 * smooth(prog(t, .3, .9)) * (1 - smooth(prog(t, TC - .05, .5)));
    const lk = smooth(prog(t, .45, .5)), lo = smooth(prog(t, TC - .15, .3)), dots = Math.floor(((t - .45) / .35) % 4 + 4) % 4;
    label.innerHTML = `Connecting<span style="display:inline-block;width:1.2em;text-align:left">${'.'.repeat(dots)}</span>`;
    label.style.opacity = lk * (1 - lo) * (.82 + .18 * Math.sin(2 * Math.PI * (t - .15) / 1.2)); label.style.filter = `blur(${lo * 10}px)`;
    label.style.transform = `translate(-50%, 0) translateX(.6em) scale(${1 + .06 * lo})`;
    enter(title, t, TC + .12); enter(sub, t, TC + .27, { blur: 10, dy: 10 }); };
  let raf, t0 = null; const loop = now => { if (t0 === null) t0 = now; const t = Math.min(5, (now - t0) / 1000); render(t); if (t < 5) raf = requestAnimationFrame(loop); };
  render(0); raf = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf);
}
SCR.s14 = { bg: '#111', auto: [5600, 's15', 'fade'], render: () => `
  <div class="cg-host" id="cgh"></div>
  <div class="tk-hit" style="top:140px;bottom:0;height:auto" data-go="s15" data-tr="fade" data-id="any"></div>
  <button class="glass dk" style="left:18px;top:71px" data-go="s11" data-tr="fade" data-id="back"><img src="${A('i_back.svg')}" alt=""></button>`,
  mount(el) { el._wave = connectScene(el.querySelector('#cgh')); } };

/* ---------- s17 Widit's recommendation — cards come in one by one ---------- */
delete IMG.s17;
SCR.s17 = { bg: '#000', render: () => `
  <div class="dark-bg"></div>
  <div class="store-w" style="animation:up10 .5s both">Widit Store, Gangnam <img src="${A('i_arrowdown.svg')}" alt=""></div>
  <div class="rc-h"><h2>Widit’s recommendation</h2><p>Choose your desired product from the 3 options!</p></div>
  ${RECO.map((x, i) => `<div class="rc-card tap" style="top:${224 + i * 169}px;animation-delay:${.3 + i * .16}s" data-go="pick" data-p="${i}" data-id="c${i + 1}">
    <div class="im${x.photo ? ' ph' : ''}"><img src="${A(x.img + '.webp')}" alt=""></div><div class="tx"><h4>${x.n.replace(' Laundry detergent', ' Laundry detergent')}</h4><p>${won(x.p)}</p></div></div>`).join('')}
  <button class="rc-my" data-go="s22" data-id="myitems">my items</button>
  <button class="glass rc-map" data-go="s34">${ico.map}</button>` };

/* ---------- Widit tab: Recent History robot sits inside the card (no second robot under the tab bar) ---------- */
IMG.s10.html = IMG.s11.html = `<img class="rthumb" src="a/robot_t.webp" style="left:318px;top:688px;width:50px;height:60px" alt="">`;

/* ---------- image screens: real fixed CTA instead of the button baked into the picture ---------- */
const _buildImg = buildImg;
buildImg = key => { const sc = _buildImg(key), c = IMG[key] && IMG[key].cta;
  if (c) { const bar = document.createElement('div'); bar.className = 'cta-bar dark';
    const btn = document.createElement('button'); btn.className = 'cta xcta'; btn.textContent = c.label; btn.dataset.id = c.id; btn._h = c; bar.appendChild(btn); sc.appendChild(bar); }
  return sc; };
IMG.s21.hs = []; IMG.s21.cta = { id: 'cont', label: 'Continue', go: 's22' };
IMG.s23.hs = []; IMG.s23.cta = { id: 'cont', label: 'Continue', go: 's11', tr: 'fade', reset: 1 };

/* ---------- Shop Separately: arrival countdown — exhibition speed (15 min → 0 in 60 s, then loops). Shown in minutes like Figma ('15 min'), bar shrinks smoothly ---------- */
const SEP_TOTAL = 21.5 * 60e3, SEP_ETA = 15 * 60e3, SEP_SPEED = 15; let sepT0 = 0;
const _sepMount = SCR.sep.mount, _sepUnmount = SCR.sep.unmount;
SCR.sep.mount = el => { _sepMount(el); if (!sepT0) sepT0 = Date.now();
  const fill = el.querySelector('#sfill'), dot = el.querySelector('#sdot'), t = el.querySelector('.sarr b');
  fill.style.transition = dot.style.transition = 'none';
  const tick = () => { let rem = SEP_ETA - (Date.now() - sepT0) * SEP_SPEED; if (rem <= 0) { sepT0 = Date.now(); rem = SEP_ETA; }
    const w = rem / SEP_TOTAL * 100; fill.style.width = w + '%'; dot.style.left = w + '%'; t.textContent = `${Math.ceil(rem / 60e3)} min`; };
  tick(); el._eta = setInterval(tick, 100); };
SCR.sep.unmount = el => { _sepUnmount(el); clearInterval(el._eta); };

/* ---------- s26 Shop Separately → Recommend ---------- */
const MATCH = [['pasta', 'carnia', 'Goes with your cream sauce'], ['softener', 'bouquet', 'Pairs with your detergent'], ['acv', 'lacto', 'Goes with your probiotics']];
const DEALS = [['towel', 30], ['hera', 20], ['hns', 40], ['st29', 30, 33590], ['mediheal', 30]];
const ROUTE = [['lamp', 'Aisle 04', 12], ['denby', 'Aisle 06', 20], ['crocs', 'Aisle 09', 34], ['misura', 'Aisle 11', 41], ['rice', 'Aisle 12', 47]];
let dealEnd = Date.now() + (5 * 3600 + 42 * 60 + 10) * 1000;
const plusBtn = (k, sm) => `<button class="rplus${sm ? ' sm' : ''}" data-act="add" data-k="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg></button>`;
SCR.s26 = { bg: '#fafafa', render: () => `
  <div class="scroll"><div class="page" style="padding-top:132px">
    <div class="rc-search tap" data-go="search"><img src="${A('i_search.svg')}" alt="">Search products</div>
    <div class="sec-h" style="margin-top:30px"><h3 class="lg">Complete your cart</h3><a>View all</a></div>
    <div class="hs-row" data-id="matchrow">${MATCH.map(([k, w, why]) => `<div class="mc tap" data-go="product" data-p="${k}">
      <img class="im" src="${A(P[k].img + '.webp')}" alt=""><img class="heart" src="${A('i_heart.svg')}" alt="">
      <div class="mc-b"><div class="th"><img src="${ORDER_IMG(w)}" alt=""></div><div class="tx"><h5>${P[k].n}</h5><p>${won(P[k].p)}</p></div>${plusBtn(k)}</div>
      <span class="mc-w">${why}</span></div>`).join('')}</div>
    <div class="sec-h"><h3 class="lg">Today's deals</h3><span class="rc-timer">Ends in <b id="dealT">05:42:10</b></span></div>
    <div class="hs-row" data-id="dealrow">${DEALS.map(([k, off, pr]) => { const x = P[k], now = pr || x.p, was = x.o || Math.round(now / (1 - off / 100) / 10) * 10;
      return `<div class="dc tap" data-go="product" data-p="${k}"><span class="off ${off >= 40 ? 'blue' : ''}">${off}% Off</span><img class="heart" src="${A('i_heart.svg')}" alt="">
        <img class="im" src="${A(x.img + '.webp')}" alt=""><small>${x.b}</small><h5>${x.n}</h5><p><s>${won(was)}</s>${won(now)}</p>${plusBtn(k, 1)}</div>`; }).join('')}</div>
    <div class="sec-h"><h3 class="lg">On your Widit’s route</h3><a>View all</a></div>
    <div class="hs-row" data-id="routerow">${ROUTE.map(([k, a, m]) => `<div class="rt tap" data-go="product" data-p="${k}"><div class="ph"><img src="${ORDER_IMG(k)}" alt=""></div>
      <img class="heart" src="${A('i_heart.svg')}" alt=""><span class="aisle"><i></i>${a} · ${m} m</span><h5>${lbl(k)}</h5><p>${won(P[k].p)}</p>${plusBtn(k, 1)}</div>`).join('')}</div>
  </div></div>
  <div class="topbar" style="height:124px;background:linear-gradient(#fafafa 78%,rgba(250,250,250,0))"></div>
  <div class="segc" style="z-index:8"><button data-go="sep" data-tr="tab" data-id="map">Map</button><button class="on">Recommend</button></div>`,
  mount(el) { const t = el.querySelector('#dealT'); const tick = () => { let s = Math.max(0, Math.round((dealEnd - Date.now()) / 1000)); if (!s) dealEnd = Date.now() + 6 * 3600e3;
      t.textContent = [s / 3600 | 0, (s % 3600) / 60 | 0, s % 60].map(n => String(n).padStart(2, '0')).join(':'); };
    tick(); el._timer = setInterval(tick, 1000); },
  unmount(el) { clearInterval(el._timer); },
  act: { add(el, t) { if (t.classList.contains('on')) return; t.classList.add('on'); t.innerHTML = ico.check;
    const c = t.closest('.mc,.dc,.rt'); flyToCart(c.querySelector('.im, .ph img'), t.dataset.k); toast('Added · Flow Widit will pick it up'); } } };

/* ---------- s33 Talking to Widit (added items) ---------- */
SCR.s33 = { bg: '#fff', auto: [4200, 's27', 'fade'], render: () => `
  <div class="tk-bg"><i></i><i></i><i></i></div>
  <div class="store tap" style="z-index:3" data-go="s35">Widit Store, Gangnam <img src="${A('i_arrowdown.svg')}" alt=""></div>
  <div class="tk-hit" data-go="s27" data-tr="fade" data-id="talk"></div>
  <h2 class="tk-h">Talking to Widit<span class="tdots"><i>.</i><i>.</i><i>.</i></span></h2><p class="tk-p">You are currently shopping happily ever after.</p>
  <button class="glass" style="left:337px;top:258px;width:56px;height:56px" data-go="sep" data-tr="fade" data-id="map">${ico.map}</button>
  <div class="tk-sheet"><h4>Added items</h4>${ORDER.map(([k]) => `<div class="oi"><div class="pic tap" data-go="product" data-p="${k}" data-q="picking"><img src="${ORDER_IMG(k)}" alt=""></div>
    <div class="tx"><h5>${lbl(k)}</h5><p>${won(P[k].p)}</p></div><div class="qty2"><button data-act="dec" data-k="${k}">−</button><b>${SEPQ[k]}</b><button data-act="inc" data-k="${k}">+</button></div></div>`).join('')}</div>`,
  mount(el) { const c = document.createElement('canvas'); c.className = 'wave'; Object.assign(c.style, { left: '30px', top: '196px', width: '280px', height: '66px', zIndex: 2 }); c.width = 840; c.height = 198;
    el.appendChild(c); el._wave = startWave(c, 1, 'light'); },
  act: { inc(el, t) { clearTimeout(autoT); const k = t.dataset.k; SEPQ[k]++; t.parentNode.querySelector('b').textContent = SEPQ[k]; },
    dec(el, t) { clearTimeout(autoT); const k = t.dataset.k; SEPQ[k] = Math.max(1, SEPQ[k] - 1); t.parentNode.querySelector('b').textContent = SEPQ[k]; } } };

/* ---------- s28 order confirmed ---------- */
SCR.s28 = { bg: '#eef0f6', render: () => `
  <div class="cf-bg"></div>
  <div class="cf-txt"><h1>Your order is confirmed.<br>Be at Zone A5 in 10 minutes.</h1><p>Your order is ready for pickup.<br>Flow Widit will prepare your items safely.</p></div>
  <div class="cta-bar" style="background:none"><button class="cta" data-act="cont" data-id="cont">Continue</button></div>`,
  act: { cont() { PK.mode = 'packing'; PK.t0 = Date.now(); go('s29', {}, 'fade'); } } };

/* ---------- s29 / s31 Home with the live pick-up banner ---------- */
/* packing countdown — exhibition speed: 32 min → 0 in 64 s, then loops. Shared by the Home banner and s30 */
const PK_MIN = 32, PK_SPEED = 30;
const pkLeft = () => { if (!PK.t0) PK.t0 = Date.now(); let m = PK_MIN - (Date.now() - PK.t0) * PK_SPEED / 60e3; if (m <= 0) { PK.t0 = Date.now(); m = PK_MIN; } return m; };
const pkText = () => `${Math.ceil(pkLeft())}min left`;
const pkBar = () => 65 + 35 * (1 - pkLeft() / PK_MIN);
const pkBanner = mode => `<div class="pkb tap ${mode}" data-id="banner" ${mode === 'ready' ? 'data-go="s32" data-tr="up"' : 'data-go="s30"'}>
  <div><small>Estimated time 10:05</small><b class="pkm">${mode === 'ready' ? 'Pick up now' : pkText()}</b></div>
  <div class="r"><small>Pick Up Zone</small><b>Zone A5</b></div></div>`;
const _homeR = SCR.home.render;
SCR.home.render = p => _homeR(p) + (PK.mode ? pkBanner(PK.mode) : '');
const pkMount = el => { const b = el.querySelector('.pkb.packing .pkm'); if (b) el._pk = setInterval(() => b.textContent = pkText(), 250); };
const pkUnmount = el => clearInterval(el._pk);
SCR.home.mount = pkMount; SCR.home.unmount = pkUnmount;
SCR.s29 = { tab: 0, bg: '#f1f1f1', render: p => { PK.mode = 'packing'; return SCR.home.render(p); }, mount: pkMount, unmount: pkUnmount };
SCR.s31 = { tab: 0, bg: '#f1f1f1', render: p => { PK.mode = 'ready'; return SCR.home.render(p); } };

/* ---------- s30 order progress ---------- */
SCR.s30 = { bg: '#f1f1f1', render: () => `
  <div class="scroll"><div class="page ol" style="padding-top:318px">
    <h4 class="ol-h">Order List</h4>
    ${ORDER.map(([k]) => `<div class="oi tap" data-go="product" data-p="${k}" data-q="picking"><div class="pic"><img src="${ORDER_IMG(k)}" alt=""></div>
      <div class="tx"><h5>${lbl(k)}</h5><p>${won(P[k].p)}${SEPQ[k] > 1 ? ` · ${SEPQ[k]} items` : ''}</p></div></div>`).join('')}
  </div></div>
  <div class="op-top">
    <div class="op-row"><div><small>Estimated time 10:05</small><b id="opL">${pkText()}</b></div><div class="r"><small>Pick Up Zone</small><b>Zone A5</b></div></div>
    <div class="op-bar"><i id="opF" style="width:${pkBar()}%"></i></div>
    <div class="op-steps"><span class="done">Payment</span><span class="on">Packaging</span><span>Complete</span></div>
  </div>
  <button class="glass" style="left:18px;top:71px" data-act="back" data-id="back"><img src="${A('i_back.svg')}" alt=""></button>`,
  mount(el) { const f = el.querySelector('#opF'), l = el.querySelector('#opL'); f.style.transition = 'none';
    el._pk = setInterval(() => { f.style.width = pkBar() + '%'; l.textContent = pkText(); }, 100); },
  unmount(el) { clearInterval(el._pk); },
  act: { back() { go('s31', {}, 'pop', { reset: 1 }); } } };

/* ---------- s32 NFC tag at the pick-up zone ---------- */
SCR.s32 = { bg: '#f1f1f1', auto: [4200, 'pickdone', 'fade'], render: () => `
  <img class="nf-card" src="${A('widit_card.webp')}" alt="">
  <div class="nf-fid"><svg viewBox="0 0 72 72" fill="none" stroke="#7cf08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <g class="fc"><path d="M8 22v-6a8 8 0 0 1 8-8h6M50 8h6a8 8 0 0 1 8 8v6M64 50v6a8 8 0 0 1-8 8h-6M22 64h-6a8 8 0 0 1-8-8v-6"/><path d="M26 28v5M46 28v5M36 28v12h-3M28 48c5 4 11 4 16 0"/></g>
      <path class="ck" d="M22 37l10 10 19-21" stroke-width="5"/></svg></div>
  <div class="nf-ph"><i></i><i></i><div class="ph"><svg viewBox="0 0 40 40" fill="none"><rect x="12" y="5" width="16" height="30" rx="4" fill="#dbeafe" stroke="#1677ff" stroke-width="2"/><path d="M17 7.5h6" stroke="#1677ff" stroke-width="2" stroke-linecap="round"/></svg></div></div>
  <p class="nf-t" id="nfT">Hold the upper back of your iPhone<br>near the NFC reader.</p>
  <div class="tk-hit" style="top:0;height:874px;z-index:1" data-go="pickdone" data-tr="fade" data-id="any"></div>`,
  mount(el) { const t = el.querySelector('#nfT');
    el._t1 = setTimeout(() => { el.classList.add('nf-read'); t.innerHTML = 'Reading…<br>&nbsp;'; }, 1500);
    el._t2 = setTimeout(() => { el.classList.add('nf-ok'); t.innerHTML = 'Tagged!<br>Locker 03 is opening.'; }, 2700); },
  unmount(el) { clearTimeout(el._t1); clearTimeout(el._t2); } };

/* ---------- NEW: pick-up complete ---------- */
SCR.pickdone = { bg: '#fff', auto: [5200, 's34', 'fade'], render: () => { PK.mode = null; const n = ORDER.reduce((s, [k]) => s + SEPQ[k], 0), tot = orderTotal();
  return `<div class="scroll" style="background:#fff"><div class="page" style="padding-top:116px;text-align:center">
    <div class="done-anim"><svg viewBox="0 0 120 120"><circle class="dc" cx="60" cy="60" r="52"/><path class="dk" d="M37 62l15 15 32-34"/></svg></div>
    <h1 class="od-h">Pick-up complete</h1><p class="od-p">All ${n} items are in your bag. Have a nice day, Emma!</p>
    <div class="pd-items">${ORDER.map(([k], i) => `<div class="pd-it" style="animation-delay:${.8 + i * .12}s"><img src="${ORDER_IMG(k)}" alt="">${SEPQ[k] > 1 ? `<b>${SEPQ[k]}</b>` : ''}</div>`).join('')}</div>
    <div class="pd-stats">${[['24 min', 'time saved'], ['+' + Math.round(tot * .01).toLocaleString() + ' P', 'Widit points'], [won(tot), 'paid']].map(([a, b], i) => `<div style="animation-delay:${1.4 + i * .12}s"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
  </div></div>
  <div class="cta-bar"><button class="cta" data-go="s34" data-tr="fade" data-id="cont">View my Journey Map</button></div>`; } };

/* ---------- s34 journey map ---------- */
const JOURNEY = [['10:50 AM', null, 'Call to My Location', 'start'], ['11:30 AM', 'lacto'], ['11:42 AM', 'blender'], ['12:00 PM', 'denby', 'Denby Heritage Color Plate Set 3P', 'skip'],
  ['12:42 PM', 'crocs'], ['1:00 PM', 'lamp', null, 'now']];
SCR.s34 = { bg: '#fafafa', render: () => `
  <div class="scroll"><div class="page" style="padding-top:150px">
    <div class="jm">${JOURNEY.map(([tm, k, name, ty = 'done'], i) => `<div class="jr ${ty}${JOURNEY[i + 1] && JOURNEY[i + 1][3] === 'now' ? ' pre' : ''}" style="--d:${.25 + i * .32}s">
      <span class="tm">${ty === 'now' ? '<i></i>' : ''}${tm}</span><span class="dot">${ty === 'done' ? ico.check : ''}</span>
      <div class="bd"><h5>${name || lbl(k)}</h5>${ty === 'now' ? '<p class="dec">Deciding<span class="tdots"><i>.</i><i>.</i><i>.</i></span></p>' : ty === 'skip' ? '<p class="dec gray">Skipped</p>' : ''}
        ${k ? `<div class="th tap" data-go="product" data-p="${k}" data-q="${ty === 'done' ? 'picked' : ''}"><img src="${ORDER_IMG(k)}" alt=""></div>` : ''}</div></div>`).join('')}</div>
  </div></div>
  <div class="topbar" style="height:140px;background:linear-gradient(#fafafa 80%,rgba(250,250,250,0))"></div>
  <button class="glass" style="left:18px;top:71px" data-act="back" data-id="back"><img src="${A('i_back.svg')}" alt=""></button>
  <div class="jm-h"><small>September 12, 2026</small><h2>Your Journey Map</h2></div>`,
  act: { back() { go('home', {}, 'pop', { reset: 1 }); } } };

/* ---------- s35 nearby stores ---------- */
const STORES = [['Gangnam', '427 Teheran-ro, Gangnam-gu, Seoul 06159', '10:00 PM', '0.4 km'], ['Giheung', '62 Singomae-ro, Giheung-gu, Yongin-si 17086', '8:00 PM', '24 km'],
  ['Gangdong', '51 Godeok Biz Valley-ro, Gangdong-gu, 05203', '8:30 PM', '31 km'], ['Gwangmyeong', '17 Iljik-ro, Gwangmyeong-si 14352', '9:00 PM', '29 km'],
  ['Goyang', '420 Gwonnyul-daero, Deogyang-gu, 0551', '9:00 PM', '48 km'], ['Hanam', '200 Misa-daero, Hanam-si 12923', '9:30 PM', '35 km']];
const storeCard = ([n, a, c, km], cur) => `<div class="stc tap ${cur ? 'cur' : ''}" ${cur ? '' : `data-act="pick" data-n="${n}"`}><h5>${n} Widit<em>${km}</em></h5><p>${a}</p><span><b>Now Open</b> · Closes at ${c}</span></div>`;
SCR.s35 = { tab: 1, bg: '#f1f1f1', render: () => `
  <div class="scroll"><div class="page" style="padding-top:132px">
    <h4 class="st-h">Current Store</h4>${storeCard(STORES.find(s => s[0] === STORE), 1)}
    <h4 class="st-h" style="margin-top:34px">Nearby Widit Stores</h4>${STORES.filter(s => s[0] !== STORE).map(s => storeCard(s)).join('')}
  </div></div>
  <div class="topbar"><h2>Nearby Widit Stores</h2></div>
  <button class="glass" style="left:18px;top:71px" data-back data-id="back"><img src="${A('i_back.svg')}" alt=""></button>`,
  act: { pick(el, t) { STORE = t.dataset.n; toast(`Switched to ${STORE} Widit`); rerender(); cur.querySelector('.scroll').scrollTop = 0;
    cur.querySelector('.stc.cur').animate([{ transform: 'scale(.96)', opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.3,1.4,.5,1)' }); } } };
const _shopR = SCR.shop.render;
SCR.shop.render = p => _shopR(p).replace('Widit Store, Giheung', `Widit Store, ${STORE}`);

/* ---------- attract mode: pick-up complete screen sits between NFC and the journey map ---------- */
(() => { const i = DEMO.findIndex((s, j) => s[0] === 'tap' && s[1] === 'banner' && DEMO[j + 1] && DEMO[j + 1][0] === 'auto' && j > DEMO.length - 10);
  if (i > -1) DEMO.splice(i + 2, 0, ['auto']); })();

/* =========================================================
   Liquid-glass interactions (iOS 26 style). Resting look stays exactly as in Figma;
   the glass lens only appears while something moves or is pressed.
   ========================================================= */
const lqRect = b => ({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
function lqAnim(ind, a, b, dur = 560) {
  const ca = a.x + a.w / 2, cb = b.x + b.w / 2, mw = Math.max(a.w, b.w) * 1.28, mc = ca + (cb - ca) * .55;
  ind.classList.add('moving'); clearTimeout(ind._t); ind._t = setTimeout(() => ind.classList.remove('moving'), dur * .8);
  ind.animate([
    { left: a.x + 'px', width: a.w + 'px', transform: 'scale(1)' },
    { left: mc - mw / 2 + 'px', width: mw + 'px', transform: 'scale(1.06, .88)', offset: .42 },
    { left: b.x + 'px', width: b.w + 'px', transform: 'scale(1)' }], { duration: dur, easing: 'cubic-bezier(.3,1.25,.4,1)' });
}
function lqSetup(box, kind) {
  box.classList.add('lqx', kind);
  [...box.querySelectorAll('button')].forEach(b => { if (!b.querySelector('.lqt')) b.innerHTML = `<span class="lqt">${b.innerHTML}</span>`; });
  const ind = document.createElement('i'); ind.className = 'lq'; box.prepend(ind);
  const place = b => { const r = lqRect(b); Object.assign(ind.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); };
  const on = box.querySelector('button.on'); on && place(on);
  box.addEventListener('pointerdown', e => { if (e.target.closest('button.on')) { ind.classList.add('press'); } }, { passive: true });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => box.addEventListener(ev, () => ind.classList.remove('press'), { passive: true }));
  return { ind, place, move(from, to) { if (!from || !to || from === to) return; place(to); lqAnim(ind, lqRect(from), lqRect(to)); } };
}
/* Map ↔ Recommend: the two tabs are separate screens, so the lens carries over between them */
const LQ = { idx: null, t: 0 };
document.addEventListener('click', e => { if (e.target.closest('.segc button')) LQ.t = Date.now(); }, true);
const segcMount = el => { const box = el.querySelector('.segc'); if (!box) return; const lq = lqSetup(box, 'lq-light'), btns = [...box.querySelectorAll('button')];
  const idx = btns.findIndex(b => b.classList.contains('on'));
  const prev = LQ.idx; if (prev !== null && prev !== idx && Date.now() - LQ.t < 1200) { lq.place(btns[prev]); requestAnimationFrame(() => lq.move(btns[prev], btns[idx])); }
  LQ.idx = idx; };
{ const m = SCR.sep.mount; SCR.sep.mount = el => { m(el); segcMount(el); }; }
{ const m = SCR.s26.mount; SCR.s26.mount = el => { m(el); segcMount(el); }; }
/* My Widit Data: Type / Signals / Flow */
{ const m = SCR.mydata.mount, a = SCR.mydata.act.seg;
  SCR.mydata.mount = el => { m(el); el._lq = lqSetup(el.querySelector('.segs'), 'lq-dark'); };
  SCR.mydata.act.seg = (el, t) => { const from = el.querySelector('.seg.on'); a(el, t); el._lq.move(from, t); }; }
/* Tab bar: a glass bubble slides from the old tab to the new one, then melts away */
document.querySelector('#tabbar').addEventListener('click', e => {
  const to = e.target.closest('button[data-tab]'), from = document.querySelector('#tabbar button.act'); if (!to || !from || to === from) return;
  const bar = document.querySelector('#tabbar'), bub = document.createElement('i'); bub.className = 'tb-lq'; bar.appendChild(bub);
  const a = lqRect(from), b = lqRect(to), w = 64, h = 52, y = a.y + (a.h - h) / 2;
  Object.assign(bub.style, { top: y + 'px', height: h + 'px', width: w + 'px', left: a.x + (a.w - w) / 2 + 'px' });
  lqAnim(bub, { x: a.x + (a.w - w) / 2, w }, { x: b.x + (b.w - w) / 2, w }, 520);
  bub.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 760, easing: 'ease-out' }).onfinish = () => bub.remove();
}, true);

/* ---------- Widit tab (image screens s10/s11): the tab bar baked into the picture is painted out,
   and the real tab bar (fixed to the bottom like every other tab) is shown instead ---------- */
IMG.s10.tab = IMG.s11.tab = 2;
['s10', 's11'].forEach(k => { IMG[k].hs = IMG[k].hs.filter(h => !/^tab\d$/.test(h.id || '')); });
tabOf = k => isCode(k) ? SCR[k].tab : (IMG[k] && IMG[k].tab);

/* ---------- auto-update for the exhibition phone: check for a new deploy every 3 min;
   when one is installed, reload only while the attract demo is playing (never under a visitor's finger) ---------- */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  let pendingReload = false;
  navigator.serviceWorker.getRegistration().then(r => { if (r) setInterval(() => r.update().catch(() => {}), 3 * 60e3); });
  navigator.serviceWorker.addEventListener('controllerchange', () => { pendingReload = true; });
  setInterval(() => { if (pendingReload && demo.on) location.reload(); }, 3000);
}

/* v16 debug: measure the real viewport on the iPhone home-screen app (shown 25s after launch) */
(function(){
  const sa = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!sa && !/dbg/.test(location.search)) return;
  const mk = css => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:0;width:1px;visibility:hidden;pointer-events:none;' + css; document.body.appendChild(d); return d; };
  const pf = mk('top:0;bottom:0'), pl = mk('top:0;height:100lvh'), pd = mk('top:0;height:100dvh'),
        ps = mk('top:0;height:1px;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)');
  document.documentElement.style.background = '#ff00ff'; document.body.style.background = '#ff00ff';
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;top:60px;z-index:99999;background:rgba(0,0,0,.8);color:#0f0;font:12px/1.4 monospace;padding:8px 10px;border-radius:8px;white-space:pre;pointer-events:none';
  document.body.appendChild(box);
  const upd = () => { const vv = window.visualViewport || {}; const cs = getComputedStyle(ps);
    box.textContent = 'v17 debug\ninner ' + innerWidth + 'x' + innerHeight + '\nscreen ' + screen.width + 'x' + screen.height +
      '\nclientH ' + document.documentElement.clientHeight + '\nvv ' + Math.round(vv.height||0) + ' top ' + Math.round(vv.offsetTop||0) +
      '\nfixed ' + Math.round(pf.getBoundingClientRect().height) + '  lvh ' + Math.round(pl.getBoundingClientRect().height) + '  dvh ' + Math.round(pd.getBoundingClientRect().height) +
      '\nsafe T ' + cs.paddingTop + ' B ' + cs.paddingBottom + '\nstage ' + Math.round(document.getElementById("stage").getBoundingClientRect().height) + '\nstandalone ' + sa; };
  upd(); const t = setInterval(upd, 500);
  setTimeout(() => { clearInterval(t); box.remove(); document.documentElement.style.background = ''; document.body.style.background = ''; }, 25000);
})();
