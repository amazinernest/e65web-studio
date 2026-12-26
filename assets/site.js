(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Links from the previous version of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/ballotly/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/marketing-seo/",social:"/services/social-media/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var h=$(".head"),mb=$(".mb"),mn=$(".menu"),wa=$(".wa"),hm=$(".hero"),ft=$(".foot");
function all(q){return [].slice.call(d.querySelectorAll(q))}
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");d.documentElement.classList.toggle("lock",o)}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
d.addEventListener("keydown",function(e){if(e.key=="Escape"&&mn.classList.contains("on")){menu(false);mb.focus()}});
d.addEventListener("click",function(e){if(e.target.closest(".menu a"))menu(false)});
matchMedia("(min-width:1121px)").addEventListener("change",function(e){if(e.matches)menu(false)});
var q=false;function tick(){q=false;h.classList.toggle("on",scrollY>20);wa.classList.toggle("off",hm&&scrollY<innerHeight*.7||ft.getBoundingClientRect().top<innerHeight-60)}
addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
// The floating tiles drift a little with the pointer
if(hm&&!rm&&matchMedia("(hover:hover)").matches){var ts=all(".hero .ti");hm.addEventListener("pointermove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ts.forEach(function(t,i){var k=[26,-20,-30,24][i];t.style.setProperty("--x",x*k+"px");t.style.setProperty("--y",y*k+"px")})})}
// Selected work: the picture follows the name you point at
var sw=all(".show li");sw.forEach(function(l){function on(){sw.forEach(function(x){x.classList.toggle("on",x==l)})}l.addEventListener("pointerenter",on);l.addEventListener("focusin",on)});
// Steps: the line fills as you read down
var tl=$(".tlm ol");if(tl){var tls=all(".tlm li"),line=function(){var r=tl.getBoundingClientRect(),m=innerHeight*.62;tl.style.setProperty("--p",Math.min(1,Math.max(0,(m-r.top)/(r.height-120))));tls.forEach(function(l){l.classList.toggle("on",l.getBoundingClientRect().top<m)})};addEventListener("scroll",function(){requestAnimationFrame(line)},{passive:true});addEventListener("resize",line);line()}
// Service finder
var pb=all(".pick button");pb.forEach(function(b){b.addEventListener("click",function(){pb.forEach(function(x){x.setAttribute("aria-pressed",x==b)});all(".pick a").forEach(function(a){a.hidden=a.id!="pk-"+b.dataset.s})})});
// Project filter
var fb=all(".flt button"),pj=all("#pj .pc");function flt(f){var n=0;pj.forEach(function(p){var s=f=="all"||p.dataset.c==f;p.hidden=!s;if(s)n++});fb.forEach(function(b){b.setAttribute("aria-pressed",b.dataset.f==f)});$("#pj").classList.toggle("all",f=="all");return n}
fb.forEach(function(b){b.addEventListener("click",function(){var n=flt(b.dataset.f);$("#fs").textContent=n+" projects shown"})});
// What the quote covers
var sg=all(".seg button");sg.forEach(function(b,i){b.addEventListener("click",function(){sg.forEach(function(x){x.setAttribute("aria-pressed",x==b)});all(".pl .ex").forEach(function(x){x.hidden=!i})})});
// Contact page: choose the full brief or a quick message
var tb=all(".tabs button");tb.forEach(function(b,i){b.addEventListener("click",function(){tb.forEach(function(x){var s=x==b;x.setAttribute("aria-selected",s);x.tabIndex=s?0:-1;d.getElementById(x.getAttribute("aria-controls")).hidden=!s});$(".steps").classList.toggle("dim",i==1)});b.addEventListener("keydown",function(e){if(/Arrow(Left|Right)/.test(e.key)){var o=tb[1-i];o.click();o.focus()}})});
var jn=$("#join");if(jn)jn.addEventListener("submit",function(e){e.preventDefault();var v=$("#je").value.trim();try{if(/^\S+@\S+\.\S+$/.test(v))sessionStorage.setItem("e65email",v)}catch(x){}location.href="/contact/"});
// Short message form
var f=$("#quick");if(f)f.addEventListener("submit",function(e){e.preventDefault();var v={},st=f.querySelector(".stat"),b=f.querySelector("button");["name","email","service","org","message"].forEach(function(n){v[n]=f.elements[n].value.trim()});
function bad(n,t){["name","email","message"].forEach(function(k){f.elements[k].removeAttribute("aria-invalid")});st.textContent=t;if(n){f.elements[n].setAttribute("aria-invalid","true");f.elements[n].focus()}}
if(!v.name)return bad("name","Please add your name.");if(!v.email)return bad("email","Please add your email address.");
if(!/^\S+@\S+\.\S+$/.test(v.email))return bad("email","Please check your email address. It should look like name@example.com.");
if(!v.message)return bad("message","Please tell us how we can help.");bad("","");
var tx="Service: "+(v.service||"Not stated")+"\nOrganisation: "+(v.org||"Not stated")+"\n\n"+v.message;b.disabled=true;st.textContent="Sending your message...";
fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:"48b516ef-c4d2-4a1f-9804-167f45517ecb",subject:"New website message: "+v.name,from_name:"E65web Studio website",name:v.name,email:v.email,botcheck:"",message:tx})}).then(function(r){return r.json()}).then(function(j){if(!j.success)throw 0;var h2=d.createElement("h2"),p=d.createElement("p");h2.className="h-xl";h2.tabIndex=-1;h2.textContent="Thank you, "+v.name+".";p.textContent="We have received your message and will reply to "+v.email+" soon.";f.innerHTML="<div class=\"act\"><a class=\"btn\" href=\"/work/\">See Our Work</a><a class=\"btn ol\" href=\"/\">Back to the Home Page</a></div>";f.classList.add("dn");f.prepend(h2,p);h2.focus()}).catch(function(){b.disabled=false;st.textContent="We could not send that from here, so your email app will open instead.";location.href="mailto:e65web@gmail.com?subject="+encodeURIComponent("New project: "+v.name)+"&body="+encodeURIComponent(tx)})});
})();
