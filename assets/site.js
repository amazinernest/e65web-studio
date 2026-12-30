(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches,H=d.documentElement;
function all(q){return [].slice.call(d.querySelectorAll(q))}
// Links from older versions of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/seo/",social:"/services/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var mb=$(".mb"),mn=$(".menu");
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");H.classList.toggle("lock",o)}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
d.addEventListener("keydown",function(e){if(e.key=="Escape"&&mn.classList.contains("on")){menu(false);mb.focus()}});
d.addEventListener("click",function(e){if(e.target.closest(".menu a"))menu(false)});
matchMedia("(min-width:1081px)").addEventListener("change",function(e){if(e.matches)menu(false)});
// The badge turns as you scroll
var bd=$(".badge"),q=false;
var he=$(".hero");function tick(){q=false;if(bd&&he)bd.classList.toggle("off",scrollY<he.offsetHeight*.7);if(bd&&!rm)bd.style.setProperty("--spin",scrollY/9+"deg");}
addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
// The van drives through the headline and the letters jump out of its way
var van=$(".van");if(van&&!rm&&van.animate){var busy=false,seen=true,rd=$(".road"),lt=all(".road b");
var lap=function(first){if(busy||d.hidden)return;busy=true;var v=van.getBoundingClientRect(),W=innerWidth,sp=Math.max(.62,W/1500),fs=parseFloat(getComputedStyle(rd).fontSize),home=v.left,out=W-home+20,back=home+v.width+20;
var jump=function(from,t0){lt.forEach(function(l){var r=l.getBoundingClientRect(),x=r.left+r.width/2,hit=(x-(from+v.width))/sp+t0;if(x<from+v.width*.6)return;if(t0&&x>home)return;l.animate([{transform:"none",easing:"cubic-bezier(.2,.7,.4,1)"},{transform:"translateY("+-fs*.92+"px) rotate("+(Math.random()*24-12)+"deg)",offset:.42,easing:"cubic-bezier(.5,0,.8,.5)"},{transform:"none",offset:.86,easing:"ease-out"},{transform:"translateY("+-fs*.06+"px)",offset:.93},{transform:"none"}],{duration:Math.max(620,v.width/sp*2.300),delay:Math.max(0,hit-120)})})};
var go=function(){jump(-v.width-20,1);van.animate([{transform:"translateX("+-back+"px)"},{transform:"none"}],{duration:back/sp*1.250,easing:"cubic-bezier(.3,.5,.4,1)"}).onfinish=function(){busy=false}};
if(first)go();else{jump(home,0);van.animate([{transform:"none"},{transform:"translateX("+out+"px)"}],{duration:out/sp,easing:"linear",fill:"forwards"}).onfinish=function(e){e.target.cancel();go()}}};
d.fonts.ready.then(function(){lap(1)});van.addEventListener("click",function(){lap()});van.addEventListener("pointerenter",function(e){if(e.pointerType=="mouse")lap()});
new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(rd);setInterval(function(){if(seen)lap()},7000)}
// Sections rise into place the first time they are seen
if(!rm&&"IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});all(".card,.hd,.plan,.prod,.svl a,.inc li,.stp li,.pic,.fg").forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add("rv");io.observe(x)}})}
// Naira or dollars
var cb=all(".cur button");function cur(c,sv){H.classList.toggle("dollar",c=="usd");cb.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.c==c)});if(sv)try{localStorage.setItem("e65cur",c)}catch(e){}}
cb.forEach(function(b){b.addEventListener("click",function(){cur(b.dataset.c,1)})});cur(H.classList.contains("dollar")?"usd":"ngn");
// Project filter
var fb=all(".flt button"),pj=all("#pj .card");fb.forEach(function(b){b.addEventListener("click",function(){var n=0,f=b.dataset.f;pj.forEach(function(p){p.hidden=!(f=="all"||p.dataset.c==f);p.classList.add("in");if(!p.hidden)n++});fb.forEach(function(x){x.setAttribute("aria-pressed",x==b)});$("#fs").textContent=n+" projects shown"})});
// Contact page: choose the full brief or a quick message
var tb=all(".tabs button");tb.forEach(function(b,i){b.addEventListener("click",function(){tb.forEach(function(x){var s=x==b;x.setAttribute("aria-selected",s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute("aria-controls")).hidden=!s});$(".steps").classList.toggle("dim",i==1)});b.addEventListener("keydown",function(e){if(/Arrow(Left|Right)/.test(e.key)){var o=tb[1-i];o.click();o.focus()}})});
// Short message form
var f=$("#quick");if(f)f.addEventListener("submit",function(e){e.preventDefault();var v={},st=f.querySelector(".stat"),b=f.querySelector("button");["name","email","service","org","message"].forEach(function(n){v[n]=f.elements[n].value.trim()});
function bad(n,t){["name","email","message"].forEach(function(k){f.elements[k].removeAttribute("aria-invalid")});st.textContent=t;if(n){f.elements[n].setAttribute("aria-invalid","true");f.elements[n].focus()}}
if(!v.name)return bad("name","Please add your name.");if(!v.email)return bad("email","Please add your email address.");
if(!/^\S+@\S+\.\S+$/.test(v.email))return bad("email","Please check your email address. It should look like name@example.com.");
if(!v.message)return bad("message","Please tell us how we can help.");bad("","");
var tx="Service: "+(v.service||"Not stated")+"\nOrganisation: "+(v.org||"Not stated")+"\n\n"+v.message;b.disabled=true;st.textContent="Sending your message...";
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"48b516ef-c4d2-4a1f-9804-167f45517ecb",subject:"New website message: "+v.name,from_name:"E65web Studio website",name:v.name,email:v.email,botcheck:"",message:tx})}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;var h2=d.createElement("h2"),p=d.createElement("p");h2.className="h-xl";h2.tabIndex=-1;h2.textContent="Thank you, "+v.name+".";p.textContent="We have received your message and will reply to "+v.email+" soon.";f.innerHTML="<div class=\"act\"><a class=\"btn\" href=\"/work/\">See Our Work</a><a class=\"btn ol\" href=\"/\">Back to the Home Page</a></div>";f.classList.add("dn");f.prepend(h2,p);h2.focus()}).catch(function(){b.disabled=false;st.textContent="We could not send that from here, so your email app will open instead.";location.href="mailto:e65web@gmail.com?subject="+encodeURIComponent("New project: "+v.name)+"&body="+encodeURIComponent(tx)})});
})();
