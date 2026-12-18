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


/* ───── Icons (Lucide-style line icons) and tech logos ───── */
const ICONS={
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 linkedin:'<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
 github:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
 whatsapp:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
 download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
 copy:'<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
 briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>',
 code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
 pin:'<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 store:'<path d="m2 7 4.4-4.4A2 2 0 0 1 7.8 2h8.4a2 2 0 0 1 1.4.6L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.6-.6.8.8 0 0 0-.9 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.6-.6.8.8 0 0 0-.9 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.6-.6.8.8 0 0 0-.9 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.6-.6.8.8 0 0 0-.9 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
 dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
 shield:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
 languages:'<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
 workflow:'<rect x="3" y="3" width="8" height="8" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
 cart:'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 trend:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
 bot:'<path d="M12 8V4H8"/><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
 flask:'<path d="M9 3h6"/><path d="M10 9V3"/><path d="M14 3v6"/><path d="M6.5 15h11"/><path d="M14 9l5.5 9.5A2 2 0 0 1 17.8 21H6.2a2 2 0 0 1-1.7-3L10 9"/>',
 alert:'<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
 route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
 wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
 cpu:'<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
 layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
 building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
 link:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
 server:'<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>'
};
function icon(n){ return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||ICONS.code}</svg>`; }
const LP='../../public/tools-images/';
const LOGOS=[[/^next/i,'nextjslogo.png'],[/^react(?! \+)/i,'reactjs.png'],[/nest/i,'nestjs.png'],[/typescript|^ts$/i,'typescript.png'],[/tailwind/i,'Tailwind.png'],[/zustand/i,'zustand.jpeg'],[/angular material/i,'angmat.jpg'],[/^angular/i,'ang.jpg'],[/n8n/i,'n8n.svg'],[/postgres/i,'postgresql.png'],[/mysql/i,'mySql.png'],[/redux/i,'Redux.png'],[/rxjs/i,'rxjs.svg'],[/figma/i,'figma.png'],[/shadcn/i,'shadcn.png'],[/^mui/i,'mui.png'],[/react \+ vite/i,'reactjs.png']];
function logoSrc(name){ const m=LOGOS.find(([r])=>r.test(name)); return m?LP+m[1]:null; }
const CAT_ICON={marketplace:'store',recruitment:'briefcase',commerce:'cart',realestate:'home',fintech:'trend',ai:'bot',research:'flask'};
function logo(name,sm){ const src=logoSrc(name); return `<span class="lg${sm?' sm':''}">${src?`<img src="${src}" alt="" loading="lazy">`:icon(/api|webhook|jwt|rbac/i.test(name)?'server':'code')}${name}</span>`; }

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
      <button class="lang" id="lang" type="button" lang="${lang==='ar'?'en':'ar'}">${icon('globe')}${c.langBtn}</button>
      <a class="btn btn-solid" href="#contact">${icon('mail')}${c.cta}</a>
    </div>
  </div></div></header>`;
}
function footer(){
  const c=C[lang];
  return `<section class="contact" id="contact"><div class="grid-sheet" aria-hidden="true"></div><div class="wrap">
    <p class="label" data-r>${c.c_label}</p>
    <h2 data-r>${c.c_title}</h2>
    <p class="sub" data-r>${c.c_sub}</p>
    <div class="mail" data-r><a class="mail-l" href="mailto:${EMAIL}">${icon('mail')}<span class="ulink">${EMAIL}</span></a>
      <button class="copy" id="copy" type="button"><span>${c.copy}</span>${icon('copy')}</button></div>
    <nav class="chan" aria-label="Contact" data-r>
      <a href="https://www.linkedin.com/in/farghl2" target="_blank" rel="noopener"><span>${icon('linkedin')}LinkedIn</span> ${OUT}</a>
      <a href="https://github.com/farghl2" target="_blank" rel="noopener"><span>${icon('github')}GitHub</span> ${OUT}</a>
      <a href="https://wa.me/201122882154" target="_blank" rel="noopener"><span>${icon('whatsapp')}${c.wa}</span> ${OUT}</a>
      <a href="../../public/Islam_mohamed_farghl_CV.pdf" download><span>${icon('download')}${c.cv}</span> ${OUT}</a>
    </nav>
    <div class="foot"><span>© 2026 ${c.name}</span><span style="display:inline-flex;align-items:center;gap:8px">${icon('clock')}${c.time} · <b class="clock num ltr" id="clock">--:--</b></span></div>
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
window.IF = { get lang(){return lang}, qs, qsa, ARROW, OUT, href, reduce, schematic, icon, logo, logoSrc, CAT_ICON, C };
document.addEventListener('DOMContentLoaded',()=>{ boot(false); const L=()=>document.documentElement.classList.add('loaded'); requestAnimationFrame(()=>requestAnimationFrame(L)); setTimeout(L,300); });
})();
