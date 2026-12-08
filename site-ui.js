/* قصر البارون — suites, gallery, booking, WhatsApp, menu sheet, footer */
(()=>{
const S=window.BARON_SITE||{},SU=window.BARON_SUITES||[];
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const L=()=>document.documentElement.lang||'ar';
const t=k=>{const d=window.BARON_T||{};return (d[L()]&&d[L()][k])||(d.ar&&d.ar[k])||k};
const go=p=>window.baronGo&&window.baronGo(p);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const IC={jacuzzi:'M4 13h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM7 13V6a2 2 0 0 1 4 0M14 9c0-1 1-1 1-2s-1-1-1-2M17 9c0-1 1-1 1-2s-1-1-1-2',
 view:'M3 20h18M5 20V10l3-3 3 3v10M13 20v-6l3-3 3 3v6M8 4v1M16 8V7',wifi:'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
 ac:'M3 5h18v6H3zM6 15c0 2-1 2-1 4M12 15v5M18 15c0 2 1 2 1 4M7 8h2',tv:'M3 5h18v12H3zM8 21h8M12 17v4',breakfast:'M3 11h14v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 12h1.5a2.5 2.5 0 0 1 0 5H16M8 3c0 2 1 2 1 4M12 3c0 2 1 2 1 4',
 minibar:'M6 3h12v18H6zM6 10h12M9 6v2M9 13v3',kitchen:'M4 3v8M2 3v4a2 2 0 0 0 4 0V3M4 11v10M14 3h6v18M14 3c-2 2-2 6 0 8h6',majlis:'M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M5 10V7h14v3M5 18v2M19 18v2'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]||''}"/></svg>`;

/* ---------- site data into the page ---------- */
const waNum=(S.whatsapp||'').replace(/\D/g,'');
const waUrl=msg=>`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
function fillSite(){
  const vals={checkin:S.checkin,checkout:S.checkout,phone:S.phone,hRest:S.hours&&S.hours.rest,hBreakfast:S.hours&&S.hours.breakfast,hReception:S.hours&&S.hours.reception};
  qa('[data-site]').forEach(el=>{const v=vals[el.dataset.site];el.textContent=v||t('soon')});
  qa('[data-tel]').forEach(a=>{if(S.phone){a.href='tel:'+S.phone.replace(/[^\d+]/g,'');a.hidden=false}else a.hidden=true});
  qa('bdi[data-site="phone"]').forEach(el=>{const box=el.closest('strong')||el;box.hidden=!S.phone});
  qa('[data-site]').forEach(el=>{if(el.dataset.site==='phone')return;const row=el.closest('li')||(el.parentElement&&el.parentElement.closest('.xf-col')?el.parentElement:null);if(row)row.hidden=!(vals[el.dataset.site])});
  qa('[data-wa]').forEach(a=>a.href=waUrl(`${t('waHello')} ${t('waAsk')}.`));
  const soc=[['instagram','M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17.5 6.5h.01'],['facebook','M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z'],['tiktok','M14 3v11a4 4 0 1 1-4-4M14 3c.5 3 2.5 5 6 5']];
  const anySoc=['instagram','facebook','tiktok'].some(k=>/^https:\/\//.test(S[k]||''));document.body.classList.toggle('no-social',!anySoc);
  qa('[data-social]').forEach(box=>{box.hidden=!anySoc;box.innerHTML=soc.map(([k,d])=>{const u=/^https:\/\/[^\s"'<>]+$/.test(S[k]||'')?S[k]:'';return `<a ${u?`href="${esc(u)}" target="_blank" rel="noopener noreferrer"`:'aria-disabled="true"'} class="soc${u?'':' off'}" aria-label="${k}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></a>`}).join('')});
  const ext=q('.loc-ext');if(ext){ext.hidden=!S.exteriorPhoto;if(S.exteriorPhoto&&/^assets\//.test(S.exteriorPhoto))q('img',ext).src=S.exteriorPhoto}
  const g=document.querySelector('[data-gmaps]');qa('[data-greview]').forEach(a=>a.href=g&&g.href&&g.href!=='#'?g.href:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('قصر البارون جنين'));
}

/* ---------- suites ---------- */
const priceHTML=s=>typeof s.price==='number'&&s.price>0?`<em class="su-price">${t('suFrom')} <b>${s.price}₪</b> ${t('suNight')}</em>`:`<button class="su-ask" data-wa-ask data-suite="${s.id}">${t('suAsk')}</button>`;
let suF='all';
function renderSuites(){
  const grid=q('#suGrid');if(!grid)return;const lg=L();
  grid.innerHTML=SU.map((s,i)=>`<article class="su-card${suF==='all'||s.tags.includes(suF)?'':' hide'}" style="--i:${i}">
    <button class="su-media" data-su="${s.id}" aria-label="${esc(s.name[lg]||s.name.ar)}"><img src="assets/photos/${s.img[0]}.webp" srcset="assets/photos/${s.img[0]}-s.webp 720w, assets/photos/${s.img[0]}.webp 1600w" sizes="(max-width:760px) 92vw, 420px" alt="" loading="lazy" decoding="async"><span class="su-n">0${i+1}</span><span class="su-cnt">${s.img.length} ✦</span></button>
    <div class="su-body"><h3>${esc(s.name[lg]||s.name.ar)}</h3><p>${esc(s.desc[lg]||s.desc.ar)}</p>
      <div class="su-meta"><span>${ico('majlis')}${t('suUpTo')} ${s.guests} ${t('suGuests')}</span>${s.tags.includes('jacuzzi')?`<span>${ico('jacuzzi')}${t('am_jacuzzi')}</span>`:''}${s.tags.includes('view')?`<span>${ico('view')}${t('am_view')}</span>`:''}</div>
      <div class="su-foot">${priceHTML(s)}<div><button class="cta-ghost sm" data-su="${s.id}">${t('suDetails')}</button></div></div></div></article>`).join('');
  const all=[...new Set(SU.flatMap(s=>s.amen))];
  const am=q('#amenAll');if(am)am.innerHTML=all.map(k=>`<li>${ico(k)}<span>${t('am_'+k)}</span></li>`).join('');
  const sel=q('#bkSuite');if(sel)sel.innerHTML=`<option value="">${t('fAny')}</option>`+SU.map(s=>`<option value="${s.id}">${esc(s.name[lg]||s.name.ar)}</option>`).join('');
}
document.addEventListener('click',e=>{const c=e.target.closest('.chips .chip');if(!c)return;const box=c.parentElement;qa('.chip',box).forEach(x=>x.classList.toggle('on',x===c));
  if(box.dataset.filter==='su'){suF=c.dataset.f;qa('#suGrid .su-card').forEach((el,i)=>el.classList.toggle('hide',!(suF==='all'||SU[i].tags.includes(suF))))}
  else qa('#gaGrid .tile').forEach(el=>el.classList.toggle('hide',!(c.dataset.f==='all'||el.dataset.cat===c.dataset.f)))});

/* suite detail dialog */
const sd=document.createElement('dialog');sd.className='sd';document.body.appendChild(sd);
function openSuite(id){const s=SU.find(x=>x.id===id);if(!s)return;const lg=L();
  sd.innerHTML=`<div class="sd-in"><button class="bk-x" aria-label="${t('aClose')}">✕</button>
   <div class="sd-gal"><img class="sd-main" src="assets/photos/${s.img[0]}.webp" alt="${esc(s.name[lg]||s.name.ar)}"><div class="sd-th">${s.img.map((m,i)=>`<button class="${i?'':'on'}" data-im="${m}"><img src="assets/photos/${m}-s.webp" alt="" loading="lazy"></button>`).join('')}</div></div>
   <div class="sd-txt"><span class="kicker">BARON PALACE · SUITE</span><h2>${esc(s.name[lg]||s.name.ar)}</h2><p>${esc(s.desc[lg]||s.desc.ar)}</p>
   <ul class="amen sm">${s.amen.map(k=>`<li>${ico(k)}<span>${t('am_'+k)}</span></li>`).join('')}<li>${ico('majlis')}<span>${t('suUpTo')} ${s.guests} ${t('suGuests')}</span></li></ul>
   <p class="sd-pol"><b>${t('polIn')}:</b> ${t('polInD')} ${esc(S.checkin||'')} ${t('polOutD')} ${esc(S.checkout||'')}</p>
   <div class="sd-act">${priceHTML(s)}</div></div></div>`;
  sd.showModal();document.body.style.overflow='hidden';}
window.baronOpenSuite=openSuite;
sd.addEventListener('close',()=>document.body.style.overflow='');
sd.addEventListener('click',e=>{if(e.target===sd||e.target.closest('.bk-x'))sd.close();const th=e.target.closest('[data-im]');if(th){q('.sd-main',sd).src=`assets/photos/${th.dataset.im}.webp`;qa('.sd-th button',sd).forEach(b=>b.classList.toggle('on',b===th))}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-su]');if(b){e.preventDefault();openSuite(b.dataset.su)}});

/* ---------- gallery page ---------- */
(()=>{const grid=q('#gaGrid');if(!grid)return;const sets={suite:14,dine:14,day:11,night:8};let h='';
  Object.entries(sets).forEach(([k,n])=>{for(let i=1;i<=n;i++){const f=`${k}-${String(i).padStart(2,'0')}`;h+=`<button class="tile" data-cat="${k}" data-full="assets/photos/${f}.webp"><img src="assets/photos/${f}-s.webp" srcset="assets/photos/${f}-s.webp 720w, assets/photos/${f}.webp 1600w" sizes="33vw" alt="قصر البارون" loading="lazy" decoding="async"></button>`}});
  grid.innerHTML=h;
  const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -5% 0px'});
  qa('.tile',grid).forEach(el=>io.observe(el));})();

/* ---------- booking ---------- */
const bk=q('#bk');
function setMode(m){qa('.bk-tabs button',bk).forEach(b=>{const on=b.dataset.bk===m;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});bk.dataset.mode=m;
  qa('.f',bk).forEach(f=>{const sc=[...f.classList].filter(c=>c.startsWith('s-'));f.hidden=sc.length>0&&!sc.includes('s-'+m)})}
function openBook(mode='stay',opts={}){if(!bk)return;if(sd.open)sd.close();closeSheet();setMode(mode);
  if(opts.suite){const s=q('#bkSuite');if(s)s.value=opts.suite}if(opts.ev){const s=q('[name=ev]',bk);if(s)s.value=opts.ev}
  const today=new Date().toISOString().slice(0,10);qa('input[type=date]',bk).forEach(i=>i.min=today);
  q('.bk-err',bk).hidden=true;bk.showModal();document.body.style.overflow='hidden';setTimeout(()=>q('[name=name]',bk).focus(),60)}
if(bk){
  bk.addEventListener('close',()=>document.body.style.overflow='');
  bk.addEventListener('click',e=>{if(e.target===bk)bk.close();const tb=e.target.closest('.bk-tabs button');if(tb)setMode(tb.dataset.bk)});
  q('form',bk).addEventListener('submit',e=>{const sub=e.submitter;if(!sub||sub.value!=='send')return;e.preventDefault();
    const f=Object.fromEntries(new FormData(e.target));if(!f.name.trim()||!/^[0-9+ ()-]{7,20}$/.test(f.phone.trim())){q('.bk-err',bk).hidden=false;return}q('.bk-err',bk).hidden=true;
    const m=bk.dataset.mode,lines=[`${t('waHello')} ${t(m==='stay'?'waStay':m==='table'?'waTable':'waEvent')}.`,`${t('fName')}: ${f.name}`,`${t('fPhone')}: ${f.phone}`];
    if(m==='stay'){lines.push(`${t('fIn')}: ${f.in||'-'}`,`${t('fOut')}: ${f.out||'-'}`);const s=SU.find(x=>x.id===f.suite);lines.push(`${t('fSuite')}: ${s?(s.name[L()]||s.name.ar):t('fAny')}`)}
    if(m==='table')lines.push(`${t('fDate')}: ${f.date||'-'}`,`${t('fTime')}: ${f.time||'-'}`);
    if(m==='event'){const o=q(`[name=ev] option[value="${f.ev}"]`,bk);lines.push(`${t('fType')}: ${o?o.textContent:f.ev}`,`${t('fDate')}: ${f.date||'-'}`)}
    lines.push(`${t('fGuests')}: ${f.guests||'-'}`);if(f.notes.trim())lines.push(`${t('fNotes')}: ${f.notes}`);
    const msg=lines.join('\n');q('.bk-preview',bk).textContent=msg;q('.bk-go',bk).href=waUrl(msg);
    q('.bk-grid',bk).hidden=true;q('.bk-tabs',bk).hidden=true;q('.bk-send',bk).hidden=true;q('.bk-done',bk).hidden=false;setTimeout(()=>q('.bk-go',bk).focus(),50)});
  const reset=()=>{q('.bk-grid',bk).hidden=false;q('.bk-tabs',bk).hidden=false;q('.bk-send',bk).hidden=false;q('.bk-done',bk).hidden=true};
  q('.bk-back',bk).addEventListener('click',reset);q('.bk-go',bk).addEventListener('click',()=>setTimeout(()=>{bk.close();reset()},400));bk.addEventListener('close',()=>setTimeout(reset,300));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;e.preventDefault();e.stopPropagation();openBook(b.dataset.book,{suite:b.dataset.suite,ev:b.dataset.ev})},true);
document.addEventListener('keydown',e=>{const c=e.target.closest&&e.target.closest('.ev-card[data-book]');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openBook('event',{ev:c.dataset.ev})}});

/* ---------- mobile menu sheet ---------- */
const sheet=q('#msheet'),mbtn=q('.menu-btn');
function closeSheet(){if(!sheet||sheet.hidden)return;sheet.classList.remove('open');mbtn&&mbtn.setAttribute('aria-expanded','false');setTimeout(()=>{sheet.hidden=true},350);document.body.classList.remove('sheet-open')}
if(sheet&&mbtn){mbtn.addEventListener('click',()=>{if(!sheet.hidden){closeSheet();return}sheet.hidden=false;requestAnimationFrame(()=>sheet.classList.add('open'));mbtn.setAttribute('aria-expanded','true');document.body.classList.add('sheet-open')});
  sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('[data-page]'))closeSheet()});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});}
document.addEventListener('baron:page',e=>qa('.ms-in [data-page],.nav [data-page]').forEach(b=>b.classList.toggle('current',b.dataset.page===e.detail)));

/* ---------- map card: animate only when on screen ---------- */
{const m=q('.loc-map');if(m)new IntersectionObserver(es=>m.classList.toggle('in-view',es[0].isIntersecting),{threshold:.25}).observe(m)}
/* ---------- copy address ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy-addr]');if(!b)return;
  const txt=`${t('palaceName')} — ${t('locAddr1')}، ${t('jenin')}`.replace('،',L()==='ar'?'،':',');
  const done=()=>{const s=q('span',b);const old=s.textContent;s.textContent=t('locCopied');b.classList.add('ok');setTimeout(()=>{s.textContent=t('locCopy');b.classList.remove('ok')},2200)};
  try{navigator.clipboard.writeText(txt).then(done,()=>{fallback(txt);done()})}catch(_){fallback(txt);done()}});
function fallback(txt){try{const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}catch(_){}}

/* ---------- boot + language ---------- */
function renderReviews(){const box=q('#rvList'),R=window.BARON_REVIEWS||[];if(!box)return;box.hidden=!R.length;
  box.innerHTML=R.slice(0,6).map(r=>`<figure class="rv-card"><div class="rv-s" aria-label="${Math.max(1,Math.min(5,r.stars|0))}/5">${'★'.repeat(Math.max(1,Math.min(5,r.stars|0)))}</div><blockquote>${esc((r.text&&(r.text[L()]||r.text.ar))||'')}</blockquote><figcaption>${t('rvBy')}${esc(r.name||'')}</figcaption></figure>`).join('')}
function all(){fillSite();renderSuites();renderReviews()}
all();document.addEventListener('baron:lang',()=>setTimeout(all,0));
})();

/* Sharp images: size each responsive image by its real rendered box (object-fit:cover aware) */
(function(){
  const fit=im=>{const r=im.getBoundingClientRect();if(r.width<4||r.height<4)return;
    const w=+im.getAttribute('width'),h=+im.getAttribute('height');
    const ar=(im.naturalWidth&&im.naturalHeight)?im.naturalWidth/im.naturalHeight:(w&&h?w/h:1.5);
    const cover=getComputedStyle(im).objectFit==='cover';
    if(im.matches('.gate-frame,.palace-frame')&&!matchMedia('(min-aspect-ratio:6/5) and (min-width:900px)').matches)return;
    const dpr=devicePixelRatio||1;const need=Math.ceil((cover?Math.max(r.width,r.height*ar):r.width)*Math.min(dpr,2)/dpr);
    const cur=parseFloat(im.dataset.fitW||0);
    if(need>cur){im.dataset.fitW=need;im.sizes=need+'px'}};
  const all=()=>document.querySelectorAll('img[srcset],img[data-srcset]').forEach(fit);
  let t;const later=(d=80)=>{clearTimeout(t);t=setTimeout(()=>requestAnimationFrame(all),d)};
  addEventListener('load',()=>later(0));addEventListener('resize',()=>later(200));
  addEventListener('baron:page',()=>{later(120);setTimeout(all,1600)});
  document.addEventListener('load',e=>{if(e.target.tagName==='IMG'&&e.target.srcset)fit(e.target)},true);
  new MutationObserver(m=>{if(m.some(x=>x.addedNodes.length))later()}).observe(document.body,{childList:true,subtree:true});
  later(0);
})();

/* Hebrew fonts only when Hebrew is chosen */
(function(){const load=()=>{if(document.getElementById('heFonts'))return;const l=document.createElement('link');l.id='heFonts';l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=Heebo:wght@300;400;500;700&display=swap';document.head.appendChild(l)};
  const chk=()=>{if(document.documentElement.lang==='he')load()};addEventListener('baron:lang',()=>setTimeout(chk,0));document.addEventListener('baron:lang',()=>setTimeout(chk,0));chk();})();
