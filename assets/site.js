(function(){
var d=document,$=function(s){return d.querySelector(s)},rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
// Links from the previous version of the site used addresses such as /#services
var old={services:"/services/",work:"/work/",about:"/about/",contact:"/contact/",omnicbt:"/work/omnicbt/",ballotly:"/work/ballotly/",induc:"/work/induc-nigeria/",acourze:"/work/",websites:"/services/websites/",design:"/services/ui-ux-design/",mobile:"/services/mobile-apps/",marketing:"/services/marketing-seo/",social:"/services/social-media/",maintenance:"/services/maintenance/"};
var hk=location.hash.slice(1);if(location.pathname=="/"&&old.hasOwnProperty(hk)){location.replace(old[hk]);return}
var h=$(".head"),mb=$(".mb"),mn=$(".menu"),wa=$(".wa"),hm=$(".hero.home"),last=scrollY;
function menu(o){mn.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu");d.body.style.overflow=o?"hidden":"";if(o)h.classList.remove("up")}
mb.addEventListener("click",function(){menu(mb.getAttribute("aria-expanded")!="true")});
d.addEventListener("keydown",function(e){if(e.key=="Escape"&&mn.classList.contains("on")){menu(false);mb.focus()}});
matchMedia("(min-width:1081px)").addEventListener("change",function(e){if(e.matches)menu(false)});
h.addEventListener("focusin",function(){h.classList.remove("up")});
// Hero: one project at a time, and the page takes on that project's colours
if(hm){var sl=[].slice.call(hm.querySelectorAll(".slide")),tb=[].slice.call(hm.querySelectorAll(".tabs button")),hold=$(".hold"),n=sl.length,cur=0,T,playing=!rm,over=false;
var show=function(k){cur=(k+n)%n;sl.forEach(function(s,i){var p=(i-cur+n)%n;if(p>n/2)p-=n;s.dataset.p=p;if(p){s.tabIndex=-1;s.setAttribute("aria-hidden","true")}else{s.removeAttribute("tabindex");s.removeAttribute("aria-hidden")}});
tb.forEach(function(b,i){b.setAttribute("aria-pressed",i==cur)});var d0=sl[cur].dataset;hm.style.setProperty("--bg",d0.bg);hm.style.setProperty("--fg",d0.fg);h.style.setProperty("--hf",d0.fg);arm()};
var arm=function(){clearTimeout(T);var go=playing&&!over&&!d.hidden&&scrollY<innerHeight*.7;hm.classList.toggle("play",go);if(go)T=setTimeout(function(){show(cur+1)},6000)};
var setPlay=function(v){playing=v;hold.setAttribute("aria-label",v?"Pause slideshow":"Play slideshow");arm()};
tb.forEach(function(b,i){b.addEventListener("click",function(){setPlay(false);show(i)})});
sl.forEach(function(s,i){s.addEventListener("click",function(e){if(i!=cur){e.preventDefault();setPlay(false);show(i)}})});
hold.addEventListener("click",function(){setPlay(!playing)});
var st=$(".stage"),x0=null;st.addEventListener("mouseenter",function(){over=true;arm()});st.addEventListener("mouseleave",function(){over=false;arm()});
st.addEventListener("touchstart",function(e){x0=e.touches[0].clientX},{passive:true});st.addEventListener("touchend",function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){setPlay(false);show(cur+(dx<0?1:-1))}});
d.addEventListener("visibilitychange",arm);var seen=true;addEventListener("scroll",function(){var v=scrollY<innerHeight*.7;if(v!=seen){seen=v;arm()}},{passive:true});
setPlay(playing)}
// The opening statement fills in as it is read
var lit=$(".lit"),ws=[];
if(lit&&!rm){(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType==3){var f=d.createDocumentFragment();c.data.split(/(\s+)/).forEach(function(w){if(!w.trim()){f.append(w);return}var s=d.createElement("span");s.textContent=w;ws.push(s);f.append(s)});c.replaceWith(f)}else walk(c)})})(lit)}
function tick(){var y=scrollY;h.classList.toggle("solid",y>60);if(hm)wa.classList.toggle("off",y<innerHeight*.5);if(!mn.classList.contains("on")&&Math.abs(y-last)>6){h.classList.toggle("up",y>last&&y>300);last=y}
if(ws.length){var r=lit.getBoundingClientRect(),p=(innerHeight*.86-r.top)/(innerHeight*.42+r.height*.5),n=Math.ceil(p*ws.length);ws.forEach(function(s,i){s.classList.toggle("on",i<n)})}q=false}
var q=false;addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
})();
