/* Shared behaviour for all prototype pages */
(function(){
const qs=(s,r=document)=>r.querySelector(s), qsa=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
let lang = params.get('lang') || localStorage.getItem('if-lang') || 'en';
if(lang!=='ar') lang='en';
const EMAIL='islamfarghl2020@gmail.com';

const ARROW='<svg class="dir-icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
const OUT='<svg class="dir-icon" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 10 10 4M5 4h5v5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

const C = {
 en:{name:"Islam Farghl",work:"Work",xp:"Experience",about:"About",faq:"FAQ",cta:"Get in touch",langBtn:"العربية",
   c_label:"Contact",c_title:"Let's talk about<br>what you're building.",c_sub:"I work full-time at e-RAMO. For a question or a conversation about a product, email or LinkedIn is the best way to reach me.",
   copy:"Copy email",copied:"Copied",wa:"WhatsApp",cv:"CV (PDF)",time:"Local time in Egypt",built:"Prototype · copy is not final",
   rail:{top:"Start",work:"Work",build:"What I build",experience:"Experience",about:"About",faq:"FAQ",contact:"Contact"}},
 ar:{name:"إسلام فرغل",work:"الأعمال",xp:"الخبرة",about:"عني",faq:"أسئلة",cta:"تواصل معي",langBtn:"English",
   c_label:"تواصل",c_title:"خلّينا نتكلم<br>عن اللي بتبنيه.",c_sub:"أنا شغال بدوام كامل في e-RAMO. لو عندك سؤال أو عايز نتكلم عن منتج، الإيميل أو LinkedIn أسهل طريقة توصلّي.",
   copy:"انسخ الإيميل",copied:"اتنسخ",wa:"واتساب",cv:"الـ CV (PDF)",time:"الوقت دلوقتي في مصر",built:"نموذج أولي · النصوص مش نهائية",
   rail:{top:"البداية",work:"الأعمال",build:"ببني إيه",experience:"الخبرة",about:"عني",faq:"أسئلة",contact:"تواصل"}}
};

function href(p){ return p + (p.includes('?')?'&':'?') + 'lang=' + lang; }
window.IF = { get lang(){return lang}, qs, qsa, ARROW, OUT, href, reduce, schematic };

function header(){
  const c=C[lang], home=href('index.html');
  return `<a class="skip" href="#main">${lang==='ar'?'انتقل للمحتوى':'Skip to content'}</a>
  <header class="header"><div class="wrap"><div class="header-in">
    <a class="brand" href="${home}"><span class="brand-mark" aria-hidden="true"></span><span>${c.name}</span></a>
    <nav class="nav" aria-label="Primary">
      <span class="nav-pill" aria-hidden="true"></span>
      <a href="${href('projects.html')}" data-k="work">${c.work}</a>
      <a href="${home}#experience" data-k="experience">${c.xp}</a>
      <a href="${home}#about" data-k="about">${c.about}</a>
      <a href="${home}#faq" data-k="faq">${c.faq}</a>
    </nav>
    <div class="head-r">
      <button class="lang" id="lang" type="button" lang="${lang==='ar'?'en':'ar'}">${c.langBtn}</button>
      <a class="btn btn-solid" href="#contact">${c.cta}</a>
    </div>
  </div></div></header>`;
}
function footer(){
  const c=C[lang];
  return `<section class="contact" id="contact"><div class="grid-sheet" aria-hidden="true"></div><div class="wrap">
    <p class="label" data-r>${c.c_label}</p>
    <h2 data-r>${c.c_title}</h2>
    <p class="sub" data-r>${c.c_sub}</p>
    <div class="mail" data-r><a class="ulink" href="mailto:${EMAIL}">${EMAIL}</a>
      <button class="copy" id="copy" type="button"><span>${c.copy}</span></button></div>
    <nav class="chan" aria-label="Contact" data-r>
      <a href="https://www.linkedin.com/in/farghl2" target="_blank" rel="noopener">LinkedIn ${OUT}</a>
      <a href="https://github.com/farghl2" target="_blank" rel="noopener">GitHub ${OUT}</a>
      <a href="https://wa.me/201122882154" target="_blank" rel="noopener">${c.wa} ${OUT}</a>
      <a href="../../public/Islam_mohamed_farghl_CV.pdf" download>${c.cv} ${OUT}</a>
    </nav>
    <div class="foot"><span>© 2026 ${c.name}</span><span>${c.time} · <b class="clock num ltr" id="clock">--:--</b></span></div>
  </div></section>
  <div class="proto">${c.built}</div>`;
}

/* Schematics used for projects without screenshots */
function schematic(kind){
  const ar = lang==='ar';
  if(kind==='flow'){
    const L=ar?['فورم / Webhook','تقييم بالـ AI','واثق ومؤهَّل؟','CRM + تنبيه','مراجعة بشرية']:['Form / Webhook','AI scoring','Confident & qualified?','CRM + notify','Human review'];
    const S=ar?['عميل جديد','درجة + سبب','','مؤهَّل','مش واضح']:['new lead','score + reason','','qualified','unclear'];
    return `<svg class="flow" viewBox="0 0 520 270" role="img" aria-label="${ar?'تدفق تأهيل العملاء':'Lead qualification flow'}">
      <path class="e" d="M120 70 H190 M330 70 H360 Q380 70 380 90 V140 M380 140 V165 Q380 185 400 185 M380 140 V215 Q380 235 360 235 H335"/>
      <path class="el" pathLength="1" d="M120 70 H360 Q380 70 380 90 V165 Q380 185 400 185"/>
      <g class="n"><rect x="12" y="45" width="108" height="50" rx="8"/><text x="66" y="67" text-anchor="middle">${L[0]}</text><text class="s" x="66" y="83" text-anchor="middle">${S[0]}</text></g>
      <g class="n k"><rect x="190" y="45" width="140" height="50" rx="8"/><text x="260" y="67" text-anchor="middle">${L[1]}</text><text class="s" x="260" y="83" text-anchor="middle">${S[1]}</text></g>
      <g class="n"><text x="392" y="132" class="s" style="font-size:11px">${L[2]}</text></g>
      <g class="n k"><rect x="400" y="160" width="110" height="50" rx="8"/><text x="455" y="182" text-anchor="middle">${L[3]}</text><text class="s" x="455" y="198" text-anchor="middle">${S[3]}</text></g>
      <g class="n w"><rect x="225" y="210" width="110" height="50" rx="8"/><text x="280" y="232" text-anchor="middle">${L[4]}</text><text class="s" x="280" y="248" text-anchor="middle">${S[4]}</text></g>
      <circle class="pk" r="5" style="offset-path:path('M120 70 H360 Q380 70 380 90 V165 Q380 185 400 185')"/>
    </svg>`;
  }
  const L=ar?['البوابة A12','أنت هنا','الأمن','الجوازات']:['Gate A12','You are here','Security','Passport'];
  return `<svg class="flow" viewBox="0 0 520 270" role="img" aria-label="${ar?'مسار داخل مطار':'Route inside an airport'}">
    <rect x="16" y="16" width="488" height="238" rx="10" fill="#fff" stroke="#CBD5E1"/>
    <path class="e" d="M16 135 H180 M180 16 V95 M180 175 V254 M330 16 V100 M330 170 V254 M330 135 H504"/>
    <g class="n"><rect x="198" y="38" width="114" height="36" rx="8"/><text x="255" y="61" text-anchor="middle">${L[2]}</text></g>
    <g class="n"><rect x="198" y="196" width="114" height="36" rx="8"/><text x="255" y="219" text-anchor="middle">${L[3]}</text></g>
    <g class="n k"><rect x="398" y="38" width="92" height="36" rx="8"/><text x="444" y="61" text-anchor="middle">${L[0]}</text></g>
    <g class="n"><circle cx="60" cy="200" r="7" fill="#38BDF8"/><text x="${ar?52:76}" y="${ar?228:205}">${L[1]}</text></g>
    <path class="el" pathLength="1" d="M60 200 V135 H380 Q444 135 444 95 V74"/>
    <circle class="pk" r="5" style="offset-path:path('M60 200 V135 H380 Q444 135 444 95 V74')"/>
  </svg>`;
}

/* ───── Behaviour ───── */
let io;
function reveals(){
  io && io.disconnect();
  io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{rootMargin:'0px 0px -10% 0px',threshold:.06});
  qsa('[data-r]:not(.in),[data-split]:not(.in),.cap:not(.in),.wp:not(.in),.schem:not(.in)').forEach(el=>io.observe(el));
}
function splitLines(){
  qsa('[data-split]').forEach(el=>{ if(el.dataset.done) return; el.dataset.done=1;
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(l=>`<span class="ln"><span>${l}</span></span>`).join(''); });
}
let hfx=false;
function headerFx(){
  if(hfx) return; hfx=true; let last=scrollY;
  addEventListener('scroll',()=>{ const y=scrollY, h=qs('.header'); if(!h) return; h.classList.toggle('scrolled',y>10); h.classList.toggle('hide',y>last&&y>500); last=y; },{passive:true});
}
function navPill(activeKey){
  const nav=qs('.nav'), pill=qs('.nav-pill'); if(!nav) return;
  const links=qsa('a',nav);
  const place=(a)=>{ if(!a){pill.style.opacity=0;return;} pill.style.opacity=1; pill.style.left=a.offsetLeft+'px'; pill.style.width=a.offsetWidth+'px'; };
  let current = links.find(l=>l.dataset.k===activeKey);
  links.forEach(l=>{ l.addEventListener('mouseenter',()=>place(l)); });
  nav.addEventListener('mouseleave',()=>place(current));
  window.IF.setNav=(k)=>{ current=links.find(l=>l.dataset.k===k); links.forEach(l=>l.classList.toggle('active',l===current)); place(current); };
  window.IF.setNav(activeKey);
}
let clockOn=false;
function clock(){
  const el=qs('#clock'), el2=qs('#clock2');
  const tick=()=>{ const t=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Cairo'}).format(new Date()); if(el) el.textContent=t; if(el2) el2.textContent=t; };
  tick(); if(!clockOn){clockOn=true; setInterval(tick,15000);}
}
function copyMail(){
  const b=qs('#copy'); if(!b) return;
  b.addEventListener('click',async()=>{ try{await navigator.clipboard.writeText(EMAIL)}catch(_){}
    b.classList.add('done'); b.firstElementChild.textContent=C[lang].copied;
    setTimeout(()=>{b.classList.remove('done'); b.firstElementChild.textContent=C[lang].copy;},1800); });
}
function switchLang(){
  qs('#lang').addEventListener('click',()=>{
    lang = lang==='ar'?'en':'ar'; localStorage.setItem('if-lang',lang);
    const u=new URL(location); u.searchParams.set('lang',lang);
    const go=()=>{ history.replaceState(null,'',u); boot(true); };
    if(document.startViewTransition && !reduce) document.startViewTransition(go);
    else { document.body.classList.add('swap'); setTimeout(()=>{ go(); document.body.classList.remove('swap'); },180); }
  });
}

function boot(again){
  const d=document.documentElement; d.lang=lang; d.dir=lang==='ar'?'rtl':'ltr';
  qs('#chrome-header').innerHTML=header();
  const f=qs('#chrome-footer'); if(f) f.innerHTML=footer();
  if(window.renderPage) window.renderPage(lang, C[lang]);
  splitLines(); reveals();
  if(again) qsa('[data-r],[data-split],.cap,.wp,.schem').forEach(el=>{ const r=el.getBoundingClientRect(); if(r.top<innerHeight) el.classList.add('in'); });
  headerFx(); navPill(window.PAGE_NAV||null); clock(); copyMail(); switchLang();
  if(window.afterRender) window.afterRender(lang, C[lang]);
}
window.IF.C=C;
document.addEventListener('DOMContentLoaded',()=>{ boot(false); const L=()=>document.documentElement.classList.add('loaded'); requestAnimationFrame(()=>requestAnimationFrame(L)); setTimeout(L,300); });
})();
