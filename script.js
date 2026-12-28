const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05,rootMargin:'0px 0px -5% 0px'}):{observe:el=>el.classList.add('in'),unobserve:()=>{}};
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// counters
const cio=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{
 if(!e.isIntersecting)return; cio.unobserve(e.target);
 const end=+e.target.dataset.count,suffix=e.target.dataset.suffix||'',t0=performance.now();
 const tick=t=>{const p=Math.min((t-t0)/1600,1),ease=1-Math.pow(1-p,3);e.target.textContent=Math.round(end*ease)+suffix;if(p<1)requestAnimationFrame(tick)};
 requestAnimationFrame(tick);
}),{threshold:.3}):{observe:el=>{el.textContent=el.dataset.count+(el.dataset.suffix||'')},unobserve:()=>{}};
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// filters
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
 const f=btn.dataset.filter;
 document.querySelectorAll('.work-card').forEach(c=>{const show=f==='all'||c.dataset.cat===f;c.classList.toggle('hide',!show);if(show)c.classList.add('in')});
}));
// mobile nav
const burger=document.querySelector('.burger'),links=document.querySelector('.navlinks');
if(burger)burger.addEventListener('click',()=>links.classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
// subtle parallax on portrait
const port=document.querySelector('.portrait');
if(port&&matchMedia('(pointer:fine)').matches){
 addEventListener('scroll',()=>{const y=scrollY;if(y<900)port.style.transform=`translateY(${y*.06}px)`},{passive:true});
}
// nav: click-to-activate + scrollspy (only same-page # links; resume.html links untouched)
const navAnchors=[...document.querySelectorAll('.navlinks a[href^="#"]')];
if(navAnchors.length){
  const setActive=a=>navAnchors.forEach(x=>{
    const on=x===a;
    x.classList.toggle('active',on);
    if(on)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current');
  });
  let spyLockUntil=0;
  navAnchors.forEach(a=>a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'));
    if(!target)return;
    e.preventDefault();
    setActive(a);
    spyLockUntil=Date.now()+900; // don't let scrollspy fight the click during smooth scroll
    target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    history.replaceState(null,'',a.getAttribute('href'));
  }));
  // map section -> nav link; sections without a nav item keep the nearest preceding nav section active
  const linkFor=id=>navAnchors.find(a=>a.getAttribute('href')==='#'+id);
  const spyMap={top:'top',works:'top',about:'about',services:'about',contact:'contact'};
  const spy=('IntersectionObserver' in window)?new IntersectionObserver(es=>{
    if(Date.now()<spyLockUntil)return;
    es.forEach(en=>{
      if(!en.isIntersecting)return;
      const link=linkFor(spyMap[en.target.id]||en.target.id);
      if(link)setActive(link);
    });
  },{rootMargin:'-40% 0px -55% 0px',threshold:0}):{observe:()=>{}};
  Object.keys(spyMap).forEach(id=>{const el=document.getElementById(id);if(el)spy.observe(el)});
  // honour a #hash on load
  const initial=linkFor(location.hash.slice(1));
  if(initial)setActive(initial);
}
