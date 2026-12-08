/* قصر البارون — motion engine
   smooth inertial scroll · pinned scroll scenes · velocity marquees · scroll words
   horizontal walk-through · parallax · reveals · header/back-to-top · tilt · cursor label */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const tr=k=>{const T=window.BARON_T||{},l=document.documentElement.lang||'ar';return (T[l]&&T[l][k])||(T.ar&&T.ar[k])||k};
const active=()=>q('.page.active');

/* ---------- 1. smooth inertial scroll (desktop wheel) ---------- */
let sTarget=scrollY,sCur=scrollY,sRaf=0,sMine=0;
const maxY=()=>document.documentElement.scrollHeight-innerHeight;
function sLoop(){sCur+=(sTarget-sCur)*.095;if(Math.abs(sTarget-sCur)<.4)sCur=sTarget;sMine=1;scrollTo(0,sCur);
  sRaf=sCur!==sTarget?requestAnimationFrame(sLoop):0}
function nativeTarget(el){for(let n=el;n&&n!==document.body;n=n.parentElement){if(n.matches&&n.matches('dialog,.msheet,.lightbox,.menu-cats,.g-strip,select,textarea'))return true;
  const cs=getComputedStyle(n);if(/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+2)return true}return false}
/* ---------- words for scroll-lit text ---------- */
function splitWords(el){const txt=el.textContent.trim();if(el.dataset.done===txt)return;el.textContent='';
  txt.split(/\s+/).forEach((w,i,a)=>{const s=document.createElement('span');s.className='w';s.textContent=w;el.appendChild(s);if(i<a.length-1)el.appendChild(document.createTextNode(' '))});
  el.dataset.done=el.textContent.trim()}
const words=()=>qa('[data-words]').forEach(splitWords);

/* ---------- 2. horizontal walk-through sizing ---------- */
function sizeHz(){qa('.page.active .hz').forEach(h=>{const t=q('.hz-track',h);if(!t)return;
  if(reduce){h.style.height='';return}
  const dist=Math.max(0,t.scrollWidth-innerWidth);h.dataset.dist=dist;h.style.height=(dist+innerHeight*1.15)+'px'})}

/* ---------- 3. number tickers ---------- */
function tick(el){if(el.dataset.ticked)return;el.dataset.ticked=1;const to=+el.dataset.tick,t0=performance.now(),d=reduce?0:1600;
  (function f(n){const k=d?clamp((n-t0)/d):1,e=1-Math.pow(1-k,4);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f)})(t0)}

/* ---------- 4. velocity marquees ---------- */
const velo=[];function initVelo(){qa('[data-velo]').forEach(el=>{if(el.dataset.vInit)return;el.dataset.vInit=1;el.innerHTML+=el.innerHTML;velo.push({el,dir:+el.dataset.velo||1,x:0})})}

/* ---------- the per-frame scroll driver ---------- */
let lastY=scrollY,vel=0,ticking=0;
const head=q('.header'),totop=q('.totop');
function frame(){ticking=0;const y=scrollY,vh=innerHeight,pg=active();if(!pg)return;
  const dy=y-lastY;vel+=(dy-vel)*.2;
  // pinned scenes
  qa('[data-pin]',pg).forEach(s=>{const r=s.getBoundingClientRect(),len=s.offsetHeight-vh;if(r.bottom<-50||r.top>vh+50)return;
    const p=reduce?1:clamp(-r.top/Math.max(1,len));const isR=s.classList.contains('rl');
    const a=isR?clamp(p/.6):clamp(p/.5),b=isR?clamp((p-.3)/.4):clamp((p-.42)/.3),c=isR?clamp((p-.7)/.3):clamp((p-.72)/.18);
    s.style.setProperty('--p',p.toFixed(4));s.style.setProperty('--a',a.toFixed(4));s.style.setProperty('--b',b.toFixed(4));s.style.setProperty('--c',c.toFixed(4));
    s.classList.toggle('cta-on',isR||c>.5);
    const ws=qa('[data-words] .w',s);if(ws.length&&!isR){const n=ws.length;ws.forEach((w,i)=>w.style.setProperty('--w',clamp(b*(n+1.5)-i).toFixed(3)))}
    if(isR&&b>.05)qa('[data-tick]',s).forEach(tick)});
  // horizontal walk-through
  qa('.hz',pg).forEach(h=>{const r=h.getBoundingClientRect(),dist=+h.dataset.dist||0,len=h.offsetHeight-vh;if(r.bottom<0||r.top>vh)return;
    const p=clamp(-r.top/Math.max(1,len)),rtl=document.documentElement.dir==='rtl',x=p*dist*(rtl?1:-1);
    const t=q('.hz-track',h);t.style.transform=`translate3d(${x}px,0,0)`;h.style.setProperty('--p',p.toFixed(4));
    qa('.hz-p',h).forEach(f=>{const fr=f.getBoundingClientRect(),c=(fr.left+fr.width/2-innerWidth/2)/innerWidth;f.style.setProperty('--px',(c*-60).toFixed(1)+'px')})});
  // parallax images
  qa('[data-par]',pg).forEach(el=>{const r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;const c=(r.top+r.height/2-vh/2)/vh;el.style.transform=`translate3d(0,${(c*-(+el.dataset.par||40)).toFixed(1)}px,0) scale(1.14)`});
  // header + back to top
  if(head&&!document.body.classList.contains('on-home')){if(y>innerHeight*.6&&dy>4)head.classList.add('hide');else if(dy<-4||y<120)head.classList.remove('hide')}
  if(totop){const m=document.documentElement.scrollHeight-vh;totop.classList.toggle('on',y>Math.min(vh*2.5,(m)*.6)&&y>vh*.9);totop.style.setProperty('--sp',m>0?(y/m).toFixed(4):0)}
  lastY=y;
}
function loop(){
  if(!velo.length)return;const v=Math.abs(vel);velo.forEach(o=>{if(!o.el.offsetParent)return;const half=o.el.scrollWidth/2;o.x-=o.dir*(.5+Math.min(v,80)*.35);if(o.x<-half)o.x+=half;if(o.x>0)o.x-=half;o.el.style.transform=`translate3d(${o.x.toFixed(1)}px,0,0)`});
  vel*=.92;requestAnimationFrame(loop)}
const req=()=>{if(!ticking){ticking=1;requestAnimationFrame(frame)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{sizeHz();req()});

if(totop)totop.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

/* ---------- 5. reveals: wipe, grow, blur-up, parallax tagging ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
function tag(){
  qa('.su-media,.ven-card,.ab-img,.ev-card,.jimg,#gaGrid .tile,.pk-card,.faq-it').forEach(el=>{if(!el.classList.contains('wipe')&&!reduce){el.classList.add('wipe');io.observe(el)}});
  qa('.xsec .sec-head h2,.stk-head h2,.orb-head h2,.hz-head h2,#hotel .sec-head h2,#restaurant .sec-head h2').forEach(el=>{if(!el.classList.contains('grow')&&!reduce){el.classList.add('grow');io.observe(el)}});
  qa('.ab-img img,.jimg img').forEach(img=>{if(!img.dataset.par&&!reduce)img.dataset.par=img.closest('.ab-img')?60:26});
  qa('.su-card,.pk-card,.ven-card,.pol-card').forEach(c=>c.classList.add('shine'));
  qa('.ga-grid img,.su-media img,.xsec img,.hz-p img,.bento img').forEach(img=>{if(img.dataset.lz)return;img.dataset.lz=1;if(img.complete&&img.naturalWidth)return;img.classList.add('lz');img.addEventListener('load',()=>img.classList.add('ok'),{once:true});img.addEventListener('error',()=>img.classList.add('ok'),{once:true});setTimeout(()=>img.classList.add('ok'),4000)});
  qa('.page.active .reveal:not(.in),.page.active .grow:not(.in),.page.active .wipe:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*.95&&r.bottom>0)el.classList.add('in')});
}
new MutationObserver(ms=>{if(!ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1)))return;clearTimeout(tag.t);tag.t=setTimeout(tag,120)}).observe(q('#app')||document.body,{childList:true,subtree:true});

/* ---------- 6. 3D tilt on cards ---------- */
if(fine&&!reduce)document.addEventListener('pointermove',e=>{const c=e.target.closest('.su-card,.pk-card,.ev-card,.ven-card');
  if(tilt.el&&tilt.el!==c){tilt.el.style.transform='';tilt.el=null}if(!c)return;tilt.el=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(1000px) rotateX(${(-y*6).toFixed(2)}deg) rotateY(${(x*7).toFixed(2)}deg) translateY(-6px)`},{passive:true});
const tilt={el:null};

/* ---------- 7. cursor label over imagery ---------- */
const cur=q('.cursor');if(cur&&fine){document.addEventListener('pointerover',e=>{const v=e.target.closest('.tile,.su-media,.hz-p,.ev-card,.bt,.ga-grid .tile');cur.classList.toggle('view',!!v);if(v)cur.dataset.label=tr('cView')})}

/* ---------- cover slideshows ---------- */
qa('[data-slides]').forEach(box=>{const cover=box.closest('.section-cover'),figs=qa('.cv-s',box),ui=q('.cv-ui',cover);if(!ui||figs.length<2)return;
  const bars=qa('.cv-bar',ui),num=q('.cv-num b',ui),cap=q('.cv-cap',ui),DUR=cover.classList.contains('restaurant-cover')?5600:8000;let i=0,timer=0,vis=true;
  cover.style.setProperty('--cv-dur',DUR+'ms');
  const load=f=>{const im=q('img',f);if(im&&im.dataset.src){im.addEventListener('load',()=>f.classList.add('ld'),{once:true});if(im.dataset.srcset){im.srcset=im.dataset.srcset;im.removeAttribute('data-srcset')}im.src=im.dataset.src;im.removeAttribute('data-src')}};
  const restart=el=>{el.style.animation='none';void el.offsetWidth;el.style.animation=''};
  function show(n){n=(n+figs.length)%figs.length;if(n===i)return;const prev=figs[i];prev.classList.remove('on');prev.classList.add('out');setTimeout(()=>prev.classList.remove('out'),1900);
    i=n;const f=figs[i];load(f);restart(q('img',f));f.classList.add('on');load(figs[(i+1)%figs.length]);
    bars.forEach((b,k)=>{b.classList.toggle('done',k<i);b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i)});const ib=bars[i]&&q('i',bars[i]);if(ib)restart(ib);
    if(num)num.textContent=String(i+1).padStart(2,'0');
    if(cap){cap.classList.add('swap');setTimeout(()=>{cap.dataset.i18n=f.dataset.cap;cap.textContent=tr(f.dataset.cap);cap.classList.remove('swap')},300)}
    plan()}
  function playing(){return vis&&!document.hidden&&!reduce&&cover.closest('.page.active')&&!document.body.classList.contains('gate-hold')}
  function plan(){if(cover.closest('.page.active')){load(figs[i]);load(figs[(i+1)%figs.length])}clearTimeout(timer);cover.classList.toggle('cv-paused',!playing());if(playing())timer=setTimeout(()=>show(i+1),DUR)}
  q('.cv-next',ui)&&q('.cv-next',ui).addEventListener('click',()=>show(i+1));
  q('.cv-prev',ui)&&q('.cv-prev',ui).addEventListener('click',()=>show(i-1));
  bars.forEach((b,k)=>b.addEventListener('click',()=>show(k)));
  let sx=null;cover.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
  cover.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50){const rtl=document.documentElement.dir==='rtl';show(i+((dx<0)!==rtl?1:-1))}},{passive:true});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;plan()}).observe(cover);
  const pid=cover.closest('.page')&&cover.closest('.page').id;if(pid)document.addEventListener('pointerover',e=>{if(e.target.closest&&e.target.closest(`[data-page="${pid}"]`))load(figs[0])},{passive:true});
  document.addEventListener('touchstart',e=>{if(pid&&e.target.closest&&e.target.closest(`[data-page="${pid}"]`))load(figs[0])},{passive:true});
  document.addEventListener('visibilitychange',plan);document.addEventListener('baron:page',()=>setTimeout(plan,50));
  new MutationObserver(plan).observe(document.body,{attributes:true,attributeFilter:['class']});
  if(cap)cap.textContent=tr(figs[0].dataset.cap);plan();
  addEventListener('load',()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>load(figs[0])),4000))});

/* ---------- palace ornaments under titles + in-view reveals for motifs ---------- */
const ORN='<svg viewBox="0 0 240 22" aria-hidden="true"><path class="ln" pathLength="100" d="M108 11H6"/><path class="ln" pathLength="100" d="M132 11H234"/><rect class="dm" x="114" y="5" width="12" height="12"/><circle class="dt" cx="3" cy="11" r="2"/><circle class="dt" cx="237" cy="11" r="2"/><circle class="dt" cx="120" cy="11" r="2"/></svg>';
function ornaments(){qa('.sec-head h2,.stk-head h2,.orb-head h2,.g-head h2,.menu-head h2,.loc-info h2,.ab-txt h2').forEach(h2=>{if(h2.nextElementSibling&&h2.nextElementSibling.classList.contains('orn'))return;
  const s=document.createElement('span');s.className='orn';s.setAttribute('aria-hidden','true');s.innerHTML=ORN;h2.after(s);io.observe(s)});
  qa('.arcade,.ft-sign').forEach(el=>io.observe(el))}
ornaments();

/* ---------- boot / page + language changes ---------- */
function refresh(){words();initVelo();sizeHz();tag();lastY=scrollY;req()}
document.addEventListener('baron:page',()=>{if(head)head.classList.remove('hide');setTimeout(refresh,30);setTimeout(()=>{sizeHz();req()},600)});
document.addEventListener('baron:lang',()=>setTimeout(()=>{qa('[data-words]').forEach(el=>delete el.dataset.done);refresh()},0));
addEventListener('load',()=>{sizeHz();req()});
refresh();
})();
