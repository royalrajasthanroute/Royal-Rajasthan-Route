/* ===== 0. Analytics (GA4) ===== */
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-RG2VLV59EZ");

/* ===== 1. Helpers ===== */
const $=id=>document.getElementById(id),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const N="917732966032",SITE="https://royalrajasthanroute.com/",BN=SITE+"images/banners/";
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa=t=>"https://wa.me/"+N+"?text="+encodeURIComponent(t),W=l=>window.open(wa(l.join("\n")),"_blank","noopener,noreferrer");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
const pad=n=>String(n).padStart(2,"0"),ISO=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const fm=(v,usd)=>new Intl.NumberFormat(usd?"en-US":"en-IN",{style:"currency",currency:usd?"USD":"INR",minimumFractionDigits:usd?2:0,maximumFractionDigits:2}).format(usd?v/90:v);
let paused=false,lastScroll=0;
addEventListener("scroll",()=>{lastScroll=performance.now()},{passive:true});
const tick=(f,ms,el)=>{if(RM)return;let vis=!el;if(el)new IntersectionObserver(([e])=>{vis=e.isIntersecting},{threshold:.15}).observe(el);
  setInterval(()=>{if(!paused&&vis&&!document.hidden&&performance.now()-lastScroll>350&&!(el&&el.matches(":hover,:focus-within")))f()},ms)};
