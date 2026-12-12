{
/* ---------- data ---------- */
const COLORS = [
  {id:'cream',  hex:'#DDD6CD', tr:'Krem',     en:'Cream'},
  {id:'bord',   hex:'#913C38', tr:'Bordo',    en:'Bordeaux'},
  {id:'terra',  hex:'#BE7757', tr:'Kiremit',  en:'Terracotta'},
  {id:'petrol', hex:'#367B8F', tr:'Petrol',   en:'Petrol'},
  {id:'sky',    hex:'#6AACC2', tr:'Gök',      en:'Sky'},
  {id:'char',   hex:'#303335', tr:'Antrasit', en:'Charcoal'},
];
const HANDLES = [
  {id:'p',       tr:'P-tipi sap',          en:'P-type handle'},
  {id:'forearm', tr:'Ön kol destekli sap', en:'Forearm-support handle'},
];
const ACCS = [
  {id:'none',  tr:'Yok',             en:'None'},
  {id:'clip',  tr:'Askı klipsi',     en:'Hanger clip'},
  {id:'holder',tr:'Tutucu klips',    en:'Holder clip'},
];
const TIPS = [
  {id:'rubber', tr:'Klasik lastik', en:'Classic rubber'},
  {id:'quad',   tr:'Üç ayaklı',     en:'Tripod base'},
  {id:'disc',   tr:'Dairesel taban', en:'Round base'},
];
const SHAFTS = [
  {id:'natural', tr:'Doğal alüminyum', en:'Natural aluminium', g:['#8C939A','#EEF0F2','#AEB5BB']},
  {id:'black',   tr:'Siyah eloksal',   en:'Black anodised',    g:['#151617','#55595D','#232526']},
  {id:'champ',   tr:'Şampanya',        en:'Champagne',         g:['#97805F','#EADBC3','#B79F7F']},
];
const PRESETS = [
  {tr:'Sunum günü',      en:'Presentation day', s:{handle:'p',hc:'char',acc:'clip',ac:'bord',tip:'rubber',tc:'char',shaft:'black'}},
  {tr:'Pazar kahvaltısı', en:'Sunday brunch',   s:{handle:'p',hc:'sky',acc:'clip',ac:'terra',tip:'rubber',tc:'cream',shaft:'natural'}},
  {tr:'Parkta yürüyüş',  en:'Walk in the park', s:{handle:'forearm',hc:'bord',acc:'clip',ac:'terra',tip:'disc',tc:'petrol',shaft:'natural'}},
  {tr:'Ekstra denge',    en:'Extra balance',    s:{handle:'forearm',hc:'petrol',acc:'none',ac:'cream',tip:'quad',tc:'terra',shaft:'champ'}},
];
// Fiyatlar: business/pricing.md §1 (KDV dahil). tr = TL, en = EUR
const PRICE = {
  setP:[3990,119], setF:[4990,149], founder:[3490,99],
  handleP:[1190,39], handleF:[2490,69], tipRubber:[449,15], tipQuad:[990,29], tipDisc:[890,25],
  tipPack:[1990,55], clip:[449,15], cap:[199,7], shaft:[1190,39],
};
const money = (k)=> lang==='en' ? '€'+PRICE[k][1] : PRICE[k][0].toLocaleString('tr-TR')+' TL';
const moneyN = (n)=> lang==='en' ? '€'+n : n.toLocaleString('tr-TR')+' TL';
const DEF = {handle:'p',hc:'petrol',acc:'clip',ac:'terra',tip:'quad',tc:'bord',shaft:'natural',h:172};

/* ---------- i18n ---------- */
const EN = {
  'nav.system':'System','nav.build':'Design','nav.story':'Story','nav.faq':'FAQ','nav.cta':'Pre-order',
  'hero.h':'Walk with confidence, walk with fashion.',
  'hero.p':'Folk Walk is a modular cane with an interchangeable handle, accessory and tip, cut to your height. Like your glasses: an accessory that is with you every day and says something about you.',
  'hero.cta1':'Design your own cane','hero.cta2':'Join the waitlist',
  'hero.t1':'3 interchangeable parts','hero.t2':'6 colours','hero.t3':'Cut to your height',
  'hero.alt':'Folk Walk cane leaning on a wall, with a red forearm handle, terracotta and blue tips and a cream rubber tip beside it',
  'why.h':'A cane doesn’t have to feel like a medical device.',
  'why.p':'Many people who use a cane say it makes them feel inadequate or self-conscious. The reasons are clear: it is sold on pharmacy shelves, it comes in the same grey, and it carries the label of “patient”. Yet a cane is with us every day, all day. Like our clothes, glasses or bag, it can say who we are.',
  'why.q':'“We use this product our whole lives. Why shouldn’t it become an accessory?”',
  'why.qc':'From a user interview',
  'why.alt':'A young man sitting by a wall, a Folk Walk cane with a red cap hanging from it beside him',
  'why.l1':'“I have a presentation tomorrow. I’d like to choose my cane the way I choose my outfit.”',
  'why.l2':'“I painted and decorated it myself, but neither the paint nor the decorations lasted.”',
  'why.l3':'“The good-looking canes are really expensive.”',
  'why.src':'Quotes from the user research carried out during the design process.',
  'sys.h':'One body, endless combinations.',
  'sys.p':'Folk Walk has four parts. The lightweight aluminium body is cut to your height; the handle and tip swap with one press, no tools needed, and the middle accessory clamps onto the body.',
  'sys.h1':'Handle','sys.p1':'P-type ergonomics, shaped around the natural position of the bones of the hand. The silicone cover never feels icy in winter or sweaty in summer. A forearm-support handle is also available.',
  'sys.h2':'Middle accessory','sys.p2':'Clips onto the body. It holds your hat, your bag or an object you love: the personal touch of your cane.',
  'sys.h3':'Tip','sys.p3':'A classic rubber tip for everyday use, a tripod base for extra balance, and a round base that won’t sink into soft ground like soil or grass.',
  'sys.h4':'Body','sys.p4':'Aluminium tube: light but strong. Like on a crutch, a spring button locks the handle and tip to the tube, so they won’t pull off or twist. To swap them, just press the button.',
  'sys.a1':'Petrol blue P-type handle','sys.a2':'Terracotta hanger clip on the body','sys.a3':'Green tripod tip','sys.a4':'Exploded view: silicone cap, magnets, silicone handle, nut, washers, metal recess, aluminium body',
  'sys.f1':'grip diameter, the range rated most comfortable in a 24-participant ergonomics study',
  'sys.f2b':'P-type','sys.f2':'a handle form that holds the wrist and hand at a more natural angle than common S-type handles',
  'sys.f3b':'All day','sys.f3':'in a 50-person cane study, users almost never parted with their canes during the day',
  'u.h':'For every day, on every ground.','u.p':'Choose the handle, tip and accessory to suit your day. Photos show the 3D-printed prototype.','u.fh':'Small but useful',
  'u1':'Arm support','u1.a':'Hand and forearm-support handle of a person walking',
  'u2':'Casual handle','u2.a':'A hand gripping the blue P-type handle',
  'u3':'Soft terrain','u3.a':'Round base standing on grass',
  'u4':'Extra stability','u4.a':'Terracotta tripod tip on a wooden floor',
  'u5':'Speed & mobility','u5.a':'Blue treaded tip on asphalt next to a trainer',
  'f1':'Bottle opener','f1.a':'Opening a bottle with a part of the handle',
  'f2':'An extra hand','f2.a':'A young man with his glasses and cap hung on the cane clip',
  'f3':'Self stand','f3.a':'Cane with a red handle standing without leaning',
  'f4':'Acceleration','f4.a':'Blue tip striking the ground mid-stride',
  'b.h':'Design your own cane.',
  'b.p':'Pick the handle, accessory and tip, choose their colours and enter your height. Your design is added to the pre-order form automatically.',
  'b.len':'Cane length','b.preset':'Ready-made looks','b.handle':'Handle','b.acc':'Middle accessory','b.tip':'Tip','b.shaft':'Body','b.height':'Your height',
  'b.hnote':'Length is estimated as half your height. The exact measure: standing straight in your shoes with your arms hanging loosely, the distance from your wrist crease to the floor. We confirm it with you before your order.',
  'b.drag':'Drag to rotate',
  'b.use':'Pre-order this design','b.share':'Copy link',
  'nav.price':'Prices',
  'p.h':'Prices','p.p':'Buy your cane once, then change its handle, tip and accessory the way you change lenses in your glasses. All prices include VAT.',
  'p.s1':'Starter kit','p.s1p':'A body cut to your height, P-type handle, classic rubber tip, middle accessory clip and a coloured handle cap.',
  'p.s2':'Forearm-support kit','p.s2p':'The starter kit with a forearm-support handle instead of the P-type handle.',
  'p.s3':'Founder kit','p.s3p':'A numbered starter kit, only for the first 300 pre-orders. No payment now; we’ll write to you when production starts.',
  'p.parts':'Separate parts',
  'p.r1':'P-type handle (cap included)','p.r2':'Forearm-support handle','p.r3':'Classic rubber tip','p.r4':'Tripod base','p.r5':'Round base',
  'p.r6':'Tip pack (classic + tripod + round)','p.r7':'Middle accessory clip','p.r8':'Coloured handle cap','p.r9':'New body for a new length',
  'p.note':'Cutting to your height is included in every kit, with one free re-cut within the first 30 days. Separate parts go on sale with the first production run. EU prices in euros; in Turkey the starter kit is 3,990 TL.',
  'b.price':'Price','b.founder':'First 300 pre-orders: starter kit',
  'how.h':'How it works',
  'how.s1':'Design','how.p1':'Choose your handle, accessory, tip and colours.',
  'how.s2':'Measure','how.p2':'Send your wrist-to-floor measurement; we can measure together if needed.',
  'how.s3':'We make it','how.p3':'The body is cut to your height and your parts are made in the colours you chose.',
  'how.s4':'Swap','how.p4':'Change the handle, accessory or tip in seconds to suit your day.',
  'st.h':'Born as a graduation project.',
  'st.p1':'Folk Walk began as industrial designer Batuhan Atabay’s graduation project (ID 402, Spring 2024) in Industrial Design at Istanbul Bilgi University. User interviews, ergonomics research, dozens of sketches and 3D-printed prototypes led to today’s system. Now we are turning that prototype into a product people can really use.',
  'st.mh':'Our mission','st.m':'To turn the canes people need in daily life into a fashion and self-expression accessory, just like glasses. We believe everyone has the right to feel special, so we let you personalise your cane with different colours, accessories and interchangeable tips.',
  'st.vh':'Our vision','st.v':'To turn the cane from a necessity into a lifestyle and a way of expressing yourself, and to add colour to the lives of the people who use it.',
  'st.role':'Founder, industrial designer',
  'st.a1':'Handle form sketches','st.a2':'3D printer printing prototype parts','st.a3':'Red forearm-support handle leaning on a concrete wall',
  'o.h':'Save your place in the first run.',
  'o.p':'Folk Walk is currently a prototype. Join the waitlist and be the first to hear the delivery schedule; the first 300 pre-orders get the numbered founder kit at €99. This is a pre-order request: no payment is taken and you are under no obligation.',
  'o.t1':'No payment','o.t2':'Your measurement is confirmed with you before ordering','o.t3':'Leave the list at any time',
  'o.name':'Full name','o.email':'Email','o.phone':'Phone (optional)','o.city':'City / country','o.height':'Height (cm)','o.wrist':'Wrist-to-floor (cm, if you know it)',
  'o.design':'Your design','o.note':'Anything you’d like to add?','o.noteph':'How you use a cane, what you need, what you’d like to know…',
  'o.kvkk1':'I have read the','o.kvkk2':'privacy notice','o.kvkk3':'on how my personal data is processed for the waitlist.',
  'o.news':'I’d like to receive emails about new colours and collections.',
  'o.send':'Join the waitlist',
  'f.h':'Frequently asked',
  'f.q1':'How much does it cost?','f.a1':'The starter kit is €119 and the forearm-support kit €149, VAT included (in Turkey 3,990 TL and 4,990 TL). The first 300 pre-orders get the numbered founder kit at €99 / 3,490 TL. Separate part prices are in the list above.',
  'f.q2':'When will it be delivered?','f.a2':'The product is currently a prototype. Once pre-production testing is complete we will email the production schedule to the waitlist.',
  'f.q3':'How do I measure?','f.a3':'Stand straight in the shoes you wear every day with your arms hanging loosely at your sides. Have someone measure from your wrist crease to the floor. If you’re not sure, your height is enough; we’ll confirm it together before ordering.',
  'f.q4':'Can I buy parts separately later?','f.a4':'That is what the system is designed for: the handle, middle accessory and tip can be changed independently of the body. We plan to open sales of separate parts with the first production run.',
  'f.q5':'Is it safe?','f.a5':'Safety was the most emphasised topic in our user interviews, and it is our priority. The handle and tip lock to the body with a spring button; no magnet carries the cane’s load. The body and joints will go through load, fatigue and slip testing before mass production.',
  'f.q6':'Can I use it instead of the cane my doctor recommended?','f.a6':'Folk Walk is a single-point walking cane. Your doctor or physiotherapist should decide which kind of support you need; you can share your design with them too.',
  'ft.kvkk':'Privacy notice','ft.by':'Design: Batuhan Atabay',
};
const UI = {
  tr:{title:'Folk Walk — Özgüvenle yürü, tarzınla yürü', len:'Baston uzunluğu', copied:'Bağlantı kopyalandı', sending:'Gönderiliyor…',
      ok:'Teşekkürler! Bekleme listesindesin. Gelişmeleri e-postayla paylaşacağız.',
      err:'Form şu anda gönderilemedi. Biraz sonra yeniden dener misin?', aria:'Tasarladığın baston', sw:'Switch to English', btn:'EN',
      sum:(s)=>`${s.handle} (${s.hc}) · ${s.acc} · ${s.tip} (${s.tc}) · ${s.shaft} · boy ${s.h} cm → yaklaşık ${s.len} cm · ${s.price}`,
      incl:'klasik lastik uç dahil', plus:'+'},
  en:{title:'Folk Walk — Walk with confidence, walk with fashion', len:'Cane length', copied:'Link copied', sending:'Sending…',
      ok:'Thank you! You’re on the waitlist. We’ll share updates by email.',
      err:'The form couldn’t be sent right now. Could you try again shortly?', aria:'The cane you designed', sw:'Türkçeye geç', btn:'TR',
      sum:(s)=>`${s.handle} (${s.hc}) · ${s.acc} · ${s.tip} (${s.tc}) · ${s.shaft} · height ${s.h} cm → about ${s.len} cm · ${s.price}`,
      incl:'classic rubber tip included', plus:'+'},
};

const $ = (s)=>document.querySelector(s);
const TR = {}, TRalt = {}, TRph = {};
document.querySelectorAll('[data-i18n]').forEach(e=>TR[e.dataset.i18n]=e.innerHTML);
document.querySelectorAll('[data-i18n-alt]').forEach(e=>TRalt[e.dataset.i18nAlt]=e.alt);
document.querySelectorAll('[data-i18n-ph]').forEach(e=>TRph[e.dataset.i18nPh]=e.placeholder);

const store = {
  get(k){try{return JSON.parse(localStorage.getItem('fw.'+k))}catch(e){return null}},
  set(k,v){try{localStorage.setItem('fw.'+k,JSON.stringify(v))}catch(e){}},
};
let lang = new URLSearchParams(location.search).get('lang') || store.get('lang') ||
  ((navigator.language||'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en');
if(lang!=='tr'&&lang!=='en') lang='tr';

function applyLang(){
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n; const v=lang==='en'?EN[k]:TR[k]; if(v!=null) e.innerHTML=v;});
  document.querySelectorAll('[data-i18n-alt]').forEach(e=>{const k=e.dataset.i18nAlt; e.alt=lang==='en'?(EN[k]||TRalt[k]):TRalt[k];});
  document.querySelectorAll('[data-i18n-ph]').forEach(e=>{const k=e.dataset.i18nPh; e.placeholder=lang==='en'?(EN[k]||TRph[k]):TRph[k];});
  const u = UI[lang];
  document.title = u.title;
  const b = $('#lang'); b.textContent = u.btn; b.setAttribute('aria-label', u.sw);
  $('#cane').setAttribute('aria-label', u.aria);
  $('#f-lang').value = lang;
  document.querySelectorAll('[data-price]').forEach(e=>e.textContent=money(e.dataset.price));
  renderControls(); update();
}
$('#lang').addEventListener('click',()=>{lang = lang==='tr'?'en':'tr'; store.set('lang',lang); applyLang();});

/* ---------- configurator ---------- */
let S = Object.assign({}, DEF, store.get('cfg')||{});
const KEYS = ['handle','hc','acc','ac','tip','tc','shaft','h'];
const hm = location.hash.match(/cfg=([^&]+)/);
if(hm){ const v = decodeURIComponent(hm[1]).split(','); KEYS.forEach((k,i)=>{ if(v[i]) S[k] = k==='h' ? +v[i] : v[i]; }); }
const valid = {handle:HANDLES,acc:ACCS,tip:TIPS,shaft:SHAFTS,hc:COLORS,ac:COLORS,tc:COLORS};
for(const k in valid) if(!valid[k].some(o=>o.id===S[k])) S[k]=DEF[k];
S.h = Math.min(210,Math.max(140,+S.h||DEF.h));

const nm = (list,id)=> (list.find(o=>o.id===id)||list[0])[lang];
const colorHex = (id)=> (COLORS.find(c=>c.id===id)||COLORS[0]).hex;
const lengthCm = ()=> Math.round(S.h/2);

function shade(hex,f){ // f<0 darker, f>0 lighter
  const n=parseInt(hex.slice(1),16); let r=n>>16,g=n>>8&255,b=n&255;
  const t=f<0?0:255, p=Math.abs(f);
  r=Math.round(r+(t-r)*p); g=Math.round(g+(t-g)*p); b=Math.round(b+(t-b)*p);
  return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);
}

function seg(el,list,key){
  el.innerHTML = list.map(o=>`<button type="button" data-v="${o.id}" aria-pressed="${S[key]===o.id}">${o[lang]}</button>`).join('');
  el.onclick = (e)=>{const b=e.target.closest('button'); if(!b) return; S[key]=b.dataset.v; renderControls(); update();};
}
function swatches(el,key){
  el.innerHTML = COLORS.map(c=>`<button type="button" style="--c:${c.hex}" data-v="${c.id}" aria-pressed="${S[key]===c.id}" aria-label="${c[lang]}" title="${c[lang]}"></button>`).join('');
  el.onclick = (e)=>{const b=e.target.closest('button'); if(!b) return; S[key]=b.dataset.v; renderControls(); update();};
}
function renderControls(){
  $('#presets').innerHTML = PRESETS.map((p,i)=>`<button type="button" data-i="${i}">${p[lang]}</button>`).join('');
  $('#presets').onclick = (e)=>{const b=e.target.closest('button'); if(!b) return; Object.assign(S, PRESETS[+b.dataset.i].s); renderControls(); update();};
  seg($('#handleType'),HANDLES,'handle'); swatches($('#handleColor'),'hc');
  seg($('#accType'),ACCS,'acc'); swatches($('#accColor'),'ac');
  $('#accColor').hidden = S.acc==='none';
  seg($('#tipType'),TIPS,'tip'); swatches($('#tipColor'),'tc');
  seg($('#shaft'),SHAFTS,'shaft');
}

function draw(){
  const hc=colorHex(S.hc), ac=colorHex(S.ac), tc=colorHex(S.tc);
  const sg=(SHAFTS.find(o=>o.id===S.shaft)||SHAFTS[0]).g;
  const ol='stroke="#0000001f" stroke-width="1.2"';
  const top = S.handle==='p' ? 250 : 420, end = 900;
  let o = `<defs>
    <linearGradient id="shG" x1="0" x2="1"><stop offset="0" stop-color="${sg[0]}"/><stop offset=".38" stop-color="${sg[1]}"/><stop offset="1" stop-color="${sg[2]}"/></linearGradient>
    <linearGradient id="shH" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".32" stop-color="#fff" stop-opacity=".32"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
    <linearGradient id="shV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".3" stop-color="#fff" stop-opacity=".34"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient>
  </defs>`;
  const wide = S.tip!=='rubber';
  o += `<ellipse cx="${wide?178:186}" cy="962" rx="${wide?96:46}" ry="8" fill="#000" opacity=".18"/>`;
  // shaft
  o += `<rect x="172" y="${top}" width="16" height="${end-top+10}" fill="url(#shG)"/>`;
  // tip
  const td=shade(tc,-.28);
  if(S.tip==='rubber'){
    o += `<rect x="164" y="878" width="32" height="76" rx="10" fill="${tc}" ${ol}/><rect x="164" y="878" width="32" height="76" rx="10" fill="url(#shH)"/>
      <rect x="160" y="946" width="40" height="14" rx="6" fill="${td}"/>
      <path d="M165 922h30M165 932h30" stroke="${td}" stroke-width="2"/>`;
  } else if(S.tip==='quad'){
    o += `<rect x="166" y="878" width="28" height="44" rx="8" fill="${tc}" ${ol}/><rect x="166" y="878" width="28" height="44" rx="8" fill="url(#shH)"/>
      <path d="M164 910H196C214 922 238 930 246 944V952H114V944C122 930 146 922 164 910Z" fill="${tc}" ${ol}/>
      <path d="M164 910H196C214 922 238 930 246 944V952H114V944C122 930 146 922 164 910Z" fill="url(#shV)"/>
      ${[110,171,232].map(x=>`<rect x="${x}" y="948" width="18" height="13" rx="4" fill="${td}"/>`).join('')}`;
  } else {
    o += `<rect x="166" y="878" width="28" height="44" rx="8" fill="${tc}" ${ol}/><rect x="166" y="878" width="28" height="44" rx="8" fill="url(#shH)"/>
      <path d="M166 914H194L238 943H122Z" fill="${tc}" ${ol}/><path d="M166 914H194L238 943H122Z" fill="url(#shV)"/>
      <ellipse cx="180" cy="951" rx="68" ry="11" fill="${td}"/><ellipse cx="180" cy="945" rx="64" ry="8" fill="${shade(tc,.12)}"/>`;
  }
  // accessory
  if(S.acc!=='none'){
    o += `<path d="M198 548H226Q240 548 240 562V598Q240 612 226 612Q214 612 214 600" fill="none" stroke="${shade(ac,-.12)}" stroke-width="9" stroke-linecap="round"/>
      <rect x="160" y="528" width="40" height="66" rx="11" fill="${ac}" ${ol}/><rect x="160" y="528" width="40" height="66" rx="11" fill="url(#shH)"/>
      <circle cx="192" cy="561" r="5" fill="${shade(ac,-.35)}"/>`;
  }
  // handle
  const hd=shade(hc,-.25);
  if(S.handle==='p'){
    o += `<rect x="168" y="212" width="24" height="56" rx="9" fill="${hc}" ${ol}/><rect x="168" y="212" width="24" height="56" rx="9" fill="url(#shH)"/>
      <g transform="rotate(-5 180 200)"><rect x="146" y="182" width="164" height="38" rx="19" fill="${hc}" ${ol}/><rect x="146" y="182" width="164" height="38" rx="19" fill="url(#shV)"/>
      <rect x="292" y="182" width="18" height="38" rx="9" fill="${hd}"/></g>`;
  } else {
    o += `<path d="M84 98V110A36 36 0 0 0 156 110V98" fill="none" stroke="${hc}" stroke-width="18" stroke-linecap="round"/>
      <path d="M90 110A30 30 0 0 0 150 110" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="5" stroke-linecap="round"/>
      <path d="M182 404L121 150" stroke="${hc}" stroke-width="26" stroke-linecap="round"/>
      <path d="M174 398L114 156" stroke="#fff" stroke-opacity=".28" stroke-width="6" stroke-linecap="round"/>
      <rect x="168" y="396" width="24" height="44" rx="9" fill="${hc}" ${ol}/><rect x="168" y="396" width="24" height="44" rx="9" fill="url(#shH)"/>
      <g transform="rotate(-4 180 410)"><rect x="158" y="390" width="152" height="38" rx="19" fill="${hc}" ${ol}/><rect x="158" y="390" width="152" height="38" rx="19" fill="url(#shV)"/>
      <rect x="292" y="390" width="18" height="38" rx="9" fill="${hd}"/></g>`;
  }
  $('#cane').innerHTML = o;
}

let designEdited = false;
function update(){
  draw();
  const len = lengthCm(), u = UI[lang];
  $('#heightOut').textContent = S.h+' cm';
  $('#height').value = S.h;
  $('#lenOut').textContent = len+' cm';
  const setK = S.handle==='p' ? 'setP' : 'setF', tipK = {quad:'tipQuad',disc:'tipDisc'}[S.tip];
  const total = PRICE[setK][lang==='en'?1:0] + (tipK ? PRICE[tipK][lang==='en'?1:0] : 0);
  $('#price').textContent = moneyN(total);
  $('#priceNote').textContent = tipK
    ? `${lang==='en'?EN['p.'+(setK==='setP'?'s1':'s2')]:TR['p.'+(setK==='setP'?'s1':'s2')]} ${money(setK)} + ${nm(TIPS,S.tip)} ${money(tipK)}`
    : `${lang==='en'?EN['p.'+(setK==='setP'?'s1':'s2')]:TR['p.'+(setK==='setP'?'s1':'s2')]} · ${u.incl}`;
  $('#founder').hidden = S.handle!=='p';
  const acc = S.acc==='none' ? nm(ACCS,'none') : `${nm(ACCS,S.acc)} (${nm(COLORS,S.ac)})`;
  const txt = u.sum({handle:nm(HANDLES,S.handle),hc:nm(COLORS,S.hc),acc,tip:nm(TIPS,S.tip),tc:nm(COLORS,S.tc),shaft:nm(SHAFTS,S.shaft),h:S.h,len,price:moneyN(total)});
  $('#summary').textContent = txt;
  if(!designEdited) $('#f-design').value = txt;
  store.set('cfg',S);
  window.fwState = {...S, len, hc:colorHex(S.hc), ac:colorHex(S.ac), tc:colorHex(S.tc)};
  document.dispatchEvent(new CustomEvent('fw:cfg',{detail:window.fwState}));
}
const code = ()=> KEYS.map(k=>S[k]).join(',');
$('#height').addEventListener('input',e=>{S.h=+e.target.value; update();});
$('#f-design').addEventListener('input',()=>{designEdited=true;});
$('#useDesign').addEventListener('click',()=>{
  designEdited=false; update();
  const fh=$('#f-height'); if(!fh.value) fh.value=S.h;
});
$('#share').addEventListener('click',async e=>{
  const url = location.origin+location.pathname+'#cfg='+code();
  history.replaceState(null,'','#cfg='+code());
  const b=e.currentTarget, old=b.textContent;
  try{ await navigator.clipboard.writeText(url); b.textContent=UI[lang].copied; }
  catch(err){ b.textContent=UI[lang].copied; }
  setTimeout(()=>{b.textContent=old;},1800);
});

/* ---------- form ---------- */
const form = $('#form'), msg = $('#msg'), send = $('#send');
form.addEventListener('submit', async e=>{
  e.preventDefault();
  if(!form.checkValidity()){ form.reportValidity(); return; }
  const label = send.textContent;
  send.disabled = true; send.textContent = UI[lang].sending; msg.className='msg'; msg.textContent='';
  try{
    const res = await fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(new FormData(form)).toString()});
    if(!res.ok) throw new Error(res.status);
    form.reset(); $('#f-lang').value=lang; designEdited=false; update();
    msg.className='msg ok'; msg.textContent = UI[lang].ok;
  }catch(err){
    msg.className='msg err'; msg.textContent = UI[lang].err;
  }finally{ send.disabled=false; send.textContent=label; }
});

applyLang();
}
