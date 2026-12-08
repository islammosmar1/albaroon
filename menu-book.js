/* =====================================================================
   قصر البارون — the menu as a real-feeling book
   The page folds along a line that follows your finger: the corner lifts,
   the back of the sheet shows, the page underneath is revealed, and soft
   shadows run along the fold.  Two pages on laptops, one on phones.
   Arabic / Hebrew open from the right, English from the left.
   ===================================================================== */
(function(){
const M=window.BARON_MENU||[];if(!M.length)return;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=()=>{const l=document.documentElement.lang;return l==='en'||l==='he'?l:'ar'};
const RTL=()=>document.dir==='rtl';
const W={ar:{book:'كتاب',grid:'صور',contents:'الفهرس',cover:'المنيو',sub:'قائمة الطعام',turn:'اسحب طرف الورقة أو اضغط لتقليبها',prev:'الصفحة السابقة',next:'الصفحة التالية',back:'بالهناء والعافية',note:'الأسعار بالشيكل'},
  en:{book:'Book',grid:'Photos',contents:'Contents',cover:'The Menu',sub:'Baron Palace Restaurant',turn:'Drag a page corner, or tap, to turn',prev:'Previous page',next:'Next page',back:'Bon appétit',note:'Prices in shekels'},
  he:{book:'ספר',grid:'תמונות',contents:'תוכן',cover:'התפריט',sub:'מסעדת ארמון הברון',turn:'גררו את פינת הדף או הקישו כדי לדפדף',prev:'העמוד הקודם',next:'העמוד הבא',back:'בתיאבון',note:'המחירים בשקלים'}};
const w=k=>(W[L()]||W.ar)[k];
const img=i=>`assets/menu/d${String(i).padStart(3,'0')}.webp`;
const ORN='<svg class="mk-orn" viewBox="0 0 120 12" aria-hidden="true"><path d="M0 6h50M70 6h50" stroke="currentColor" stroke-width=".8"/><path d="M60 1l5 5-5 5-5-5z" fill="none" stroke="currentColor"/><circle cx="60" cy="6" r="1.2" fill="currentColor"/></svg>';

let root,stage,pages=[],catStart={},spread=true,PW=440,PH=610,pos=0,anim=null;
/* pos = index of the first page on the "reading" side.
   spread: shows pages[pos-1] (read side) & pages[pos] (unread side); pos is even.
   single: shows pages[pos]. */

/* ---------- pages ---------- */
function buildPages(rowsPer){
  const l=L();pages=[];catStart={};
  pages.push({cls:'mk-cover',html:`<div class="mk-cov-in"><img src="assets/baron-emblem-640.webp" alt="" width="120" height="120"><span class="mk-cov-k">BARON PALACE</span><h3>${esc(w('cover'))}</h3>${ORN}<p>${esc(w('sub'))}</p><small>${esc(w('turn'))}</small></div>`});
  pages.push({cls:'mk-toc',html:''});
  M.forEach(c=>{for(let s=0;s<c.items.length;s+=rowsPer){if(s===0)catStart[c.k]=pages.length;
    pages.push({cls:'mk-list',html:`<header class="mk-h"><span class="mk-cat">${esc(c[l]||c.ar)}</span>${s===0?ORN:''}</header><ul class="mk-items">${c.items.slice(s,s+rowsPer).map(it=>{
      const nm=it[l]||it.ar||it.en,sub=l==='ar'?it.en:(it.ar||'');
      return `<li><img src="${img(it.i)}" alt="" loading="lazy" decoding="async" draggable="false"><span class="mk-nm"><b>${esc(nm)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><i class="mk-dots" aria-hidden="true"></i><span class="mk-pr">${it.p}<small>₪</small></span></li>`}).join('')}</ul>`})}});
  pages.push({cls:'mk-back',html:`<div class="mk-cov-in"><img src="assets/baron-emblem-640.webp" alt="" width="90" height="90"><h3>${esc(w('back'))}</h3>${ORN}<p>${esc(w('note'))}</p></div>`});
  if(pages.length%2)pages.splice(pages.length-1,0,{cls:'mk-blank',html:`<div class="mk-cov-in">${ORN}</div>`});
  pages[1].html=`<header class="mk-h"><span class="mk-cat">${esc(w('contents'))}</span>${ORN}</header><ol class="mk-toc-l">${M.map(c=>`<li><button type="button" data-mk-go="${catStart[c.k]}"><span>${esc(c[l]||c.ar)}</span><i class="mk-dots" aria-hidden="true"></i><b>${catStart[c.k]+1}</b></button></li>`).join('')}</ol>`;
  pages.forEach((p,i)=>{if(i>0&&p.cls!=='mk-back'&&p.cls!=='mk-blank')p.html+=`<footer class="mk-f">${i+1}</footer>`});
}
const pageHTML=i=>{const p=pages[i];if(!p)return '';return `<div class="mk-paper ${p.cls}"><div class="mk-pg">${p.html}</div></div>`};

/* ---------- layout ---------- */
function size(){
  spread=matchMedia('(min-width:900px)').matches;
  const vw=Math.min(innerWidth,1500),vh=innerHeight;
  if(spread){PH=Math.min(vh-220,760);PW=Math.min(PH*.72,(vw*.9)/2,520);PH=PW/.72}
  else{PW=Math.min(vw-28,460);PH=Math.min(PW*1.45,vh-230);if(PH<520)PH=Math.min(540,PW*1.5)}
  PW=Math.round(PW);PH=Math.round(PH);
  root.style.setProperty('--pw',PW+'px');root.style.setProperty('--ph',PH+'px');
  root.classList.toggle('one',!spread);
  return Math.max(4,Math.min(8,Math.floor((PH-150)/68)));
}
/* slot boxes (actual stage coords). In a spread the "unread" side is left for RTL, right for LTR. */
function slots(){if(!spread)return{unread:{x:0},read:null};const rtl=RTL();return{unread:{x:rtl?0:PW},read:{x:rtl?PW:0}}}
function drawStatic(){
  const s=slots();let html='';
  if(spread){if(pos-1>=0)html+=`<div class="mk-slot" style="left:${s.read.x}px">${pageHTML(pos-1)}${gutter('read')}</div>`;
    if(pos<pages.length)html+=`<div class="mk-slot" style="left:${s.unread.x}px">${pageHTML(pos)}${gutter('unread')}</div>`}
  else html+=`<div class="mk-slot" style="left:0">${pageHTML(pos)}</div>`;
  stage.querySelector('.mk-static').innerHTML=html;
  /* closed book sits centred */
  const book=stage.querySelector('.mk-bookbox');let shift=0;
  if(spread){if(pos===0)shift=(RTL()?1:-1)*PW/2;else if(pos>=pages.length)shift=(RTL()?-1:1)*PW/2}
  book.style.transform=`translateX(${shift}px)`;
  const ind=root.querySelector('.mk-ind');
  if(ind)ind.textContent=spread?(pos===0?`1 / ${pages.length}`:pos>=pages.length?`${pages.length} / ${pages.length}`:`${pos}–${pos+1} / ${pages.length}`):`${pos+1} / ${pages.length}`;
  root.querySelector('.mk-prev').disabled=pos<=0;root.querySelector('.mk-next').disabled=spread?pos>=pages.length:pos>=pages.length-1;
}
function gutter(side){/* shade toward the spine */const rtl=RTL();const spineLeft=(side==='unread')!==rtl?true:false;
  return `<span class="mk-gut" style="${spineLeft?'left:0;background:linear-gradient(90deg,rgba(60,30,15,.24),rgba(60,30,15,0))':'right:0;background:linear-gradient(270deg,rgba(60,30,15,.24),rgba(60,30,15,0))'}"></span>`}

/* ---------- 2D geometry of a paper fold ----------
   "turn space": the sheet occupies [0,W]x[0,H], its spine edge at x=0.
   The corner C (x=W) is pulled to the point P; the paper folds along the
   perpendicular bisector of CP.  m(x)=actual x inside the turning slot. */
const clipHalf=(poly,a,b,c)=>{/* keep points with a*x+b*y<=c */const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length];
  const fp=a*p[0]+b*p[1]-c,fq=a*q[0]+b*q[1]-c;if(fp<=0)out.push(p);if((fp<0&&fq>0)||(fp>0&&fq<0)){const t=fp/(fp-fq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}}return out};
function fold(P,C,Wd,H){
  /* keep the sheet attached to the spine */
  const sp=[0,C[1]];let dx=P[0]-sp[0],dy=P[1]-sp[1],d=Math.hypot(dx,dy);if(d>Wd){P=[sp[0]+dx/d*Wd,sp[1]+dy/d*Wd]}
  const so=[0,H-C[1]],dd=Math.hypot(Wd,H);dx=P[0]-so[0];dy=P[1]-so[1];d=Math.hypot(dx,dy);if(d>dd){P=[so[0]+dx/d*dd,so[1]+dy/d*dd]}
  const nx=C[0]-P[0],ny=C[1]-P[1],len=Math.hypot(nx,ny)||1e-6;const mx=(C[0]+P[0])/2,my=(C[1]+P[1])/2;
  const ux=nx/len,uy=ny/len,cc=ux*mx+uy*my; /* folded side: ux*x+uy*y >= cc */
  const rect=[[0,0],[Wd,0],[Wd,H],[0,H]];
  const keep=clipHalf(rect,ux,uy,cc);                 /* flat part still on its side */
  const flap=clipHalf(rect,-ux,-uy,-cc);              /* the part that lifts */
  const refl=p=>{const t=ux*p[0]+uy*p[1]-cc;return[p[0]-2*t*ux,p[1]-2*t*uy]};
  return{P,keep,flap,flapOut:flap.map(refl),ux,uy,cc,mx,my,len,refl};
}
/* ---------- the turning sheet ---------- */
function startTurn(dir,from){/* dir: +1 forward, -1 back. Returns a controller. */
  if(anim)return null;
  const rtl=RTL(),n=pages.length;
  let frontI,backI,underI,slotX,spineAtLeft;
  if(spread){
    if(dir>0){if(pos>=n)return null;frontI=pos;backI=pos+1;underI=pos+2;slotX=slots().unread.x;spineAtLeft=!rtl}
    else{if(pos<=0)return null;frontI=pos-1;backI=pos-2;underI=pos-3;slotX=slots().read.x;spineAtLeft=rtl}
  }else{
    if(dir>0){if(pos>=n-1)return null;frontI=pos;backI=-1;underI=pos+1;slotX=0;spineAtLeft=!rtl}
    else{if(pos<=0)return null;frontI=pos-1;backI=-1;underI=pos;slotX=0;spineAtLeft=!rtl}
  }
  /* static pages while turning: hide the slot being turned, show what lies beneath */
  const st=stage.querySelector('.mk-static');
  const tl=stage.querySelector('.mk-turn');
  const m=x=>spineAtLeft?x:PW-x;            /* turn space -> slot space */
  tl.style.left=slotX+'px';
  tl.innerHTML=`<div class="mk-under">${underI>=0&&underI<n?pageHTML(underI):(spread?'':'')}</div><div class="mk-castbox"><div class="mk-cast"></div></div><div class="mk-front">${pageHTML(frontI)}</div><div class="mk-curl"></div><div class="mk-flapwrap"><div class="mk-backwrap"><div class="mk-backside">${backI>=0&&backI<n?pageHTML(backI):'<div class="mk-paper mk-blankback"></div>'}</div></div></div><div class="mk-bsh"></div>`;
  /* in single view, going back: the page we return to is the one turning in; the current page lies beneath */
  if(!spread&&dir<0){}
  st.querySelectorAll('.mk-slot').forEach(s=>{if(Math.abs(parseFloat(s.style.left)-slotX)<1)s.style.visibility='hidden'});
  tl.hidden=false;
  const under=tl.querySelector('.mk-under'),front=tl.querySelector('.mk-front'),bw=tl.querySelector('.mk-backwrap'),bs=tl.querySelector('.mk-backside'),cast=tl.querySelector('.mk-cast'),curl=tl.querySelector('.mk-curl'),bsh=tl.querySelector('.mk-bsh');
  if(!spread&&dir>0)under.style.visibility='visible';
  const Wd=PW,H=PH;
  let C=[Wd,from&&from.cy!=null?from.cy:H];
  const poly=pts=>'polygon('+pts.map(p=>`${m(p[0]).toFixed(1)}px ${p[1].toFixed(1)}px`).join(',')+')';
  function draw(P){
    const f=fold(P,C,Wd,H);
    front.style.clipPath=front.style.webkitClipPath=f.keep.length>2?poly(f.keep):'polygon(0 0,0 0,0 0)';
    /* back of the sheet: content b (slot coords of the back page) -> turn space.
       When the sheet is fully turned, back page point b sits mirrored over the spine. */
    /* map: back-local u (0..W, actual) -> turn x_t of the fully-flipped page -> fold reflection */
    const toT=u=>spineAtLeft?-u+0:u-Wd;    /* fully flipped position of back page (actual u) in turn space, mirrored about spine */
    /* fully flipped sheet point p (turn, on page) corresponds to back position (-p.x). Back page actual u: spineAtLeft? u= W - (-x_t)... */
    const pts=[[0,0],[1,0],[0,1]].map(([a,b])=>{/* u,v in back page local (actual px) */const u=a*Wd,v=b*H;
      /* turn-space x of this back point when sheet lies flat on its own side */
      const xt=spineAtLeft?Wd-u:u;          /* back side is the mirror of the front */
      const R=f.refl([xt,v]);return[m(R[0]),R[1]]});
    const [o,ex,ey]=pts;const a=(ex[0]-o[0])/Wd,b=(ex[1]-o[1])/Wd,c=(ey[0]-o[0])/H,d=(ey[1]-o[1])/H;
    bw.style.clipPath=bw.style.webkitClipPath=f.flapOut.length>2?poly(f.flapOut):'polygon(0 0,0 0,0 0)';
    bs.style.transform=`matrix(${a},${b},${c},${d},${o[0]},${o[1]})`;
    /* fold-line shading: gradients laid on big squares centred on the fold */
    const nxa=spineAtLeft?f.ux:-f.ux,nya=f.uy,th=Math.atan2(nxa,-nya)*180/Math.PI;  /* CSS angle pointing toward the lifted corner */
    const lift=Math.min(1,f.len/(Wd*1.1));
    cast.style.background=`linear-gradient(${th}deg, rgba(0,0,0,0) 50%, rgba(25,10,4,${(.42*lift+.1).toFixed(3)}) 50%, rgba(25,10,4,0) calc(50% + ${Math.round(24+110*lift)}px))`;
    positionBand(cast,f,m,Wd,H);
    curl.style.background=`linear-gradient(${th}deg, rgba(0,0,0,0) calc(50% - ${Math.round(30+50*lift)}px), rgba(90,55,20,.10) calc(50% - 10px), rgba(255,250,236,.55) calc(50% - 2px), rgba(0,0,0,0) 50%)`;
    positionBand(curl,f,m,Wd,H);curl.style.clipPath=curl.style.webkitClipPath=f.keep.length>2?poly(f.keep):'polygon(0 0,0 0,0 0)';
    bsh.style.background=`linear-gradient(${th+180}deg, rgba(0,0,0,0) 50%, rgba(60,30,10,${(.32*lift+.08).toFixed(3)}) 50%, rgba(255,248,232,.28) calc(50% + 10px), rgba(0,0,0,0) calc(50% + ${Math.round(60+120*lift)}px))`;
    positionBand(bsh,f,m,Wd,H);bsh.style.clipPath=bsh.style.webkitClipPath=f.flapOut.length>2?poly(f.flapOut):'polygon(0 0,0 0,0 0)';
    return f;
  }
  return{draw,dir,frontI,backI,underI,setCorner:y=>{C=[Wd,y]},C:()=>C,Wd,H,spineAtLeft,m};
}
function positionBand(el,f,m,Wd,H){/* a large square centred on the fold midpoint so its gradient line sits on the fold */
  const S=Math.ceil(Math.hypot(Wd,H)*2);el.style.width=el.style.height=S+'px';el.style.left=(m(f.mx)-S/2)+'px';el.style.top=(f.my-S/2)+'px'}
function endTurn(ctl,completed){
  const tl=stage.querySelector('.mk-turn');tl.hidden=true;tl.innerHTML='';anim=null;
  if(completed){pos+= spread?2*ctl.dir:ctl.dir}
  drawStatic();
}
/* animate the corner along a curved path */
function play(ctl,fromP,toP,ms,done){
  const t0=performance.now(),C=ctl.C(),H=ctl.H;
  const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  function step(now){const t=Math.min(1,(now-t0)/ms),e=ease(t);
    const x=fromP[0]+(toP[0]-fromP[0])*e,y=fromP[1]+(toP[1]-fromP[1])*e-Math.sin(Math.PI*e)*H*.14*(C[1]>H/2?1:-1);
    ctl.draw([x,y]);if(t<1)anim.raf=requestAnimationFrame(step);else done()}
  anim={raf:requestAnimationFrame(step)};
}
function turn(dir){const ctl=startTurn(dir);if(!ctl)return;anim={};const H=ctl.H,Wd=ctl.Wd;
  if(spread||dir>0){ctl.draw([Wd-1,H-1]);play(ctl,[Wd-1,H-1],[-Wd+1,H-1],spread?1150:950,()=>endTurn(ctl,true))}
  else{/* single page, going back: the sheet comes back from the far side */
    ctl.draw([-Wd+1,H-1]);play(ctl,[-Wd+1,H-1],[Wd-1,H-1],950,()=>endTurn(ctl,true))}}
function jump(to){if(anim)return;to=Math.max(0,Math.min(spread?pages.length:pages.length-1,to));if(spread&&to%2)to+=1;if(spread)to=Math.min(to,pages.length);pos=to;drawStatic()}

/* ---------- drag a corner ---------- */
function wireDrag(){
  let ctl=null,last=null,vx=0,lt=0;
  const toTurn=(e,c)=>{const r=stage.querySelector('.mk-turn').getBoundingClientRect();let x=e.clientX-r.left,y=e.clientY-r.top;x=c.spineAtLeft?x:PW-x;return[x,y]};
  stage.addEventListener('pointerdown',e=>{if(anim||e.target.closest('button,a'))return;
    const r=stage.querySelector('.mk-bookbox').getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
    const rtl=RTL();let dir;
    if(spread){const onLeft=x<PW;const unreadLeft=rtl;dir=(onLeft===unreadLeft)?1:-1;
      const inner=onLeft?x:2*PW-x; if(inner>PW*.45&&false)return;}
    else{dir=(x<PW/2)===rtl?1:-1;if(!rtl&&x>PW/2)dir=1;if(!rtl&&x<PW/2)dir=-1}
    ctl=startTurn(dir,{cy:y<PH/2?0:PH});if(!ctl)return;anim={drag:true};
    if(!spread&&dir<0){/* pulling the previous page back in */ctl._back=true}
    stage.setPointerCapture(e.pointerId);
    const p=toTurn(e,ctl);last=p;lt=performance.now();
    ctl._start=ctl._back?[-PW+1,ctl.C()[1]]:[PW-1,ctl.C()[1]];ctl._grab=p;ctl.draw(ctl._start);ctl._cur=ctl._start;e.preventDefault()});
  stage.addEventListener('pointermove',e=>{if(!ctl)return;const p=toTurn(e,ctl);const now=performance.now();vx=(p[0]-last[0])/Math.max(1,now-lt);last=p;lt=now;
    const P=[ctl._start[0]+(p[0]-ctl._grab[0])*(ctl._back?1:1),ctl._start[1]+(p[1]-ctl._grab[1])];ctl._cur=P;ctl.draw(P)});
  const up=e=>{if(!ctl)return;const c=ctl;ctl=null;const moved=Math.abs(c._cur[0]-c._start[0]);
    let complete;if(moved<8){complete=true}else complete=c._back?(c._cur[0]>-PW*0.1||vx>.4):(c._cur[0]<PW*0.45||vx<-.4);
    const target=complete?(c._back?[PW-1,c.C()[1]]:[-PW+1,c.C()[1]]):c._start;
    play(c,c._cur,target,moved<8?(spread?1150:950):Math.max(260,Math.abs(target[0]-c._cur[0])/PW*520),()=>endTurn(c,complete))};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
}

/* ---------- build / wire ---------- */
function build(){root=$('[data-menu-book]');if(!root)return;stage=root.querySelector('.mk-stage');
  const rows=size();buildPages(rows);pos=Math.min(pos,spread?pages.length:pages.length-1);if(spread&&pos%2)pos++;
  stage.innerHTML=`<div class="mk-bookbox"><div class="mk-static"></div><div class="mk-turn" hidden></div></div>`;drawStatic()}
function setView(v){const sec=root.closest('.menu');sec.classList.toggle('view-grid',v==='grid');sec.classList.toggle('view-book',v!=='grid');
  sec.querySelectorAll('[data-mview]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mview===v?'true':'false'));try{localStorage.setItem('baron-mview2',v)}catch(e){}
  if(v!=='grid')setTimeout(build,30)}
function labels(){const sec=root&&root.closest('.menu');if(!sec)return;sec.querySelector('[data-mview=book] span').textContent=w('book');sec.querySelector('[data-mview=grid] span').textContent=w('grid');
  root.querySelector('.mk-prev').setAttribute('aria-label',w('prev'));root.querySelector('.mk-next').setAttribute('aria-label',w('next'))}
function init(){root=$('[data-menu-book]');if(!root)return;stage=root.querySelector('.mk-stage');
  root.querySelector('.mk-prev').onclick=()=>turn(-1);root.querySelector('.mk-next').onclick=()=>turn(1);
  root.addEventListener('click',e=>{const g=e.target.closest('[data-mk-go]');if(g)jump(+g.dataset.mkGo)});
  root.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const rtl=RTL();turn((e.key==='ArrowLeft')===rtl?1:-1)});
  root.closest('.menu').querySelectorAll('[data-mview]').forEach(b=>b.onclick=()=>setView(b.dataset.mview));
  document.addEventListener('click',e=>{const mc=e.target.closest('.menu-cats .mc[data-k],[data-mb-k]');if(!mc)return;const key=mc.dataset.k||mc.dataset.mbK;if(catStart[key]!=null)pos=spread?catStart[key]+(catStart[key]%2):catStart[key]},true);
  wireDrag();let v='grid';try{v=localStorage.getItem('baron-mview2')||'grid'}catch(e){}setView(v);build();labels()}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(root&&!anim)build()},250)});
document.addEventListener('baron:lang',()=>setTimeout(()=>{if(root){build();labels()}},0));
document.addEventListener('baron:page',e=>{if(e.detail==='menu'&&root)setTimeout(build,60)});
if(document.readyState!=='loading')init();else addEventListener('DOMContentLoaded',init);
})();
