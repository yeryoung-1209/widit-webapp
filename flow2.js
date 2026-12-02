'use strict';
/* =========================================================
   v5 — code-built screens that replace image screens
   s26 Recommend · s28 order confirmed · s29/s31 home + pick-up banner
   s30 order progress · s32 NFC tag · s33 talking to Widit · s34 journey map
   s35 nearby stores · NEW: link (phone ↔ robot detail), pickdone (pick-up complete)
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
let STORE = 'Giheung';
const ORDER = [['lacto', 2], ['blender', 1], ['crocs', 1], ['lamp', 1], ['tissue', 1]];
const SEPQ = Object.fromEntries(ORDER);
const ORDER_IMG = k => A((SPIMG[k] || P[k].img) + '.webp');
const orderTotal = () => ORDER.reduce((s, [k]) => s + P[k].p * SEPQ[k], 0);
const ico = {
  map: '<svg viewBox="0 0 24 24" width="24" height="24" fill="#171717"><path d="M2 5.5 8 3v16l-6 2.5zM9.5 3l5 2.2v16l-5-2.2zM16 5.2 22 3v16l-6 2.2z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 4.6h3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

/* ---------- 1. Widit tab: replace the old pin robots with the new Flow Widit ---------- */
const PINS = [[115.7, 261.7, 0], [173.3, 245, .5], [286.7, 273.3, 1]]
  .map(([x, y, d]) => `<div class="mpin" style="left:${x}px;top:${y}px;animation-delay:${d}s"><i style="animation-delay:${d}s"></i><img src="a/robot_t.webp" alt=""></div>`).join('');
IMG.s10.html += PINS; IMG.s11.html += PINS;
/* robot coming on the store map (s12): new robot thumbnail instead of the drawn face */
mapAnim = function (content, sc) {
  const d = 'M136.5,201.5 V233 Q136.5,245 148.5,245 H327 Q339.5,245 339.5,257.5 V427.5';
  content.insertAdjacentHTML('beforeend', `<svg style="position:absolute;left:0;top:0;width:402px;height:874px;z-index:3;pointer-events:none" viewBox="0 0 402 874">
    <path id="route" d="${d}" fill="none" stroke="#2f4fe0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="me" style="left:339.5px;top:427.5px"><i></i></div>
    <div class="srobot sm" id="robot" style="left:136.5px;top:201.5px"><div class="halo"></div><img src="a/robot_t.webp" alt=""></div>
    <div class="prog"><i id="pbar"></i></div>`);
  const path = content.querySelector('#route'), robot = content.querySelector('#robot'), bar = content.querySelector('#pbar');
  const L = path.getTotalLength(), T = 4600; let start = null, raf;
  const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const step = now => { if (start === null) start = now + 500; const p = Math.max(0, Math.min(1, (now - start) / T)), e = ease(p);
    const pt = path.getPointAtLength(L * e); robot.style.left = pt.x + 'px'; robot.style.top = pt.y + 'px';
    path.setAttribute('stroke-dasharray', `${L} ${L}`); path.setAttribute('stroke-dashoffset', `${-L * e}`); bar.style.width = (40 + 60 * e) + '%';
    if (p < 1) raf = requestAnimationFrame(step); else robot.classList.add('arrived'); };
  raf = requestAnimationFrame(step); sc._stopMap = () => cancelAnimationFrame(raf);
};
/* s14 Connected → connection details */
IMG.s14.pills = [{ id: 'detail', r: [111, 520, 180], label: 'Connection details', go: 'link' }];
IMG.s14.auto = [4600, 's15', 'fade'];

/* ---------- NEW: phone ↔ Flow Widit connection detail ---------- */
SCR.link = { bg: '#090c18', render: () => `
  <div class="lk-bg"></div>
  ${backBtn()}
  <div class="pair"><div class="pr-dev robo"><img src="${A('robot_t.webp')}" alt=""></div><div class="pr-line"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="pr-dev phone">${ico.phone}</div><div class="pr-ring"></div><div class="pr-ring r2"></div>
    <svg class="pr-ok" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#2552f5"/><path d="M20 33l8 8 16-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
  <div class="lk-h"><h2>Flow Widit A03</h2><p>Paired with Emma’s iPhone · Ultra Wideband</p></div>
  <div class="lk-grid">
    <div class="lk-t"><small>Battery</small><b><span data-n="48">0</span>%</b><div class="lk-bat"><i style="--v:.48"></i></div></div>
    <div class="lk-t"><small>Distance</small><b><span data-n="0.8" data-f="1">0.0</span> m</b><em>Following you</em></div>
    <div class="lk-t"><small>Basket load</small><b><span data-n="3.2" data-f="1">0.0</span> / 40 kg</b><div class="lk-bat"><i style="--v:.08"></i></div></div>
    <div class="lk-t"><small>Signal</small><b>Strong</b><div class="lk-sig"><i></i><i></i><i></i><i></i></div></div>
  </div>
  <div class="lk-list">
    ${[['pace', 'Follow at my walking pace', 1], ['stop', 'Stop when I’m 5 m away', 1], ['voice', 'Voice assistant', 1]]
      .map(([k, t, on]) => `<div class="lk-row tap" data-act="tog" data-k="${k}"><span>${t}</span><i class="sw ${on ? 'on' : ''}"></i></div>`).join('')}
  </div>
  <div class="cta-bar dark"><button class="cta" data-go="s15" data-tr="fade" data-id="start">Start shopping together</button></div>`,
  mount(el) { el.querySelectorAll('[data-n]').forEach(s => { const to = +s.dataset.n, f = s.dataset.f ? 1 : 0, t0 = performance.now() + 2100;
      const st = now => { const p = Math.max(0, Math.min(1, (now - t0) / 900)); s.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(f); if (p < 1) s._r = requestAnimationFrame(st); };
      s._r = requestAnimationFrame(st); });
    el._t = setTimeout(() => el.classList.add('go'), 2100); },
  unmount(el) { clearTimeout(el._t); el.querySelectorAll('[data-n]').forEach(s => cancelAnimationFrame(s._r)); },
  act: { tog(el, t) { const s = t.querySelector('.sw'); s.classList.toggle('on'); toast((s.classList.contains('on') ? 'On · ' : 'Off · ') + t.querySelector('span').textContent); } } };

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
  <div class="store tap" style="z-index:3" data-go="s35">Widit Store, ${STORE} <img src="${A('i_arrowdown.svg')}" alt=""></div>
  <div class="tk-hit" data-go="s27" data-tr="fade" data-id="talk"></div>
  <h2 class="tk-h">Talking to Widit<span class="tdots"><i>.</i><i>.</i><i>.</i></span></h2><p class="tk-p">You are currently shopping happily ever after.</p>
  <button class="glass" style="left:337px;top:258px;width:56px;height:56px" data-go="sep" data-tr="fade" data-id="map">${ico.map}</button>
  <div class="tk-sheet"><h4>Added items</h4>${ORDER.map(([k]) => `<div class="oi"><div class="pic tap" data-go="product" data-p="${k}" data-q="picking"><img src="${ORDER_IMG(k)}" alt=""></div>
    <div class="tx"><h5>${lbl(k)}</h5><p>${won(P[k].p)}</p></div><div class="qty2"><button data-act="dec" data-k="${k}">−</button><b>${SEPQ[k]}</b><button data-act="inc" data-k="${k}">+</button></div></div>`).join('')}</div>`,
  mount(el) { const c = document.createElement('canvas'); c.className = 'wave'; Object.assign(c.style, { left: '30px', top: '212px', width: '280px', height: '84px', zIndex: 2 }); c.width = 840; c.height = 252;
    el.appendChild(c); el._wave = startWave(c, 1, 'light'); },
  act: { inc(el, t) { clearTimeout(autoT); const k = t.dataset.k; SEPQ[k]++; t.parentNode.querySelector('b').textContent = SEPQ[k]; },
    dec(el, t) { clearTimeout(autoT); const k = t.dataset.k; SEPQ[k] = Math.max(1, SEPQ[k] - 1); t.parentNode.querySelector('b').textContent = SEPQ[k]; } } };

/* ---------- s28 order confirmed ---------- */
SCR.s28 = { bg: '#eef0f6', render: () => `
  <div class="cf-bg"><i></i><i></i><i></i></div>
  <div class="cf-txt"><h1>Your order is confirmed.<br>Be at Zone A5 in 10 minutes.</h1><p>Your order is ready for pickup.<br>Flow Widit will prepare your items safely.</p></div>
  <img class="cf-robot" src="${A('robot.webp')}" alt="">
  <div class="cf-st"><span class="spin"></span><b id="cfN">Packing 1 of ${ORDER.length} items</b></div>
  <div class="cta-bar" style="background:none"><button class="cta" data-act="cont" data-id="cont">Continue</button></div>`,
  mount(el) { let i = 1; el._timer = setInterval(() => { if (i < ORDER.length) el.querySelector('#cfN').textContent = `Packing ${++i} of ${ORDER.length} items`; }, 1100); },
  unmount(el) { clearInterval(el._timer); },
  act: { cont() { PK.mode = 'packing'; go('s29', {}, 'fade'); } } };

/* ---------- s29 / s31 Home with the live pick-up banner ---------- */
const pkBanner = mode => `<div class="pkb tap ${mode}" data-id="banner" ${mode === 'ready' ? 'data-go="s32" data-tr="up"' : 'data-go="s30"'}>
  <div><small>Estimated time 10:05</small><b>${mode === 'ready' ? 'Pick up now' : '32min left'}</b></div>
  <div class="r"><small>Pick Up Zone</small><b>Zone A5</b></div><i class="ln"></i></div>`;
const _homeR = SCR.home.render;
SCR.home.render = p => _homeR(p) + (PK.mode ? pkBanner(PK.mode) : '');
SCR.s29 = { tab: 0, bg: '#f1f1f1', render: p => { PK.mode = 'packing'; return SCR.home.render(p); } };
SCR.s31 = { tab: 0, bg: '#f1f1f1', render: p => { PK.mode = 'ready'; return SCR.home.render(p); } };

/* ---------- s30 order progress ---------- */
SCR.s30 = { bg: '#f1f1f1', render: () => `
  <div class="scroll"><div class="page ol" style="padding-top:380px">
    <h4 class="ol-h">Order List</h4>
    ${ORDER.map(([k], i) => `<div class="oi tap" data-go="product" data-p="${k}" data-q="picking"><div class="pic"><img src="${ORDER_IMG(k)}" alt=""></div>
      <div class="tx"><h5>${lbl(k)}</h5><p>${won(P[k].p)}${SEPQ[k] > 1 ? ` · ${SEPQ[k]} items` : ''}</p></div><span class="ost" data-i="${i}"><i></i></span></div>`).join('')}
  </div></div>
  <div class="op-top">
    <div class="op-row"><div><small>Estimated time 10:05</small><b id="opL">32min left</b></div><div class="r"><small>Pick Up Zone</small><b>Zone A5</b></div></div>
    <div class="op-bar"><i id="opF"></i></div>
    <div class="op-steps"><span class="done">Payment</span><span class="on" id="opS1">Packaging</span><span id="opS2">Complete</span></div>
    <div class="op-who"><img src="${A('robot_t.webp')}" alt=""><p><b>Flow Widit A03</b><br><span id="opC">is packing your items at Zone A5</span></p></div>
  </div>
  <button class="glass" style="left:18px;top:71px" data-act="back" data-id="back"><img src="${A('i_back.svg')}" alt=""></button>`,
  mount(el) { const f = el.querySelector('#opF'), st = [...el.querySelectorAll('.ost')]; let i = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => f.style.width = '50%'));
    el._timer = setInterval(() => { if (i < st.length) { st[i].classList.add('ok'); st[i].innerHTML = ico.check; i++; f.style.width = 50 + 45 * i / st.length + '%';
        if (st[i]) st[i].classList.add('run'); el.querySelector('#opC').textContent = i < st.length ? `packed ${i} of ${st.length} items` : 'is waiting for you at Zone A5'; }
      if (i === st.length) { clearInterval(el._timer); f.style.width = '100%'; el.querySelector('#opS1').className = 'done'; el.querySelector('#opS2').className = 'on';
        el.querySelector('#opL').textContent = 'Ready now'; PK.mode = 'ready'; toast('Ready for pick-up at Zone A5'); } }, 1000);
    st[0].classList.add('run'); },
  unmount(el) { clearInterval(el._timer); },
  act: { back() { go('s31', {}, 'pop', { reset: 1 }); } } };

/* ---------- s32 NFC tag at the pick-up zone ---------- */
SCR.s32 = { bg: '#f1f1f1', auto: [4200, 'pickdone', 'fade'], render: () => `
  <div class="nf-card"><div class="nf-fid"><svg viewBox="0 0 72 72" fill="none" stroke="#7cf08a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
      <g class="fc"><path d="M8 22v-6a8 8 0 0 1 8-8h6M50 8h6a8 8 0 0 1 8 8v6M64 50v6a8 8 0 0 1-8 8h-6M22 64h-6a8 8 0 0 1-8-8v-6"/><path d="M26 28v5M46 28v5M36 28v12h-3M28 48c5 4 11 4 16 0"/></g>
      <path class="ck" d="M22 37l10 10 19-21" stroke-width="5"/></svg></div>
    <div class="nf-info"><small>Widit Pick-up · Zone A5</small><b>Locker 03</b><span>Order W-260912-0571 · ${ORDER.reduce((s, [k]) => s + SEPQ[k], 0)} items · ${won(orderTotal())}</span></div></div>
  <div class="nf-ph"><i></i><i></i><div class="ph"><svg viewBox="0 0 40 40" fill="none"><rect x="12" y="5" width="16" height="30" rx="4" fill="#dbeafe" stroke="#1677ff" stroke-width="2"/><path d="M17 7.5h6" stroke="#1677ff" stroke-width="2" stroke-linecap="round"/></svg></div></div>
  <p class="nf-t" id="nfT">Hold the upper back of your iPhone<br>near the NFC reader.</p>
  <div class="tk-hit" style="top:0;height:874px;z-index:1" data-go="pickdone" data-tr="fade" data-id="any"></div>`,
  mount(el) { const t = el.querySelector('#nfT');
    el._t1 = setTimeout(() => { el.classList.add('nf-read'); t.textContent = 'Reading…'; }, 1500);
    el._t2 = setTimeout(() => { el.classList.add('nf-ok'); t.innerHTML = 'Tagged! Locker 03 is opening.'; }, 2700); },
  unmount(el) { clearTimeout(el._t1); clearTimeout(el._t2); } };

/* ---------- NEW: pick-up complete ---------- */
SCR.pickdone = { bg: '#fff', auto: [5200, 's34', 'fade'], render: () => { PK.mode = null; const n = ORDER.reduce((s, [k]) => s + SEPQ[k], 0), tot = orderTotal();
  return `<div class="scroll" style="background:#fff"><div class="page" style="padding-top:116px;text-align:center">
    <div class="done-anim"><svg viewBox="0 0 120 120"><circle class="dc" cx="60" cy="60" r="52"/><path class="dk" d="M37 62l15 15 32-34"/></svg></div>
    <h1 class="od-h">Pick-up complete</h1><p class="od-p">All ${n} items are in your bag. Have a nice day, Emma!</p>
    <div class="pd-items">${ORDER.map(([k], i) => `<div class="pd-it" style="animation-delay:${.8 + i * .12}s"><img src="${ORDER_IMG(k)}" alt="">${SEPQ[k] > 1 ? `<b>${SEPQ[k]}</b>` : ''}</div>`).join('')}</div>
    <div class="pd-stats">${[['24 min', 'time saved'], ['+' + Math.round(tot * .01).toLocaleString() + ' P', 'Widit points'], [won(tot), 'paid']].map(([a, b], i) => `<div style="animation-delay:${1.4 + i * .12}s"><b>${a}</b><span>${b}</span></div>`).join('')}</div>
    <div class="pd-bye"><div class="rb"><img src="${A('robot_t.webp')}" alt=""></div><span>Flow Widit A03 is heading back to its dock</span></div>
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
const STORES = [['Giheung', '62 Singomae-ro, Giheung-gu, Yongin-si 17086', '8:00 PM', '0.4 km'], ['Gangnam', '427 Teheran-ro, Gangnam-gu, Seoul 06159', '10:00 PM', '18 km'],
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
