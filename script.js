const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
$('#yr').textContent=new Date().getFullYear();
// image loading states
$$('.ph img').forEach(i=>{const done=()=>i.parentElement.classList.add('ok');const fail=()=>i.parentElement.classList.add('fail');i.complete?(i.naturalWidth?done():fail()):(i.addEventListener('load',done),i.addEventListener('error',fail))});
// nav indicator
const ind=$('#ind'),links=$$('#links a');
const moveInd=a=>{if(!a)return;ind.style.width=a.offsetWidth+'px';ind.style.transform=`translateX(${a.offsetLeft}px)`};
moveInd(links[0]);links[0].classList.add('act');
const secs=links.map(a=>$(a.getAttribute('href')));
addEventListener('scroll',()=>{let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)k=i});links.forEach((a,i)=>a.classList.toggle('act',i===k));moveInd(links[k])},{passive:true});
addEventListener('resize',()=>moveInd($('#links a.act')));
// mobile menu (Motion if available)
const menu=$('#menu'),burger=$('#burger');let open=false,animate=null;
import('https://cdn.jsdelivr.net/npm/motion@11.11.13/+esm').then(m=>animate=m.animate).catch(()=>{});
const setMenu=o=>{open=o;burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');document.body.style.overflow=o?'hidden':'';
 if(o){menu.hidden=false;requestAnimationFrame(()=>{animate&&!reduce?animate(menu,{clipPath:['inset(0 0 100% 0)','inset(0 0 0% 0)']},{duration:.6,ease:[.7,0,.2,1]}):menu.style.clipPath='inset(0)';
  if(animate&&!reduce)animate('#menu a',{opacity:[0,1],y:[40,0]},{delay:(i)=>.25+i*.06,duration:.5})})}
 else{const end=()=>{menu.hidden=true};animate&&!reduce?animate(menu,{clipPath:'inset(0 0 100% 0)'},{duration:.45,ease:[.7,0,.2,1]}).finished.then(end):(menu.style.clipPath='inset(0 0 100% 0)',end())}};
burger.onclick=()=>setMenu(!open);$$('#menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&open)setMenu(false)});
// smooth scroll + gsap
const hasG=window.gsap&&window.ScrollTrigger;let lenis=null;
if(hasG&&!reduce){gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}}
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const t=$(a.getAttribute('href'));if(t){e.preventDefault();lenis?lenis.scrollTo(t,{offset:0}):t.scrollIntoView({behavior:reduce?'auto':'smooth'})}}));
// loader
const loader=$('#loader');
const endLoad=()=>{loader.remove();if(!hasG||reduce)return;
 const tl=gsap.timeline({defaults:{ease:'expo.out'}});
 tl.from('.hl .w',{yPercent:115,rotate:3,duration:1.3,stagger:.12})
   .from('.hero-img',{clipPath:'inset(100% 0 0 0)',duration:1.4,ease:'expo.inOut'},.1)
   .from('.hero-img img',{scale:1.4,duration:1.8},.1)
   .from('.tl,.hero-foot,.scroll',{opacity:0,y:20,duration:.9,stagger:.1},.8)};
if(hasG&&!reduce){const c=$('#count'),o={v:0};
 gsap.to(o,{v:100,duration:1.3,ease:'power2.inOut',onUpdate:()=>c.textContent=Math.round(o.v),onComplete:()=>gsap.to(loader,{yPercent:-100,duration:.8,ease:'expo.inOut',onComplete:endLoad})})}
else loader.remove();
// scroll storytelling
if(hasG&&!reduce){
 $$('[data-clip]:not(.hero-img)').forEach(el=>{gsap.from(el,{clipPath:'inset(0 0 100% 0)',duration:1.3,ease:'expo.inOut',scrollTrigger:{trigger:el,start:'top 85%'}})});
 $$('[data-parallax]').forEach(img=>{gsap.fromTo(img,{yPercent:-8,scale:1.18},{yPercent:8,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});
 $$('[data-split]').forEach(el=>{const words=el.textContent.trim().split(' ');el.innerHTML=words.map(w=>`<span style="display:inline-block;overflow:hidden;vertical-align:top"><span class="sw" style="display:inline-block">${w}&nbsp;</span></span>`).join('');
  gsap.from($$('.sw',el),{yPercent:110,duration:1,ease:'expo.out',stagger:.025,scrollTrigger:{trigger:el,start:'top 82%'}})});
 gsap.from('.r',{opacity:0,y:50,duration:.9,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.rows',start:'top 80%'}});
 gsap.from('.mission li',{opacity:0,x:-30,stagger:.12,duration:.8,scrollTrigger:{trigger:'.mission',start:'top 85%'}});
 gsap.from('.pl li',{opacity:0,y:30,stagger:.1,duration:.8,scrollTrigger:{trigger:'.pl',start:'top 85%'}});
 gsap.to('.bignum',{yPercent:30,ease:'none',scrollTrigger:{trigger:'.about',scrub:true}});
 gsap.from('.fname',{scale:.7,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.founder',start:'top 70%'}});
 // magnetic buttons
 if(fine)$$('.mag').forEach(b=>{const xt=gsap.quickTo(b,'x',{duration:.5,ease:'power3'}),yt=gsap.quickTo(b,'y',{duration:.5,ease:'power3'});
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();xt((e.clientX-r.left-r.width/2)*.3);yt((e.clientY-r.top-r.height/2)*.3)});
  b.addEventListener('mouseleave',()=>{xt(0);yt(0)})});
}
// cursor
if(fine&&!reduce){const c=$('#cursor');addEventListener('mousemove',e=>{c.classList.add('on');c.style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
 $$('a,button,.r,.pl li').forEach(el=>{el.addEventListener('mouseenter',()=>c.classList.add('big'));el.addEventListener('mouseleave',()=>c.classList.remove('big'))})}
