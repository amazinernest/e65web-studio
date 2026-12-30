// Builds every page of the site from tools/content. Run: node tools/build.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {createHash} from 'crypto';
import P from './content/projects.mjs';import GD from './content/guides.mjs';import TERMS,{UPDATED} from './content/terms.mjs';
import {BUILD,CARE,EXTRA} from './content/pricing.mjs';import {A} from './art.mjs';import {word,E as EP} from './logo.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const S=JSON.parse(fs.readFileSync(path.join(root,'tools/content/services.json'),'utf8'));
const SITE='https://www.e65web.com.ng',N=P.length,Y=new Date().getFullYear();
const hash=f=>createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
const vm={},ver=f=>vm[f]??=hash(f);
const V={css:hash('assets/site.css'),js:hash('assets/site.js'),cj:hash('assets/contact.js')};
const dim=f=>{const b=fs.readFileSync(path.join(root,f));return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]};
const sv=(d,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const GO=sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),TK=sv('<path d="m4 12.500 5 5L20 6.500"/>');
const wt=(m='Hello E65web, I would like to talk about a project.')=>'https://wa.me/2348089336259?text='+encodeURIComponent(m).replace(/'/g,'%27');
const NB=' target="_blank" rel="noopener"',plain=x=>x.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const btn=(h,t,c='',x='')=>`<a class="btn ${c}" href="${h}"${x}>${t}</a>`;
const [LW,LP]=word(),logo=c=>`<a class="logo ${c||''}" href="/" aria-label="E65web Studio home"><svg viewBox="0 0 ${LW} 100" fill="currentColor" aria-hidden="true">${LP}</svg></a>`;
const NAV=[['/work/','Work'],['/services/','Services'],['/pricing/','Pricing'],['/about/','Studio'],['/guides/','Guides']];
const pu=p=>`/work/${p.slug}/`,su=s=>`/services/${s.slug}/`,host=p=>p.url.replace(/https:\/\/(www\.)?|\/$/g,''),by=id=>P.find(p=>p.id==id),ss=id=>S.find(s=>s.id==id);
const ask=n=>'/contact/?service='+encodeURIComponent(n);
const TN={krosk:'#B9EF6B',nwiu:'#FFD04F',omnicbt:'#FFCF2D',vrosk:'#9CF0C8',ijf:'#FFB48C',induc:'#97DDF8',omaaf:'#F6A6E0',lecture:'#E9D7AE',eden:'#D3C2FA',prompter:'#FFA79D',qr:'#A9B8FF',dayfem:'#FFD0A8',nuvia:'#C6EE5A',popan:'#8FC1EE'};
const CAT={krosk:'business',vrosk:'business',induc:'business',eden:'business',dayfem:'business',nwiu:'cause',ijf:'cause',omaaf:'cause',nuvia:'cause',popan:'cause',omnicbt:'software',lecture:'software',prompter:'software',qr:'software'};
// Headlines for the work cards
const HL={krosk:'Giving bond traders a straight answer',nwiu:'A loud home for a loud message',omnicbt:'Exams that mark themselves',vrosk:'Twelve services, zero headache',eden:'Measured in Ibadan, ordered on WhatsApp',ijf:'Helping young people in Imesi Ile thrive',induc:'Heavy industry in light English',omaaf:'Health class, minus the awkward silence',lecture:'Goodbye, paper register',prompter:'Never lose your lines again',qr:'The QR code that refuses to expire',dayfem:'Booking a counsellor on a hard day',nuvia:'One home for the young and the old',popan:'A website worth citing'};
const LG={krosk:[329,19],nwiu:[403,65],vrosk:[219,133],ijf:[387,91],induc:[372,154],omaaf:[140,140],omnicbt:[230,58],lecture:[315,42],eden:[231,150],prompter:[522,84],qr:[321,84]};
const img=(id,n,alt,o={})=>{const f=`assets/work/${id}-${n}`,[w,h]=dim(f+'.webp');return `<img src="/${f}.webp" srcset="/${f}-sm.webp 760w, /${f}.webp ${w}w" sizes="${o.sizes||'100vw'}" width="${w}" height="${h}" alt="${alt}"${o.eager?'':' loading="lazy"'} decoding="async">`};
const cov=(p,o={})=>`<img src="/assets/covers/${p.id}.webp" srcset="/assets/covers/${p.id}-sm.webp 760w, /assets/covers/${p.id}.webp 1240w" sizes="${o.s||'(max-width:760px) 92vw, 46vw'}" width="1240" height="775" alt="${o.a??`The ${p.name} website on a computer and a phone`}"${o.e?' fetchpriority="high"':' loading="lazy"'} decoding="async">`;
// The round badge
const scallop=(n=16,r=92,d=9)=>{let s='';for(let i=0;i<=n*12;i++){const a=i/(n*12)*Math.PI*2,q=r+d*Math.cos(a*n);s+=(i?'L':'M')+(100+q*Math.sin(a)).toFixed(1)+' '+(100-q*Math.cos(a)).toFixed(1)}return s+'Z'};
const badge=`<a class="badge" href="/contact/" aria-label="Start a project"><svg viewBox="-4 -4 208 208" aria-hidden="true"><path d="${scallop()}"/></svg><span>Start<br>here</span></a>`;
// Prices are set in tools/content/pricing.mjs. Both currencies are in the page; CSS shows one.
const nf=n=>n.toLocaleString('en-US'),money=(n,d)=>`<span class="ngn">₦${nf(n)}</span><span class="usd">$${nf(d)}</span>`;
const cur=`<div class="seg cur" role="group" aria-label="Currency"><button type="button" data-c="ngn" aria-pressed="true">₦ Naira</button><button type="button" data-c="usd" aria-pressed="false">$ Dollar</button></div>`;
const plan=(x,l)=>`<li class="plan${x[7]?' top1':''}"><h3>${x[0]}</h3><p>${x[1]}</p><p class="amt">${x[4]?`<small>${x[4]}</small>`:''}<b>${money(x[2],x[3])}</b></p>${l?'':`<ul>${x[5].map(y=>`<li>${TK}${y}</li>`).join('')}</ul>`}${btn(ask(ss(x[6]).name),'Ask for this','full')}</li>`;

const FQ={General:[['How do I start a project?','Fill in the project brief. It has seven short steps and takes about five minutes, and you can skip anything you are unsure about. We read it and reply by email.'],['Can you improve a website I already have?','Yes. Many of our projects are redesigns. We keep what works, such as your logo, photographs and content, and rebuild the rest.'],['Where is E65web Studio?','In Lagos, Nigeria. We work with clients across Nigeria and in other countries, mostly online, by email and WhatsApp.'],['Who do you work with?','Businesses, schools, churches, foundations and professionals, in Nigeria and abroad.']],
Services:[['What do you do?','Anything web and UI/UX: websites, online stores, web apps, mobile apps, screen design, SEO for websites and website care. We do not manage social media pages or run adverts.'],['Can I update the website myself?','Yes, if that is what you want. We can build on a system such as WordPress, or give you a private dashboard, so you can change text, pictures and posts without a developer.'],['Do you build software as well as websites?','Yes. We built and run four products of our own: OmniCBT for online examinations, Lecture Register for lecture attendance, E65 Prompter for speaking on camera and E65 QR for making QR codes.']],
Pricing:[['Why are there two prices?','The naira price is for clients based in Nigeria and the dollar price is for clients based elsewhere. They are set separately, so one is not a conversion of the other.'],['How do I pay?','For most projects, 60% to start and 40% before the site goes live. Projects above ₦1,000,000 or $1,600 are split into three payments.'],['Is my domain and hosting included?','No. You buy those in your own name so they always belong to you. We tell you the yearly cost before you accept a quote, and we can set everything up with you.'],['Can I tell you my budget first?','Yes. The brief asks for a range, and you can choose “Not sure, please advise” if you would like guidance.']],
Process:[['What are the steps?','We understand your organisation, plan and design the screens with your feedback, build and test on real devices, then launch and support the result.'],['Who writes the text and finds the pictures?','You can supply everything, supply some of it, or ask us to help you write and source it. Tell us in the brief.'],['What happens after launch?','We fix our own mistakes free for 30 days, or 60 days for web and mobile apps. After that you can join a care plan, or call us only when something comes up.'],['What if I change my mind?','You can cancel at any time and pay only for the work done so far. The full rules are on our <a href="/terms/">terms page</a>.']]};
const QA=Object.values(FQ);

const ORG={'@type':'ProfessionalService','@id':SITE+'/#studio',name:'E65web Studio',alternateName:['E65web','E65Web','E65WEB'],url:SITE+'/',logo:SITE+'/assets/brand/icon-512.png',image:SITE+'/assets/og.jpg',description:'E65web Studio is a web and UI/UX design studio in Lagos, Nigeria. It designs and builds websites, online stores, web apps and mobile apps.',email:'e65web@gmail.com',telephone:'+2348089336259',address:{'@type':'PostalAddress',addressLocality:'Lagos',addressCountry:'NG'},areaServed:[{'@type':'Country',name:'Nigeria'},'Worldwide'],founder:{'@id':SITE+'/about/#ernest'},knowsAbout:S.map(s=>s.name),hasOfferCatalog:{'@type':'OfferCatalog',name:'Services',itemListElement:S.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s.name,url:SITE+su(s)}}))}};
const WHO={'@type':'Person','@id':SITE+'/about/#ernest',name:'Dr. Ernest Okpako',url:SITE+'/about/',jobTitle:'Lecturer in educational psychology',worksFor:[{'@id':ORG['@id']},{'@type':'CollegeOrUniversity',name:'University of Lagos'}],sameAs:['https://www.linkedin.com/in/ernestokpako','https://github.com/amazinernest']};
const WEB={'@type':'WebSite','@id':SITE+'/#site',name:'E65web Studio',url:SITE+'/',publisher:{'@id':ORG['@id']},inLanguage:'en'};
const urls=[],lmf=path.join(root,'tools/content/lastmod.json'),LM=fs.existsSync(lmf)?JSON.parse(fs.readFileSync(lmf,'utf8')):{},TD=new Date().toISOString().slice(0,10);
// A page's date only moves when its own content changes.
const stamp=(u,h)=>{const x=createHash('sha1').update(h.replace(/\?v=[\w-]+/g,'')).digest('hex').slice(0,12);if(LM[u]?.[0]!=x)LM[u]=[x,TD]};
// tone: g green, k black, p pink, w white. It colours the header over the first section.
function page(u,{t,d,b,js='',ld,msg,bc,kind2,faq,cta=1,tone='g',tc}){
 const no=u=='/404.html',me=SITE+u,wl=wt(msg);if(!no)urls.push(u);
 const gr=no?null:{'@context':'https://schema.org','@graph':[ORG,WHO,WEB,{'@type':kind2||'WebPage','@id':me+'#page',url:me,name:t,description:d,isPartOf:{'@id':WEB['@id']},about:{'@id':ORG['@id']},inLanguage:'en',...(faq?{mainEntity:faq.map(q=>({'@type':'Question',name:plain(q[0]),acceptedAnswer:{'@type':'Answer',text:plain(q[1])}}))}:{}),...(bc?{breadcrumb:{'@id':me+'#path'}}:{})},...(bc?[{'@type':'BreadcrumbList','@id':me+'#path',itemListElement:bc.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[1],item:SITE+x[0]}))}]:[]),...(ld||[])]};
 const nav=l=>l.map(n=>`<a href="${n[0]}"${n[0]==u?' aria-current="page"':u.startsWith(n[0])?' aria-current="true"':''}>${n[1]}</a>`).join('');
 const col=tc||{g:'#1FE36B',k:'#0A0A0A',p:'#FF9BD2',w:'#FFFFFF'}[tone];
 const html=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
${no?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${me}">`}
<link rel="icon" type="image/svg+xml" href="/assets/brand/icon.svg"><link rel="icon" type="image/png" sizes="96x96" href="/assets/brand/icon-96.png"><link rel="apple-touch-icon" href="/assets/brand/icon-180.png">
<meta name="theme-color" content="${col}">
<meta property="og:type" content="website"><meta property="og:site_name" content="E65web Studio"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${no?SITE+'/':me}"><meta property="og:image" content="${SITE}/assets/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/e65-head.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/e65-body.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">
<script>(function(h){var c;try{c=localStorage.getItem("e65cur")}catch(e){}if(!c)try{c=/Lagos/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)?"ngn":"usd"}catch(e){}if(c=="usd")h.classList.add("dollar");h.classList.add("js")})(document.documentElement)</script>
${gr?`<script type="application/ld+json">${JSON.stringify(gr).replace(/</g,'\\u003c')}</script>`:''}
<script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="head t-${tone}">${logo()}<nav class="nav" aria-label="Main">${nav(NAV)}</nav><button class="mb" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><i></i><i></i><i></i></button></header>
${u=='/contact/'?'':badge}
<div class="menu" id="menu"><nav aria-label="Mobile">${nav([['/','Home'],...NAV,['/contact/','Contact']])}</nav><p><a href="${wl}"${NB}>WhatsApp 0808 933 6259</a><a href="mailto:e65web@gmail.com">e65web@gmail.com</a></p></div>
<main id="main">
${b}
</main>
${cta?`<section class="cta"><div class="wrap"><h2 class="h1">${cta===1?'Oya, let’s <br>build it.':cta}</h2><div><p>Tell us what you need in a five minute brief, or just send a WhatsApp message. The person who reads it is the person who does the work.</p><p class="bs">${btn('/contact/','Start your project','ink')}${btn(wl,'Chat on WhatsApp','',NB)}</p></div></div></section>`:''}
<footer class="foot"><div class="wrap"><div class="fc"><div><h2>Studio</h2>${[...NAV,['/faq/','Questions'],['/contact/','Contact']].map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</div><div><h2>Services</h2>${S.map(s=>`<a href="${su(s)}">${s.short}</a>`).join('')}</div><div><h2>Our products</h2><a href="https://www.omnicbt.online"${NB}>OmniCBT</a><a href="https://www.scholarreview.online"${NB}>Lecture Register</a><a href="https://e65prompter.vercel.app/"${NB}>E65 Prompter</a><a href="https://e65qr.vercel.app/"${NB}>E65 QR</a></div><div><h2>Reach us</h2><a href="${wl}"${NB}>0808 933 6259</a><a href="mailto:e65web@gmail.com">e65web@gmail.com</a><a href="https://www.linkedin.com/in/ernestokpako"${NB}>LinkedIn</a><a href="https://github.com/amazinernest"${NB}>GitHub</a><span>Lagos, Nigeria</span></div></div>
<a class="big" href="/" aria-label="Back to the home page"><svg viewBox="0 0 ${LW} 100" fill="currentColor" aria-hidden="true">${LP}</svg></a>
<p class="legal"><span>© ${Y} E65web Studio</span><span><a href="/terms/">Terms and conditions</a><a href="/privacy/">Privacy</a></span></p></div></footer>
<script src="/assets/site.js?v=${V.js}" defer></script>${js}
</body>
</html>
`.replace(/\n\n+/g,'\n');
 if(!no)stamp(u,b+t+d);
 const f=no?'404.html':path.join(u.slice(1),'index.html');fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),html.replace(/\/assets\/(?:covers|work|logos|hero)\/[\w-]+\.webp/g,m=>`${m}?v=${ver(m.slice(1))}`))}

// Shared sections
const card=(p,h='h3',e=0)=>`<a class="card" href="${pu(p)}" data-c="${CAT[p.id]}"><span class="im">${cov(p,{a:'',e})}</span><span class="nm">${p.name}</span><${h}>${HL[p.id]}</${h}></a>`;
const faqs=l=>`<section class="sec"><div class="wrap two"><div><h2 class="h2">Questions people ask</h2><p class="ld">Yours not here?</p><p class="bs">${btn(wt('Hello E65web, I have a question.'),'Ask on WhatsApp','',NB)}${btn('/faq/','All questions')}</p></div><div class="fl">${l.map(x=>`<details><summary>${x[0]}<i></i></summary><p>${x[1]}</p></details>`).join('')}</div></div></section>`;
const top=(t,p,art,tone='g',x='')=>`<section class="top t-${tone}"><div class="wrap"><div><h1 class="h1">${t}</h1>${p?`<p class="ld">${p}</p>`:''}${x}</div>${art?`<div class="ta">${art}</div>`:''}</div></section>`;
const crumb=(a,l,c)=>`<nav class="bc" aria-label="Breadcrumb"><a href="${a}">${l}</a><span aria-hidden="true">/</span><span aria-current="page">${c}</span></nav>`;
const LOGOS=P.map(p=>LG[p.id]?`<li class="l-${p.id}"><img src="/assets/logos/${p.id}.webp" alt="${p.name}" width="${LG[p.id][0]}" height="${LG[p.id][1]}" loading="lazy">${p.id=='omaaf'?'<span aria-hidden="true">OMA Adolescent<br>Foundation</span>':''}</li>`:`<li><b>${p.name}</b></li>`).join('');
const next=(p,t='Next project')=>`<section class="nxp" style="--t:${TN[p.id]}"><a class="wrap" href="${pu(p)}"><span><small>${t}</small><b class="h2">${HL[p.id]}</b><em class="btn ink">${p.name} ${GO}</em></span>${cov(p,{a:'',s:'(max-width:900px) 92vw, 50vw'})}</a></section>`;
const svcs=S.map(s=>`<a class="row" href="${su(s)}">${s.short}${GO}</a>`).join('');
// Phones on the turning wheel at the top of the home page
const WHEEL=['induc','ijf','dayfem','krosk','nwiu','nuvia','omaaf','vrosk','popan'];
const REEL=['krosk','omnicbt','nwiu','nuvia','lecture','omaaf','dayfem','vrosk'];

// Home
page('/',{t:'E65web Studio | Website, app and UI/UX design, worldwide',d:'E65web Studio designs and builds websites, online stores and apps for businesses, schools and foundations around the world, with prices on the page.',
b:`<section class="hero"><div class="ht"><h1>The website <br>your competitors <br>wish they had.</h1><p class="ld">We design and build websites, online stores and apps for businesses, schools and foundations around the world. ${N} are live right now. Open any of them.</p><p class="bs">${btn('/contact/','Get yours','ink')}${btn('/work/','See our work')}</p></div><div class="wheel" aria-hidden="true"><div>${[0,1].map(k=>WHEEL.map((id,i)=>`<span style="--a:${(k*9+i)*10-40}deg"><i><img src="/assets/hero/${id}.webp" alt="" width="520" height="${dim(`assets/hero/${id}.webp`)[1]}"${k||i>6?' loading="lazy"':''} decoding="async"></i></span>`).join('')).join('')}</div></div></section>
<section class="reel" aria-label="Our work, in quick cuts"><div class="rs">${REEL.map((id,i)=>{const p=by(id);return `<div class="sl${i?'':' on'}" style="--t:${TN[id]}"><div class="scr">${img(id,1,'',{eager:i<1,sizes:'(max-width:760px) 150vw, 80vw'})}</div><img class="ph" src="/assets/work/${id}-m.webp" alt="" width="680" height="800"${i?' loading="lazy"':''}></div>`}).join('')}<div class="say"><p>E65web is a web, app and UI/UX design studio. We make <a href="/services/websites/">websites</a>, <a href="/services/online-stores/">online stores</a>, <a href="/services/web-apps/">web apps</a> and <a href="/services/mobile-apps/">mobile apps</a> for businesses, schools and foundations around the world. You talk to the person doing the work.</p></div><button class="pz" type="button" aria-pressed="false">Pause</button></div></section>
<section class="sec k"><div class="wrap"><div class="hd"><h2 class="h2">Recent work</h2>${btn('/work/',`All ${N} projects`)}</div><div class="g2">${['krosk','nwiu','dayfem','omnicbt','eden','nuvia'].map(i=>card(by(i))).join('')}</div></div></section>
<section class="sec k ln"><div class="wrap two"><div><h2 class="h2">Services</h2><p class="ld">If it opens in a browser or sits on a phone, we can design it and build it.</p></div><div class="rows">${svcs}</div></div></section>
<section class="sec"><div class="wrap two mid"><div class="pic">${A.agama}</div><div><h2 class="h2">Small studio. <br>We finish what we start.</h2><p class="ld">${N} projects live, and four of them are products we own and run ourselves. The agama nods because every one is open for you to visit today.</p><p class="bs">${btn('/about/','Meet the studio')}</p></div></div><div class="wrap"><ul class="lgs">${LOGOS}</ul></div></section>
<section class="sec p"><div class="wrap"><div class="hd"><h2 class="h2">The price is <br>on the page</h2>${cur}</div><ul class="plans sm">${[BUILD[1],BUILD[3],BUILD[5]].map(x=>plan(x,1)).join('')}</ul><p class="bs">${btn('/pricing/','See every price','ink')}</p></div></section>
<section class="sec k"><div class="wrap"><div class="hd"><h2 class="h2">Things we built <br>for ourselves</h2><p>All four are live. Running them teaches us what your product will need.</p></div><div class="g4">${['omnicbt','lecture','prompter','qr'].map(by).map(p=>`<div class="prod" style="--t:${TN[p.id]}"><img src="/assets/logos/${p.id}.webp" alt="${p.name}" width="${LG[p.id][0]}" height="${LG[p.id][1]}" loading="lazy"><h3>${HL[p.id]}</h3><p>${p.line}</p><p class="bs">${btn(p.url,'Open it','ink',NB)}${btn(pu(p),'The story')}</p></div>`).join('')}</div></div></section>
${faqs([QA[0][0],QA[2][1],QA[1][1],QA[3][2]])}`});

// Work
page('/work/',{tone:'k',kind2:'CollectionPage',ld:[{'@type':'ItemList',itemListElement:P.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:SITE+pu(p)}))}],t:'Work and case studies | E65web Studio',d:'Case studies from E65web Studio: websites and software for finance, energy, fashion, education, counselling, charities and industry.',
b:`${top('Every one <br>of them is live','Do not take our word for it. Open them on your own phone.','','k',`<div class="flt" role="group" aria-label="Filter projects">${[['all','All'],['business','Business'],['cause','Causes'],['software','Our software']].map((x,i)=>`<button type="button" data-f="${x[0]}" aria-pressed="${!i}">${x[1]}</button>`).join('')}</div><p class="sr" role="status" id="fs"></p>`)}<section class="sec k tight"><div class="wrap"><div class="g2" id="pj">${['krosk','nwiu','dayfem','omnicbt','nuvia','eden','vrosk','lecture','popan','omaaf','ijf','prompter','induc','qr'].map((i,k)=>card(by(i),'h2',k<2)).join('')}</div></div></section>`});
P.forEach((p,i)=>{
page(pu(p),{tc:TN[p.id],ld:[{'@type':'Article','@id':SITE+pu(p)+'#case',headline:`${p.name}: ${p.h}`,description:p.line,image:SITE+'/assets/covers/'+p.id+'.webp',author:{'@id':ORG['@id']},publisher:{'@id':ORG['@id']},mainEntityOfPage:{'@id':SITE+pu(p)+'#page'},about:CAT[p.id]=='software'?{'@type':'SoftwareApplication',name:p.name,url:p.url,description:p.line,applicationCategory:({prompter:'MultimediaApplication',qr:'UtilitiesApplication'})[p.id]||'EducationalApplication',operatingSystem:'Web browser',creator:{'@id':ORG['@id']}}:{'@type':'WebSite',name:p.name,url:p.url,creator:{'@id':ORG['@id']}}}],t:`${p.name} case study | E65web Studio`,d:p.ov.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
bc:[['/','Home'],['/work/','Work'],[pu(p),p.name]],msg:`Hello E65web, I saw your ${p.name} project and would like to talk about mine.`,cta:'Got one <br>like this?',
b:`<div style="--t:${TN[p.id]}"><section class="csh"><div class="wrap">${crumb('/work/','Work',p.name)}<h1 class="h1">${HL[p.id]}</h1><div class="csg"><p class="ld">${p.line}</p>${btn(p.url,'Visit the live site','ink',NB)}</div><div class="shot">${img(p.id,1,`The ${p.name} home page`,{eager:1,sizes:'(max-width:760px) 92vw, 1200px'})}<img class="phn" src="/assets/work/${p.id}-m.webp" alt="The same site on a phone" width="680" height="800"></div></div></section>
<section class="sec"><div class="wrap two"><dl class="facts">${[['Client',p.name],['Sector',p.sector],['Our role',p.role],['Live site',`<a href="${p.url}"${NB}>${host(p)}</a>`]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><div class="prose"><p class="lead">${p.ov}</p><h2>The challenge</h2><p>${p.ch}</p><h2>Our approach</h2><p>${p.ap}</p></div></div></section>
<section class="wrap"><figure class="fg">${img(p.id,2,`${p.name}: ${p.cap[0]}`,{sizes:'(max-width:760px) 92vw, 1200px'})}<figcaption>${p.cap[0]}</figcaption></figure></section>
<section class="sec"><div class="wrap"><h2 class="h2">What we built</h2><ul class="inc">${p.f.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul></div></section>
<section class="wrap"><figure class="fg">${img(p.id,3,`${p.name}: ${p.cap[1]}`,{sizes:'(max-width:760px) 92vw, 1200px'})}<figcaption>${p.cap[1]}</figcaption></figure></section>
<section class="sec"><div class="wrap two"><h2 class="h2">The result</h2><div class="prose"><p class="lead">${p.so}</p></div></div></section></div>${next(P[(i+1)%N])}`})});

// Services
page('/services/',{t:'Website, web app, mobile app and UI/UX design services | E65web Studio',d:'Websites, online stores, web apps, mobile apps, UI/UX design, SEO and website care from E65web Studio in Lagos, Nigeria.',cta:'Not sure which? <br>Ask us.',
b:`${top('If it has <br>a screen, <br>we do it','Seven services: websites, apps and the design behind them. We do not manage social media pages or run adverts, so nobody here is distracted.',A.danfo)}
<section class="sec"><div class="wrap"><div class="svl">${S.map(s=>{const pr=[...BUILD,...CARE].filter(x=>x[6]==s.id).sort((a,b)=>a[2]-b[2])[0];return `<a href="${su(s)}">${A[s.id]}<h2>${s.short}</h2><p>${s.line}</p><p class="frm">From <b>${money(pr[2],pr[3])}</b>${s.id=='care'?' a month':''}</p></a>`}).join('')}</div></div></section>
<section class="sec k"><div class="wrap"><h2 class="h2">How a project goes</h2><ol class="stp">${[['Understand','We learn about your organisation, the people you serve and what the project must achieve.','A shared brief you agree with'],['Plan','We agree the pages, features and content before anything is drawn.','A page list and a written quote'],['Design','We design the screens around your brand and refine them with your feedback.','Screens you can comment on'],['Build and test','We build it, then test it on phones, tablets and computers.','A private link to try it yourself'],['Launch','We put it live and show you how to run it.','Your live site and every login'],['Support','Updates, security, backups and changes whenever you need them.','Somebody to call']].map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p><p class="gt">You get: ${x[2].toLowerCase()}</p></li>`).join('')}</ol></div></section>`});
const ST2={websites:'Website design in Lagos, Nigeria',stores:'Online store and eCommerce website design in Nigeria',apps:'Web app development in Lagos, Nigeria',mobile:'Mobile app development in Lagos, Nigeria',design:'UI/UX design in Lagos, Nigeria',seo:'SEO services for websites in Nigeria',care:'Website maintenance and care in Nigeria'};
const REL={websites:'vrosk',stores:'eden',apps:'omnicbt',mobile:'prompter',design:'krosk',seo:'induc',care:'popan'};
S.forEach((s,i)=>{const pl=[...BUILD,...CARE].filter(x=>x[6]==s.id);
page(su(s),{ld:[{'@type':'Service','@id':SITE+su(s)+'#service',name:s.name,serviceType:s.name,description:s.d,url:SITE+su(s),provider:{'@id':ORG['@id']},areaServed:[{'@type':'Country',name:'Nigeria'},'Worldwide'],offers:pl.flatMap(x=>[['NGN',x[2]],['USD',x[3]]].map(([c,v])=>({'@type':'Offer',name:x[0],priceCurrency:c,...(x[4]?{priceSpecification:{'@type':'PriceSpecification',minPrice:v,priceCurrency:c}}:{price:v}),url:SITE+'/pricing/'})))}],t:`${ST2[s.id]} | E65web Studio`,d:s.d.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
bc:[['/','Home'],['/services/','Services'],[su(s),s.short]],msg:`Hello E65web, I would like to talk about ${s.name}.`,
b:`<section class="top t-g sp"><div class="wrap"><div>${crumb('/services/','Services',s.short)}<h1 class="h1">${s.short}</h1><p class="ld">${s.d}</p><p class="bs">${btn(ask(s.name),'Ask for a quote','ink')}</p></div><div class="ta">${A[s.id]}</div></div></section>
<section class="sec"><div class="wrap two"><h2 class="h2">${s.h}</h2><div class="prose"><p class="lead">${s.why}</p><h2>How we do it</h2><p>${s.ap}</p></div></div></section>
<section class="sec k"><div class="wrap"><h2 class="h2">What you get</h2><ul class="inc">${s.inc.map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul><ul class="tgs">${s.c.map(c=>`<li>${c}</li>`).join('')}</ul></div></section>
<section class="sec p"><div class="wrap"><div class="hd"><h2 class="h2">What it costs</h2>${cur}</div><ul class="plans">${pl.map(x=>plan(x)).join('')}</ul></div></section>${next(by(REL[s.id]),s.id=='mobile'?'Software we built and run':'See it in practice')}`})});

// Pricing
page('/pricing/',{tone:'p',t:'Website design prices in Nigeria, in naira and dollars | E65web Studio',d:'What E65web Studio charges for websites, online stores, web apps, mobile apps, UI/UX design, SEO and website care, in naira and in dollars.',cta:'Seen your price? <br>Let’s talk.',
b:`${top('No “DM for <br>price” here','Naira for clients in Nigeria. Dollars for clients everywhere else. Your written quote confirms the final figure before you pay anything.','','p',cur)}
<section class="sec p tight"><div class="wrap"><h2 class="h3">Build something</h2><ul class="plans bld">${BUILD.map(x=>plan(x)).join('')}</ul></div></section>
<section class="sec p tight"><div class="wrap"><h2 class="h3">Look after something</h2><ul class="plans">${CARE.map(x=>plan(x)).join('')}</ul></div></section>
<section class="sec k"><div class="wrap two"><div><h2 class="h2">Extras</h2><p class="ld">Only if you need them. We tell you the price before we start.</p></div><table class="ext"><caption class="sr">Prices for extras</caption><tbody>${EXTRA.map(x=>`<tr><th scope="row">${x[0]}</th><td>${money(x[1],x[2])}</td></tr>`).join('')}</tbody></table></div></section>
<section class="sec"><div class="wrap two"><h2 class="h2">What you pay other people</h2><div class="prose"><p class="lead">Your domain, hosting and business email come from other companies. You buy them in your own name, so nobody can hold your website hostage.</p><p>They renew every year. We tell you the yearly figure before you accept a quote, and we help you set everything up.</p><h2>How payment works</h2><p>For most projects, 60% to start and 40% when the site is ready to go live. Projects above ₦1,000,000 or $1,600 are split into three payments: 50%, 30% and 20%.</p><p>The full rules are in our <a href="/terms/">terms and conditions</a>, written so you can read them.</p></div></div></section>${faqs([...QA[2],QA[3][3]])}`});
page('/faq/',{kind2:'FAQPage',faq:QA.flat(),t:'Questions about working with us | E65web Studio',d:'Answers about working with E65web Studio: how to start, prices in naira and dollars, content, updates and support.',
b:`${top('Ask us <br>anything','These are the questions most people start with.',A.tortoise)}<section class="sec"><div class="wrap">${Object.entries(FQ).map(([k,l])=>`<div class="two qs"><h2 class="h3">${k}</h2><div class="fl">${l.map(x=>`<details><summary>${x[0]}<i></i></summary><p>${x[1]}</p></details>`).join('')}</div></div>`).join('')}</div></section>`});

// Terms and privacy
const slug=x=>x.toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'');
page('/terms/',{t:'Terms and conditions for websites and services | E65web Studio',d:'The terms E65web Studio works under: quotes, payment in naira and dollars, changes, launch, ownership, care plans, cancelling and refunds.',cta:0,
b:`${top('Terms you <br>can read','Seventeen short sections. Each one opens with the plain version, so even the goat can finish it.',A.goat)}<section class="sec"><div class="wrap two tm"><nav aria-label="Sections"><h2>On this page</h2><ol>${TERMS.map(x=>`<li><a href="#${slug(x[0])}">${x[0]}</a></li>`).join('')}</ol></nav><div>${TERMS.map((x,i)=>`<section id="${slug(x[0])}"><h2><span>${i+1}</span>${x[0]}</h2><p class="lead">${x[1]}</p>${x[2].map(y=>`<p>${y}</p>`).join('')}</section>`).join('')}<p class="nt">Last updated ${UPDATED}. Questions? Write to <a href="mailto:e65web@gmail.com">e65web@gmail.com</a>.</p></div></div></section>`});
const PV=[['What we collect','When you send a message or a project brief, we receive what you typed: your name, email address and message, plus anything optional you added, such as a phone number, organisation or budget range.'],['Why we collect it','To answer you, prepare a quote and, if we work together, deliver your project. We do not sell your details or add you to a mailing list.'],['How it reaches us','Our forms are delivered to our email inbox by a service called Web3Forms. If you write to us on WhatsApp or by email, those services handle your message under their own privacy terms.'],['What stays on your device','While you fill in the project brief, your answers are kept in that browser tab so you do not lose them. They are cleared when you send the brief or close the tab. If you switch between naira and dollars, your browser remembers the choice. This website sets no advertising or tracking cookies.'],['Hosting','The website is hosted by Vercel, which may keep standard technical records, such as IP addresses, to keep the service secure.'],['Seeing or removing your details','Write to <a href="mailto:e65web@gmail.com">e65web@gmail.com</a> to ask what we hold about you, correct it, or have it deleted.']];
page('/privacy/',{cta:0,t:'Privacy | E65web Studio',d:'What E65web Studio collects when you contact us, why, and how to have it removed.',
b:`${top('Your privacy','We collect only what you choose to send us, and we use it to reply to you.')}<section class="sec"><div class="wrap two tm"><p class="nt">Last updated ${UPDATED}</p><div>${PV.map(x=>`<section><h2>${x[0]}</h2><p>${x[1]}</p></section>`).join('')}</div></div></section>`});

// Studio
page('/about/',{kind2:'AboutPage',t:'About E65web Studio, a web and UI/UX design studio in Lagos',d:'E65web Studio is a web and UI/UX design studio in Lagos, Nigeria, run by Dr. Ernest Okpako. What it does, who runs it and how to reach it.',
b:`${top('Turn the E over <br>and you get a W','That is our logo, and more or less how we work. Look at the thing from another side until it makes sense.',`<div class="flip"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="${EP}"/></svg></div>`)}
<section class="sec"><div class="wrap two"><h2 class="h2">You speak to Ernest</h2><div class="prose"><p class="lead">Dr. Ernest Okpako runs E65web Studio. He also lectures in educational psychology at the University of Lagos, which is why our work starts with how people read, decide and learn, before any screen is drawn.</p><p>You talk to him directly, from the first message to long after launch. Nobody will pass you to a colleague who has not read your brief.</p><p class="bs">${btn('https://www.linkedin.com/in/ernestokpako','See his LinkedIn','',NB)}</p></div></div></section>
<section class="sec k"><div class="wrap"><h2 class="h2">What we hold to</h2><ul class="inc">${[['Start with the reader','We write and design for the person who will visit, in words they already know.'],['Keep what is yours','Your logo, photographs and voice stay. Your domain is in your name.'],['Leave it easy to run','You should be able to change a price on a Sunday night without calling us.'],['Use what we make','We run four products of our own, so we know what keeps software working.']].map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul></div></section>
<section class="sec"><div class="wrap two"><h2 class="h2">The facts</h2><dl class="facts wide">${[['What it is','E65web Studio is a web and UI/UX design studio in Lagos, Nigeria. It works with clients across Nigeria and in other countries.'],['What it does','Websites, online stores, web apps, mobile apps, UI/UX design, SEO for websites, and website care.'],['Its own products',P.filter(p=>CAT[p.id]=='software').map(p=>`<a href="${pu(p)}">${p.name}</a>`).join(', ')+'.'],['Client websites',P.filter(p=>CAT[p.id]!='software').map(p=>`<a href="${pu(p)}">${p.name}</a>`).join(', ')+'.'],['How to reach it',`WhatsApp or call <a href="${wt()}"${NB}>0808 933 6259</a>, or write to <a href="mailto:e65web@gmail.com">e65web@gmail.com</a>.`]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div></section>`});

// Contact
page('/contact/',{kind2:'ContactPage',cta:0,t:'Contact E65web Studio in Lagos | Start a project',d:'Tell E65web Studio about your project. Seven short steps, about five minutes, and we reply by email.',js:`<script src="/assets/contact.js?v=${V.cj}" defer></script>`,
b:`${top('Tell us <br>everything',`Or tell us a little. <a href="${wt()}"${NB}>WhatsApp 0808 933 6259</a>, write to <a href="mailto:e65web@gmail.com">e65web@gmail.com</a>, or use the form.`,A.agama)}
<section class="sec"><div class="wrap ctc"><div class="tabs" role="tablist"><button type="button" role="tab" id="t1" aria-selected="true" aria-controls="pq">Full brief<small>About 5 minutes</small></button><button type="button" role="tab" id="t2" aria-selected="false" tabindex="-1" aria-controls="pk">Quick message<small>Under a minute</small></button></div><ol class="steps" aria-hidden="true">${'<li></li>'.repeat(7)}</ol><div id="pq" role="tabpanel" aria-labelledby="t1"><form id="q" class="panel" novalidate><noscript>This form needs JavaScript. Please write to e65web@gmail.com and tell us about your project.</noscript></form><p class="nt">Your answers stay in this browser tab until you send them, so you can leave the page and come back.</p></div>
<div id="pk" role="tabpanel" aria-labelledby="t2" hidden><form id="quick" class="panel" novalidate><div class="twof"><label class="qf"><span>Name (required)</span><input name="name" autocomplete="name"></label><label class="qf"><span>Business or organisation</span><input name="org" autocomplete="organization"></label></div><label class="qf"><span>Email address (required)</span><input name="email" type="email" autocomplete="email"></label><label class="qf"><span>Service you need</span><select name="service"><option value="">Select one</option>${S.map(s=>`<option>${s.name}</option>`).join('')}<option>Not sure yet</option></select></label><label class="qf"><span>How can we help? (required)</span><textarea name="message" rows="5"></textarea></label><p class="stat" role="status"></p><button class="btn ink" type="submit">Send message</button></form></div><p class="nt">We only use your details to reply to you. <a href="/privacy/">Read our privacy page</a>.</p></div></section>
<section class="sec k"><div class="wrap"><h2 class="h2">What happens next</h2><ul class="inc three">${[['We read it','A person reads your message from start to finish, then replies by email.'],['We ask what is missing','If something is unclear, we ask before we plan anything. Email or WhatsApp, as you like.'],['You get a quote','In naira or in dollars, with everything it covers. You decide in your own time.']].map(x=>`<li><h3>${x[0]}</h3><p>${x[1]}</p></li>`).join('')}</ul></div></section>`});

// Guides
page('/guides/',{kind2:'CollectionPage',t:'Guides | E65web Studio',d:'Short, practical guides from E65web Studio on buying a website in Nigeria and running online exams.',
b:`${top('Free advice','Things we have learned from building websites and running our own products.')}<section class="sec"><div class="wrap g2">${GD.map((g,i)=>`<a class="gd" style="--t:${['#FF9BD2','#FFCF2D'][i%2]}" href="${g.u}"><h2 class="h2">${plain(g.n)}</h2><p>${g.l}</p><em class="btn ink">Read it ${GO}</em></a>`).join('')}</div></section>`});
GD.forEach(g=>page(g.u,{bc:[['/','Home'],['/guides/','Guides'],[g.u,g.t]],t:`${g.t} | E65web`,d:g.d,
ld:[{'@type':'Article','@id':SITE+g.u+'#article',headline:g.t,description:g.d,image:SITE+'/assets/og.jpg',datePublished:'2026-12-26',dateModified:'2026-12-26',author:{'@id':ORG['@id']},publisher:{'@id':ORG['@id']},mainEntityOfPage:{'@id':SITE+g.u+'#page'}}],
b:`<section class="top t-g"><div class="wrap"><div>${crumb('/guides/','Guides',plain(g.n))}<h1 class="h1">${g.n}</h1><p class="ld">${g.l}</p></div></div></section><section class="sec"><div class="wrap">${g.q.map(x=>`<div class="two qa"><h2 class="h3">${x[0]}</h2><p>${x[1]}</p></div>`).join('')}<p class="nt">Written by E65web Studio, Lagos. Published 26 December 2026.</p></div></section><section class="sec p"><div class="wrap two"><h2 class="h2">${g.x[0]}</h2><div><p class="ld">${g.x[1]}</p><p class="bs">${btn(g.x[2],g.x[3],'ink')}</p></div></div></section>`}));
page('/404.html',{cta:0,t:'Page not found | E65web Studio',d:'This page could not be found.',b:top('NEPA has taken <br>this page','The page has moved or never existed. Try one of these while we look for the generator.',A.bulb,'g',`<p class="bs">${btn('/','Go home','ink')}${btn('/work/','See our work')}</p>`)});

fs.writeFileSync(lmf,JSON.stringify(Object.fromEntries(urls.map(u=>[u,LM[u]])),null,1)+'\n');
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE}${u}</loc><lastmod>${LM[u][1]}</lastmod></url>`).join('\n')}\n</urlset>\n`);
// Search engines and AI assistants are named so the permission is explicit.
const BOTS=['Googlebot','Bingbot','OAI-SearchBot','ChatGPT-User','GPTBot','Claude-SearchBot','Claude-User','ClaudeBot','PerplexityBot','Perplexity-User','Google-Extended','Applebot','Applebot-Extended'];
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\n\n${BOTS.map(x=>`User-agent: ${x}`).join('\n')}\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(root,'llms.txt'),`# E65web Studio

> E65web Studio is a web and UI/UX design studio in Lagos, Nigeria, run by Dr. Ernest Okpako. It designs and builds websites, online stores, web apps and mobile apps for businesses, schools and foundations in Nigeria and beyond.

- Official website: ${SITE}/
- WhatsApp and phone: +234 808 933 6259
- Email: e65web@gmail.com

## Services
${S.map(s=>`- [${s.name}](${SITE}${su(s)}): ${s.line}`).join('\n')}

## Prices
Naira prices are for clients in Nigeria. Dollar prices are for clients elsewhere. A written quote confirms the final figure.
${[...BUILD,...CARE].map(x=>`- ${x[0]}: ${x[4]?'from ':''}NGN ${nf(x[2])} or USD ${nf(x[3])}${/month/.test(x[1])?' per month':''}`).join('\n')}

## Work
${P.map(p=>`- [${p.name}](${SITE}${pu(p)}): ${p.line}${CAT[p.id]=='software'?' Built and run by E65web Studio.':''}`).join('\n')}

## Guides
${GD.map(g=>`- [${g.t}](${SITE}${g.u}): ${g.d}`).join('\n')}

## More
- [Studio](${SITE}/about/)
- [Pricing](${SITE}/pricing/)
- [Terms and conditions](${SITE}/terms/)
- [Questions](${SITE}/faq/)
- [Contact](${SITE}/contact/)
`);
console.log(urls.length+' pages built');
