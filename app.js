'use strict';
/* =========================================================
   Widit exhibition web app
   - code screens: home / shop / search / results / product / list / mydata / cart / my
   - image screens (Figma renders @3x): Widit flow s10–s35, hesitation s04
   ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const won = n => '₩' + n.toLocaleString('en-US');
const A = n => `a/${n}`;
/* simple robot-head graphic (same as the Figma map pins) */
const ROBOT_IC = '<svg viewBox="0 0 24 24"><circle cx="12" cy="3" r="1.6"/><rect x="11.2" y="3" width="1.6" height="3"/><rect x="4.5" y="6" width="15" height="12.5" rx="5"/><rect x="2.2" y="10" width="2.3" height="4.6" rx="1.1"/><rect x="19.5" y="10" width="2.3" height="4.6" rx="1.1"/><rect x="8.6" y="10.2" width="2.2" height="3.6" rx="1.1" fill="#fff"/><rect x="13.2" y="10.2" width="2.2" height="3.6" rx="1.1" fill="#fff"/></svg>';

/* ---------- catalog ---------- */
const P = {
  innerb:   { b:'InnerB', n:'InnerB Glow Collagen Stick 18ml', p:21990, o:27490, img:'p_innerb', t:['#fdf0f6','#f4cfe1'], r:4.0, rc:128,
              d:'Easy to carry and effortless to apply, the InnerB Glow Collagen Stick 18ml is perfect for on-the-go use, offering a convenient way to add radiance throughout the day.' },
  torriden: { b:'Torriden', n:'Torriden Dive in Serum', p:38000, img:'p_torriden', t:['#eef6fd','#cfe4f6'], r:4.8, rc:2140,
              d:'Five types of low-molecular hyaluronic acid layer deep hydration without stickiness. A daily staple for dry, tired skin.' },
  lechic:   { b:'LE CHIC', n:'MACARONS Lemon', p:14000, img:'p_lechic', t:['#fdf8e8','#f4e6b8'], r:4.6, rc:312,
              d:'Crisp almond shells with a bright lemon ganache, baked in small batches every morning.' },
  watch:    { b:'Michel Herbelin', n:"Michel Herbelin Women's Watch 17437", p:364900, img:'p_watch', t:['#f8f1ea','#ead8c6'], r:4.9, rc:86,
              d:'A rectangular gold-tone case on a tan leather strap. Swiss quartz movement, Roman numerals and sapphire crystal.' },
  silkn:    { b:"Silk'n", n:"Silk'n Face Tight 3.0 High Frequency", p:349900, img:'p_silkn', t:['#f7f3f0','#e7ddd6'], r:4.5, rc:204,
              d:'At-home RF device that warms the deeper layers of skin to visibly firm and lift in 3 minutes a day.' },
  st29:     { b:'29ST', n:'Vingtneuf St.Honore Savon', p:47990, img:'p_29st', t:['#eff2f9','#d7def0'], r:4.7, rc:96,
              d:'A clean savon fragrance with white musk and soft florals. Long-lasting eau de parfum, 50ml.' },
  blueberry:{ b:'Butiq LAB', n:'Organic Blueberry NFC 100%', p:12900, img:'p_blueberry', t:['#eff0fb','#d5d9f3'], r:4.6, rc:540,
              d:'Not-from-concentrate juice pressed from 100% organic blueberries. No sugar, no water added.' },
  acv:      { b:'Daesang', n:'Apple Cider Vinegar Gummy', p:16900, img:'p_acvgummy', t:['#fef5e2','#f6e0ac'], r:4.4, rc:388,
              d:'Tangy apple cider vinegar in a chewable gummy. Two a day before meals.' },
  slowglow: { b:'Slowglow', n:'Slowglow Bromelitlot S7', p:19900, img:'p_slowglow', t:['#eef5f7','#d3e5ea'], r:4.3, rc:142,
              d:'Bromelain and pineapple extract stick that helps you feel lighter after heavy meals.' },
  olive:    { b:'Well Foodiea', n:'Extra Virgin Olive Oil Capsule', p:38000, img:'p_olive', t:['#f3f7e7','#dde8bf'], r:4.6, rc:260,
              d:'Cold-pressed Spanish extra virgin olive oil in easy-to-take soft capsules. 90 days supply.' },
  tart:     { b:'Gluet', n:'Apple Cider Vinegar Tart Cherry', p:21990, img:'p_tartcherry', t:['#fcefef','#f1cfcf'], r:4.5, rc:173,
              d:'Apple cider vinegar balanced with Montmorency tart cherry for a smoother, fruitier daily shot.' },
  lacto:    { b:'Chongkundang', n:'Lacto-Fit+ Probiotics', p:36490, img:'rw_lacto', t:['#f2effb','#dad3f3'], r:4.8, rc:3021,
              d:'Korea’s best-selling probiotics with 5 strains and prebiotics. 60 sticks, family size.' },
  tee:      { b:'Stussy', n:'World Tour Graphic Tee', p:79000, img:'rw_tee', t:['#f3f3f3','#dedede'], r:4.7, rc:58,
              d:'Heavyweight cotton tee with the classic World Tour back print. Relaxed fit.' },
  cetaphil: { b:'Cetaphil', n:'Moisturizing Cream 453g', p:24900, img:'rw_cetaphil', t:['#ecf6f2','#cfe7de'], r:4.8, rc:1290,
              d:'Rich, non-greasy cream for very dry, sensitive skin. Fragrance free, family-size tub.' },
  tissue:   { b:'Kirkland', n:'Kirkland Signature Bath Tissue, 2-Ply, 380 Sheets, 30 Rolls', p:34000, img:'rw_tissue', t:['#eff3fb','#d6dff3'], r:4.9, rc:5120,
              d:'Soft and strong 2-ply bath tissue in a bulk 30-roll pack. Our members’ most compared item in Zone 021.' },
  mediheal: { b:'MEDIHEAL', n:'MEDIHEAL Essential Face Mask, 10 Sheets', p:19900, o:28400, img:'banner_mask', t:['#e6f7f4','#bdeae1'], r:4.7, rc:860,
              d:'A mask sheet smooths and hydrates skin. The sheet containing a high content of moisturizing essence is comfortably applied on skin.' },
};
Object.assign(P, {
  blender:  { b:'JENNIFEROOM', n:'Wakit Blender JR-HB0500', p:44990, img:'sp_blender', photo:1, t:['#fbf4e6','#f1e2c2'], r:4.6, rc:412, d:'Cordless portable blender with a 500ml tritan jar. Charges by USB-C and blends a smoothie in 40 seconds.' },
  crocs:    { b:'Crocs', n:'Crocs Baya Clog', p:29900, img:'sp_crocs', photo:1, t:['#f4f4f4','#e2e2e2'], r:4.7, rc:2310, d:'Lightweight Croslite clog with ventilation ports and a pivoting heel strap.' },
  lamp:     { b:'Prism', n:'Prism METALLO Rechargeable Interior Light', p:32990, img:'sp_lamp', photo:1, t:['#f6efe9','#e7d8cb'], r:4.5, rc:188, d:'Cordless metal table lamp with 3-step dimming and up to 20 hours per charge.' },
  carnia:   { b:'Fontana', n:'Carnia Bacon & Mushroom Cream Sauce', p:7990, img:'sp_carnia', photo:1, t:['#f7f3ea','#ebe1cb'], r:4.4, rc:96, d:'Rich Italian cream sauce with smoked bacon and mushrooms. Ready in 5 minutes.' },
  rice:     { b:'Dadamjung', n:'Korean Rice Cake Gift Set', p:24900, img:'sp_rice', photo:1, t:['#f8f1ea','#ecdccc'], r:4.6, rc:74, d:'Assorted traditional rice cakes, individually packed and freshly made.' },
  euthymol: { b:'Euthymol', n:'Euthymol Toothpaste Set', p:15900, img:'sp_euthymol', photo:1, t:['#f4f1f5','#e3dbe6'], r:4.5, rc:530, d:'The classic pink, minty toothpaste from London. Set of 3 tubes.' },
  bouquet:  { b:'Bouquet Garni', n:'Bouquet Garni Eco Clear Laundry Detergent', p:32900, img:'r_eco', photo:1, t:['#eef3f8','#d8e3ee'], r:4.7, rc:820, d:'This product has a clean scent and powerful bleaching capabilities, and it contains gentle ingredients that are safe for use by young children.' },
  misura:   { b:'Misura', n:'Misura Toast Biscuit 1,600g', p:12990, img:'sp_misura', photo:1, t:['#f8f3e6','#ede0bd'], r:4.5, rc:310, d:'Crispy whole-wheat toast biscuits in a family-size box. Great with coffee.' },
  denby:    { b:'Denby', n:'Denby Heritage Noodle Bowl', p:39000, img:'sp_denby', photo:1, t:['#f1f3ef','#dee3da'], r:4.8, rc:64, d:'Reactive-glazed stoneware bowl, oven and dishwasher safe. Set of 2.' },
});
const LISTS = {
  buyAgain: ['torriden','innerb','lechic','lacto','cetaphil'],
  rec: ['watch','silkn','st29','tee','torriden'],
  picks: ['torriden','innerb','lechic','mediheal','slowglow'],
  recent: ['watch','silkn','st29','tissue','blueberry'],
  results: ['blueberry','innerb','acv','slowglow','olive','tart','lacto','torriden'],
  'Ready-to Eat': ['lechic','blueberry','acv','tart','olive'], 'Low Price': ['blueberry','lechic','acv','slowglow','tart','cetaphil'],
  'Family Size': ['tissue','lacto','olive','cetaphil','acv'], 'Organic': ['blueberry','olive','acv','tart'], 'High Quality': ['watch','silkn','st29','torriden'],
  Clothes: ['tee','watch','st29','silkn'], Bottoms: ['tee','watch','st29'], Shoes: ['tee','watch','st29'], Beauty: ['torriden','innerb','mediheal','cetaphil','silkn','st29'],
  Fragrance: ['st29','torriden','cetaphil'], Home: ['tissue','cetaphil','olive'],
  'Digital/TV': ['silkn','watch'], 'Furniture/Bed': ['tissue','cetaphil'], 'Sports/Gym': ['slowglow','lacto','acv'], Nutrition: ['lacto','olive','acv','slowglow','tart'],
  'Beauty/Care': ['torriden','innerb','mediheal','cetaphil','silkn'], 'Clothes/Bags': ['tee','watch'], Accessories: ['watch','st29'], Food: ['lechic','blueberry','olive','tart'], 'Gift Set': ['st29','watch','lechic','innerb'],
};
const fill = (ids, min = 4) => { const out = [...new Set(ids)]; for (const k of Object.keys(P)) { if (out.length >= min) break; if (!out.includes(k)) out.push(k); } return out; };

/* ---------- state ---------- */
const cart = { lacto: 2, tissue: 1 };
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
function updateBadge(bump){ const b = $('#badge'); const n = cartCount(); b.textContent = n; b.classList.toggle('show', n > 0); if (bump) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } }

/* ---------- components ---------- */
const card = (id, lg) => { const p = P[id]; return `<div class="card${lg ? ' lg' : ''} tap" data-go="product" data-p="${id}" data-id="card-${id}">
  <img class="im${p.photo ? ' ph' : ''}" src="${A(p.img + '.webp')}" alt=""><img class="heart" src="${A('i_heart.svg')}" alt="">
  <div class="br">${p.b}</div><div class="nm">${p.n}</div><div class="pr">${won(p.p)}</div>
  <button class="plus" data-add="${id}" data-id="plus-${id}"><img src="${A(lg ? 'i_plus2.svg' : 'i_plus.svg')}" alt=""></button></div>`; };
const row = (ids, id) => `<div class="hs-row" data-id="${id || ''}">${ids.map(i => card(i)).join('')}</div>`;
const sec = (t, more, lg) => `<div class="sec-h"><h3 class="${lg ? 'lg' : ''}">${t}</h3>${more ? `<a class="tap" data-go="list" data-p="${more}">View all</a>` : ''}</div>`;
const backBtn = (top = 71, left = 18) => `<button class="glass" style="left:${left}px;top:${top}px" data-back data-id="back"><img src="${A('i_back.svg')}" alt=""></button>`;

/* =========================================================
   CODE SCREENS
   ========================================================= */
const SCR = {};

SCR.home = { tab: 0, bg: '#f1f1f1', render: () => `
  <div class="scroll"><div class="page" style="padding-top:0">
    <div style="position:relative;height:200px">
      <img class="avatar" src="${A('avatar.webp')}" alt=""><div class="hello"><span>Good morning,</span>Emma Han</div>
      <button class="glass" style="left:336px;top:70px;width:47px;height:47px" data-toast="No new notifications"><img src="${A('i_bell.svg')}" style="width:22px;height:24px" alt=""></button>
      <div class="searchbar tap" data-go="search" data-id="search"><img src="${A('i_search.svg')}" alt="">Search for any product and item</div>
      <button class="filterbtn" data-go="search"><img src="${A('i_filter.svg')}" alt=""></button>
    </div>
    <div class="sec-h" style="margin-top:27px"><h3 class="lg">Your Personal Intelligence</h3><a class="tap" data-go="mydata">View all</a></div>
    <div class="pi tap" data-go="mydata" data-id="pi"><img class="blob" src="${A('blob.webp')}" alt=""><div class="fog"></div><h4>The Decision Weaver</h4><p>You weave insights.</p></div>
    ${sec('Taste Signals', 'Low Price')}
    <div class="hs-row ts-row" data-id="tsrow">${[['ts1','Ready-to<br>Eat','Ready-to Eat'],['ts2','Low Price','Low Price'],['ts3','Family Size','Family Size'],['ts4','Organic','Organic'],['ts4','High Quality','High Quality'],['ts2','Bulk Deal','Family Size'],['ts3','Fresh Pick','Organic']]
      .map(([img, l, k]) => `<div class="ts" data-go="list" data-p="${k}"><img src="${A(img + '.webp')}" alt=""><span>${l}</span></div>`).join('')}</div>
    ${sec('Buy Again', 'buyAgain')}${row(LISTS.buyAgain, 'buyrow')}
    ${sec('Recommended for You', 'rec')}${row(LISTS.rec, 'recrow')}
  </div></div>` };

SCR.shop = { tab: 1, bg: '#f1f1f1', render: () => {
  const banners = [
    { k:'MEDIHEAL', h:'MEDIHEAL Essential Face Mask', p:'A mask sheet smooths and hydrates skin. The sheet containing a high content of moisturizing essence is comfortably applied on skin.', btn:'30% OFF EVENT', bg:'linear-gradient(183deg,#8acdca 10%,#51d7c3 97%)', bb:'#7be2d5', img:'banner_mask', go:'mediheal', iw:150, il:178, it:78 },
    { k:'TORRIDEN', h:'Dive-in Hydration Week', p:'Five types of hyaluronic acid for a deep, lasting glow. Members get an extra sample kit.', btn:'UP TO 25% OFF', bg:'linear-gradient(183deg,#79a8ff 10%,#5576fe 97%)', bb:'rgba(199,219,255,.55)', img:'p_torriden', go:'torriden', iw:170, il:170, it:70 },
    { k:'INNERB', h:'Glow Collagen 1+1 Event', p:'Carry-anywhere collagen sticks for a radiant day. This week only, at every Widit store.', btn:'1+1 EVENT', bg:'linear-gradient(183deg,#f7b6cf 10%,#ef86b0 97%)', bb:'rgba(255,225,238,.6)', img:'p_innerb', go:'innerb', iw:120, il:196, it:64 },
  ];
  return `<div class="scroll"><div class="page" style="padding-top:0">
    <div class="store tap" data-go="s35">Widit Store, Giheung <img src="${A('i_arrowdown.svg')}" alt=""></div>
    <button class="glass" style="left:336px;top:70px;width:47px;height:47px" data-go="search" data-id="search"><img src="${A('i_search.svg')}" style="width:20px;height:20px" alt=""></button>
    <div class="hs-row banners" data-id="banners">${banners.map(b => `<div class="banner tap" data-go="product" data-p="${b.go}" style="background:${b.bg}">
      ${b.img === 'banner_mask' ? `<img src="${A('banner_drops.webp')}" style="position:absolute;left:221px;top:51px;width:107px;height:127px;object-fit:cover;object-position:0 100%;opacity:.58" alt="">` : ''}
      <div class="k">${b.k}</div><h4>${b.h}</h4><p>${b.p}</p>
      <img class="prod" src="${A(b.img + '.webp')}" style="left:${b.il}px;top:${b.it}px;width:${b.iw}px;height:${b.iw}px;object-fit:contain" alt="">
      <div class="btn" style="background:${b.bb}">${b.btn}</div></div>`).join('')}</div>
    <div class="dots" id="bdots"><i class="on"></i><i></i><i></i></div>
    ${sec('Categories', 'Beauty')}
    <div class="hs-row cat-row" data-id="catrow">${[['c_shirt','Clothes'],['c_pants','Bottoms'],['c_shoe','Shoes'],['c_lipstick','Beauty'],['c_perfume','Fragrance'],['c_sofa','Home'],['c_shirt','Clothes/Bags'],['c_lipstick','Beauty/Care']]
      .map(([i, k]) => `<div class="cat" data-go="list" data-p="${k}"><img src="${A(i + '.svg')}" alt=""></div>`).join('')}</div>
    ${sec('Widit picks for you', 'picks')}${row(LISTS.picks, 'picks')}
    ${sec('Recently Viewed', 'recent')}${row(LISTS.recent, 'recent')}
  </div></div>`; },
  mount(el) {
    const r = el.querySelector('.banners'), dots = el.querySelectorAll('#bdots i');
    const idx = () => Math.round(r.scrollLeft / 347);
    r.addEventListener('scroll', () => dots.forEach((d, i) => d.classList.toggle('on', i === idx())), { passive: true });
    let touched = 0; r.addEventListener('touchstart', () => touched = Date.now(), { passive: true });
    el._timer = setInterval(() => { if (Date.now() - touched < 5000) return; const n = (idx() + 1) % 3; r.scrollTo({ left: n * 347, behavior: 'smooth' }); }, 3600);
  },
  unmount(el) { clearInterval(el._timer); } };

const TRENDS = [['Inner beauty','up'],['Holmerud Wood Table','up'],['Lacto-Fit Probiotics','eq'],['Bath Tissue 30 Rolls','dn'],['Winter Outers','up'],['Collagen Stick','up'],['Olive Oil Capsule','dn'],['Torriden Serum','eq'],['Macarons','up'],['Face Mask','dn']];
const arrowOf = t => t === 'up' ? '<span class="up">▲</span>' : t === 'dn' ? '<span class="dn">▼</span>' : '<span class="eq">–</span>';
SCR.search = { tab: 1, bg: '#fafafa', render: () => `
  <div class="scroll"><div class="page" style="padding-top:132px">
    <div class="sec-h" style="margin-top:10px"><h3>Recently watched</h3><a>Delete all</a></div>
    <div class="hs-row" style="gap:11px" data-id="rwrow">${['blueberry','tee','lacto','cetaphil','tissue','innerb','torriden'].map(i => `<div class="rw tap" data-go="product" data-p="${i}"><img src="${A(P[i].img + '.webp')}" alt=""></div>`).join('')}</div>
    <div class="ticker" id="ticker"><div class="win">${TRENDS.map((t, i) => `<div class="item" style="transform:translateY(${i ? 100 : 0}%);opacity:${i ? 0 : 1}"><b>${i + 1}</b>${t[0]} ${arrowOf(t[1])}</div>`).join('')}</div>
      <button class="tog" data-act="trends"><img src="${A('i_chevdown.svg')}" alt=""></button></div>
    <div class="trend-list" id="tlist">${TRENDS.map((t, i) => `<div class="tap" data-act="word" data-w="${t[0]}"><b>${i + 1}</b><span>${t[0]}</span>${arrowOf(t[1])}</div>`).join('')}</div>
    <div class="sec-h" style="margin-top:30px"><h3>Widit’s Recommended Words</h3></div>
    <div class="words" data-id="words">${['Cookies','Jam','Tools','Bakery','Torriden','Winter Outers','Collagen','Inner beauty','Probiotics','Olive Oil','Gummy','Bath Tissue','Face Mask','Macarons']
      .reduce((r, w, i) => (r[i % 2].push(w), r), [[], []]).map(row => `<div class="wrow">${row.map(w => `<div class="word" data-act="word" data-w="${w}">${w}</div>`).join('')}</div>`).join('')}</div>
    <div class="sec-h" style="margin-top:34px"><h3>Categories</h3></div>
    <div class="cats">${[['cat_digital','Digital/TV',.7],['cat_furniture','Furniture/Bed'],['cat_sports','Sports/Gym'],['cat_nutrition','Nutrition'],['cat_beauty','Beauty/Care'],['cat_clothes','Clothes/Bags'],['cat_acc','Accessories'],['cat_food','Food',.9],['cat_gift','Gift Set']]
      .map(([i, l, s]) => `<div class="ctile" data-go="list" data-p="${l}"><div class="bx"><img src="${A(i + '.webp')}" style="${s ? `width:${s * 100}%;height:${s * 100}%;object-fit:contain` : ''}" alt=""></div><p>${l}</p></div>`).join('')}</div>
  </div></div>
  <div class="topbar" style="height:132px;background:linear-gradient(#fafafa 82%,rgba(250,250,250,0))"></div>
  <div class="sbar tap" data-act="type" data-id="bar"><img src="${A('i_search.svg')}" alt=""><span class="ph">Search for any product and item</span><span class="val"></span><i class="caret"></i></div>
  <div class="kb" id="kb"></div>`,
  mount(el) {
    const items = [...el.querySelectorAll('.ticker .item')]; let i = 0;
    el._timer = setInterval(() => { const a = items[i], b = items[(i + 1) % items.length];
      a.style.transform = 'translateY(-100%)'; a.style.opacity = 0; b.style.transition = 'none'; b.style.transform = 'translateY(100%)'; b.style.opacity = 0;
      void b.offsetWidth; b.style.transition = ''; b.style.transform = 'translateY(0)'; b.style.opacity = 1; i = (i + 1) % items.length; }, 2200);
    // keyboard
    const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    el.querySelector('#kb').innerHTML = `<div class="row">${[...rows[0]].map(k => `<div class="k" data-k="${k}">${k}<span class="pop">${k}</span></div>`).join('')}</div>
      <div class="row">${[...rows[1]].map(k => `<div class="k" data-k="${k}">${k}<span class="pop">${k}</span></div>`).join('')}</div>
      <div class="row"><div class="k fn">⇧</div>${[...rows[2]].map(k => `<div class="k" data-k="${k}">${k}<span class="pop">${k}</span></div>`).join('')}<div class="k fn" data-k="del">⌫</div></div>
      <div class="row"><div class="k fn">123</div><div class="k fn">☺</div><div class="k sp" data-k=" ">space</div><div class="k go" data-k="go">search</div></div><div class="home"></div>`;
  },
  unmount(el) { clearInterval(el._timer); clearTimeout(el._typeT); },
  act: {
    trends(el) { el.querySelector('#ticker').classList.toggle('open'); el.querySelector('#tlist').classList.toggle('open'); },
    word(el, t) { typeQuery(el, t.dataset.w); },
    type(el) { typeQuery(el, 'Inner beauty'); },
  } };

function typeQuery(el, q){
  if (el._typing) return; el._typing = true;
  const bar = el.querySelector('.sbar'), val = bar.querySelector('.val'), ph = bar.querySelector('.ph'), kb = el.querySelector('#kb');
  bar.classList.add('focus'); $('#tabbar').classList.add('hide'); kb.classList.add('show'); ph.style.display = 'none'; val.textContent = '';
  let i = 0;
  const press = k => { const key = kb.querySelector(`[data-k="${k}"]`); if (!key) return; key.classList.add('hit'); setTimeout(() => key.classList.remove('hit'), 110); };
  const step = () => {
    if (i < q.length) { const ch = q[i++]; press(ch.toLowerCase()); val.textContent += ch; el._typeT = setTimeout(step, 95 + Math.random() * 70); }
    else { el._typeT = setTimeout(() => { press('go'); el._typeT = setTimeout(() => { el._typing = false; go('results', { q }); }, 260); }, 420); }
  };
  el._typeT = setTimeout(step, 520);
}

SCR.results = { tab: 1, bg: '#fafafa', render: ({ q = 'Inner beauty' } = {}) => `
  <div class="scroll"><div class="page" style="padding-top:180px">
    <div class="grid2">${LISTS.results.map(i => card(i, true)).join('')}</div>
  </div></div>
  <div class="lhead" style="height:178px">
    ${backBtn(69, 17)}
    <div class="sbar" style="left:74px;width:308px;padding:0 20px"><span class="val" style="flex:1">${q}</span><img src="${A('i_clear.svg')}" style="width:22px;height:22px" data-back alt=""></div>
    <div class="chips" style="top:138px"><div class="chip on">Inner beauty</div>${['Delivery','Catergories','Brand','Price','Rating'].map(c => `<div class="chip tap" data-act="chip">${c}<img src="${A('i_chev.svg')}" alt=""></div>`).join('')}</div>
  </div>`,
  act: { chip(el, t) { t.classList.toggle('on'); } } };

SCR.list = { bg: '#fafafa', render: ({ p = 'Beauty' } = {}) => {
  const titles = { buyAgain:'Buy Again', rec:'Recommended for You', picks:'Widit picks for you', recent:'Recently Viewed' };
  const ids = fill(LISTS[p] || [], 6); const title = titles[p] || p;
  return `<div class="scroll"><div class="page" style="padding-top:180px">
    <p style="padding:0 18px 12px;font-size:13px;color:#8a8a8a">${ids.length} items · matched to your Decision Weaver profile</p>
    <div class="grid2">${ids.map(i => card(i, true)).join('')}</div></div></div>
    <div class="lhead">${backBtn()}<h2>${title}</h2>
    <div class="chips">${['All','Best','New','Price ↓','On sale','Bulk'].map((c, i) => `<div class="chip tap ${i ? '' : 'on'}" data-act="chip">${c}</div>`).join('')}</div></div>`; },
  act: { chip(el, t) { el.querySelectorAll('.lhead .chip').forEach(c => c.classList.remove('on')); t.classList.add('on');
    const g = el.querySelector('.grid2'); const cards = [...g.children]; cards.sort(() => Math.random() - .5).forEach(c => g.appendChild(c));
    g.animate([{ opacity: .2, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease-out' }); } } };

SCR.product = { bg: '#fff', render: ({ p = 'innerb', q } = {}) => { const x = P[p];
  const sim = typeof similarOf === 'function' ? similarOf(p) : Object.keys(P).filter(k => k !== p).slice(0, 5);
  return `<div class="scroll" style="background:#fff"><div style="padding-bottom:140px">
    <div class="hero"><div class="bg" style="background:radial-gradient(120% 90% at 50% 40%, ${x.t[0]} 0%, ${x.t[1]} 100%)"></div>
      <img class="pimg${x.photo ? ' photo' : ''}" src="${A(x.img + '.webp')}" alt=""><div class="dots2"><i></i><i></i><i></i><i></i></div></div>
    <div class="pd">
      <div class="rate"><img src="${A('i_heart.svg')}" style="width:20px" alt=""><span class="r"><b>★</b> ${x.r.toFixed(1)}</span><span>${x.rc.toLocaleString()} Ratings ›</span></div>
      <div class="brand">${x.b}</div><h1>${x.n}</h1>
      <div class="price">${won(x.p)}${x.o ? `<s>${won(x.o)}</s><em>${Math.round((1 - x.p / x.o) * 100)}%</em>` : ''}</div>
      <p class="desc">${x.d}</p>
      <div class="rw2"><h5>Rewards</h5><p>Earn up to 1% Widit points. Pick up with Flow Widit at Zone A5.</p></div>
      <div class="info"><div>In-store<b>Aisle 07 · Zone 021</b></div><div>Pick up<b>Today, in 15 min</b></div></div>
    </div>
    <div class="sec-h" style="margin-top:34px"><h3>Similar picks</h3></div>${row(sim, 'simrow')}
  </div></div>
  ${backBtn()}<button class="glass" style="left:336px;top:71px" data-toast="Saved to your wishlist"><img src="${A('i_heart.svg')}" style="width:22px;height:22px" alt=""></button>
  ${q === 'picked' ? `<div class="cta-bar"><div class="status-bar"><span class="sb-ic">✓</span>Already picked up · in your Flow Widit</div></div>`
      : q === 'picking' ? `<div class="cta-bar"><div class="status-bar run"><span class="sb-ic"><i></i></span>Flow Widit is picking this up for you</div></div>`
      : `<div class="cta-bar"><button class="cta" data-act="addcart" data-id="add">Add to Cart</button></div>`}`; },
  act: { addcart(el, t) { if (t.classList.contains('done')) return; const p = el._params.p;
    flyToCart(el.querySelector('.pimg'), p, false); t.classList.add('done'); t.textContent = 'Added to cart  ✓'; toast('Added to cart');
    setTimeout(() => popToTab(1), 900); } } };

SCR.cart = { tab: 3, bg: '#f1f1f1', render: () => {
  const ids = Object.keys(cart).filter(k => cart[k] > 0); const sub = ids.reduce((s, k) => s + P[k].p * cart[k], 0);
  return `<div class="scroll"><div class="page" style="padding-top:128px">
    <div class="white-card" style="padding:4px 18px">${ids.length ? ids.map(k => `<div class="citem"><div class="pic tap" data-go="product" data-p="${k}"><img src="${A(P[k].img + '.webp')}" alt=""></div>
      <div><h5>${P[k].n}</h5><p>${won(P[k].p)}</p></div><div class="qty"><button data-act="dec" data-k="${k}">−</button><b>${cart[k]}</b><button data-act="inc" data-k="${k}">+</button></div></div>`).join('')
      : '<p style="padding:40px 0;text-align:center;color:#999">Your cart is empty</p>'}</div>
    <div class="white-card sum" style="margin-top:14px"><div><span>Subtotal</span><span>${won(sub)}</span></div><div><span>Flow Widit pick-up</span><span>Free</span></div>
      <div><span>Widit points</span><span>+${Math.round(sub * .01).toLocaleString()} P</span></div><div class="t"><span>Total</span><span>${won(sub)}</span></div></div>
    <p style="margin:16px 22px;font-size:12.5px;color:#888;line-height:1.5">Order online for home delivery, or switch to the Widit tab to have Flow Widit collect these in store.</p>
  </div></div>
  <div class="topbar"><h2>Cart</h2></div>
  <div class="cta-bar" style="bottom:84px;padding-bottom:14px;background:linear-gradient(rgba(241,241,241,0),#f1f1f1 34%)"><button class="cta" data-go="checkout" data-id="checkout">Purchase · ${won(sub)}</button></div>`; },
  act: { inc(el, t) { cart[t.dataset.k]++; updateBadge(true); rerender(); }, dec(el, t) { cart[t.dataset.k] = Math.max(0, cart[t.dataset.k] - 1); updateBadge(); rerender(); } } };

SCR.my = { tab: 4, bg: '#f1f1f1', render: () => `
  <div class="scroll"><div class="page" style="padding-top:128px">
    <div class="white-card" style="display:flex;gap:16px;align-items:center"><img src="${A('avatar.webp')}" style="width:64px;height:64px;border-radius:50%" alt="">
      <div><h3 style="font-size:20px;font-weight:600">Emma Han</h3><p style="font-size:13px;color:#888;margin-top:4px">Gangnam Widit Store · Member since 2025</p></div></div>
    <div class="pi tap" data-go="mydata" style="height:170px;margin-top:14px"><img class="blob" src="${A('blob.webp')}" style="left:auto;right:-10px;top:-20px;width:180px;height:180px" alt="">
      <h4 style="top:96px">The Decision Weaver</h4><p style="top:124px">See your Widit data ›</p></div>
    <div class="white-card" style="margin-top:14px;display:grid;grid-template-columns:repeat(3,1fr);text-align:center;padding:18px 8px">
      ${[['12','visits'],['34','items picked'],['9h','time saved']].map(([a, b]) => `<div><b style="font-size:20px">${a}</b><p style="font-size:12px;color:#888;margin-top:2px">${b}</p></div>`).join('')}</div>
    <div class="white-card menu" style="margin-top:14px;padding:4px 20px">
      <div class="tap" data-go="mydata">My Widit Data<span>›</span></div><div class="tap" data-go="s34">Journey Map<span>›</span></div>
      <div class="tap" data-go="s35">Nearby Widit Stores<span>›</span></div><div class="tap" data-go="cart">Orders & Cart<span>›</span></div>
      <div class="tap" data-toast="Settings are not part of this demo">Settings<span>›</span></div></div>
  </div></div>
  <div class="topbar"><h2>My</h2></div>` };

/* ----- My Widit Data ----- */
const RADAR = [['Price Sensitivity', .82], ['Brand Preference', .66], ['Careful Purchase', .5], ['Review Dependence', .78], ['Style&Design Focus', .86], ['Impulse Buy Tendency', .52]];
const FACTORS = [['Price Sensitivity','How much price, discounts, and value affect your choice.',.66],['Brand Preference','How strongly familiar or preferred brands influence your decision.',.46],
  ['Careful Purchase','How much you review details before making a purchase.',.9],['Review Dependence','How much reviews and ratings shape your confidence.',.8],
  ['Style & Design Focus','How much visual style, fit and design guide your choice.',.78],['Impulse Buy Tendency','How often you decide quickly in the moment.',.3]];
const DRIVERS = [['Price / Deal Value',.9],['Bulk Size / Quantity',.74],['Product Freshness',.6],['Brand Trust',.46],['In-Store Display',.3]];
const DROPS = [['Unclear unit price',32,'#2f56e6'],['Too much quantity',24,'#5b7bf0'],['Long checkout line',18,'#8aa1f5'],['Storage concerns',14,'#b4c3f8'],['Stock uncertainty',12,'#dbe2fc']];
const HEAT = [[.1,.1,.1,.1,.1,.1,.1],[.25,.25,.4,.4,.25,.1,.1],[.1,.1,.1,.1,.1,.1,.1],[.1,.1,.25,.25,.25,.85,.75],[.25,.25,.5,.5,.5,.6,.5],[.25,.1,.5,.5,.1,.6,.45],[.1,.1,.1,.75,.75,.5,.65],[.5,.4,.4,.75,1,.25,.25]];
const STEPS = [['Aisle Entry','5/28 14:23','Household goods','M3 12h18M3 6h18M3 18h18'],['Product Compare','','Compared 4 bulk items · Avg. compare time 38s','M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01'],
  ['Quantity Check','','Checked pack size and unit value · Avg. dwell time 22s','M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'],['Cart Hold','1h 6m','Kept in cart','M6 6h15l-2 8H8L6 3H3M9 20h.01M18 20h.01'],['Purchase Complete','5/28 21:05','Checkout complete','M5 12l5 5L20 7']];
function radarSVG(){
  const cx = 163, cy = 155, R = 95, n = RADAR.length;
  const pt = (i, r) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const rings = [.33, .66, 1].map(f => `<circle cx="${cx}" cy="${cy}" r="${R * f}" fill="none" stroke="#e3e3e3"/>`).join('');
  const axes = RADAR.map((_, i) => { const [x, y] = pt(i, R * 1.18); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e3e3e3"/>`; }).join('');
  const poly = RADAR.map(([, v], i) => pt(i, R * v).join(',')).join(' ');
  const dots = RADAR.map(([, v], i) => { const [x, y] = pt(i, R * v); return `<circle class="pt" style="transition-delay:${.7 + i * .08}s" cx="${x}" cy="${y}" r="3.5" fill="#2f4fe0"/>`; }).join('');
  const labels = RADAR.map(([l], i) => { if (i === 3) return ''; const [x, y] = pt(i, R * 1.32); const anchor = x < cx - 10 ? 'end' : x > cx + 10 ? 'start' : 'middle';
    const words = l.split(' '); const lines = words.length > 1 && l.length > 12 ? [words.slice(0, Math.ceil(words.length / 2)).join(' '), words.slice(Math.ceil(words.length / 2)).join(' ')] : [l];
    return `<text x="${x}" y="${y - (lines.length - 1) * 7}" text-anchor="${anchor}">${lines.map((s, k) => `<tspan x="${x}" dy="${k ? 15 : 4}">${s}</tspan>`).join('')}</text>`; }).join('');
  return `<svg class="radar" viewBox="0 0 326 310">${rings}${axes}<g class="poly"><polygon points="${poly}" fill="rgba(47,79,224,.1)" stroke="#2f4fe0" stroke-width="2.4" stroke-linejoin="round"/>${dots}</g>${labels}</svg>`;
}
const pane = {
  type: () => `<div class="sec-h" style="margin-top:6px"><h3 class="lg">Shopping Personality</h3><a>View all</a></div>
    <div class="white-card"><div class="persona"><img src="${A('blob.webp')}" alt=""><div><h4>The Decision Weaver</h4><p>You weave insights.</p></div></div>${radarSVG()}
      <div class="desc-h">Description</div><p class="desc-p">You compare price, reviews, brand, and style before making a decision. Rather than choosing from a single cue, you connect different signals to find the option that feels right.</p></div>
    <div class="white-card" style="margin-top:20px"><div class="card-title" style="color:#606060">Factor Summaries</div>
      ${FACTORS.map(([t, d, v]) => `<div class="bar-item"><h5>${t}</h5><p>${d}</p><div class="track"><div class="fill" data-v="${v}"></div></div></div>`).join('')}</div>`,
  signals: () => `<div class="sec-h" style="margin-top:6px"><h3 class="lg">Hesitation Points</h3></div>
    <div class="mapbox tap" data-go="s04" data-id="map"><img src="${A('map_sig.webp')}" alt="">
      <div class="glow soft" style="left:230px;top:186px"></div>
      <div class="glow" style="left:103px;top:152px"></div><div class="glow b" style="left:302px;top:187px"></div>
      <div class="blinkdot" style="left:137px;top:155px"></div><div class="blinkdot" style="left:255px;top:227px;animation-delay:.5s"></div></div>
    ${sec('Purchase Drivers')}<div class="white-card"><div class="card-title">Purchase Drivers</div>
      ${DRIVERS.map(([t, v]) => `<div class="bar-item" style="margin-top:16px"><h5 style="font-size:14px;font-weight:500;margin-bottom:8px">${t}</h5><div class="track"><div class="fill" data-v="${v}"></div></div></div>`).join('')}</div>
    ${sec('Drop-off Reasons')}<div class="white-card"><div class="card-title">Hesitation Reasons</div><div class="donut"><svg viewBox="0 0 42 42">${(() => { let o = 0; return DROPS.map(([, v, c]) => { const s = `<circle class="s" cx="21" cy="21" r="15.9" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="0 100" data-v="${v}" stroke-dashoffset="${-o}"/>`; o += v; return s; }).join(''); })()}</svg>
      <div class="legend">${DROPS.map(([t, , c]) => `<div><i style="background:${c}"></i>${t}</div>`).join('')}</div></div>
      <div class="insight"><h6><img src="${A('t_widit.svg')}" style="width:18px" alt="">Insights</h6><p>Shoppers need clearer value, quantity, and stock signals before committing to bulk purchases.</p></div></div>
    ${sec('Signal Attributes')}<div class="white-card" style="padding:8px 20px">
      <div class="attr"><h6 style="color:#2f56e6">↑ Purchase Signals</h6><ul>${['Limited-time Deal','High Stock Visibility','Family-size Pack','Trusted Brand','Easy-to-compare Price'].map((x, i) => `<li style="transition-delay:${i * .09}s">${x}</li>`).join('')}</ul></div>
      <div class="attr"><h6 style="color:#e5484d">↓ Drop-off Signals</h6><ul>${['Oversized Pack','Unclear Unit Price','Low Stock','Long Checkout Line','Hard-to-carry Item'].map((x, i) => `<li style="transition-delay:${.4 + i * .09}s">${x}</li>`).join('')}</ul></div></div>`,
  flow: () => `<div class="sec-h" style="margin-top:6px"><h3 class="lg">Instore Journey</h3><a>View all</a></div>
    <div class="white-card"><div class="card-title" style="color:#2f56e6;margin-bottom:18px">Based on recent visit</div>
      ${STEPS.map(([t, tm, d, ic], i) => `${i ? '<div class="arrow">↓</div>' : ''}<div class="step"><div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ic}"/></svg></div>
        <div><h5>${t}<small>${tm}</small></h5><p>${d}</p></div></div>`).join('')}
      <div class="insight"><h6><img src="${A('t_widit.svg')}" style="width:18px" alt="">Insights</h6><p>The longest pause happened while comparing bulk quantity and unit price.</p></div></div>
    ${sec('Purchase Behavior by Time')}<div class="white-card"><div class="heat"><div></div>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => `<div class="hd">${d}</div>`).join('')}
      ${HEAT.map((r, ri) => `<div class="tl">${['12AM','','6 AM','','12PM','','','6 PM'][ri]}</div>${r.map((v, ci) => `<div class="c" data-v="${v}" style="transition-delay:${(ci * 8 + ri) * 18}ms"></div>`).join('')}`).join('')}</div>
      <div class="insight"><h6><img src="${A('t_widit.svg')}" style="width:18px" alt="">Insights</h6><p>Purchase activity peaks on Friday evening and weekend afternoons.</p></div></div>`,
};
function animatePane(root){
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const radar = root.querySelector('.radar'); radar && radar.classList.add('go');
    root.querySelectorAll('.fill').forEach((f, i) => setTimeout(() => f.style.width = f.dataset.v * 100 + '%', 250 + i * 90));
    root.querySelectorAll('.donut .s').forEach((c, i) => setTimeout(() => c.setAttribute('stroke-dasharray', `${c.dataset.v} ${100 - c.dataset.v}`), 300 + i * 160));
    root.querySelectorAll('.attr').forEach(a => setTimeout(() => a.classList.add('go'), 500));
    const steps = root.querySelectorAll('.step, .arrow'); steps.forEach((s, i) => setTimeout(() => s.classList.add('lit'), 250 + i * 230));
    const heat = root.querySelector('.heat'); if (heat) { setTimeout(() => { heat.classList.add('go'); heat.querySelectorAll('.c').forEach(c => { const v = +c.dataset.v;
      c.style.background = `rgb(${Math.round(233 - 175 * v)},${Math.round(236 - 150 * v)},${Math.round(251 - 26 * v)})`; }); }, 700); }
  }));
}
SCR.mydata = { bg: '#f1f1f1', render: ({ tab = 'type' } = {}) => `
  <div class="scroll"><div class="page tabpane" style="padding-top:184px" id="pane">${pane[tab]()}</div></div>
  <div class="md-top"></div>${backBtn()}<h2 style="position:absolute;left:0;right:0;top:84px;text-align:center;font-size:16px;font-weight:600;z-index:7">My Widit Data</h2>
  <div class="segs">${['type','signals','flow'].map(k => `<button class="seg ${k === tab ? 'on' : ''}" data-act="seg" data-k="${k}" data-id="seg-${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>`,
  mount(el) { animatePane(el.querySelector('#pane')); },
  act: { seg(el, t) { const k = t.dataset.k; el.querySelectorAll('.seg').forEach(s => s.classList.toggle('on', s === t)); el._params.tab = k;
    const p = el.querySelector('#pane'); p.innerHTML = pane[k](); el.querySelector('.scroll').scrollTop = 0;
    p.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' }); animatePane(p); } } };

/* ----- Widit pick (from 3 recommendations) ----- */
const RECO = [
  { n:'Bouquet Garni Deep Perfume Fabric Softener', p:14990, img:'r_softener', d:'A deep, long-lasting cotton perfume that keeps laundry soft and fresh for days. Hypoallergenic formula.', r:4.6 },
  { n:'Ultra Snuggle Blue Sparkle 200 Fresh Release', p:14990, img:'r_snuggle', d:'Concentrated fabric softener with fresh-release technology. Up to 200 loads per bottle.', r:4.5 },
  { n:'Bouquet Garni Eco Clear Laundry detergent', p:32900, img:'r_eco', photo:1, d:'This product has a clean scent and powerful bleaching capabilities, and it contains gentle ingredients that are safe for use by young children.', r:4.7 },
];
SCR.pick = { bg: '#000', render: ({ p = 2 } = {}) => { const x = RECO[+p] || RECO[2]; return `
  <div class="dark-bg"></div>
  <div class="pick-card"><div class="pick-img"><img class="${x.photo ? 'cover' : ''}" src="${A(x.img + '.webp')}" alt=""></div>
    <h2>${x.n}</h2><div class="pick-price">${won(x.p)}</div><p>${x.d}</p>
    <div class="pick-meta"><span>★ ${x.r.toFixed(1)}</span><span>Option ${+p + 1} of 3</span><span>Aisle 01</span></div></div>
  ${backBtn()}<div class="cta-bar dark"><button class="cta" data-go="s19" data-tr="fade" data-id="choose">Choose this item</button></div>`; } };

/* ----- Shop Separately: robot heads to the item, then the sheet rises ----- */
const PICKUP = ['lacto','blender','crocs','lamp','tissue'], PICKED = ['carnia','rice','euthymol','bouquet','misura','denby'];
const lbl = k => (P[k].n.startsWith(P[k].b) ? '' : P[k].b + ' ') + P[k].n;
const SPIMG = { lacto:'sp_lacto', blender:'sp_blender', crocs:'sp_crocs', lamp:'sp_lamp', tissue:'rw_tissue', carnia:'sp_carnia', rice:'sp_rice', euthymol:'sp_euthymol', bouquet:'sp_bouquet', misura:'sp_misura', denby:'sp_denby' };
SCR.sep = { bg: '#fafafa', render: () => `
  <img src="${A('s25map.webp')}" style="position:absolute;left:0;top:0;width:402px;height:800px" alt="">
  <svg class="sep-svg" viewBox="0 0 402 874"><defs><mask id="tm${Date.now()}" maskUnits="userSpaceOnUse" x="0" y="0" width="402" height="874"><path class="tmask" d="M205,439 V218 Q205,210 213,210 H285 Q293,210 293,202 V142" fill="none" stroke="#fff" stroke-width="10"/></mask></defs>
    <path d="M43,754 V565 H205 V439" fill="none" stroke="#9fb0f2" stroke-width="2.4" stroke-dasharray="5 6"/>
    <path class="strail" d="M205,439 V218 Q205,210 213,210 H285 Q293,210 293,202 V142" fill="none" stroke="#9fb0f2" stroke-width="2.4" stroke-dasharray="5 6"/>
    <path id="sroute" d="M205,439 V218 Q205,210 213,210 H285 Q293,210 293,202 V142" fill="none" stroke="#1d45e5" stroke-width="2.8" stroke-linecap="round"/></svg>
  <div class="srobot" id="srobot" style="left:205px;top:439px"><div class="halo"></div><span class="rb-ic">${ROBOT_IC}</span></div>
  <div class="segc"><button class="on">Map</button><button data-go="s26" data-tr="tab" data-id="rec">Recommend</button></div>
  <div class="sheet" id="sheet">
    <div class="grab" data-act="sheet"><i></i></div>
    <p class="st">Current Task</p><h3 class="stt">Moving 1 box of Lacto-Fit<br>to Pick-up zone A5</h3>
    <button class="glass" style="left:336px;top:57px" data-go="s33" data-tr="up" data-id="mic"><img src="${A('i_mic.svg')}" alt=""></button>
    <div class="sarr"><span>Arrives in <b>15 min</b></span><span id="spick">2 of 3 items picked</span></div>
    <div class="sprog"><i id="sfill"></i><b id="sdot"></b></div>
    <div class="sec-h" style="margin:178px 0 12px"><h3 style="font-weight:500">Pick-up List</h3><a>View all</a></div>
    <div class="hs-row prow" data-id="pickrow">${PICKUP.map((k, i) => `<div class="pk tap" data-go="product" data-p="${k}" data-q="picking"><div class="bx ${i ? '' : 'sel'}"><img src="${A(SPIMG[k] + '.webp')}" alt=""></div><p>${lbl(k)}</p></div>`).join('')}</div>
    <div class="sec-h" style="margin:14px 0 12px"><h3 style="font-weight:500">Already Picked-up</h3><a>Edit</a></div>
    <div class="pgrid">${PICKED.map(k => `<div class="pk sm tap" data-go="product" data-p="${k}" data-q="picked"><div class="bx"><img src="${A(SPIMG[k] + '.webp')}" alt=""></div><p>${lbl(k)}</p></div>`).join('')}</div>
  </div>`,
  mount(el) {
    const tmask = el.querySelector('.tmask'), trail = el.querySelector('.strail'); trail.setAttribute('mask', `url(#${el.querySelector('mask').id})`);
    const setTrail = (Lx, v) => { tmask.setAttribute('stroke-dasharray', `${Lx * v} ${Lx}`); };
    const path = el.querySelector('#sroute'), rb = el.querySelector('#srobot'), sheet = el.querySelector('#sheet'), fill = el.querySelector('#sfill'), dot = el.querySelector('#sdot');
    const L = path.getTotalLength(), T = 4200; let start = null;
    const quick = Date.now() - (SCR.sep._last || 0) < 60000; SCR.sep._last = Date.now();
    if (quick) { const pt = path.getPointAtLength(L); rb.style.left = pt.x + 'px'; rb.style.top = pt.y + 'px'; path.setAttribute('stroke-dasharray', `${L} ${L}`); path.setAttribute('stroke-dashoffset', `${-L}`); setTrail(L, 1);
      el.querySelector('#spick').textContent = '3 of 3 items picked'; sheet.style.transition = 'none'; sheet.classList.add('up'); return; }
    const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    const step = now => { if (start === null) start = now + 600; const p = Math.max(0, Math.min(1, (now - start) / T)), e = ease(p), pt = path.getPointAtLength(L * e);
      rb.style.left = pt.x + 'px'; rb.style.top = pt.y + 'px'; path.setAttribute('stroke-dasharray', `${L} ${L}`); path.setAttribute('stroke-dashoffset', `${-L * e}`); setTrail(L, e);
            if (p < 1) el._raf = requestAnimationFrame(step);
      else { rb.classList.add('arrived'); el.querySelector('#spick').textContent = '3 of 3 items picked'; el._t = setTimeout(() => sheet.classList.add('up'), 450); } };
    el._raf = requestAnimationFrame(step);
  },
  unmount(el) { cancelAnimationFrame(el._raf); clearTimeout(el._t); },
  act: { sheet(el) { el.querySelector('#sheet').classList.toggle('up'); } } };

/* ----- online purchase ----- */
const cartTotal = () => Object.keys(cart).reduce((s, k) => s + P[k].p * cart[k], 0);
SCR.checkout = { bg: '#f1f1f1', render: () => { const ids = Object.keys(cart).filter(k => cart[k] > 0), sub = cartTotal();
  return `<div class="scroll"><div class="page" style="padding-top:128px">
    <div class="white-card co"><div class="co-h"><h4>Deliver to</h4><a class="tap" data-toast="Address book is not part of this demo">Change</a></div>
      <p class="co-b">Emma Han · 010-2847-1193</p><p class="co-s">427 Teheran-ro, Gangnam-gu, Seoul 06159</p></div>
    <div class="white-card co" style="margin-top:12px"><h4>Delivery</h4><div class="opts">${[['dawn','Tomorrow 7 AM','Dawn delivery · Free'],['std','In 2 days','Standard · Free'],['store','Pick up today','Widit Store, Gangnam']]
      .map(([k, a, b], i) => `<div class="opt tap ${i ? '' : 'on'}" data-act="opt"><i></i><div><b>${a}</b><span>${b}</span></div></div>`).join('')}</div></div>
    <div class="white-card co" style="margin-top:12px"><div class="co-h"><h4>Order items (${ids.reduce((s, k) => s + cart[k], 0)})</h4></div>
      <div class="hs-row" style="padding:6px 0 2px;gap:8px">${ids.map(k => `<div class="co-th"><img src="${A(P[k].img + '.webp')}" alt=""><b>${cart[k]}</b></div>`).join('')}</div></div>
    <div class="white-card co" style="margin-top:12px"><h4>Payment</h4><div class="paym"><div class="mini-card"></div><div><b>Widit Pay</b><span>Visa •••• 2534</span></div><span class="chk">✓</span></div></div>
    <div class="white-card sum" style="margin-top:12px"><div><span>Subtotal</span><span>${won(sub)}</span></div><div><span>Delivery</span><span>Free</span></div>
      <div><span>Widit points earned</span><span>+${Math.round(sub * .01).toLocaleString()} P</span></div><div class="t"><span>Total</span><span>${won(sub)}</span></div></div>
  </div></div>
  <div class="topbar"><h2>Checkout</h2></div>${backBtn()}
  <div class="cta-bar"><button class="cta" data-act="pay" data-id="pay">Pay ${won(sub)}</button></div>`; },
  act: { opt(el, t) { el.querySelectorAll('.opt').forEach(o => o.classList.toggle('on', o === t)); },
    pay(el) { const total = cartTotal(); payFlow(total, () => go('ordered', { total }, 'fade')); } } };
SCR.ordered = { bg: '#fff', render: ({ total = 0 } = {}) => { const ids = Object.keys(cart).filter(k => cart[k] > 0);
  return `<div class="scroll" style="background:#fff"><div class="page" style="padding-top:120px;text-align:center">
    <div class="done-anim"><svg viewBox="0 0 120 120"><circle class="dc" cx="60" cy="60" r="52"/><path class="dk" d="M37 62l15 15 32-34"/></svg></div>
    <h1 class="od-h">Order placed!</h1><p class="od-p">Arriving tomorrow by 7:00 AM</p><p class="od-n">Order W-261202-0342 · ${won(total)}</p>
    <div class="track-steps">${['Ordered','Packing','On the way','Delivered'].map((t, i) => `<div class="${i ? '' : 'on'}"><i></i><span>${t}</span></div>`).join('')}</div>
    <div class="hs-row" style="justify-content:center;gap:8px;padding-top:26px">${ids.slice(0, 5).map(k => `<div class="co-th"><img src="${A(P[k].img + '.webp')}" alt=""></div>`).join('')}</div>
  </div></div>
  <div class="cta-bar"><button class="cta" data-act="done" data-id="cont">Continue shopping</button></div>`; },
  act: { done() { Object.keys(cart).forEach(k => delete cart[k]); updateBadge(); popToTab(1); } } };

/* ----- payment sheet with Face ID ----- */
function payFlow(amount, cb){
  const app = $('#app'); const w = document.createElement('div'); w.className = 'paywrap';
  w.innerHTML = `<div class="pay-dim"></div><div class="side-hint"><span>Double Click<br>to Confirm</span><i></i></div>
    <div class="fid-hud"><svg class="fid" viewBox="0 0 72 72" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <g class="corners" stroke-width="3.6"><path d="M4 20V12a8 8 0 0 1 8-8h8"/><path d="M52 4h8a8 8 0 0 1 8 8v8"/><path d="M68 52v8a8 8 0 0 1-8 8h-8"/><path d="M20 68h-8a8 8 0 0 1-8-8v-8"/></g>
      <g class="face" stroke-width="3.6"><path d="M25 26v5M47 26v5M36 26v13h-3M27 49c5 4 13 4 18 0"/></g>
      <circle class="ring" cx="36" cy="36" r="30" stroke-width="3.6"/><path class="tick" d="M23 37l9 9 18-20" stroke-width="4.6"/></svg>
      <p class="ps-l">Face ID</p><p class="ps-a">${won(+amount || 0)}</p></div>`;
  app.appendChild(w);
  const lab = w.querySelector('.ps-l'), fid = w.querySelector('.fid');
  requestAnimationFrame(() => w.classList.add('show'));
  setTimeout(() => w.classList.add('hint'), 300);
  setTimeout(() => { w.classList.remove('hint'); fid.classList.add('scan'); }, 1200);
  setTimeout(() => { fid.classList.remove('scan'); fid.classList.add('ok'); lab.textContent = 'Done'; }, 2400);
  setTimeout(() => w.classList.remove('show'), 3200);
  setTimeout(() => { w.remove(); cb && cb(); }, 3500);
}

/* ----- follow Flow Widit: walking forward ----- */
function followAnim(content, sc){
  const base = content.querySelector('img.base'); base.classList.add('walk');
  content.insertAdjacentHTML('beforeend', `<div class="chev-wrap">${[0, 1, 2, 3].map(i => `<svg class="chev" style="animation-delay:${i * .6}s" viewBox="0 0 60 24"><path d="M4 20L30 6l26 14" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`).join('')}</div>
    <img class="fg" src="img/s19_fg.webp" alt=""><div class="nav-hud"><span class="arr">↑</span><b id="hudm">18 m</b><span>to Aisle 01</span></div>`);
  let m = 18; const hud = content.querySelector('#hudm');
  const iv = setInterval(() => { m = Math.max(0, m - 1); hud.textContent = m ? m + ' m' : 'Arrived'; if (!m) clearInterval(iv); }, 230);
  sc._wave = () => clearInterval(iv);
}

/* ----- Siri-style dictation ----- */
function siriAnim(content, sc){
  const words = 'I want to add a bulk pack of Kirkland toilet paper to my cart.'.split(' ');
  content.insertAdjacentHTML('beforeend', `<div class="blobs"><i></i><i></i><i></i><i></i></div>
    <p class="dict">${words.map((w, i) => `<span class="${i >= 4 && i <= 9 ? 'hl' : ''}">${w}</span>`).join(' ')}</p>`);
  const c = document.createElement('canvas'); c.className = 'wave'; Object.assign(c.style, { left: '43px', top: '698px', width: '334px', height: '126px' }); c.width = 1002; c.height = 378; content.appendChild(c);
  const stop = startWave(c, 1.25); const spans = content.querySelectorAll('.dict span'); let i = 0;
  const t0 = setTimeout(function tick(){ if (i < spans.length) { spans[i++].classList.add('on'); sc._siriT = setTimeout(tick, 190 + Math.random() * 140); } }, 700);
  sc._wave = () => { stop(); clearTimeout(t0); clearTimeout(sc._siriT); };
}

/* =========================================================
   IMAGE SCREENS (Figma @3x renders)
   ========================================================= */
const DIM = {"s04":{"h":874,"bg":"#7b7a7a","tbg":"#f4f4f4"},"s10":{"h":860,"bg":"#f8f8f8","tbg":"#f1f1f1"},"s11":{"h":860,"bg":"#f8f8f8","tbg":"#f1f1f1"},"s12":{"h":874,"bg":"#f7f8fa","tbg":"#f8f8fc"},"s13":{"h":874,"bg":"#dddddd","tbg":"#111111"},"s14":{"h":874,"bg":"#636573","tbg":"#616573"},"s15":{"h":874,"bg":"#313d6e","tbg":"#000000"},"s16":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s17":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s18":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s19":{"h":874,"bg":"#5b5c5d","tbg":"#020407"},"s20":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s21":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s22":{"h":1236,"bg":"#010101","tbg":"#010101","bot":126},"s23":{"h":874,"bg":"#17181b","tbg":"#050607"},"s24":{"h":874,"bg":"#0d1c59","tbg":"#000000"},"s25":{"h":874,"bg":"#ededed","tbg":"#dfdee0"},"s27":{"h":874,"bg":"#6d86ce","tbg":"#242324"}};
const TAB_ROOT = ['home', 'shop', 's11', 'cart', 'my'];
const tabRow = y => TAB_ROOT.map((t, i) => ({ r: [27 + 68 * i, y, 68, 53], go: t, tr: 'tab', id: 'tab' + i }));
const BACK = { r: [14, 66, 56, 56], go: 'back', round: 1, id: 'back' };
const IMG = {
  s04: { hs: [BACK, { id: 'prod', r: [18, 568, 366, 266], go: 'product', p: 'tissue' }],
         html: `<div class="glow b" style="left:371px;top:180px;width:40px;height:40px;margin:-20px 0 0 -20px"></div>
                <div class="glow" style="left:230px;top:330px;width:160px;height:120px;margin:-60px 0 0 -80px;opacity:.5"></div>` },
  s10: { html: `<img class="rthumb" src="a/robot_t.webp" style="left:297px;top:671px" alt=""><img class="rthumb" src="a/robot_t.webp" style="left:297px;top:811px" alt="">`, hs: [{ id: 'call', r: [18, 365, 180, 190], go: 's12', tr: 'up' }, { id: 'cart', r: [206, 365, 180, 190], go: 's12', tr: 'up' }, { r: [14, 78, 190, 30], go: 's35' }, ...tabRow(782)], primary: 'cart' },
  s11: { html: `<img class="rthumb" src="a/robot_t.webp" style="left:297px;top:671px" alt=""><img class="rthumb" src="a/robot_t.webp" style="left:297px;top:811px" alt="">`, hs: [{ id: 'together', r: [18, 365, 180, 190], go: 's12', tr: 'up' }, { id: 'sep', r: [206, 365, 180, 190], go: 'sep', tr: 'up' }, { r: [14, 78, 190, 30], go: 's35' }, ...tabRow(782)], primary: 'together' },
  s12: { html: `<img class="rthumb" src="a/robot_t.webp" style="left:278px;top:684px;width:92px;height:89px" alt="">`, hs: [{ id: 'cancel', r: [40, 765, 322, 40], go: 's11', tr: 'fade' }], auto: [5200, 's13', 'fade'], map: 1 },
  s13: { html: `<div class="arrive-glow"></div><img class="robot-big" src="a/robot.webp" alt="">`, hs: [{ r: [14, 66, 56, 56], go: 's11', round: 1, tr: 'fade' }, { id: 'any', r: [0, 140, 402, 734], go: 's14', tr: 'fade' }], auto: [3400, 's14', 'fade'] },
  s14: { html: `<div class="edge soft"><i></i></div><div class="edge"><i></i></div><div class="edge-flash"></div>`,
      hs: [{ id: 'any', r: [0, 140, 402, 734], go: 's15', tr: 'fade' }], auto: [3400, 's15', 'fade'] },
  s15: { hs: [{ id: 'talk', r: [0, 330, 402, 300], go: 's16', tr: 'fade' }, { r: [207, 792, 118, 48], go: 's22', round: 1 }, { r: [337, 792, 48, 48], go: 's34', round: 1 }], wave: [18, 393, 367, 138, 1], auto: [3600, 's16', 'fade'] },
  s16: { hs: [{ id: 'any', r: [0, 140, 402, 620], go: 's17', tr: 'fade' }, { r: [207, 792, 118, 48], go: 's22', round: 1 }, { r: [337, 792, 48, 48], go: 's34', round: 1 }], auto: [3600, 's17', 'fade'], wave: [18, 393, 367, 138, 1.25] },
  s17: { hs: [{ id: 'c1', r: [18, 222, 366, 148], go: 'pick', p: 0 }, { id: 'c2', r: [18, 391, 366, 148], go: 'pick', p: 1 }, { id: 'c3', r: [18, 560, 366, 148], go: 'pick', p: 2 }, { r: [207, 792, 118, 48], go: 's22', round: 1 }, { r: [337, 792, 48, 48], go: 's34', round: 1 }], primary: 'c3' },
  s18: { hs: [BACK, { id: 'choose', r: [18, 740, 366, 57], go: 's19', tr: 'fade' }], primary: 'choose' },
  s19: { follow: 1, hs: [{ id: 'any', r: [0, 140, 402, 620], go: 's20', tr: 'fade' }, { r: [207, 792, 118, 48], go: 's22', round: 1 }], auto: [4600, 's20', 'fade'] },
  s20: { hs: [{ r: [207, 792, 118, 48], go: 's22', round: 1 }, { r: [337, 792, 48, 48], go: 's34', round: 1 }],
         pills: [{ id: 'more', r: [18, 640, 178, 52], label: 'Keep shopping', go: 's24', tr: 'fade' }, { id: 'done', r: [206, 640, 178, 52], label: 'Finish shopping', go: 's21', tr: 'fade', primary: 1 }], primary: 'done' },
  s21: { hs: [{ id: 'cont', r: [18, 783, 366, 57], go: 's22' }], primary: 'cont' },
  s22: { hs: [BACK], bhs: [{ id: 'pay', r: [18, 23, 366, 57], go: 's23', faceid: 198870, tr: 'fade' }], primary: 'pay' },
  s23: { hs: [{ id: 'cont', r: [18, 780, 366, 57], go: 's11', tr: 'fade', reset: 1 }], primary: 'cont' },
  s24: { hs: [{ id: 'any', r: [0, 140, 402, 620], go: 's17', tr: 'fade' }], auto: [3400, 's17', 'fade'], wave: [18, 393, 367, 138, 1.1] },
  s25: { hs: [{ id: 'rec', r: [201, 65, 121, 44], go: 's26', tr: 'tab', replace: 1 }, { id: 'mic', r: [332, 256, 56, 56], go: 's33', tr: 'up', round: 1 }, { r: [18, 395, 384, 120], go: 's33', tr: 'up' }], primary: 'mic' },
  s27: { siri: 1, hs: [{ r: [14, 66, 56, 56], go: 'sep', round: 1, tr: 'fade' }, { r: [332, 555, 56, 56], go: 'sep', round: 1, tr: 'fade' }, { id: 'finish', r: [200, 780, 190, 60], go: 's28', tr: 'fade' }, { r: [0, 200, 402, 330], go: 's28', tr: 'fade' }], auto: [6200, 's28', 'fade'] },
};

function buildImg(key){
  const cfg = IMG[key], d = DIM[key];
  const sc = document.createElement('div'); sc.className = 'screen'; sc.style.background = d.bg;
  const scroller = document.createElement('div'); scroller.className = 'scroll'; sc.appendChild(scroller);
  const content = document.createElement('div'); content.className = 'content'; content.style.height = d.h + 'px'; content.style.background = `linear-gradient(${d.tbg},${d.bg})`;
  content.innerHTML = `<img class="base" src="img/${key}.webp" alt="">` + (cfg.html || ''); scroller.appendChild(content);
  const addHs = (parent, h) => { const el = document.createElement('div'); el.className = 'hs' + (h.round ? ' round' : ''); Object.assign(el.style, { left: h.r[0] + 'px', top: h.r[1] + 'px', width: h.r[2] + 'px', height: h.r[3] + 'px' });
    el.innerHTML = '<span class="ring"></span>'; el._h = h; if (h.id) el.dataset.id = h.id; parent.appendChild(el); };
  (cfg.hs || []).forEach(h => addHs(content, h));
  if (d.top) { const t = document.createElement('div'); t.className = 'layer top'; t.style.height = d.top + 'px'; t.innerHTML = `<img src="img/${key}_top.webp" alt="">`; sc.appendChild(t); }
  if (d.bot) { const b = document.createElement('div'); b.className = 'layer bot' + (key === 's22' ? ' dark' : ''); b.style.height = d.bot + 'px'; b.innerHTML = `<img src="img/${key}_bot.webp" alt="">`; (cfg.bhs || []).forEach(h => addHs(b, h)); sc.appendChild(b); }
  (cfg.pills || []).forEach(p => { const el = document.createElement('div'); el.className = 'pill' + (p.primary ? ' primary' : ''); el.dataset.id = p.id;
    Object.assign(el.style, { left: p.r[0] + 'px', top: p.r[1] + 'px', width: p.r[2] + 'px' }); el.innerHTML = p.label + '<span class="ring"></span>'; el._h = p; content.appendChild(el); });
  if (cfg.wave) { const [x, y, w, h, gain, mode] = cfg.wave; const c = document.createElement('canvas'); c.className = 'wave'; Object.assign(c.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
    c.width = w * 3; c.height = h * 3; content.appendChild(c); sc._wave = startWave(c, gain, mode); }
  if (cfg.map) mapAnim(content, sc);
  if (cfg.follow) followAnim(content, sc);
  if (cfg.siri) siriAnim(content, sc);
  return sc;
}

/* live voice waveform */
function startWave(c, gain = 1, mode){
  const ctx = c.getContext('2d'), W = c.width, H = c.height, N = Math.round(W / 13.5), seed = [...Array(N)].map(() => Math.random());
  const env = [...Array(N)].map((_, i) => { const x = (i / (N - 1)) * 2 - 1; return Math.exp(-x * x * 3.2) * .92 + .08; });
  let raf, t0 = performance.now(), sm = new Array(N).fill(.05);
  const draw = now => {
    const t = (now - t0) / 1000;
    const syll = Math.max(0, Math.sin(t * 7.3) * .6 + Math.sin(t * 3.1 + 1) * .45 + Math.sin(t * 13.7) * .2);
    const phrase = .55 + .45 * Math.sin(t * .9) ** 2;
    const loud = Math.min(1, syll * phrase * gain * 1.15 + .14);
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const n = Math.abs(Math.sin(t * (6 + seed[i] * 9) + seed[i] * 20)) * .7 + Math.random() * .3;
      const target = env[i] * (.06 + loud * n);
      sm[i] += (target - sm[i]) * .35;
      const h = Math.max(4, sm[i] * H), x = i * W / N + 3;
      const a = .35 + env[i] * .65;
      ctx.fillStyle = mode === 'light' ? `rgba(95,120,210,${a})` : `rgba(255,255,255,${a})`;
      ctx.fillRect(x, (H - h) / 2, 3.6, h);
    }
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(raf);
}

/* robot coming on the store map */
function mapAnim(content, sc){
  const d = 'M136.5,201.5 V233 Q136.5,245 148.5,245 H327 Q339.5,245 339.5,257.5 V427.5';
  content.insertAdjacentHTML('beforeend', `<svg style="position:absolute;left:0;top:0;width:402px;height:874px;z-index:3;pointer-events:none" viewBox="0 0 402 874">
    <path id="route" d="${d}" fill="none" stroke="#2f4fe0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    <div class="me" style="left:339.5px;top:427.5px"><i></i></div>
    <div class="robot" id="robot" style="left:136.5px;top:201.5px"><div class="halo"></div><div class="body"><div class="face"><i></i><i></i></div></div></div>
    <div class="prog"><i id="pbar"></i></div>`);
  const path = content.querySelector('#route'), robot = content.querySelector('#robot'), bar = content.querySelector('#pbar');
  const L = path.getTotalLength(); const T = 4600; let start = null, raf;
  const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const step = now => { if (start === null) start = now + 500; const p = Math.max(0, Math.min(1, (now - start) / T)), e = ease(p);
    const pt = path.getPointAtLength(L * e); robot.style.left = pt.x + 'px'; robot.style.top = pt.y + 'px';
    path.setAttribute('stroke-dasharray', `${L} ${L}`); path.setAttribute('stroke-dashoffset', `${-L * e}`); bar.style.width = (40 + 60 * e) + '%';
    if (p < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step); sc._stopMap = () => cancelAnimationFrame(raf);
}

/* =========================================================
   ROUTER
   ========================================================= */
const screens = $('#screens');
let cur = null, curKey = null, stack = [], busy = false, autoT = null, hintT = null;
const isCode = k => !!SCR[k];
function tabOf(k){ return isCode(k) ? SCR[k].tab : undefined; }

function build(key, params){
  let el;
  if (isCode(key)) { el = document.createElement('div'); el.className = 'screen'; el.style.background = SCR[key].bg || '#f1f1f1'; el.innerHTML = SCR[key].render(params || {}); }
  else el = buildImg(key);
  el._key = key; el._params = Object.assign({}, params || {});
  return el;
}
function destroy(el){ if (!el) return; if (isCode(el._key) && SCR[el._key].unmount) SCR[el._key].unmount(el); el._wave && el._wave(); el._stopMap && el._stopMap(); el.remove(); }

function go(key, params = {}, tr = 'push', opts = {}){
  if (busy) return;
  if (key === 'back') { const prev = stack.pop(); if (!prev) { key = 'home'; } else { key = prev.key; params = prev.params; } tr = 'pop'; opts = { noPush: 1 }; }
  busy = true; clearTimeout(autoT); clearTimeout(hintT); if (key === 'sep' && curKey === 's11') SCR.sep._last = 0;
  if (opts.reset || tr === 'tab') stack = [];
  else if (!opts.noPush && curKey && !opts.replace) stack.push({ key: curKey, params: cur._params });
  const next = build(key, params), old = cur; cur = next; curKey = key;
  const t = tabOf(key);
  $('#tabbar').classList.toggle('hide', t === undefined);
  document.querySelectorAll('#tabbar button').forEach(b => b.classList.toggle('act', +b.dataset.tab === t));
  const names = { push: ['enter-push', 'leave-push'], pop: ['enter-pop', 'leave-pop'], fade: ['enter-fade', 'leave-fade'], up: ['enter-up', 'leave-up'], tab: ['enter-tab', 'leave-tab'] }[tr] || ['enter-push', 'leave-push'];
  screens.appendChild(next);
  if (isCode(key) && SCR[key].mount) SCR[key].mount(next);
  if (old) { next.classList.add(names[0]); old.classList.add(names[1]); }
  const done = () => { destroy(old); next.classList.remove(names[0]); busy = false; shown(key); };
  if (old) setTimeout(done, tr === 'tab' ? 230 : 500); else done();
}
function popToTab(t){ const root = TAB_ROOT[t]; stack = []; busy = false; go(root, {}, 'pop', { noPush: 1 }); }
function rerender(){ const k = curKey, p = cur._params; const el = build(k, p); el._key = k; screens.appendChild(el); if (SCR[k].mount) SCR[k].mount(el);
  el.querySelector('.scroll').scrollTop = cur.querySelector('.scroll').scrollTop; destroy(cur); cur = el; }
function shown(key){
  const cfg = IMG[key] || SCR[key];
  if (cfg && cfg.auto && !demo.on) autoT = setTimeout(() => { if (cfg.auto[3]) toast(cfg.auto[3]); go(cfg.auto[1], {}, cfg.auto[2] || 'push'); }, cfg.auto[0]);
  if (cfg && cfg.primary && !demo.on) hintT = setTimeout(() => { const el = cur.querySelector(`[data-id="${cfg.primary}"]`); el && el.classList.add('hint'); }, 3500);
}

/* ---------- interactions ---------- */
let toastT;
function toast(t){ const el = $('#toast'); $('#toastText').textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 1700); }
function faceId(cb){ const f = $('#faceid'), face = $('#fiFace'), ck = $('#fiCheck'); face.style.display = ''; ck.style.display = 'none'; f.classList.add('show');
  setTimeout(() => { face.style.display = 'none'; ck.style.display = ''; }, 900); setTimeout(() => { f.classList.remove('show'); cb(); }, 1500); }
function appRect(el){ const a = $('#app').getBoundingClientRect(), b = el.getBoundingClientRect(), s = a.width / 402; return { x: (b.left - a.left) / s, y: (b.top - a.top) / s, w: b.width / s, h: b.height / s }; }
function flyToCart(fromEl, id, bump = true){
  cart[id] = (cart[id] || 0) + 1;
  const r = appRect(fromEl), tb = $('#tabbar'), wasHidden = tb.classList.contains('hide');
  const target = wasHidden ? { x: 201, y: 900 } : (() => { const c = appRect($('#tabbar [data-tab="3"] .ic')); return { x: c.x + c.w / 2, y: c.y + c.h / 2 }; })();
  const img = document.createElement('img'); img.className = 'flyer'; img.src = A(P[id].img + '.webp');
  const sx = r.x + r.w / 2 - 30, sy = r.y + r.h / 2 - 30; img.style.left = sx + 'px'; img.style.top = sy + 'px'; $('#app').appendChild(img);
  const dx = target.x - 30 - sx, dy = target.y - 30 - sy;
  img.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 120}px) scale(.8)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.25)`, opacity: .6 }],
    { duration: 720, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { img.remove(); updateBadge(true); };
}

const app = $('#app');
document.addEventListener('touchstart', () => {}, { passive: true });
app.addEventListener('click', e => {
  if (busy) return;
  const el = e.target.closest('[data-add],[data-go],[data-back],[data-act],[data-tab],[data-toast],.hs,.pill,.xcta');
  if (!el || !cur || !(cur.contains(el) || $('#tabbar').contains(el))) return;
  if (el.dataset.add) { e.stopPropagation(); const c = el.closest('.card'); flyToCart(c.querySelector('.im'), el.dataset.add); toast('Added to cart'); return; }
  if (el.dataset.tab !== undefined && $('#tabbar').contains(el)) { const t = +el.dataset.tab; if (tabOf(curKey) === t && !stack.length) return; go(TAB_ROOT[t], {}, 'tab'); return; }
  if (el.dataset.back !== undefined) { go('back'); return; }
  if (el.dataset.toast) { toast(el.dataset.toast); return; }
  if (el.dataset.act) { const a = SCR[curKey] && SCR[curKey].act && SCR[curKey].act[el.dataset.act]; a && a(cur, el); return; }
  if (el.dataset.go) { go(el.dataset.go, { p: el.dataset.p, q: el.dataset.q }, el.dataset.tr || 'push'); return; }
  if (el._h) { const h = el._h; const run = () => go(h.go, { p: h.p }, h.go === 'back' ? 'pop' : (h.tr || 'push'), { reset: h.reset, replace: h.replace });
    if (h.toast) { toast(h.toast); setTimeout(run, h.delay || 600); } else if (h.faceid) payFlow(h.faceid, run); else run(); }
});

/* =========================================================
   ATTRACT MODE (plays when nobody touches the phone)
   ========================================================= */
const DEMO = [
  ['wait',1500],['scroll',.25,1400],['swipe','tsrow',1,1600],['swipe','tsrow',0,900],['scroll',.55,1400],['swipe','buyrow',1,1600],['scroll',0,1000],['tap','pi'],
  ['wait',2600],['scroll',.55,1800],['scroll',0,800],['tap','seg-signals'],['wait',2200],['tap','map'],['wait',2600],['tap','back'],
  ['wait',900],['scroll',.55,1600],['wait',900],['scroll',0,700],['tap','seg-flow'],['wait',2400],['scroll',.75,1800],['wait',1600],['tap','back'],
  ['wait',900],['tapTab',1],['wait',2400],['scroll',.35,1300],['swipe','picks',.7,1500],['tap','plus-lechic'],['wait',1200],['tap','card-innerb'],
  ['wait',1600],['scroll',.4,1400],['scroll',0,700],['tap','add'],['wait',1800],['scroll',0,500],['tap','search'],
  ['wait',1600],['tap','bar'],['wait',3400],['tap','card-blueberry'],['wait',2200],['tap','back'],['wait',1200],
  ['tapTab',2],['wait',1600],['tap','together'],['auto'],['auto'],['auto'],
  ['auto'],['auto'],['wait',2200],['tap','c3'],['wait',2000],['tap','choose'],['auto'],
  ['wait',1600],['tap','done'],['wait',1300],['tap','cont'],['wait',900],['scroll',1,1800],['wait',600],['tap','pay'],
  ['wait',3600],['tap','cont'],['wait',1300],['tap','sep'],['wait',6200],['swipe','pickrow',1,2000],['swipe','pickrow',0,1200],['tap','rec'],['wait',1800],['tap','map'],
  ['wait',1500],['tap','mic'],['auto'],['auto'],['wait',1500],['tap','cont'],['wait',1600],['tap','banner'],
  ['wait',2200],['tap','back'],['wait',1500],['tap','banner'],['auto'],['wait',2600],['tap','back'],['wait',800],['restart'],
];
const demo = { on: false, i: 0, timer: null };
const IDLE_MS = 40000; let idleT;
function userActive(){ if (demo.on) stopDemo(); clearTimeout(idleT); idleT = setTimeout(startDemo, IDLE_MS); }
['pointerdown', 'touchstart'].forEach(ev => app.addEventListener(ev, e => { if (e.isTrusted) userActive(); }, { passive: true, capture: true }));
const sleep = ms => new Promise(r => demo.timer = setTimeout(r, ms));
const finger = $('#finger');
function scroller(){ return cur.querySelector('.scroll'); }
async function animScroll(el, prop, to, ms){ const from = el[prop], t0 = performance.now(), snap = el.style.scrollSnapType; el.style.scrollSnapType = 'none'; ms = Math.max(ms, 700);
  return new Promise(res => { const st = now => { if (!demo.on) { el.style.scrollSnapType = snap; return res(); } const p = Math.min(1, (now - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    el[prop] = from + (to - from) * e; if (p < 1) requestAnimationFrame(st); else { setTimeout(() => el.style.scrollSnapType = snap, 80); res(); } }; requestAnimationFrame(st); }); }
async function tapEl(el){
  if (!el || !demo.on) return;
  const sc = scroller(); let r = appRect(el); const VH = app.offsetHeight;
  if (sc && sc.contains(el) && (r.y < 120 || r.y + r.h > VH - 110)) { await animScroll(sc, 'scrollTop', sc.scrollTop + r.y - VH * .35, 600); r = appRect(el); }
  const row = el.closest('.hs-row'); if (row && (r.x < 0 || r.x + r.w > 402)) { await animScroll(row, 'scrollLeft', row.scrollLeft + r.x - 18, 500); r = appRect(el); }
  finger.style.left = r.x + r.w / 2 + 'px'; finger.style.top = r.y + r.h / 2 + 'px';
  finger.classList.add('on'); await sleep(450); if (!demo.on) return;
  finger.classList.add('tap'); await sleep(160); finger.classList.remove('tap');
  el.dispatchEvent(new MouseEvent('click', { bubbles: true })); await sleep(250); finger.classList.remove('on');
}
async function waitIdle(){ while (busy && demo.on) await sleep(60); await sleep(80); }
async function runDemo(){
  while (demo.on) {
    const [op, a, b] = DEMO[demo.i]; demo.i = (demo.i + 1) % DEMO.length;
    await waitIdle(); if (!demo.on) break;
    if (op === 'wait') await sleep(a);
    else if (op === 'scroll') { const sc = scroller(); if (sc) await animScroll(sc, 'scrollTop', (sc.scrollHeight - sc.clientHeight) * a, b); }
    else if (op === 'swipe') { const r = cur.querySelector(`[data-id="${a}"]`); if (r) await animScroll(r, 'scrollLeft', (r.scrollWidth - r.clientWidth) * b, 2200); await sleep(200); }
    else if (op === 'tap') await tapEl(cur.querySelector(`[data-id="${a}"]`) || $(`#tabbar [data-id="${a}"]`));
    else if (op === 'tapTab') { const inScreen = cur.querySelector(`[data-id="tab${a}"]`); await tapEl(inScreen || $(`#tabbar [data-tab="${a}"]`)); }
    else if (op === 'auto') { const cfg = IMG[curKey] || SCR[curKey]; await sleep(cfg && cfg.auto ? cfg.auto[0] : 2000); if (!demo.on) break; if (cfg && cfg.auto && cfg.auto[3]) toast(cfg.auto[3]); go(cfg && cfg.auto ? cfg.auto[1] : 'home', {}, cfg && cfg.auto ? cfg.auto[2] : 'fade'); }
    else if (op === 'restart') { go('home', {}, 'fade', { reset: 1 }); demo.i = 0; }
  }
}
function startDemo(){ if (demo.on) return; demo.on = true; demo.i = 0; clearTimeout(autoT); clearTimeout(hintT); $('#demoBadge').classList.add('show');
  if (curKey !== 'home') go('home', {}, 'fade', { reset: 1 }); runDemo(); }
function stopDemo(){ demo.on = false; clearTimeout(demo.timer); finger.classList.remove('on', 'tap'); $('#demoBadge').classList.remove('show'); if (curKey) shown(curKey); }

/* hidden reset: long-press top-left corner 2.5s */
let lpT; app.addEventListener('pointerdown', e => { const r = app.getBoundingClientRect(), s = r.width / 402; if ((e.clientX - r.left) / s < 60 && (e.clientY - r.top) / s < 60) lpT = setTimeout(() => { busy = false; go('home', {}, 'fade', { reset: 1 }); }, 2500); });
app.addEventListener('pointerup', () => clearTimeout(lpT));

/* =========================================================
   LAYOUT + BOOT
   ========================================================= */
function layout(){
  /* Home-screen app on iPhone: innerHeight can come back without the home-indicator strip (a black bar at the bottom).
     Use the full screen height there so tab bar and CTAs sit on the real bottom edge. */
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const w = innerWidth, phone0 = w <= 600 && w < innerHeight;
  /* iPhone home-screen app (iOS 26): the page is drawn to the bottom edge, but innerHeight stops short of it.
     Measure 100lvh, and size html/body/stage to it with position:absolute (fixed content is clipped at innerHeight). */
  let h = innerHeight;
  if (phone0 && standalone) {
    let pr = document.getElementById('lvhProbe');
    if (!pr) { pr = document.createElement('div'); pr.id = 'lvhProbe'; pr.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:100lvh;visibility:hidden;pointer-events:none'; document.body.appendChild(pr); }
    const lvh = pr.getBoundingClientRect().height;
    h = Math.min(screen.height, Math.max(innerHeight, lvh || 0));
    document.documentElement.style.height = document.body.style.height = h + 'px';
  }
  const phone = phone0;
  const stage = document.getElementById('stage'); stage.style.height = h + 'px'; stage.style.bottom = 'auto';
  if (phone0 && standalone) { stage.style.position = 'absolute'; stage.style.top = '0'; }
  let s, H, left = 0, top = 0;
  if (phone) { s = w / 402; H = h / s; document.body.classList.remove('framed'); }
  else { s = Math.min(1, (h - 40) / 874); H = 874; left = (w - 402 * s) / 2; top = (h - 874 * s) / 2; document.body.classList.add('framed'); }
  Object.assign(app.style, { transform: `translate(${left}px,${top}px) scale(${s})`, height: H + 'px' });
}
layout(); addEventListener('resize', layout); addEventListener('orientationchange', () => setTimeout(layout, 300)); addEventListener('pageshow', () => setTimeout(layout, 100)); setTimeout(layout, 400);
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('contextmenu', e => e.preventDefault());

const PRELOAD = [...Object.keys(DIM).flatMap(k => [`img/${k}.webp`, DIM[k].top ? `img/${k}_top.webp` : null, DIM[k].bot ? `img/${k}_bot.webp` : null]),
  ...[...new Set(Object.values(P).map(p => p.img))].map(i => A(i + '.webp')), A('blob.webp'), A('map_sig.webp'), A('banner_drops.webp'), A('robot.webp'), A('robot_t.webp'), A('s25map.webp'), A('r_softener.webp'), A('r_snuggle.webp'), 'img/s19_fg.webp'].filter(Boolean);
let loaded = 0;
Promise.all([document.fonts && document.fonts.load('600 16px Pretendard'), ...PRELOAD.map(src => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { loaded++; $('#lbar').style.width = loaded / PRELOAD.length * 100 + '%'; r(); }; i.src = src; }))])
  .then(() => { const L = $('#loader'); L.style.opacity = 0; setTimeout(() => L.remove(), 500); updateBadge(); go('home', {}, 'fade', { reset: 1 });
    const q = location.hash; if (q === '#demo') startDemo(); else idleT = setTimeout(startDemo, IDLE_MS); });
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude|anthropic/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {});
