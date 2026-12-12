(function(){
'use strict';
var WA='917732966032';
window.RRR={wa:function(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t||'Hello Royal Rajasthan Route, I would like to plan a trip.')}};
document.querySelectorAll('[data-wa]').forEach(function(a){a.href=RRR.wa()});
var h=document.getElementById('header'),b=document.getElementById('burger'),body=document.body;
function sc(){h.classList.toggle('solid',window.scrollY>40||body.classList.contains('menu-open'))}
window.addEventListener('scroll',sc,{passive:true});sc();
function toggle(open){body.classList.toggle('menu-open',open);b.setAttribute('aria-expanded',open);b.setAttribute('aria-label',open?'Close menu':'Open menu');body.style.overflow=open?'hidden':'';sc()}
b.addEventListener('click',function(){toggle(!body.classList.contains('menu-open'))});
document.querySelectorAll('#nav a').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
window.addEventListener('resize',function(){if(innerWidth>960)toggle(false)});
var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
