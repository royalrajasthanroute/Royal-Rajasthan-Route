(()=>{
'use strict';
/* ===== SETTINGS: paste your image links here (between quotes) ===== */
const WHATSAPP = '917732966032';
const USD_RATE = 90; // 1 USD = ₹90
const IMAGES = {
  hero:'', rajasthan:'', golden:'', spiritual:'', himalaya:'', wildlife:'', south:'',
  p1:'', p2:'', p3:'', p4:'', p5:'', p6:''
};
const CATS = [
  {k:'rajasthan',t:'Rajasthan',d:'Palace cities, lakes and evenings in the Thar Desert.',tag:'Up to 30% off',c:['#b8862f','#0f2a43']},
  {k:'golden',t:'Golden Triangle',d:'Delhi, Agra and Jaipur: a classic introduction to North India.',tag:'Weekend offer: 30% off',c:['#2d6a9f','#0f2a43']},
  {k:'spiritual',t:'Spiritual & Pilgrimage Tours',d:'Varanasi, Ayodhya, Mathura and Chitrakoot.',tag:'Group rates: 30% off',c:['#a4552a','#1d2733']},
  {k:'himalaya',t:'The Himalayas',d:'Hill towns, valleys and the Himalayan foothills.',tag:'Monthly deal: 30% off',c:['#2f7a5a','#0f2a43']},
  {k:'wildlife',t:'Wildlife & Nature',d:'Ranthambore, Sariska and Corbett. Safaris depend on availability.',tag:'Safari offers: 30% off',c:['#4f6b2f','#14261c']}
];
const TOURS = [
  {k:'p1',t:'Best of Rajasthan Tour Package',r:'Jaipur · Udaipur · Jodhpur · Jaisalmer',n:'5 Nights / 6 Days',inr:21150,off:40,cat:'Rajasthan',c:['#c08a3a','#6b3a1f']},
  {k:'p2',t:'Classic Golden Triangle Tour',r:'Delhi · Agra · Jaipur',n:'5 Nights / 6 Days',inr:27850,off:29,cat:'Golden Triangle',c:['#3b7db5','#173d5e']},
  {k:'p3',t:'Complete Rajasthan Tour Package',r:'Jaipur · Udaipur · Jodhpur · Jaisalmer · Pushkar',n:'10 Nights / 11 Days',inr:43540,off:40,cat:'Rajasthan',c:['#8a6a4a','#2a3b4d']},
  {k:'p4',t:'Spiritual India: Varanasi & Ayodhya',r:'Varanasi · Ayodhya · Mathura',n:'6 Nights / 7 Days',inr:32400,off:20,cat:'Spiritual',c:['#2d6a9f','#a4552a']},
  {k:'p5',t:'Ranthambore & Sariska Wildlife',r:'Jaipur · Ranthambore · Sariska',n:'4 Nights / 5 Days',inr:29900,off:20,cat:'Wildlife',c:['#4f6b2f','#14261c']},
  {k:'p6',t:'Desert Camp & Jaisalmer Escape',r:'Jodhpur · Jaisalmer · Sam Dunes',n:'3 Nights / 4 Days',inr:18900,off:24,cat:'Rajasthan',c:['#d09a4a','#7a4a22']}
];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const bg=(el,k)=>{ if(IMAGES[k]) el.style.backgroundImage=`url("${IMAGES[k]}")`; };
const waURL=m=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;

/* hero + WhatsApp links */
bg($('.hero-bg'),'hero');
$$('[data-wa]').forEach(a=>{const m=a.dataset.wa||'Hello Royal Rajasthan Route, I want to plan a trip.';a.href=waURL(m);a.target='_blank';a.rel='noopener'});

/* mobile menu */
const burger=$('#burger'),nav=$('#nav');
burger.onclick=()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
nav.onclick=e=>{if(e.target.tagName==='A'){nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}};

/* finder tabs */
$$('.tabs button').forEach(b=>b.onclick=()=>{
  $$('.tabs button,.panel').forEach(x=>x.classList.remove('on'));
  b.classList.add('on');$('#'+b.dataset.tab).classList.add('on');
});
$$('[data-wa-form]').forEach(f=>f.onsubmit=e=>{
  e.preventDefault();
  const lines=[...new FormData(f)].map(([k,v])=>`${k}: ${v}`);
  window.open(waURL(`${f.dataset.waForm}\n`+lines.join('\n')),'_blank','noopener');
});

/* carousel */
const track=$('#track'),dots=$('#dots');let idx=0,timer;
CATS.forEach((c,i)=>{
  track.insertAdjacentHTML('beforeend',`<a class="slide"><div class="ph" style="--c1:${c.c[0]};--c2:${c.c[1]}" data-k="${c.k}"></div><div class="cap"><h3>${c.t}</h3><small>${c.tag}</small></div></a>`);
  dots.insertAdjacentHTML('beforeend','<i></i>');
});
$$('#track .ph').forEach(e=>bg(e,e.dataset.k));
const slides=$$('.slide');
const per=()=>innerWidth>1000?3:innerWidth>640?2:1;
function show(i){
  idx=(i+CATS.length)%CATS.length;
  const w=slides[0].offsetWidth+20, p=per();
  const first=Math.min(idx,CATS.length-p);
  track.style.transform=`translateX(${-first*w}px)`;
  slides.forEach((s,j)=>s.classList.toggle('mid',j===idx));
  $$('#dots i').forEach((d,j)=>d.classList.toggle('on',j===idx));
}
const play=()=>{clearInterval(timer);timer=setInterval(()=>show(idx+1),3500)};
$('#next').onclick=()=>{show(idx+1);play()};$('#prev').onclick=()=>{show(idx-1);play()};
$('#car').onmouseenter=()=>clearInterval(timer);$('#car').onmouseleave=play;
addEventListener('resize',()=>show(idx));show(0);play();

/* category cards */
$('#cats').innerHTML=CATS.map(c=>`<a class="cat" data-q="${c.t.split(' ')[0]}"><span class="tag">${c.tag}</span><div class="ph" style="--c1:${c.c[0]};--c2:${c.c[1]}" data-k="${c.k}"></div><div class="cap"><h3>${c.t}</h3><p>${c.d}</p></div></a>`).join('');
$$('#cats .ph').forEach(e=>bg(e,e.dataset.k));

/* packages + currency */
let cur='INR';
const fmt=v=>cur==='INR'?'₹'+Math.round(v).toLocaleString('en-IN'):'$'+(v/USD_RATE).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
function render(list){
  $('#pk').innerHTML=list.map(t=>{
    const old=t.inr/(1-t.off/100);
    return `<article class="card"><div class="img"><span class="off">${t.off}% OFF</span><div class="ph" style="--c1:${t.c[0]};--c2:${t.c[1]}" data-k="${t.k}"></div></div><div class="cb"><h3>${t.t}</h3><p class="route">${t.r}</p><span class="dur">${t.n}</span><div><span class="old">${fmt(old)}</span><span class="save">Save ${fmt(old-t.inr)}</span></div><div>Starting from<div class="price">${fmt(t.inr)} <small>/ person</small></div></div><div class="btns"><a class="btn" href="#contact" data-wa="Please send details of: ${t.t}">View details</a><a class="btn gold" data-wa="I want to book: ${t.t}">Book now</a></div></div></article>`}).join('');
  $$('#pk .ph').forEach(e=>bg(e,e.dataset.k));
  $$('#pk [data-wa]').forEach(a=>{a.href=waURL(a.dataset.wa);a.target='_blank';a.rel='noopener'});
  $('#none').hidden=list.length>0;
}
let shown=TOURS;render(shown);
$$('.cur button').forEach(b=>b.onclick=()=>{
  cur=b.dataset.cur;$$('.cur button').forEach(x=>x.classList.toggle('on',x===b));
  $('#rate').textContent=cur==='USD'?`Approx. USD at ₹${USD_RATE} per $1. Final quote in INR.`:'Prices in Indian Rupees per person.';
  render(shown);
});

/* search */
function search(q,d){
  q=(q||'').toLowerCase();d=(d||'').toLowerCase();
  shown=TOURS.filter(t=>{const s=(t.t+' '+t.r+' '+t.cat).toLowerCase();return (!q||s.includes(q))&&(!d||s.includes(d))});
  render(shown);$('#packages').scrollIntoView();
}
$('#t1').onsubmit=e=>{e.preventDefault();search($('#q').value.trim(),$('#dest').value)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-q]');if(a){$('#q').value=a.dataset.q;search(a.dataset.q,'')}});
})();
