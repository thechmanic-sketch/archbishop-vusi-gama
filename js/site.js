// Header, footer and shared helpers for the three designs.
const D=+document.body.dataset.d||+new URLSearchParams(location.search).get('d')||1;
document.body.classList.add('t'+D);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pg=p=>`page.html?d=${D}&p=${p}`,home=`d${D}.html`,tel=n=>'tel:+27'+n.replace(/\s/g,'').slice(1);
const album=t=>ALBUMS.find(a=>a.t==t),cover=a=>`img/covers/${a.c}.jpg`,pic=n=>`img/p/${n}.jpg`;
const shot=(x,c)=>`img/store/${x[0]}${x[4]?'-'+(c||x[4].split(',')[0]).toLowerCase():''}.jpg`;
const goods=x=>`<img src="${shot(x)}" alt="${x[1]}" width="800" height="800" loading="lazy"><h3>${x[1]}</h3><p>R${x[2]}</p>`;
const ext='target="_blank" rel="noopener"';
{const here=new URLSearchParams(location.search).get('p')||'';
 const li=([p,n])=>`<a href="${pg(p)}"${p==here?' aria-current="page"':''}>${n}</a>`;
 $('header').innerHTML=`<a class="skip" href="#main">Skip to content</a><a class="mark" href="${home}"><span>Archbishop</span> <span>Vusi Gama</span></a><p class="demo">This is a <span>demo website</span></p><nav id="nav" aria-label="Main menu">${C.menu.map(li).join('')}<span class="only-s">${C.more.map(li).join('')}<a href="connect/crm.html">Church Connect</a></span></nav><div class="cta"><a class="btn small connect" href="connect/crm.html">Church Connect</a><a class="btn small" href="${pg('book')}">Book Archbishop</a></div><button class="burger" aria-expanded="false" aria-controls="nav">Menu</button>`;
 const b=$('.burger');b.onclick=()=>{const o=document.body.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'Close':'Menu'};
 addEventListener('keydown',e=>{if(e.key=='Escape'&&document.body.classList.contains('open')){b.click();b.focus()}});
 $('footer').innerHTML=`<div class="foot"><div><img src="img/logo${D}.webp" alt="${C.name} logo" width="220" loading="lazy"></div><div><h2>Visit</h2>${[...C.menu,...C.more].map(li).join('')}</div><div><h2>The church office</h2><p>${C.church}<br>${C.address}</p><a href="${tel(C.phone)}">${C.phone}</a><a href="mailto:${C.mail}">${C.mail}</a><a href="connect/crm.html">Member sign in, Church Connect</a></div><div><h2>Follow</h2>${C.social.map(s=>`<a href="${s[1]}" ${ext}>${s[0]}</a>`).join('')}</div></div><p class="fine">© 2027 ${C.name}</p><div class="by"><span>Website by</span><img src="img/stoneface.png" alt="Stoneface Communications" width="614" height="116"><img src="img/techmanic.png" alt="Techmanic" width="900" height="154"></div>`}
if($('.shelf'))$('.shelf').innerHTML=C.store.slice(0,4).map(x=>`<a class="item" href="${pg('store')}">${goods(x)}</a>`).join('');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.ticker.lagSmoothing(0)} // keep the intro on real time on slow computers
addEventListener('load',()=>window.ScrollTrigger&&ScrollTrigger.refresh());
// The hero photo: he drifts closer and leans a little, then leans further as the page scrolls.
function hero(){if(calm||!window.gsap)return;gsap.to('.him',{scale:1.16,rotation:3.5,xPercent:-5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}})}
function enter(){const i=$('.him img');
 gsap.fromTo(i,{scale:1.42,rotation:-5,autoAlpha:0},{scale:1.1,rotation:0,autoAlpha:1,duration:2.6,ease:'power3.out',onComplete(){gsap.to(i,{scale:1.17,rotation:1.6,duration:11,ease:'sine.inOut',yoyo:true,repeat:-1})}});}

// Loading screen. Progress waits at 85% until the hero photo, the logo and the letters are really here (6 seconds at most).
// draw(0 to 1) paints it, leave() returns the closing animation, start() begins the page behind it.
function load(draw,leave,start){const L=$('.load');
 if(calm||!window.gsap){L.remove();return}
 if(/page\.html|connect\//.test(document.referrer)){L.remove();return start()} // coming back from an inner page
 let left=3,v=0,t=performance.now();const t0=t;
 [...$$('.him img,.say h1 img').map(i=>i.decode()),document.fonts.ready].forEach(p=>p.catch(()=>{}).then(()=>left--));
 Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,900))]).then(()=>L.classList.add('on'));
 const tick=()=>{const n=performance.now();v=Math.min(v+(n-t)/2400,left<1||n-t0>6000?1:.85);t=n;draw(v);
  if(v==1){gsap.ticker.remove(tick);start();leave().then(()=>L.remove())}};
 gsap.ticker.add(tick)}
