(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Links from the previous version of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/ballotly/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/marketing-seo/",social:"/services/social-media/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var h=$(".head"),mb=$(".mb"),mn=$(".menu"),wa=$(".wa"),hm=$(".hero"),last=scrollY;
function all(q){return [].slice.call(d.querySelectorAll(q))}
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");d.documentElement.classList.toggle("lock",o)}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
d.addEventListener("keydown",function(e){if(e.key=="Escape"&&mn.classList.contains("on")){menu(false);mb.focus()}});
d.addEventListener("click",function(e){if(mn.classList.contains("on")&&e.target.closest(".menu a"))menu(false)});
// Lagos time in the header
var ck=$("#clock");function clock(){try{ck.textContent=new Intl.DateTimeFormat("en-US",{hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Africa/Lagos"}).format(new Date()).replace(/ (am|pm)$/,function(x){return x.toUpperCase()})}catch(e){}}clock();setInterval(clock,20000);

// Project cards stack, and the card behind tips away
var pcs=all(".pc"),sm=matchMedia("(max-width:900px)");
var pr=$(".proc"),fill=$(".ln i"),lis=all(".proc li"),pim=all(".pim img"),pnb=$(".pim b");
function tick(){var y=scrollY,o=mn.classList.contains("on");if(hm)wa.classList.toggle("off",y<innerHeight*.6);
if(!o){if(y<130)h.classList.remove("fix","solid");else if(y>400&&Math.abs(y-last)>5){h.classList.add("fix");h.classList.toggle("solid",y<last)}}last=y;
if(!rm&&!sm.matches)pcs.forEach(function(c,i){var n=pcs[i+1];if(!n||n.parentNode!=c.parentNode)return;var p=Math.min(1,Math.max(0,1-(n.offsetTop-c.offsetTop)/(c.offsetHeight+24)));c.style.transform=p?"rotate("+32*p+"deg) scale("+(1-.42*p)+")":"";c.style.opacity=1-.92*p*p});
if(pr){var r=pr.querySelector("ol").getBoundingClientRect(),m=innerHeight*.55,k=0;fill.style.height=Math.min(100,Math.max(0,(m-r.top)/r.height*100))+"%";lis.forEach(function(l,i){var on=l.getBoundingClientRect().top<m;l.classList.toggle("on",on);if(on)k=i});pim.forEach(function(x,i){x.classList.toggle("on",i==k)});pnb.textContent=("00"+(k+1)).slice(-3)}q=false}
var q=false;addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
h.addEventListener("focusin",function(){if(h.classList.contains("fix"))h.classList.add("solid")});
if(!rm&&"IntersectionObserver" in window){d.documentElement.classList.add("js");var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});all(".sh,.ab>*,.nums>*,.srow li,.why>*,.pr,.tm3>*,.prd>*,.offs>*,.bars,.faq details").forEach(function(e){if(e.getBoundingClientRect().top>innerHeight){e.classList.add("rv");io.observe(e)}})}
// Results slider
var sl=$(".sld");if(sl)all(".ar button").forEach(function(b){b.addEventListener("click",function(){sl.scrollBy({left:b.dataset.d*(sl.firstElementChild.offsetWidth+20),behavior:rm?"auto":"smooth"})})});
all(".sw input").forEach(function(c){c.addEventListener("change",function(){[].forEach.call(c.closest(".pr").querySelectorAll(".ex"),function(x){x.hidden=!c.checked})})});
// Contact page: choose the full brief or a quick message
var tb=all(".tabs button");tb.forEach(function(b,i){b.addEventListener("click",function(){tb.forEach(function(x){var s=x==b;x.setAttribute("aria-selected",s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute("aria-controls")).hidden=!s});$(".steps").classList.toggle("dim",i==1)});b.addEventListener("keydown",function(e){if(/Arrow(Left|Right)/.test(e.key)){var o=tb[1-i];o.click();o.focus()}})});
var jn=$("#join");if(jn)jn.addEventListener("submit",function(e){e.preventDefault();var v=$("#je").value.trim();try{if(/^\S+@\S+\.\S+$/.test(v))sessionStorage.setItem("e65email",v)}catch(x){}location.href="/contact/"});
// Short message form
var f=$("#quick");if(f)f.addEventListener("submit",function(e){e.preventDefault();var v={},st=f.querySelector(".stat"),b=f.querySelector("button");["name","email","service","org","message"].forEach(function(n){v[n]=f.elements[n].value.trim()});
if(!v.name||!v.email||!v.message){st.textContent="Please add your name, email address and a short message.";f.elements[!v.name?"name":!v.email?"email":"message"].focus();return}
if(!/^\S+@\S+\.\S+$/.test(v.email)){st.textContent="Please check your email address.";f.elements.email.focus();return}
var tx="Service: "+(v.service||"Not stated")+"\nOrganisation: "+(v.org||"Not stated")+"\n\n"+v.message;b.disabled=true;st.textContent="Sending your message...";
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"48b516ef-c4d2-4a1f-9804-167f45517ecb",subject:"New website message: "+v.name,from_name:"E65web Studio website",name:v.name,email:v.email,botcheck:"",message:tx})}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();st.textContent="Thank you, "+v.name+". We have received your message and will reply to "+v.email+" soon.";b.disabled=false}).catch(function(){b.disabled=false;st.textContent="We could not send that from here, so your email app will open instead.";location.href="mailto:e65web@gmail.com?subject="+encodeURIComponent("New project: "+v.name)+"&body="+encodeURIComponent(tx)})});
})();
