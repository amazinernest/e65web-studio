(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Links from the previous version of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/ballotly/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/marketing-seo/",social:"/services/social-media/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var h=$(".head"),mb=$(".mb"),mn=$(".menu"),wa=$(".wa"),hm=$(".hero"),ft=$(".foot"),last=scrollY;
function all(q){return [].slice.call(d.querySelectorAll(q))}
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");d.documentElement.classList.toggle("lock",o)}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
// "All Pages" list in the header
var dd=$(".dd"),db=dd.querySelector("button"),dt;function drop(o){clearTimeout(dt);dd.classList.toggle("on",o);db.setAttribute("aria-expanded",o)}
db.addEventListener("click",function(){drop(!dd.classList.contains("on")||dd.dataset.h=="1");dd.dataset.h=""});
if(matchMedia("(hover:hover)").matches){dd.addEventListener("mouseenter",function(){if(!dd.classList.contains("on")){drop(true);dd.dataset.h="1"}else clearTimeout(dt)});dd.addEventListener("mouseleave",function(){dt=setTimeout(function(){drop(false)},180)})}
dd.addEventListener("focusout",function(e){if(e.relatedTarget&&!dd.contains(e.relatedTarget))drop(false)});
d.addEventListener("keydown",function(e){if(e.key!="Escape")return;if(mn.classList.contains("on")){menu(false);mb.focus()}if(dd.classList.contains("on")){drop(false);if(dd.contains(d.activeElement))db.focus()}});
d.addEventListener("click",function(e){if(mn.classList.contains("on")&&e.target.closest(".menu a"))menu(false);if(!e.target.closest(".dd"))drop(false)});
matchMedia("(min-width:1081px)").addEventListener("change",function(e){if(e.matches)menu(false)});
// Lagos time beside the opening statement
var ck=$("#clock");if(ck){var clock=function(){try{ck.textContent=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Africa/Lagos"}).format(new Date())+" WAT"}catch(e){}};clock();setInterval(clock,20000)}
if(!rm)d.documentElement.classList.add("js");
// Statements darken word by word as you read down
var ink=rm?[]:all(".ink").map(function(p){var t=p.textContent;p.textContent="";return {p:p,w:t.split(" ").map(function(x,i){if(i)p.appendChild(d.createTextNode(" "));var s=d.createElement("span");s.textContent=x;p.appendChild(s);return s})}});
var pr=$(".proc"),lis=all(".proc li"),sm=matchMedia("(max-width:900px)"),q=false;
function tick(){q=false;var y=scrollY,H=innerHeight,o=mn.classList.contains("on");wa.classList.toggle("off",hm&&y<H*.8||ft.getBoundingClientRect().top<H-60);
if(!o){if(y<110)h.classList.remove("fix","solid");else if(y>300&&Math.abs(y-last)>4){h.classList.add("fix");h.classList.toggle("solid",y<last)}}last=y;
ink.forEach(function(k){var r=k.p.getBoundingClientRect(),v=(H*.92-r.top)/(H*.5+r.height*.4),n=Math.ceil(Math.max(y<5?.35:0,v)*k.w.length);k.w.forEach(function(s,i){s.classList.toggle("d",i<n)})});
if(pr&&!rm){if(sm.matches)lis.forEach(function(l){if(l.getBoundingClientRect().top<H*.9)l.classList.add("on")});else{var r=pr.getBoundingClientRect(),v=-r.top/(r.height-H);lis.forEach(function(l,i){l.classList.toggle("on",i?v>i*.23:r.top<H*.6)})}}}
addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
h.addEventListener("focusin",function(){if(h.classList.contains("fix"))h.classList.add("solid")});
if(!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px"});all(".rv").forEach(function(e){io.observe(e)})}
// Services open one at a time
var svs=all(".sv");svs.forEach(function(s){var b=s.querySelector("h3 button");b.addEventListener("click",function(){var o=!s.classList.contains("open");svs.forEach(function(x){var v=x==s&&o;x.classList.toggle("open",v);x.querySelector("h3 button").setAttribute("aria-expanded",v)})})});
// Pricing switch
all(".tog input").forEach(function(c){c.checked=false;c.addEventListener("change",function(){all(".pr .ex").forEach(function(x){x.hidden=!c.checked})})});
// Tabs: question topics, and the two contact forms
function tabs(l,cb){l.forEach(function(b,i){b.addEventListener("click",function(){l.forEach(function(x){var s=x==b;x.setAttribute("aria-selected",s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute("aria-controls")).hidden=!s});if(cb)cb(i)});b.addEventListener("keydown",function(e){if(/Arrow(Left|Right)/.test(e.key)){var o=l[(i+(e.key=="ArrowRight"?1:l.length-1))%l.length];o.click();o.focus()}})})}
tabs(all(".ftabs button"));tabs(all(".tabs button"),function(i){$(".steps").classList.toggle("dim",i==1)});
// Short message form
var f=$("#quick");if(f)f.addEventListener("submit",function(e){e.preventDefault();var v={},st=f.querySelector(".stat"),b=f.querySelector("button");["name","email","service","org","message"].forEach(function(n){v[n]=f.elements[n].value.trim()});
if(!v.name||!v.email||!v.message){st.textContent="Please add your name, email address and a short message.";f.elements[!v.name?"name":!v.email?"email":"message"].focus();return}
if(!/^\S+@\S+\.\S+$/.test(v.email)){st.textContent="Please check your email address.";f.elements.email.focus();return}
var tx="Service: "+(v.service||"Not stated")+"\nOrganisation: "+(v.org||"Not stated")+"\n\n"+v.message;b.disabled=true;st.textContent="Sending your message...";
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"48b516ef-c4d2-4a1f-9804-167f45517ecb",subject:"New website message: "+v.name,from_name:"E65web Studio website",name:v.name,email:v.email,botcheck:"",message:tx})}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();st.textContent="Thank you, "+v.name+". We have received your message and will reply to "+v.email+" soon.";b.disabled=false}).catch(function(){b.disabled=false;st.textContent="We could not send that from here, so your email app will open instead.";location.href="mailto:e65web@gmail.com?subject="+encodeURIComponent("New project: "+v.name)+"&body="+encodeURIComponent(tx)})});
})();
