(function(){
'use strict';
var CATS=[
{n:'Rajasthan',d:'Palace cities, lakes and evenings in the Thar Desert.',o:'Up to 30% off',i:'rajasthan'},
{n:'Golden Triangle',d:'Delhi, Agra and Jaipur: a classic introduction to North India.',o:'Weekend offer: 30% off',i:'golden-triangle'},
{n:'Spiritual & Pilgrimage Tours',d:'Varanasi, Ayodhya, Mathura and Chitrakoot.',o:'Group rates: 30% off',i:'spiritual'},
{n:'The Himalayas',d:'Hill towns, valleys and the Himalayan foothills.',o:'Monthly deal: 30% off',i:'himalayas'},
{n:'Wildlife & Nature',d:'Ranthambore, Sariska and Corbett. Safaris depend on availability.',o:'Safari offers: 30% off',i:'wildlife'}];
var PK=[
{c:'Rajasthan',n:'Best of Rajasthan Tour Package',r:'Jaipur · Udaipur · Jodhpur · Jaisalmer',d:'5 Nights / 6 Days',p:21150,w:35250,i:'best-of-rajasthan'},
{c:'North India',n:'Classic Golden Triangle Tour',r:'Delhi · Agra · Jaipur',d:'5 Nights / 6 Days',p:27850,w:39225,i:'golden-triangle-tour'},
{c:'Rajasthan',n:'Complete Rajasthan Tour Package',r:'Jaipur · Udaipur · Jodhpur · Jaisalmer · Pushkar',d:'10 Nights / 11 Days',p:43540,w:72567,i:'complete-rajasthan'},
{c:'Spiritual',n:'Spiritual Varanasi & Ayodhya',r:'Varanasi · Ayodhya · Prayagraj',d:'6 Nights / 7 Days',p:24900,w:31125,i:'varanasi'},
{c:'Wildlife',n:'Ranthambore Wildlife Safari',r:'Jaipur · Ranthambore',d:'3 Nights / 4 Days',p:18400,w:23000,i:'ranthambore'},
{c:'Rajasthan',n:'Jaisalmer Desert Camp Escape',r:'Jodhpur · Jaisalmer · Sam Dunes',d:'4 Nights / 5 Days',p:19800,w:26050,i:'desert-camp'}];
var RATE=90,cur='INR';
function img(f,a){return '<img src="images/'+f+'.jpg" alt="'+a+'" loading="lazy" onerror="this.remove()">'}
function money(v){return cur==='INR'?'₹'+Math.round(v).toLocaleString('en-IN'):'$'+(v/RATE).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}
// Explore cards
document.getElementById('cats').innerHTML=CATS.map(function(c){return '<a class="cat rv" href="tour-packages.html?category='+encodeURIComponent(c.n)+'"><span class="badge">'+c.o+'</span>'+img(c.i,c.n)+'<div class="cat-t"><h3>'+c.n+'</h3><p>'+c.d+'</p></div></a>'}).join('');
// Packages
var FL='all';
function renderPk(){document.getElementById('pkgs').innerHTML=PK.filter(function(p){return FL==='all'||p.c===FL}).map(function(p){var off=Math.round((1-p.p/p.w)*100);
return '<article class="pkg rv in"><div class="pkg-img"><span class="off">'+off+'% OFF</span>'+img(p.i,p.n)+'</div><div class="pkg-b"><h3>'+p.n+'</h3><div class="route">'+p.r+'</div><span class="dur">'+p.d+'</span><div class="price-row"><span class="was">'+money(p.w)+'</span><span class="save">Save '+money(p.w-p.p)+'</span></div><span class="from">Starting from</span><div class="price">'+money(p.p)+' <small>/ person</small></div><div class="pkg-act"><a class="btn btn-primary" href="tour-packages.html">View details</a><a class="btn btn-line" target="_blank" rel="noopener" href="'+RRR.wa('Hello, I want to book: '+p.n)+'">Book now</a></div></div></article>'}).join('');
document.getElementById('curNote').textContent=cur==='USD'?'Approx. USD at ₹'+RATE+' per $1. Final quote is in INR. Demo prices.':'Prices are demo values per person. Final quote is confirmed in INR.'}
document.querySelectorAll('[data-cur]').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.cur;document.querySelectorAll('[data-cur]').forEach(function(x){x.classList.toggle('on',x===b)});renderPk()})});
renderPk();
// Coverflow
var cf=document.getElementById('cf'),dots=document.getElementById('cfDots'),idx=0,timer;
var SL=[{n:'Spiritual & Pilgrimage Tours',o:CATS[2].o,i:'spiritual'},{n:'The Himalayas Tours',o:CATS[3].o,i:'himalayas'},{n:'Wildlife & Nature Tours',o:CATS[4].o,i:'wildlife'},{n:'Rajasthan Tours',o:CATS[0].o,i:'rajasthan'},{n:'Golden Triangle Tours',o:CATS[1].o,i:'golden-triangle'}];
cf.innerHTML=SL.map(function(s,k){return '<div class="cf-item" data-k="'+k+'">'+img(s.i,s.n)+'<div><h3>'+s.n+'</h3><small>'+s.o+'</small></div></div>'}).join('');
dots.innerHTML=SL.map(function(_,k){return '<button aria-label="Slide '+(k+1)+'" data-k="'+k+'"></button>'}).join('');
function pos(){var n=SL.length;cf.querySelectorAll('.cf-item').forEach(function(el,k){var d=((k-idx+n+Math.floor(n/2))%n)-Math.floor(n/2);el.dataset.p=d;el.style.visibility=Math.abs(d)>2?'hidden':'visible'});dots.querySelectorAll('button').forEach(function(b,k){b.classList.toggle('on',k===idx)})}
function go(k){idx=(k+SL.length)%SL.length;pos()}
function auto(){clearInterval(timer);if(!matchMedia('(prefers-reduced-motion:reduce)').matches)timer=setInterval(function(){go(idx+1)},3500)}
document.getElementById('cfNext').onclick=function(){go(idx+1);auto()};
document.getElementById('cfPrev').onclick=function(){go(idx-1);auto()};
dots.onclick=function(e){if(e.target.dataset.k){go(+e.target.dataset.k);auto()}};
cf.onclick=function(e){var it=e.target.closest('.cf-item');if(it){go(+it.dataset.k);auto()}};
cf.onmouseenter=function(){clearInterval(timer)};cf.onmouseleave=auto;
var sx=0;cf.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
cf.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40){go(idx+(d<0?1:-1));auto()}});
go(3);auto();
// Finder tabs
var T={search:['Destination','City or tour','Search','e.g. Udaipur honeymoon'],route:['Starting city','Route (cities in order)','Build route','Jaipur → Udaipur → Jaisalmer'],quote:['Destination','Dates & travellers','Request quote','e.g. 15 Jan, 4 adults']};
var tab='search';
document.querySelectorAll('.tabs button').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b)});var t=T[tab];document.getElementById('l1').textContent=t[0];document.getElementById('l2').textContent=t[1];document.getElementById('go').textContent=t[2];document.getElementById('q').placeholder=t[3]}});
document.querySelectorAll('#chips button').forEach(function(b){b.onclick=function(){document.getElementById('q').value=b.textContent;document.getElementById('q').focus()}});
document.getElementById('finderForm').onsubmit=function(e){e.preventDefault();var d=document.getElementById('dest').value,q=document.getElementById('q').value.trim();
if(tab==='search'){location.href='tour-packages.html?destination='+encodeURIComponent(d)+'&q='+encodeURIComponent(q)}
else{window.open(RRR.wa((tab==='route'?'Please build a route. Start: ':'Please send a quotation. Destination: ')+(d||'not selected')+'. Details: '+q),'_blank','noopener')}};
// Reveal on scroll
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});

// Filters
document.querySelectorAll('#fil button').forEach(function(b){b.onclick=function(){FL=b.dataset.f;document.querySelectorAll('#fil button').forEach(function(x){x.classList.toggle('on',x===b)});renderPk()}});
// Counters
var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,t=+el.dataset.n,s=el.dataset.s||'',st=performance.now();co.unobserve(el);(function f(n){var k=Math.min((n-st)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(st)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(el){co.observe(el)});
// Estimator
var dy=document.getElementById('days'),lv=document.getElementById('lvl'),px=document.getElementById('pax');
function est(){var d=+dy.value,v=+lv.value,p=+px.value,disc=p>=4?.9:1,t=Math.round(d*2600*v*disc/50)*50;document.getElementById('dv').textContent=d;document.getElementById('eo').textContent='₹'+t.toLocaleString('en-IN');
document.getElementById('eb').href=RRR.wa('Hello, I want a quote: '+d+' days, '+lv.options[lv.selectedIndex].text+', '+p+' travellers.')}
[dy,lv,px].forEach(function(e){e.addEventListener('input',est)});est();
// Progress, top button, 3D tilt, hero parallax
var pg=document.getElementById('prog'),tp=document.getElementById('top'),hb=document.querySelector('.hero-bg');
window.addEventListener('scroll',function(){var m=document.documentElement.scrollHeight-innerHeight;pg.style.width=(scrollY/m*100)+'%';tp.classList.toggle('show',scrollY>700);if(scrollY<innerHeight)hb.style.transform='translateY('+scrollY*.25+'px)'},{passive:true});
tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
if(matchMedia('(hover:hover)').matches)document.addEventListener('mousemove',function(e){var c=e.target.closest&&e.target.closest('.pkg,.cat');if(!c)return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.setProperty('--rx',(-y*6)+'deg');c.style.setProperty('--ry',(x*6)+'deg')});
})();
