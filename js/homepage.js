/* ===== 2. Read editable homepage data ===== */
const {DEST,PKG,EX,CATS,CITIES,PS,SUG,TYPED,SUGGEST,OFFERS,FLEET,YT,VIDS,FQ}=JSON.parse(document.getElementById("homepage-data").textContent);
const TOURS=[...PKG,...EX];

/* ===== 3. Render sections from data ===== */
const card=([n,r,,img,d,pr,was])=>{const sv=+(was-pr).toFixed(2),pc=Math.round(sv/was*100);
 return '<article class="trip"><div class="ph"><img src="'+SITE+img+'" alt="'+esc(n+": "+r)+'" width="600" height="400" loading="lazy" decoding="async"></div><span class="tag">'+pc+'% OFF</span><div class="in"><h3>'+esc(n)+'</h3><div class="card-details"><div class="route-details"><p>'+esc(r)+'</p><span class="tour-duration">'+d+'</span></div><div class="cost-details"><div class="old-save"><s class="was" data-inr="'+was+'">'+fm(was)+'</s><span class="saving" data-inr="'+sv+'">Save '+fm(sv)+'</span></div><span class="from">Starting from</span><div><span class="price" data-inr="'+pr+'">'+fm(pr)+'</span> <small>/ person</small></div></div></div><div class="acts"><button class="btn sm" data-view="'+esc(n)+'" type="button">View Details</button><button class="btn sm" data-book="'+esc(n)+'" type="button">Book Now</button></div></div></article>'};
$("xg").innerHTML=PKG.filter(p=>p[7]=="e").map(card).join("");
$("trips").innerHTML=PKG.filter(p=>p[7]=="n").map(card).join("");
$("dest").innerHTML=DEST.map(d=>'<a class="car" data-q="'+esc(d[1])+'" href="#finder"><div class="ph"><img src="'+BN+d[3]+'" alt="'+esc(d[1])+' tours" width="600" height="400" loading="lazy" decoding="async"></div><span class="tag">'+esc(d[4])+'</span><div class="in"><h3>'+esc(d[1])+'</h3><p>'+esc(d[5])+'</p></div></a>').join("");
$("orail").innerHTML=OFFERS.map(o=>'<div class="oc"><div class="oi"><img src="'+SITE+o[4]+'" alt="" width="600" height="300" loading="lazy" decoding="async"><span class="hl">'+o[1]+'</span></div><div class="ob"><span class="oe" aria-hidden="true">'+o[2]+'</span><h3>'+esc(o[0])+'</h3><p>'+esc(o[3])+'</p><button class="btn sm" data-book="'+esc(o[0])+'" type="button">Enquire</button></div></div>').join("");
$("fleet").innerHTML=FLEET.map(v=>'<article class="car"><div class="ph"><img src="'+SITE+v[1]+'" alt="'+esc(v[0])+' in Jaipur" width="600" height="400" loading="lazy" decoding="async"></div><div class="in"><h3>'+esc(v[0])+'</h3><p>'+esc(v[2])+'</p><div class="acts"><button class="btn sm" data-view="'+esc(v[0])+'" type="button">View</button><button class="btn sm" data-book="'+esc(v[0])+'" type="button">Enquire now</button></div></div></article>').join("");
$("vrail").innerHTML=VIDS.map(v=>'<a class="vc" href="'+YT+'" target="_blank" rel="noopener noreferrer"><div class="ph"><img src="'+SITE+v[1]+'" alt="'+esc(v[0])+' videos on YouTube" width="600" height="375" loading="lazy" decoding="async"><span class="pl" aria-hidden="true">▶</span></div><h3>'+esc(v[0])+'</h3><p>Watch package details</p></a>').join("");
$("faqs").innerHTML=FQ.map(f=>"<details><summary>"+esc(f[0])+"</summary><p>"+esc(f[1])+"</p></details>").join("");
/* Schema built from the same data (FAQPage + tour ItemList) */
const ld=o=>{const s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify(o);document.head.append(s)};
ld({"@context":"https://schema.org","@graph":[
 {"@type":"FAQPage","mainEntity":FQ.map(f=>({"@type":"Question","name":f[0],"acceptedAnswer":{"@type":"Answer","text":f[1]}}))},
 {"@type":"ItemList","name":"Highlight India and Rajasthan tour packages","itemListElement":PKG.map((p,i)=>({"@type":"ListItem","position":i+1,"item":{"@type":"TouristTrip","name":p[0],"description":p[1],"image":SITE+p[3],"offers":{"@type":"Offer","priceCurrency":"INR","price":String(p[5])}}}))}]});

/* ===== 4. Header menu (three-dot on mobile) ===== */
const mb=$("mb"),nv=$("nv"),mc=()=>{nv.classList.remove("open");mb.setAttribute("aria-expanded","false")};
mb.onclick=()=>mb.setAttribute("aria-expanded",nv.classList.toggle("open"));
document.addEventListener("click",e=>{if(e.target.closest("#nv a")||(!nv.contains(e.target)&&!mb.contains(e.target)))mc()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")mc()});

/* ===== 5. Global click actions (WhatsApp buttons, footer category links) ===== */
$$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener noreferrer"});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-book]"),v=e.target.closest("[data-view]"),q=e.target.closest("[data-q]"),c=e.target.closest("[data-cat]");
 if(b)W(["Hello Royal Rajasthan Route, I would like to book / enquire: "+b.dataset.book]);
 if(v)W(["Hello Royal Rajasthan Route, please share the itinerary and details for "+v.dataset.view]);
 if(q){e.preventDefault();W(["Hello Royal Rajasthan Route, I would like a quote for "+q.dataset.q])}
 if(c){e.preventDefault();mode("s");kw.value="";cs.set(c.dataset.cat);run();$("finder").scrollIntoView({behavior:RM?"auto":"smooth"})}});

/* ===== 6. Offers slider ===== */
const orl=$("orail"),ostep=()=>(orl.firstElementChild?orl.firstElementChild.offsetWidth:240)+14;
$("op").onclick=()=>orl.scrollBy({left:-ostep(),behavior:RM?"auto":"smooth"});
$("on").onclick=()=>orl.scrollBy({left:ostep(),behavior:RM?"auto":"smooth"});
tick(()=>{orl.scrollLeft+orl.clientWidth>=orl.scrollWidth-4?orl.scrollTo({left:0,behavior:"smooth"}):orl.scrollBy({left:ostep(),behavior:"smooth"})},4000,orl);

/* ===== 7. "India, one journey at a time" coverflow ===== */
const cf=$("cf"),dt=$("dots"),n=DEST.length;let cur=0;
cf.innerHTML=DEST.map((d,i)=>'<figure class="cc" role="button" data-i="'+i+'"><img src="'+BN+d[2]+'" width="800" height="600" alt="'+esc(d[0])+'" loading="lazy" decoding="async"><figcaption><strong>'+esc(d[0])+"</strong><span>"+esc(d[4])+"</span></figcaption></figure>").join("");
dt.innerHTML=DEST.map((d,i)=>'<button type="button" data-i="'+i+'" aria-label="Show '+esc(d[0])+'"></button>').join("");
const cards=[...cf.children],mob=()=>innerWidth<700;
function pos(){const gap=mob()?44:56;cards.forEach((c,i)=>{let o=(((i-cur)%n)+n)%n;if(o>n/2)o-=n;const a=Math.abs(o);
 c.style.transform="translateX("+o*gap+"%) translateZ("+-a*110+"px) rotateY("+-o*12+"deg) scale("+(1-a*.1)+")";
 c.style.zIndex=10-a;c.style.opacity=a>2?0:1-a*.18;c.style.pointerEvents=a>2?"none":"auto";c.setAttribute("aria-hidden",a?"true":"false");c.tabIndex=a?-1:0});
 [...dt.children].forEach((b,i)=>b.setAttribute("aria-current",i===cur))}
const go=i=>{cur=(i+n)%n;pos()};
cf.addEventListener("click",e=>{const c=e.target.closest(".cc");if(!c||c.dataset.moved)return;const i=+c.dataset.i;i===cur?W(["Hello Royal Rajasthan Route, I would like a quote for "+DEST[i][0]]):go(i)});
cf.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("cc")){e.preventDefault();e.target.click()}});
let sx=null;
cf.addEventListener("pointerdown",e=>{sx=e.clientX});
cf.addEventListener("pointerup",e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){cards.forEach(c=>c.dataset.moved=1);go(cur+(dx<0?1:-1));setTimeout(()=>cards.forEach(c=>delete c.dataset.moved),50)}});
cf.addEventListener("pointercancel",()=>{sx=null});
$("pv").onclick=()=>go(cur-1);$("nx").onclick=()=>go(cur+1);
dt.onclick=e=>{const b=e.target.closest("button");if(b)go(+b.dataset.i)};
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(pos,120)});
pos();tick(()=>go(cur+1),5000,cf);

/* ===== 8. Searchable category dropdown ===== */
function combo(box,items,ph,cb){let val="",act=-1,vis=items;box.classList.add("cb");
 box.innerHTML='<button type="button" aria-haspopup="listbox" aria-expanded="false"><span>'+esc(ph)+'</span><b aria-hidden="true">▾</b></button><div class="pn" hidden><input type="search" placeholder="Search categories" aria-label="Search categories" autocomplete="off"><ul class="ls" role="listbox"></ul></div>';
 const b=box.querySelector("button"),lab=b.querySelector("span"),pn=box.querySelector(".pn"),q=box.querySelector("input"),ul=box.querySelector("ul");
 const paint=()=>{ul.innerHTML=vis.map((it,i)=>'<li role="option" data-k="'+it[1]+'" aria-selected="'+(it[1]===val)+'" class="'+(i===act?"act":"")+'">'+esc(it[0])+"</li>").join("")||"<li>No match</li>";const a=ul.querySelector(".act");if(a)a.scrollIntoView({block:"nearest"})};
 const open=o=>{pn.hidden=!o;b.setAttribute("aria-expanded",o);if(o){q.value="";vis=items;act=-1;paint();q.focus()}};
 const set=k=>{const it=items.find(x=>x[1]===k);val=it?k:"";lab.textContent=it?it[0]:ph};
 const pick=k=>{set(k);open(false);b.focus();cb&&cb(val)};
 b.onclick=()=>open(pn.hidden);
 q.oninput=()=>{const s=q.value.toLowerCase();vis=items.filter(x=>x[0].toLowerCase().includes(s));act=vis.length?0:-1;paint()};
 q.onkeydown=e=>{if(e.key==="ArrowDown"){e.preventDefault();act=Math.min(act+1,vis.length-1);paint()}else if(e.key==="ArrowUp"){e.preventDefault();act=Math.max(act-1,0);paint()}else if(e.key==="Enter"){e.preventDefault();if(vis[act])pick(vis[act][1])}else if(e.key==="Escape"){open(false);b.focus()}};
 ul.onclick=e=>{const li=e.target.closest("[data-k]");if(li)pick(li.dataset.k)};
 document.addEventListener("click",e=>{if(!box.contains(e.target))open(false)});
 return{get:()=>val,reset:()=>set(""),set}}

/* ===== 9. Mode tabs ===== */
const P={s:$("sf"),r:$("rf"),q:$("qf")};
function mode(m){$$("[data-m]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m));for(const k in P)P[k].hidden=k!==m;$("chips").hidden=m!=="s";if(m!=="s")$("res").hidden=true}
$$("[data-m]").forEach(b=>b.onclick=()=>mode(b.dataset.m));

/* ===== 10. Search Your Tour ===== */
const kw=$("kw"),sgp=$("sgp"),cs=combo($("cs"),CATS,"Select Your Destination",()=>run());
const act=t=>'<div class="acts"><button type="button" class="btn sm" data-view="'+esc(t[0])+'">View Tour</button><button type="button" class="btn sm" data-book="'+esc(t[0])+'">Book Now</button></div>';
function run(){const c=cs.get(),w=kw.value.toLowerCase().split(/\s+/).filter(x=>x&&!["tour","tours","package","packages","in","to","from"].includes(x));
 const none=!c&&!w.length,r=none?[]:TOURS.filter(t=>(!c||t[2].split(" ").includes(c))&&w.every(x=>(t[0]+" "+t[1]).toLowerCase().includes(x)));
 $("rc").textContent=none?"Select a destination or type a city to see tours.":r.length?r.length+(r.length==1?" matching tour":" matching tours"):"No ready package for this search yet. Request a quotation and we will plan it for you.";
 $("rl").innerHTML=r.map(t=>'<div class="ri"><div><strong>'+esc(t[0])+"</strong><small>"+esc(t[1])+"</small></div>"+act(t)+"</div>").join("")+(!none&&!r.length?'<button type="button" class="btn sm" data-qt>Request Quotation</button>':"");
 $("res").hidden=false}
$("sf").onsubmit=e=>{e.preventDefault();sgp.hidden=true;run()};
$("rl").onclick=e=>{if(e.target.closest("[data-qt]")){mode("q");$("qf").scrollIntoView({behavior:"smooth",block:"center"})}};
/* Suggestion box */
let sv=[],sa=-1;
function sugg(){const s=kw.value.trim().toLowerCase();if(!s){sgp.hidden=true;sv=[];return}
 const c1=CITIES.filter(x=>x.toLowerCase().startsWith(s)),c2=CITIES.filter(x=>!c1.includes(x)&&x.toLowerCase().includes(s)),pk=SUGGEST.filter(x=>x.toLowerCase().includes(s)).slice(0,40),nc=c1.length+c2.length;
 sv=[...c1,...c2,...pk];sa=-1;sgp.innerHTML=sv.map((x,i)=>'<li role="option" data-v="'+esc(x)+'">'+(i<nc?"📍 ":"🧳 ")+esc(x)+"</li>").join("");sgp.hidden=!sv.length}
const pickS=v=>{kw.value=v;sgp.hidden=true;run()};
const paintS=()=>{[...sgp.children].forEach((l,i)=>l.classList.toggle("act",i===sa));const a=sgp.children[sa];if(a)a.scrollIntoView({block:"nearest"})};
kw.addEventListener("input",sugg);kw.addEventListener("focus",sugg);
kw.addEventListener("keydown",e=>{if(sgp.hidden)return;
 if(e.key==="ArrowDown"){e.preventDefault();sa=Math.min(sa+1,sv.length-1);paintS()}else if(e.key==="ArrowUp"){e.preventDefault();sa=Math.max(sa-1,0);paintS()}else if(e.key==="Enter"&&sa>=0){e.preventDefault();pickS(sv[sa])}else if(e.key==="Escape")sgp.hidden=true});
sgp.addEventListener("click",e=>{const li=e.target.closest("[data-v]");if(li){e.preventDefault();pickS(li.dataset.v)}});
document.addEventListener("click",e=>{if(!kw.closest(".fl").contains(e.target))sgp.hidden=true});
/* Typing & deleting placeholder (only the placeholder changes, never the typed value; pauses while the box has text) */
let pi=0,ci=0,del=false;
if(!RM)(function type(){
 if(kw.value||document.hidden)return void setTimeout(type,800);
 const w=TYPED[pi];ci+=del?-1:1;kw.placeholder=w.slice(0,ci)||" ";let d=del?35:70;
 if(!del&&ci===w.length){del=true;d=1400}else if(del&&ci===0){del=false;pi=(pi+1)%TYPED.length;d=300}
 setTimeout(type,d)})();
/* Rotating popular chips */
let pn2=0,sel="";const pc=$("pc");
function pcr(){const a=[];for(let i=0;i<6;i++)a.push(PS[(pn2+i)%PS.length]);pc.innerHTML=a.map(x=>'<button type="button" data-kw="'+esc(x)+'"'+(x===sel?' class="sel"':"")+">"+esc(x)+"</button>").join("")}
pcr();
tick(()=>{pc.classList.add("fd");setTimeout(()=>{pn2=(pn2+1)%PS.length;pcr();pc.classList.remove("fd")},250)},3200,$("chips"));
pc.onclick=e=>{const b=e.target.closest("[data-kw]");if(!b)return;sel=b.dataset.kw;cs.reset();kw.value=sel;sgp.hidden=true;run();pcr()};

/* ===== 11. Build Your Route ===== */
const stops=$("stops");
function addStop(){if(stops.children.length>=8){$("re").textContent="You can add up to 8 destinations.";return}
 const li=document.createElement("li");li.className="st";
 li.innerHTML='<div class="sr"><div class="fl"><label>'+(stops.children.length?"Add another destination":"Select destination")+'<input name="d" data-cs maxlength="40" autocomplete="off" placeholder="e.g. Udaipur"></label><ul class="sgp" role="listbox" hidden></ul></div><label>Nights<input name="n" type="number" min="1" max="30" value="1"></label><div class="mv"><button type="button" data-a="u" aria-label="Move up">↑</button><button type="button" data-a="d" aria-label="Move down">↓</button><button type="button" data-a="x" aria-label="Remove destination">✕</button></div></div><div class="sg" hidden></div>';
 stops.append(li);$("re").textContent="";rm()}
function rm(){const k=stops.children.length;[...stops.children].forEach(l=>l.querySelector("[data-a=x]").disabled=k===1)}
stops.onclick=e=>{const b=e.target.closest("[data-a]"),l=e.target.closest(".st");
 if(b){const a=b.dataset.a;if(a==="x"&&stops.children.length>1){l.remove();rm()}else if(a==="u"&&l.previousElementSibling)stops.insertBefore(l,l.previousElementSibling);else if(a==="d"&&l.nextElementSibling)stops.insertBefore(l.nextElementSibling,l)}
 const c=e.target.closest(".sg button");if(c)c.setAttribute("aria-pressed",c.getAttribute("aria-pressed")!=="true")};
stops.addEventListener("input",e=>{if(e.target.name==="d")e.target.dispatchEvent(new Event("change",{bubbles:true}))});
stops.addEventListener("change",e=>{if(e.target.name!=="d")return;const v=e.target.value.trim(),sg=e.target.closest(".st").querySelector(".sg");sg.hidden=!v;
 sg.innerHTML=v?SUG.map(t=>'<button type="button" aria-pressed="false" data-tour="'+esc(t)+'">'+esc(v+" "+t)+"</button>").join(""):""});
$("addst").onclick=()=>{addStop();stops.lastElementChild.querySelector("input").focus()};
addStop();
/* Route city suggestions */
const rsg=i=>i.closest(".fl").querySelector(".sgp");
function rShow(i){const s=i.value.trim().toLowerCase(),u=rsg(i),a=CITIES.filter(x=>x.toLowerCase().startsWith(s)),b=CITIES.filter(x=>!a.includes(x)&&x.toLowerCase().includes(s)),v=[...a,...b];
 u._v=v;u._a=-1;u.innerHTML=v.map(x=>'<li role="option" data-v="'+esc(x)+'">📍 '+esc(x)+"</li>").join("");u.hidden=!v.length}
function rPick(i,v){i.value=v;rsg(i).hidden=true;i.dispatchEvent(new Event("change",{bubbles:true}))}
document.addEventListener("input",e=>{if(e.target.matches&&e.target.matches("[data-cs]"))rShow(e.target)});
document.addEventListener("focusin",e=>{if(e.target.matches&&e.target.matches("[data-cs]"))rShow(e.target)});
document.addEventListener("keydown",e=>{const i=e.target;if(!i.matches||!i.matches("[data-cs]"))return;const u=rsg(i);if(u.hidden)return;const v=u._v||[];
 if(e.key==="ArrowDown"){e.preventDefault();u._a=Math.min(u._a+1,v.length-1)}else if(e.key==="ArrowUp"){e.preventDefault();u._a=Math.max(u._a-1,0)}
 else if(e.key==="Enter"&&u._a>=0){e.preventDefault();rPick(i,v[u._a]);return}else if(e.key==="Escape"){u.hidden=true;return}else return;
 [...u.children].forEach((l,k)=>l.classList.toggle("act",k===u._a));const a=u.children[u._a];if(a)a.scrollIntoView({block:"nearest"})});
document.addEventListener("click",e=>{const li=e.target.closest(".sgp [data-v]");if(li&&li.parentNode.id!=="sgp"){e.preventDefault();rPick(li.parentNode.parentNode.querySelector("[data-cs]"),li.dataset.v)}});
document.addEventListener("click",e=>{$$("[data-cs]").forEach(i=>{if(!i.closest(".fl").contains(e.target))rsg(i).hidden=true})});
$$("[data-route]").forEach(a=>a.onclick=e=>{e.preventDefault();mode("r");$("finder").scrollIntoView({behavior:"smooth"})});
let rmsg=[];
$("rf").onsubmit=e=>{e.preventDefault();
 const f=e.target.elements,err=[],seen=new Set(),rows=[...stops.children],today=ISO(new Date());
 if(!f.pu.value.trim())err.push("Enter a pickup city.");if(!f.dr.value.trim())err.push("Enter a drop city.");
 const items=rows.map(l=>{const d=l.querySelector("[name=d]").value.trim(),k=+l.querySelector("[name=n]").value,pr=[...l.querySelectorAll(".sg [aria-pressed=true]")].map(b=>b.textContent);
  if(!d)err.push("Fill or remove every empty destination.");else if(seen.has(d.toLowerCase()))err.push('"'+d+'" is added twice.');seen.add(d.toLowerCase());
  if(!(Number.isInteger(k)&&k>=1&&k<=30))err.push("Nights must be 1 to 30.");return[d,k,pr]});
 if(!Number.isInteger(+f.ro.value)||+f.ro.value<1||+f.ro.value>50)err.push("Rooms must be 1 to 50.");
 if(!Number.isInteger(+f.ad.value)||+f.ad.value<1||+f.ad.value>500)err.push("Adults must be 1 to 500.");
 if(!Number.isInteger(+f.ch.value)||+f.ch.value<0||+f.ch.value>100)err.push("Children must be 0 to 100.");
 if(f.dt.value&&f.dt.value<today)err.push("Travel date cannot be in the past.");
 $("re").textContent=err[0]||"";if(err.length){$("rs").hidden=true;return}
 const tot=items.reduce((s,x)=>s+x[1],0);
 rmsg=["Hello Royal Rajasthan Route, please quote this custom route.","Pickup: "+f.pu.value.trim(),"Drop: "+f.dr.value.trim(),...items.map((x,i)=>i+1+". "+x[0]+": "+x[1]+" night(s)"+(x[2].length?" (interested in: "+x[2].join(", ")+")":"")),"Total nights: "+tot,"Rooms: "+f.ro.value,"Adults: "+f.ad.value,"Children: "+(f.ch.value||0),"Travel date: "+(f.dt.value||"Flexible")];
 $("rsl").innerHTML=items.map(x=>"<li>"+esc(x[0])+": "+x[1]+" night(s)"+(x[2].length?" — "+x[2].map(esc).join(", "):"")+"</li>").join("")+"<li>Pickup "+esc(f.pu.value.trim())+" · Drop "+esc(f.dr.value.trim())+" · "+esc(f.ro.value)+" room(s) · "+esc(f.ad.value)+" adult(s) · "+tot+" nights</li>";
 $("rs").hidden=false};
$("rf").addEventListener("input",()=>{$("rs").hidden=true;rmsg=[]});
$("rsend").onclick=()=>{if(rmsg.length)W(rmsg)};

/* ===== 12. Request Quotation ===== */
const qf=$("qf"),qb=$("qb"),dd=$("dd"),pk=$("pk");
const cq=combo($("cq"),CATS,"Select destination / category",k=>{const l=TOURS.filter(t=>t[2].split(" ").includes(k));
 pk.innerHTML='<option value="">Select a package</option><option>Customized package, please suggest</option>'+l.map(t=>"<option>"+esc(t[0])+"</option>").join("");chk()});
const now=new Date();let mo='<option value="">Select month</option>';
for(let i=0;i<13;i++){const d=new Date(now.getFullYear(),now.getMonth()+i,1);mo+='<option value="'+d.getFullYear()+"-"+pad(d.getMonth()+1)+'">'+d.toLocaleString("en-IN",{month:"long",year:"numeric"})+"</option>"}
$("mo").innerHTML=mo;
$("mo").onchange=e=>{const v=e.target.value;dd.value="";if(!v){dd.disabled=true;chk();return}
 const[y,m]=v.split("-").map(Number),t=ISO(new Date());let lo=y+"-"+pad(m)+"-01";if(lo<t)lo=t;dd.min=lo;dd.max=y+"-"+pad(m)+"-"+pad(new Date(y,m,0).getDate());dd.disabled=false;chk()};
function chk(){qb.disabled=!(cq.get()&&qf.checkValidity()&&dd.value&&dd.value>=ISO(new Date()))}
qf.addEventListener("input",chk);qf.addEventListener("change",chk);
$("ref").addEventListener("input",e=>{$("refmsg").textContent=e.target.value.trim()?"Referral code will be verified in your written quotation.":""});
qf.onsubmit=e=>{e.preventDefault();chk();if(qb.disabled)return;
 const f=e.target.elements,c=f.r.value.trim().toUpperCase(),cat=CATS.find(x=>x[1]===cq.get());
 W(["Hello Royal Rajasthan Route, I would like a tailored quotation.","Name: "+f.g.value.trim(),"Category: "+(cat?cat[0]:""),"Package: "+f.pk.value,"Travel month: "+f.mo.selectedOptions[0].textContent,"Travel date: "+f.dd.value,"Adults: "+f.ad.value,"Children: "+(f.ch.value||0),"Referral code: "+(c?c+" (unverified)":"None")])};

/* ===== 13. Currency switch (INR / USD) ===== */
$("tourCurrency").addEventListener("change",e=>{const usd=e.target.value==="USD";$("fxNote").hidden=!usd;
 $$("[data-inr]").forEach(el=>{el.textContent=(el.classList.contains("saving")?"Save ":"")+fm(Number(el.dataset.inr),usd)})});
