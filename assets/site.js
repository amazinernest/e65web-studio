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
// The opening statement fills in as it is read
var lit=$(".lit"),ws=[];
if(lit&&!rm){(function walk(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType==3){var f=d.createDocumentFragment();c.data.split(/(\s+)/).forEach(function(w){if(!w.trim()){f.append(w);return}var s=d.createElement("span");s.textContent=w;ws.push(s);f.append(s)});c.replaceWith(f)}else walk(c)})})(lit)}
function tick(){var y=scrollY;h.classList.toggle("solid",y>60);if(hm)wa.classList.toggle("off",y<innerHeight*.5);if(!mn.classList.contains("on")&&Math.abs(y-last)>6){h.classList.toggle("up",y>last&&y>300);last=y}
if(ws.length){var r=lit.getBoundingClientRect(),p=(innerHeight*.86-r.top)/(innerHeight*.42+r.height*.5),n=Math.ceil(p*ws.length);ws.forEach(function(s,i){s.classList.toggle("on",i<n)})}q=false}
var q=false;addEventListener("scroll",function(){if(!q){q=true;requestAnimationFrame(tick)}},{passive:true});addEventListener("resize",tick);tick();
})();
