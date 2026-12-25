(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Links from the previous version of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/ballotly/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/marketing-seo/",social:"/services/social-media/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var h=$(".head"),mb=$(".mb"),mn=$(".menu"),wa=$(".wa"),hm=$(".hero"),last=scrollY;
function all(q){return [].slice.call(d.querySelectorAll(q))}
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
d.addEventListener("keydown",function(e){if(e.key=="Escape"&&mn.classList.contains("on")){menu(false);mb.focus()}});
d.addEventListener("click",function(e){if(mn.classList.contains("on")&&!h.contains(e.target))menu(false)});
// Lagos time in the header
var ck=$("#clock");function clock(){try{ck.textContent=new Intl.DateTimeFormat("en-GB",{weekday:"long",hour:"numeric",minute:"2-digit",hour12:true,timeZone:"Africa/Lagos"}).format(new Date()).replace(/ (am|pm)$/,function(x){return x.toUpperCase()})}catch(e){}}clock();setInterval(clock,20000);
// The story fills in as it is read
var lit=$(".lit"),ws=[];
if(lit&&!rm){(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType==3){var f=d.createDocumentFragment();c.data.split(/(\s+)/).forEach(function(w){if(!w.trim()){f.append(w);return}var s=d.createElement("s");s.textContent=w;ws.push(s);f.append(s)});c.replaceWith(f)}else walk(c)})})(lit)}
function tick(){var y=scrollY,o=mn.classList.contains("on");if(hm)wa.classList.toggle("off",y<innerHeight*.6);
if(!o){if(y<130){h.classList.remove("fix","solid")}else if(y>400&&Math.abs(y-last)>5){h.classList.add("fix");h.classList.toggle("solid",y<last)}}last=y;
if(ws.length){var r=lit.getBoundingClientRect(),p=(innerHeight*.86-r.top)/(innerHeight*.36+r.height*.6),n=Math.ceil(p*ws.length);ws.forEach(function(s,i){s.classList.toggle("on",i<n)})}q=false}
var q=false;addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
h.addEventListener("focusin",function(){if(h.classList.contains("fix"))h.classList.add("solid")});
// Sections ease in once
if(!rm&&"IntersectionObserver" in window){d.documentElement.classList.add("js");var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});all(".hd:not(.lit),.wk,.tri>*,.svs>*,.rs>*,.ap li,.pr>*,.faq>*,.aws").forEach(function(e){if(e.getBoundingClientRect().top>innerHeight){e.classList.add("rv");io.observe(e)}})}
// Pricing switch
all(".tog button").forEach(function(b){b.addEventListener("click",function(){all(".tog button").forEach(function(x){x.setAttribute("aria-pressed",x==b);$("#inc-"+x.dataset.t).hidden=x!=b})})});
// Project preview follows the list
var pv=all(".pv img");all(".aws a").forEach(function(a){["mouseenter","focus"].forEach(function(v){a.addEventListener(v,function(){pv.forEach(function(m,i){m.classList.toggle("on",i==a.dataset.i)})})})});
// Short message form
var f=$("#quick");if(f)f.addEventListener("submit",function(e){e.preventDefault();var v={},st=f.querySelector(".stat"),b=f.querySelector("button");["name","email","service","budget","message"].forEach(function(n){v[n]=f.elements[n].value.trim()});
if(!v.name||!v.email||!v.message){st.textContent="Please add your name, email address and a short message.";f.elements[!v.name?"name":!v.email?"email":"message"].focus();return}
if(!/^\S+@\S+\.\S+$/.test(v.email)){st.textContent="Please check your email address.";f.elements.email.focus();return}
var tx="Service: "+(v.service||"Not stated")+"\nBudget: "+(v.budget||"Not stated")+"\n\n"+v.message;b.disabled=true;st.textContent="Sending your message...";
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"48b516ef-c4d2-4a1f-9804-167f45517ecb",subject:"New website message: "+v.name,from_name:"E65web Studio website",name:v.name,email:v.email,botcheck:"",message:tx})}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;f.reset();st.textContent="Thank you, "+v.name+". We have received your message and will reply to "+v.email+" soon.";b.disabled=false}).catch(function(){b.disabled=false;st.textContent="We could not send that from here, so your email app will open instead.";location.href="mailto:e65web@gmail.com?subject="+encodeURIComponent("New project: "+v.name)+"&body="+encodeURIComponent(tx)})});
})();
