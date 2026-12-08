{
/* ====== EDIT YOUR PROJECTS HERE ======
   image: put a file path like "images/tedx.jpg" to replace the placeholder art */
const PROJECTS = [
  {title:"Samudra Heights", short:"3D property viewer", cat:"Frontend · Three.js", big:"Samudra Heights", year:"2026", role:"Designer & developer", tools:"React, TypeScript, Three.js, React Three Fiber, GSAP", a:"#1f5f6b", b:"#0d2a30", c:"#8ff0d8", shape:"interface",
   image:"img/tower-home.jpg",
   links:[{label:"Open the live 3D viewer", href:"samudra-heights/"}, {label:"Code on GitHub", href:"https://github.com/shannenanthony/samudra-heights"}],
   desc:"Samudra Heights is an interactive 3D property viewer for an invented residential tower. Buyers pick a floor, look inside, check prices and see the view from the balcony, by day or at sunset. I built it with AI-assisted coding.",
   highlights:[
     "GSAP lifts the floors above to reveal the one you choose, and moves the camera between views.",
     "The sky, sun, reflections and window lights blend smoothly from day to sunset.",
     "Shared and instanced 3D shapes keep it light, and phones skip the heaviest effects.",
     "The building, landscape, textures and sky are made in code. People and furniture are free CC0 models by Quaternius."
   ],
   gallery:[
     {src:"img/tower-home.jpg", label:"The tower, with homes and prices (sample data)", wide:true},
     {src:"img/tower-floor.jpg", label:"A floor opened up"},
     {src:"img/tower-balcony.jpg", label:"Sunset from a balcony"},
     {src:"img/tower-sunset.jpg", label:"The building at sunset"}
   ]},
  {title:"CIGEN", short:"Restaurant AI", cat:"Frontend · Next.js", big:"CIGEN", year:"2026", role:"Designer & developer", tools:"Next.js, React, TypeScript, Supabase, Gemini", a:"#e0612f", b:"#1c1713", c:"#f4a62a", shape:"interface",
   image:"img/cigen-home.jpg",
   desc:"CIGEN is a restaurant platform. An AI agent takes orders and bookings in Hindi, English and Hinglish, and the owner and kitchen see them live. I built it with AI-assisted coding.",
   highlights:[
     "Owner dashboard with live orders, reservations, a flip-book menu and staff management.",
     "Separate kitchen login and order screen, limited to orders by database rules.",
     "Prices always come from the database, so the AI can never make one up."
   ],
   gallery:[
     {src:"img/cigen-home.jpg", label:"Owner dashboard (sample data)", wide:true},
     {src:"img/cigen-orders.jpg", label:"Live order board"},
     {src:"img/cigen-kitchen.jpg", label:"Kitchen screen"},
     {src:"img/cigen-login.jpg", label:"Animated login page"}
   ]},
  {title:"ONA", short:"Roblox · Horror", cat:"Game design · Roblox", big:"ONA", year:"2026", role:"Game designer & builder", tools:"Roblox Studio, Luau, 3D modelling, rigging", a:"#3a0d04", b:"#0e0503", c:"#ff5a1f", shape:"sun",
   image:"img/ona-monsters.jpg", mood:true, logo:"ONA",
   desc:"ONA is a multiplayer horror/thriller game we're building in Roblox. Up to four friends are stuck on a main island surrounded by haunted islands, and one player takes the role of Rohan, the missing friend. I work on the game design and ideas, and I build it: the 3D models, the character and monster rigs, and the map layout.",
   gallery:[
     {src:"img/ona-map.jpg", label:"Map layout: the main island, the second island and the city across the bridge", wide:true},
     {src:"img/ona-friends.jpg", label:"The four playable friends, rigged"},
     {src:"img/ona-rohan.jpg", label:"Rohan, the missing friend"},
     {src:"img/ona-monsters.jpg", label:"The three monsters, rigged for animation"},
     {src:"img/ona-lighthouse.jpg", label:"Second island: the lighthouse"},
     {src:"img/ona-church.jpg", label:"Main island: the church village"},
     {src:"img/ona-military.jpg", label:"Main island: the military base"}
   ]},
  {title:"Interactive Portfolio", short:"Shannen Anthony", cat:"Frontend Development", big:"Interactive Portfolio", year:"2026", role:"Frontend Development", tools:"HTML, CSS, JavaScript", a:"#27194f", b:"#110d23", c:"#bd9eff", shape:"interface",
   desc:"This site is my frontend case study. Scrolling reveals a collage of project cards and folds it into a 3D stack. Each card opens a project page within the same site.",
   highlights:[
     "CSS perspective and transforms keep the collage and project stack responsive.",
     "JavaScript maps scroll position to each card’s staggered entrance and the stack transition.",
     "Project details support keyboard navigation, focus restoration, and reduced-motion settings."
   ]},
  {title:"TEDxSFIT Posters", short:"TEDxSFIT", cat:"Poster design", big:"Ideas worth spreading", year:"2024–now", role:"Social media manager (intern)", tools:"", a:"#141010", b:"#000", c:"#ff2b1a", shape:"x",
   desc:"Event posters and social posts for TEDxSFIT, designed as part of the committee since October 2024."},
  {title:"TEDxSFIT Films", short:"TEDxSFIT", cat:"Videography · Editing", big:"On stage, in frame", year:"2024–now", role:"Lead, videography & clip editing", tools:"", a:"#ff6a1a", b:"#c62a06", c:"#fff2e6", shape:"play",
   desc:"I lead the videography and clip-editing team: filming the event and cutting clips and reels for social media."},
  {title:"Go-Karting Race Films", short:"Go-kart team", cat:"Videography · Editing", big:"Full throttle", year:"", role:"Lead editor & videographer", tools:"", a:"#f4ece3", b:"#d9cbbd", c:"#120a06", t:"#120a06", shape:"flag",
   desc:"Lead editor and videographer for our college go-karting team at a national competition."},
  {title:"Go-Karting Instagram", short:"@team", cat:"Social media", big:"Race week, live", year:"", role:"Instagram manager", tools:"", a:"#ff8a2a", b:"#ffb23f", c:"#2a0d04", t:"#1a0a03", shape:"grid",
   desc:"Ran the team's Instagram through the competition: posts, reels and stories."},
  {title:"ISTE Campaigns", short:"ISTE", cat:"Marketing · Video", big:"Event campaigns", year:"", role:"Video editor & designer", tools:"", a:"#8a1c05", b:"#2a0803", c:"#ffb23f", shape:"bars",
   desc:"Edited videos and designed posts for ISTE's marketing campaigns during college events."}
];

const N = PROJECTS.length;
const $ = s => document.querySelector(s);
const scene=$('#scene'), scroller=$('#scroller'), detail=$('#detail');
const lerp=(a,b,t)=>a+(b-a)*t, cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let reduce=motionPreference.matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const art = p => `<div class="art" style="--a:${p.a};--b:${p.b};--c:${p.c};--t:${p.t||'#fff'}">
  ${p.image?`<img src="${esc(p.image)}" alt="" style="object-position:50% 0" class="${p.mood?'mood':''}">${p.mood?'<div class="tint"></div>':''}${p.logo?`<div class="art-logo">${esc(p.logo)}</div>`:''}`:`<div class="art-nav"><span>${esc(p.short)}</span><i></i></div>
  <div class="art-title">${esc(p.big)}</div><div class="shape sh-${p.shape}"></div>`}
  <div class="art-tag">${esc(p.cat)}</div></div>`;

scene.innerHTML = PROJECTS.map((p,i)=>`<div class="card" data-i="${i}" role="button" tabindex="0" aria-label="${esc(p.title)}">${art(p)}</div>`).join('') +
 `<div class="card me" id="me" role="button" tabindex="0" aria-label="Back to top"><div class="me-in" id="meIn">
   <span class="monogram" aria-hidden="true">SA</span></div></div>`;
const background = document.querySelectorAll('.top, #scroller, #contact');
const collageCards=[...scene.querySelectorAll('.card:not(.me)')], me=$('#me'), meIn=$('#meIn');
const work=$('#work'), runway=$('#runway'), shade=$('.runway-shade'), stage=$('.stage');
const flyUI=$('#flyUI'), flySides=$('#flySides'), glow=$('.glow');
const introMap=$('.intro-map');

/* Floor colours in project order. Mix in a small amount of the card accent. */
const FLOOR_PALETTE=['#1d4a50','#71301c','#631e10','#491e16','#793215','#604221','#73501c','#412521','#5a2a14'];
const floorTones=PROJECTS.map((p,i)=>`color-mix(in srgb, ${FLOOR_PALETTE[i]} 85%, ${i===0?'var(--or)':p.c})`);
const boundary=(a,b)=>`color-mix(in srgb, ${a}, ${b})`;
const grid=`<svg class="zone-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M6 0v100M94 0v100M0 10h100M0 90h100M6 18l14 9 8-16m-8 16-7 20 13 20-10 15L6 75m88-54L80 28l-9-13m9 13 14 15m0 29-16-9-8 16 10 10 14-6"/>
  <circle cx="20" cy="27" r=".32"/><circle cx="13" cy="47" r=".26"/><circle cx="26" cy="67" r=".32"/><circle cx="16" cy="82" r=".28"/>
  <circle cx="80" cy="28" r=".32"/><circle cx="71" cy="15" r=".24"/><circle cx="78" cy="63" r=".32"/><circle cx="70" cy="79" r=".28"/><circle cx="80" cy="89" r=".3"/>
</svg>`;
runway.innerHTML=PROJECTS.map((p,i)=>{
  const tone=floorTones[i];
  const near=boundary(floorTones[i-1]||'var(--bg)',tone);
  const next=boundary(tone,floorTones[i+1]||'var(--bg)');
  const shots=p.title==='ONA'?p.gallery.filter(g=>g.src).slice(0,3):[];
  return `<article class="zone" style="--index:${i};--floor-color:${tone};--floor-near:${near};--floor-next:${next}">
    <div class="zone-surface">${grid}</div>
    <div class="zone-heading"><p>${esc(p.cat)}</p><h2>${esc(p.title)}</h2></div>
    ${shots.map(g=>`<img class="zone-shot" src="${esc(g.src)}" alt="">`).join('')}
    <button class="zone-card" type="button" aria-label="${esc(p.title)}">${art(p)}</button>
  </article>`;
}).join('');
const zones=[...runway.children], cards=zones.map(zone=>zone.querySelector('.zone-card'));

/* Collage poses: horizontal and vertical viewport offsets, scale, roll, yaw, depth in card widths. */
const COL=[
  [-.268,-.259,.54,-8,12,.23],
  [-.317, .018,.46, 5,14,.14],
  [ .109,-.302,.41,-6,-8,-.48],
  [ .306,-.139,.40, 8,-13,-.05],
  [-.225, .270,.37,-9,10,-.24],
  [ .359, .174,.39, 5,-11,-.37],
  [ .139, .292,.36,-4,-7,.05],
  [-.060,-.330,.34, 6, 6,-.36],
  [-.045, .335,.33,-5, 5,-.42]
];

/* scroll timeline, in screen heights */
const REVEAL_START = .22;
const CARD_REVEAL = 1.55;
const CARD_STAGGER = .11;
const B_END = REVEAL_START + CARD_REVEAL + (N - 1) * CARD_STAGGER;
const HOLD = B_END + .46;
const C_END = HOLD + 1.65;
const STEP = 1.2;
const LAST = C_END + (N - 1) * STEP;
const TOTAL = LAST + 1.18;
let W,H,Wm,Hm,mobile,collageScale,vw,vh,floorWidth,floorCard,zoneDepth,needsRender;
function measure(){
  vw=scene.clientWidth; vh=scene.clientHeight; mobile=matchMedia('(max-width: 700px)').matches;
  W = mobile? vw*.84 : Math.min(vw*.5,660); H=W*.62;
  Wm = W*(mobile?.5:.4); Hm=Wm*1.28;
  collageScale=Math.min(mobile?.8:.96,vh*.59/W);
  scene.style.setProperty('--w',W+'px'); scene.style.setProperty('--h',H+'px');
  me.style.cssText=`--w:${Wm}px;--h:${Hm}px`;
  floorWidth=mobile?vw*.96:Math.min(vw*.67,980);
  floorCard=Math.min(floorWidth*.75,W*1.12);
  zoneDepth=mobile?Math.max(590,vh*1.23):cl(vh*1.42,740,1250);
  work.style.setProperty('--floor-width',floorWidth+'px');
  work.style.setProperty('--floor-card',floorCard+'px');
  work.style.setProperty('--zone-depth',zoneDepth+'px');
  scroller.style.height=reduce?'':(TOTAL+1)*vh+'px';
  needsRender=true;
}

const posOf=i=>reduce
  ? scrollY+zones[i].getBoundingClientRect().top-90
  : scroller.offsetTop+(C_END+i*STEP)*vh;
const S=(x,y,z,rx,ry,rz,s,o=1)=>({x,y,z,rx,ry,rz,s,o});
const mix=(A,B,t)=>{const o={};for(const k in A)o[k]=lerp(A[k],B[k],t);return o};
const apply=(el,s,zi)=>{el.style.transform=`translate3d(${s.x}px,${s.y}px,${s.z}px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${s.rz}deg) scale(${s.s})`;el.style.opacity=s.o;el.style.zIndex=zi};

function startState(i){const y0=-.1*vh;return S(0,y0,-30-i*6,0,0,(i%2?-2:2),.36,0)}
function colState(i){
  const [x,y,size,roll,yaw,depth]=COL[i];
  return S(x*vw*(mobile?.83:1),y*vh,depth*W*(mobile?.65:1),0,yaw,roll,size*collageScale);
}
/* Match the collage card's last pose to the real card on the rotating floor. */
function landingState(i,angle,tilt){
  const radians=angle*Math.PI/180, hinge=tilt*Math.PI/180;
  const halfHeight=floorCard*.62/2;
  const y=-i*zoneDepth+halfHeight*(1-Math.cos(hinge));
  const z=3-halfHeight*Math.sin(hinge);
  return S(floorWidth*.07,vh*.05+y*Math.cos(radians)-z*Math.sin(radians),
    y*Math.sin(radians)+z*Math.cos(radians),angle+tilt,0,0,floorCard/W,1);
}

function cardTilt(distance){
  const t=1-cl(Math.abs(distance)/.72);
  // Ease to a stop at both the upright and flat positions.
  return -90*t*t*t*(10+t*(-15+6*t));
}

let cur, previousFrame, closing=false;
let mxs=0, mys=0, tmx=0, tmy=0, active=0, morph=0, openIdx=-1;
addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse')return;
  tmx=cl(e.clientX/vw*2-1,-1,1);
  tmy=cl(e.clientY/vh*2-1,-1,1);
});
document.documentElement.addEventListener('pointerleave',()=>{tmx=tmy=0});
measure();
addEventListener('resize',measure);
motionPreference.addEventListener('change',event=>{
  reduce=event.matches;
  cur=undefined;
  applyMotionPreference();
  measure();
});

/* Move the floor in its own Y direction, keeping perspective on its parent. */
function renderFlythrough(angle,exit,tilts){
  const strength=ease(morph)*(1-exit);
  const handoff=cl((morph-.82)/.18);
  const visible=strength>.002;
  work.classList.toggle('is-visible',visible);
  work.inert=morph<.98||!visible;
  runway.style.transform=`rotateX(${angle}deg) translateY(${active*zoneDepth}px)`;
  shade.style.opacity=strength;
  zones.forEach((zone,i)=>{
    const distance=active-i;
    const near=1-cl((distance-.68)/.52);
    const content=handoff*(1-exit)*near;
    cards[i].style.setProperty('--card-tilt',tilts[i]+'deg');
    zone.style.setProperty('--zone-opacity',content);
    zone.style.setProperty('--surface-opacity',strength*(1-cl((distance-1)/.35)));
    cards[i].style.pointerEvents=content>.12&&distance>=-1.4?'auto':'none';
  });
  const hud=cl((morph-.66)/.34)*(1-exit);
  flySides.style.opacity=hud;
  flySides.style.transform=`translate3d(${mxs*11}px,${mys*8}px,0)`;
  flyUI.style.opacity=hud;
  const i=Math.round(active), p=PROJECTS[i];
  if(flyUI.dataset.i!==String(i)){
    flyUI.dataset.i=i;
    $('#lCat').textContent=p.cat;
    $('#lTitle').textContent=p.title;
    $('#lCount').textContent=`${i+1} / ${N}`;
    $('#flyYear').textContent=p.year;
    $('#flyRole').textContent=p.role;
  }
}

function renderStage(){
  const reveal=reduce?1:cl((cur-REVEAL_START)/(B_END-REVEAL_START));
  morph=reduce?0:cl((cur-HOLD)/(C_END-HOLD));
  // Let the first and last cards hinge during the entrance and exit, too.
  const travel=(cur-C_END)/STEP;
  active=cl(travel,0,N-1);
  const tilts=cards.map((_,i)=>cardTilt(travel-i));
  const exit=ease(cl((cur-LAST-.18)/(TOTAL-LAST-.18)));
  const angle=(mobile?50:64)*ease(morph)*(1-exit);
  const loose=1-ease(morph);
  const floorBlend=1-loose;
  introMap.style.opacity=(.34+.66*reveal)*loose;
  introMap.style.setProperty('--route-offset',1-reveal);
  introMap.style.transform=`perspective(1500px) translate3d(${-mxs*10*loose}px,${-mys*7*loose+vh*.05*floorBlend}px,0) rotateX(${angle}deg) scaleX(${lerp(1,floorWidth/vw,floorBlend)})`;

  collageCards.forEach((el,i)=>{
    const progress = cl((cur - REVEAL_START - i * CARD_STAGGER) / CARD_REVEAL);
    const bi = reduce?1:progress * progress * (3 - 2 * progress);
    const collage=colState(i);
    const st=mix(startState(i),collage,bi);
    // Nearer cards travel farther and tilt more for the same pointer movement.
    const proximity=cl((st.z/(W*(mobile?.65:1))+.48)/.71);
    const drift=W*lerp(.012,.074,proximity)*loose*(mobile?.48:1);
    st.ry+=mxs*lerp(6,18,proximity)*loose;
    st.rx-=mys*lerp(4,12,proximity)*loose;
    st.x+=mxs*drift;
    st.y+=mys*drift*.8;
    const landing=ease(cl((morph-i*.018)/.81));
    const pose=mix(st,landingState(i,angle,tilts[i]),landing);
    pose.y+=Math.sin(landing*Math.PI)*vh*.12;
    pose.o*=1-cl((morph-.82)/.18);
    apply(el,pose,50+Math.round(collage.z/10));
    const interactive=pose.o>.05&&morph<.98;
    el.inert=!interactive;
    el.style.pointerEvents=interactive?'auto':'none';
  });

  // me card: center -> collage -> docks as the logo avatar
  const m=ease(cl(morph*1.4));
  const a0=S(0,lerp(-.1,mobile?-.1:-.076,reveal)*vh,40,0,0,0,lerp(1.08,mobile?1:.92,reveal));
  a0.ry+=mxs*11*loose; a0.rx+=-mys*8*loose;
  const dock=S(-vw/2+(mobile?16:Math.max(vw*.04,16))+20, -vh/2+36, 0,0,0,0, 36/Wm);
  apply(me,mix(a0,dock,m),400);
  const t=(Hm-Wm)/2*m, r=lerp(16,Wm/2,m);
  meIn.style.clipPath=`inset(${t}px 0 ${t}px 0 round ${r}px)`;
  me.style.boxShadow= m>.9?'none':'';

  $('#heroText').style.opacity=cl(1-morph*2.5);
  $('#heroText').style.transform=`translateY(${morph*40}px)`;
  $('#hint').style.opacity=reduce?1:cl(1-cur*3);
  glow.style.opacity=loose;
  if(!reduce)renderFlythrough(angle,exit,tilts);
}

function applyMotionPreference(){
  if(!reduce)return;
  work.inert=false;
  runway.style.removeProperty('transform');
  zones.forEach((zone,i)=>{
    zone.style.removeProperty('--zone-opacity');
    cards[i].style.removeProperty('--card-tilt');
    cards[i].style.removeProperty('pointer-events');
  });
  mxs=mys=0;
}
applyMotionPreference();

function frame(now){
  const target=cl(-scroller.getBoundingClientRect().top/vh,0,TOTAL);
  const elapsed=now-(previousFrame??now);
  previousFrame=now;
  const previous=cur, mx=mxs, my=mys;
  if(cur===undefined||(openIdx<0&&!closing)){
    cur=reduce||cur===undefined?target:lerp(cur,target,1-Math.exp(-elapsed/145));
    if(Math.abs(target-cur)<.001)cur=target;
  }
  if(!reduce){
    const follow=1-Math.exp(-elapsed/160);
    mxs=Math.abs(tmx-mxs)<.001?tmx:lerp(mxs,tmx,follow);
    mys=Math.abs(tmy-mys)<.001?tmy:lerp(mys,tmy,follow);
  }
  if(needsRender||cur!==previous||mxs!==mx||mys!==my){
    renderStage();
    needsRender=false;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

const scrollBehavior=()=>reduce?'auto':'smooth';
function go(i,behavior=scrollBehavior()){
  scrollTo({top:posOf(i),behavior});
  if(behavior==='auto'&&!reduce){
    cur=C_END+i*STEP;
    renderStage();
  }
}
collageCards.forEach((el,i)=>{
  el.addEventListener('click',()=>go(i));
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(i)}});
});
cards.forEach((card,i)=>{
  card.addEventListener('click',()=>openDetail(i));
  // Tab brings the focused card into view before Enter or Space can open it.
  card.addEventListener('focus',()=>{
    if(!reduce&&!closing&&card.matches(':focus-visible')&&(Math.abs(active-i)>.04||cur>LAST+.18))go(i,'auto');
  });
});
const backToTop = () => scrollTo({top: 0, behavior: scrollBehavior()});
me.addEventListener('click', backToTop);
me.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    backToTop();
  }
});
$('#logo').addEventListener('click', backToTop);
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{
  const g=b.dataset.go;
  if(g==='about')scrollTo({top:reduce?0:scroller.offsetTop+B_END*vh,behavior:scrollBehavior()});
  else if(g==='work')go(0);
  else $('#contact').scrollIntoView({behavior:scrollBehavior()});
}));
addEventListener('keydown',e=>{
  if (openIdx >= 0) {
    if (e.key === 'Escape') closeDetail();
    if (e.key === 'Tab') {
      const first = $('#dLinks a') ?? $('#dPrev');
      const last = $('#dClose');
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    return;
  }
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;
  if(closing)return;
  const workBounds=work.getBoundingClientRect();
  if(reduce ? (workBounds.top>vh*.6||workBounds.bottom<vh*.4) : (morph<.95||cur>TOTAL-.1))return;
  const ai=reduce
    ? zones.reduce((nearest,zone,i)=>zone.getBoundingClientRect().top<=vh*.45?i:nearest,0)
    : Math.round(cl((-scroller.getBoundingClientRect().top/vh-C_END)/STEP,0,N-1));
  if(e.key==='ArrowDown'&&ai<N-1){e.preventDefault();go(ai+1)}
  if(e.key==='ArrowUp'&&ai>0){e.preventDefault();go(ai-1)}
});

/* Detail page grows from the projected card rectangle. */
const inset=r=>`inset(${r.top}px ${vw-r.right}px ${vh-r.bottom}px ${r.left}px round 16px)`;
function fill(i){
  const p=PROJECTS[i]; openIdx=i;
  $('#dHero').innerHTML=art(p);
  $('#dCat').textContent=p.cat; $('#dTitle').textContent=p.title;
  $('#dRole').textContent=p.role; $('#dYear').textContent=p.year; $('#dTools').textContent=p.tools;
  ['#dRole','#dYear','#dTools'].forEach(id=>{const el=$(id);el.parentElement.hidden=!el.textContent});
  $('#dDesc').textContent=p.desc;
  const links=$('#dLinks');
  links.hidden=!p.links;
  links.innerHTML=(p.links ?? []).map(l=>`<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('');
  const highlights = $('#dHighlights');
  highlights.hidden = !p.highlights;
  highlights.innerHTML = (p.highlights ?? []).map(item => `<li>${esc(item)}</li>`).join('');
  const G=(p.gallery ?? []).map(g=>typeof g==='string'?{label:g}:g), gal=$('#dGal');
  gal.hidden = G.length === 0;
  gal.classList.toggle('pics',G.some(g=>g.src));
  gal.innerHTML=G.map(g=>g.src?`<figure class="${g.wide?'wide':''}"><img src="${esc(g.src)}" alt="${esc(g.label)}" loading="lazy"><figcaption>${esc(g.label)}</figcaption></figure>`:`<div>${g.label?`<b style="color:var(--ink);display:block;margin-bottom:4px">${esc(g.label)}</b>`:''}Add a photo or video here</div>`).join(''); $('#dScroll').scrollTop=0;
}
function openDetail(i){
  if(closing||openIdx>=0)return;
  fill(i);
  const r=cards[i].getBoundingClientRect();
  detail.style.transition='none'; detail.style.clipPath=inset(r);
  detail.classList.add('open'); detail.offsetHeight;
  detail.style.transition=reduce?'none':'clip-path .75s cubic-bezier(.7,0,.2,1)';
  detail.style.clipPath='inset(0px 0px 0px 0px round 0px)';
  detail.classList.add('shown');
  document.documentElement.style.overflow='hidden';
  background.forEach(section => { section.inert = true; });
  $('#dClose').focus();
}
function closeDetail(){
  if (openIdx < 0) return;
  const i = openIdx;
  openIdx = -1;
  closing = true;
  detail.inert = true;
  detail.classList.remove('shown');
  detail.style.clipPath=inset(cards[i].getBoundingClientRect());
  setTimeout(() => {
    detail.classList.remove('open');
    detail.inert = false;
    document.documentElement.style.overflow = '';
    background.forEach(section => { section.inert = false; });
    cards[i].focus({preventScroll: true});
    closing = false;
  }, reduce ? 0 : 750);
}
function step(dir){
  const i=(openIdx+dir+N)%N;
  go(i,'auto');
  fill(i);
}
$('#dClose').addEventListener('click',closeDetail);
$('#dPrev').addEventListener('click',()=>step(-1));
$('#dNext').addEventListener('click',()=>step(1));
}
