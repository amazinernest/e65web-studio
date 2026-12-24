// Builds every page of the site from tools/content. Run: node tools/build.mjs
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {createHash} from 'crypto';
import P from './content/projects.mjs';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const S=JSON.parse(fs.readFileSync(path.join(root,'tools/content/services.json'),'utf8'));
const SITE='https://www.e65web.com.ng',N=P.length;
const hash=f=>createHash('sha1').update(fs.readFileSync(path.join(root,f))).digest('hex').slice(0,8);
const V={css:hash('assets/site.css'),js:hash('assets/site.js'),cj:hash('assets/contact.js')};
const dim=f=>{const b=fs.readFileSync(path.join(root,f));return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]};
const AR='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
const RING='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M13.6 4.6A6.5 6.5 0 1 1 9.4 1.7"/><path d="M10.4 5.6H7.6a2.4 2.4 0 0 0 0 4.8h2.8M5.4 8h5" stroke-width="1.5"/></svg>';
const WA='<svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M16.01 2.93A13.07 13.07 0 0 0 2.93 16a12.94 12.94 0 0 0 1.75 6.53L2.84 29.16l6.8-1.78A12.93 12.93 0 0 0 16.01 29 13.07 13.07 0 0 0 29.08 16 13.07 13.07 0 0 0 16.01 2.93Zm7.6 18.4c-.32.9-1.87 1.72-2.58 1.83s-1.35.26-2.17-.14a19.7 19.7 0 0 1-4.4-2.7 17.16 17.16 0 0 1-3.6-4c-.94-1.25-1-2.61-.1-3.65a1.68 1.68 0 0 1 1.2-.58h.73c.32 0 .63.01.82.63.24.72.83 2.55.9 2.74.08.18.14.4.03.64s-.16.37-.32.57-.33.44-.47.6c-.17.17-.34.36-.15.7s.9 1.5 1.94 2.43a8.83 8.83 0 0 0 2.81 1.7c.35.17.55.15.75-.09s.87-1 1.1-1.36.46-.3.78-.18 2.02.95 2.37 1.13.58.26.66.4c.1.14.1.83-.22 1.73Z"/></svg>';
const lab=(t,n)=>`<p class="lab">${RING}${n?`(0${n}) `:''}${t}</p>`;
const btn=(h,t,c='',x='')=>`<a class="btn ${c}" href="${h}"${x}>${t}<i>${AR}</i></a>`;
const lnk=(h,t)=>`<a class="lnk" href="${h}">${t} ${AR}</a>`;
const img=(id,n,alt,o={})=>{const f=`assets/work/${id}-${n}`,[w,h]=dim(f+'.webp');return `<img ${o.cls?`class="${o.cls}" `:''}src="/${f}${o.sm?'-sm':''}.webp"${o.sm?'':` srcset="/${f}-sm.webp 760w, /${f}.webp ${w}w" sizes="${o.sizes||'100vw'}"`} width="${w}" height="${h}" alt="${alt}"${o.eager?'':' loading="lazy"'} decoding="async">`};
const on=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.3?'#07130D':'#fff'};
const vars=p=>`--bg:${p.bg};--fg:${p.fg};--ac:${p.accent};--on:${on(p.accent)}`;
const pu=p=>`/work/${p.slug}/`,su=s=>`/services/${s.slug}/`,host=p=>p.url.replace(/https:\/\/(www\.)?|\/$/g,'');
const NAV=[['/','Home'],['/work/','Work'],['/services/','Services'],['/about/','About'],['/contact/','Contact']];
const logo='<a class="logo" href="/" aria-label="E65web Studio home"><img src="/assets/img-88a4db87.png" alt="" width="40" height="40"><span>E65web Studio</span></a>';
const urls=[];
function page(u,{t,d,b,js='',og='/assets/og.jpg',ld}){
 const cur=NAV.map(n=>`<a href="${n[0]}"${n[0]==u?' aria-current="page"':n[0]!='/'&&u.startsWith(n[0])?' aria-current="true"':''}>${n[1]}</a>`).join('');
 const nf=u=='/404.html';if(!nf)urls.push(u);
 const html=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${t}</title>
<meta name="description" content="${d}">
${nf?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${SITE}${u}">`}
<link rel="icon" type="image/png" href="/assets/img-88a4db87.png">
<meta name="theme-color" content="#07130D">
<meta property="og:type" content="website"><meta property="og:site_name" content="E65web Studio"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${SITE}${nf?'/':u}"><meta property="og:image" content="${SITE}${og}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/schibsted.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">
${ld?`<script type="application/ld+json">${JSON.stringify(ld)}</script>`:''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="head"><div class="wrap">${logo}<nav class="nav" aria-label="Main">${cur}</nav>${btn('/contact/','Start a project','lt')}<button class="mb" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button></div></header>
<div class="menu" id="menu"><nav aria-label="Mobile">${cur}</nav><p><a href="mailto:e65web@gmail.com">e65web@gmail.com</a><a href="https://wa.me/2348089336259" target="_blank" rel="noopener">WhatsApp 0808 933 6259</a></p></div>
<main id="main">
${b}
</main>
<footer class="foot"><div class="wrap">
<div class="cta"><div>${lab('Let’s talk')}<h2>Have a project in mind?<br>Let’s make it <em>work.</em></h2></div><div class="r">${btn('/contact/','Start a project','mt')}<a href="mailto:e65web@gmail.com">e65web@gmail.com</a></div></div>
<div class="fg"><div>${logo}<p>Digital experiences. Built with purpose. For organisations in Nigeria and beyond.</p></div>
<div><h3>Pages</h3><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h3>Services</h3><ul>${S.map(s=>`<li><a href="${su(s)}">${short[s.id]}</a></li>`).join('')}</ul></div>
<div><h3>Contact</h3><ul><li><a href="mailto:e65web@gmail.com">e65web@gmail.com</a></li><li><a href="https://wa.me/2348089336259" target="_blank" rel="noopener">WhatsApp 0808 933 6259</a></li><li><a href="/contact/">Send a project brief</a></li></ul></div></div>
<div class="word" aria-hidden="true">e65web</div>
<div class="legal"><span>© ${new Date().getFullYear()} E65web Studio. All rights reserved.</span><span>Digital experiences. Built with purpose.</span></div>
</div></footer>
<a class="wa" href="https://wa.me/2348089336259" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${WA}</a>
<script src="/assets/site.js?v=${V.js}" defer></script>${js}
</body>
</html>
`.replace(/\n\n+/g,'\n');
 const f=nf?'404.html':path.join(u.slice(1),'index.html');fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),html)}
const short={websites:'Websites',design:'UI/UX Design',mobile:'Mobile Apps',marketing:'Marketing and SEO',social:'Social Media',maintenance:'Maintenance'};
const oneline={websites:'Corporate sites, online stores and platforms, built to be easy to update.',design:'Interfaces that make sense to people from the first tap.',mobile:'Android and iOS apps designed around what your users need.',marketing:'Search, advertising and content that bring the right people to you.',social:'Planning, design and account management for a steady presence.',maintenance:'Updates, backups and security, so your site stays healthy.'};
const rows=`<div class="rows">${S.map((s,i)=>`<a href="${su(s)}"><span class="n">0${i+1}</span><h3>${short[s.id]}</h3><p>${oneline[s.id]}</p><span class="rnd">${AR}</span></a>`).join('')}</div>`;
const shot=(p,h)=>`<a class="shot" href="${pu(p)}" style="${vars(p)}"><span class="pill">${h=='h2'?p.tags.join(', '):'Latest project'}</span>${img(p.id,1,'',{cls:'pic',sizes:'(max-width:700px) 150vw, 60vw'})}<span class="ft"><span><${h} class="h-m">${p.name}</${h}><p>${p.line}</p></span><span class="rnd">${AR}</span></span></a>`;
const by=id=>P.find(p=>p.id==id);
// Home
const H=['nwiu','ijf','krosk','omaaf','omnicbt'].map(by);
const F=P.slice(0,4);
page('/',{t:'E65web Studio | Digital experiences. Built with purpose.',d:'E65web designs and builds websites, web platforms and mobile apps for businesses and organisations in Nigeria and beyond.',
ld:{'@context':'https://schema.org','@type':'ProfessionalService',name:'E65web Studio',url:SITE+'/',logo:SITE+'/assets/img-88a4db87.png',image:SITE+'/assets/og.jpg',email:'e65web@gmail.com',telephone:'+2348089336259',areaServed:'NG'},
b:`<section class="hero home" style="--bg:${H[0].bg};--fg:${H[0].fg}" aria-label="Introduction">
<div class="wrap intro"><h1>Websites and software organisations run on.</h1><div class="say"><p>From a trading desk in Lagos to a global movement for women. Clear design, solid engineering and care after launch.</p><div class="act">${btn('/contact/','Start a project','lt')}<a class="btn ol" href="/work/">See our work</a></div></div></div>
<div class="stage">${H.map((p,i)=>`<a class="slide" href="${pu(p)}" data-bg="${p.bg}" data-fg="${p.fg}" data-p="${i>H.length/2?i-H.length:i}"${i?' tabindex="-1" aria-hidden="true"':''}>${img(p.id,1,`${p.name} website. Read the case study.`,{eager:1,sizes:'(max-width:700px) 86vw, 62vw'})}</a>`).join('')}</div>
<div class="wrap pick"><div class="tabs" role="group" aria-label="Choose a project">${H.map((p,i)=>`<button type="button" aria-pressed="${!i}"><i></i><span>${p.name}</span></button>`).join('')}</div><button class="hold" type="button" aria-label="Pause slideshow"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path class="pa" d="M4 3h3v10H4zM9 3h3v10H9z"/><path class="pl" d="M4.5 2.5v11l9-5.5z"/></svg></button></div></section>
<section class="sec"><div class="wrap split">${lab('About',1)}<div><h2 class="h-l lit">We help organisations explain what they do, serve the people who need them and <em>grow with confidence.</em> From the first idea to the finished product, design and technology stay in the same room.</h2><p style="margin-top:22px">${lnk('/about/','More about the studio')}</p>
<div class="duo"><div class="card"><p class="big">${N} live</p><p class="cap" style="margin:4px 0 22px">Projects you can open and use right now.</p><ul class="live" style="margin-top:auto">${P.slice(0,6).map(p=>`<li><a href="${p.url}" target="_blank" rel="noopener">${host(p)} ${AR}</a></li>`).join('')}</ul></div>${shot(by('nwiu'),'h3')}</div></div></div></section>
<section class="sec paper"><div class="wrap"><div class="split">${lab('Why E65web',2)}<div><h2 class="h-l">Good technology should make your work easier, from the first message to long after launch.</h2><p class="sub">You should always know what is happening, who to ask and what comes next.</p></div></div>
<div class="why"><div class="card"><div><h3>A clear start</h3><p class="t">Answer a few questions and we understand what you need.</p></div><div><p class="cap">Your project brief</p><p class="num">5<span> minutes</span></p><div class="bar7" aria-hidden="true">${'<i></i>'.repeat(7)}</div><p class="ends"><span>About you</span><span>Send</span></p></div></div>
<div class="card"><div><h3>Direct contact</h3><p class="t">Write to us where you already talk to people.</p></div><div class="chat"><a href="https://wa.me/2348089336259" target="_blank" rel="noopener">WhatsApp 0808 933 6259 ${AR}</a><a href="mailto:e65web@gmail.com">e65web@gmail.com ${AR}</a></div></div>
<div class="card"><div><h3>Care after launch</h3><p class="t">Your site is looked after once it goes live.</p></div><div><p class="cap" style="margin-bottom:12px">What maintenance covers</p><div class="six">${['Monitor','Update','Secure','Backup','Optimise','Report'].map(x=>`<span>${x}</span>`).join('')}</div></div></div></div></div></section>
<section class="sec"><div class="wrap stackg"><div class="stk">${lab('Selected work',3)}<h2 class="h-xl">Case studies</h2><p style="color:var(--body)">Websites and products for finance, energy, education and causes that matter.</p><p class="cnt"><b>${N}</b><span>projects<br>live today</span></p>${btn('/work/','See all work')}</div>
<div class="stack">${F.map((p,i)=>`<article class="sc" style="--i:${i};${vars(p)}"><div class="r1"><div class="tg">${p.tags.map(x=>`<span class="pill">${x}</span>`).join('')}</div><span class="no">0${i+1} / 0${F.length}</span></div><div class="r2"><div><h3>${p.name}</h3><p>${p.line}</p></div>${btn(pu(p),'View case','lt',` aria-label="View the ${p.name} case study"`)}</div>${img(p.id,1,`${p.name} home page`,{cls:'pic',sizes:'(max-width:1080px) 92vw, 60vw'})}</article>`).join('')}</div></div></section>
<section class="sec dark"><div class="wrap"><div class="split">${lab('Process',4)}<div><h2 class="h-l">Good work rarely comes from guesswork. It comes from <em>asking first.</em></h2><p class="sub">We learn how your organisation works, agree a plan, then design and build. You see the work as it takes shape.</p></div></div>
<ol class="proc">${[['Understand','We learn about your organisation, the people you serve and what this project must achieve.','A shared brief'],['Plan','We agree the pages, features and content, so everyone knows what is being made.','A clear structure'],['Design','We design the screens around your brand and refine them with your feedback.','Screens you can see'],['Build','We build, test and launch, then stay close for support.','A live product']].map((x,i)=>`<li><em aria-hidden="true">0${i+1}</em><h3>${x[0]}</h3><p>${x[1]}</p><small>${x[2]}</small></li>`).join('')}</ol></div></section>
<section class="sec paper"><div class="wrap"><div class="split">${lab('Services',5)}<div><h2 class="h-l">Design, development, marketing and ongoing care, handled by one studio.</h2><p class="sub">Choose one service or bring several together. The same people will know how the pieces fit.</p></div></div>${rows}</div></section>
<section class="sec"><div class="wrap"><div class="split">${lab('Clients',6)}<h2 class="h-l">From a trading desk in Lagos to a classroom in Ogbomosho.</h2></div><p class="names">${P.map(p=>`<a href="${pu(p)}">${p.name}</a>`).concat(['AscendWP','Kuboz Digital','Ditrop Inc','CMD Design']).join(', ')}</p></div></section>
<section class="sec" style="padding-top:0"><div class="wrap split"><div>${lab('Questions',7)}<div class="card help"><h3>Not finding what you need?</h3><p>Send us a message. We are happy to answer questions before you commit to anything.</p>${lnk('https://wa.me/2348089336259','Ask on WhatsApp')}</div></div>
<div><h2 class="h-l">Before you start, here is <span style="color:var(--grey)">what most people want to know.</span></h2><div class="faq">${[['How do I start a project?','Fill in the project brief. It has seven short steps and takes about five minutes, and you can skip anything you are unsure about. We read it and reply by email.'],['How much will it cost?','It depends on what you need, so we quote after reading your brief. The form asks for a budget range in naira, and you can choose “Not sure, please advise” if you would like guidance first.'],['Can I update the website myself?','Yes, if that is what you want. We can build on a system such as WordPress, or give you a private dashboard, so you can change text, pictures and posts without a developer.'],['Can you improve a website I already have?','Yes. Many of our projects are redesigns. We keep what works, such as your logo, photographs and content, and rebuild the rest.'],['Who writes the text and finds the pictures?','You can supply everything, supply some of it, or ask us to help you write and source it. Tell us in the brief.'],['What happens after launch?','We offer maintenance that covers updates, security, backups, content changes and monthly reports. You can also call on us only when something comes up.']].map(x=>`<details><summary>${x[0]}<i></i></summary><p>${x[1]}</p></details>`).join('')}</div></div></div></section>`});
// Work
page('/work/',{t:'Work and case studies | E65web Studio',d:'Case studies from E65web Studio: websites and software for finance, energy, education, advocacy and industry.',
b:`<section class="hero page"><div class="wrap">${lab(`${N} live projects`)}<h1 class="h-xl">Work you can open and use.</h1><p class="sub">Every project here is live. Read how we approached it, then visit the site and judge for yourself.</p></div></section>
<section class="sec"><div class="wrap wg">${P.map(p=>shot(p,'h2')).join('')}</div></section>`});
P.forEach((p,i)=>{const nx=P[(i+1)%N];
page(pu(p),{t:`${p.name} case study | E65web Studio`,d:p.ov.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
b:`<section class="hero page case"><div class="wrap"><a class="crumb" href="/work/">${AR} All work</a><h1 class="h-xl">${p.h}</h1><p class="sub">${p.ov}</p>
<dl class="facts"><div><dt>Client</dt><dd>${p.name}</dd></div><div><dt>Sector</dt><dd>${p.sector}</dd></div><div><dt>Our role</dt><dd>${p.role}</dd></div><div><dt>Live site</dt><dd><a href="${p.url}" target="_blank" rel="noopener">${host(p)}</a></dd></div></dl></div></section>
<div class="lift"><div class="wrap"><div class="fig" style="${vars(p)}">${img(p.id,1,`The ${p.name} home page`,{eager:1,sizes:'92vw'})}</div></div></div>
<section class="sec"><div class="wrap story">${[['The challenge',p.ch],['Our approach',p.ap],['The result',p.so]].map((x,j)=>`<div class="split"><h2 class="lab">${RING}(0${j+1}) ${x[0]}</h2><p>${x[1]}</p></div>`).join('')}</div></section>
<section class="wrap figs" aria-label="Screens from the project">${[2,3].map(n=>`<figure><div class="fig" style="${vars(p)}">${img(p.id,n,`${p.name}: ${p.cap[n-2]}`,{sizes:'(max-width:700px) 92vw, 46vw'})}</div><figcaption class="figcap">${p.cap[n-2]}</figcaption></figure>`).join('')}</section>
<section class="sec"><div class="wrap"><div class="split">${lab('Inside the project',4)}<h2 class="h-l">What we built.</h2></div><div class="feat">${p.f.map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
<p style="margin-top:48px">${btn(p.url,'Visit the live site','',' target="_blank" rel="noopener"')}</p></div></section>
<section class="wrap" style="padding-bottom:110px"><a class="next" href="${pu(nx)}"><span><span class="lab">Next project</span><b>${nx.name}</b></span><span class="rnd">${AR}</span></a></section>`})});
// Services
page('/services/',{t:'Services | E65web Studio',d:'Websites, UI/UX design, mobile apps, marketing and SEO, social media and website maintenance from E65web Studio.',
b:`<section class="hero page"><div class="wrap">${lab('Services')}<h1 class="h-xl">Six services. One standard.</h1><p class="sub">Design, development, marketing and ongoing support, delivered by one studio that understands how the pieces fit together.</p></div></section>
<section class="sec" style="padding-top:20px"><div class="wrap">${rows.replace('class="rows"','class="rows" style="margin-top:40px"').replace(/h3>/g,'h2>').replaceAll('<h2>','<h2 class="sv">')}</div></section>`});
const rel={websites:['vrosk','ijf'],design:['omnicbt','krosk'],mobile:['omnicbt','ballotly'],marketing:['krosk','vrosk'],social:['nwiu','omaaf'],maintenance:['nwiu','induc']};
S.forEach((s,i)=>{const nx=S[(i+1)%S.length],show=['websites','design'].includes(s.id);
page(su(s),{t:`${s.name} | E65web Studio`,d:s.d.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
b:`<section class="hero page case"><div class="wrap"><a class="crumb" href="/services/">${AR} All services</a><h1 class="h-xl">${s.h}</h1><p class="sub" style="margin-bottom:36px">${s.d}</p>${btn('/contact/?service='+encodeURIComponent(s.name),'Start a project','mt')}</div></section>
<section class="sec"><div class="wrap story"><div class="split"><h2 class="lab">${RING}(01) Why it matters</h2><p>${s.why}</p></div><div class="split"><h2 class="lab">${RING}(02) Our approach</h2><p>${s.ap}</p></div></div></section>
<section class="sec paper"><div class="wrap"><div class="split">${lab('What is included',3)}<h2 class="h-l">${s.name}</h2></div><div class="feat">${s.inc.map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap split">${lab('Everything we cover',4)}<ul class="cover">${s.c.map(c=>`<li>${c}</li>`).join('')}</ul></div></section>
${show?`<section class="wrap" style="padding-bottom:80px"><h2 class="h-l" style="margin-bottom:32px">Related work</h2><div class="wg">${rel[s.id].map(x=>shot(by(x),'h2')).join('')}</div></section>`:''}
<section class="wrap" style="padding-bottom:110px"><a class="next" href="${su(nx)}"><span><span class="lab">Next service</span><b>${short[nx.id]}</b></span><span class="rnd">${AR}</span></a></section>`})});
// About
page('/about/',{t:'About | E65web Studio',d:'E65web is a digital studio serving businesses, organisations, entrepreneurs and professionals in Nigeria and internationally.',
b:`<section class="hero page"><div class="wrap">${lab('About')}<h1 class="h-xl">A digital studio with a long view.</h1><p class="sub">E65web serves businesses, organisations, entrepreneurs and professionals in Nigeria and internationally. We combine design, technology and strategy to help clients establish, improve and grow their digital presence.</p></div></section>
<div class="lift"><div class="wrap mosaic">${img('omaaf',1,'OMA Adolescent Foundation home page',{eager:1,sizes:'60vw'})}<div>${img('krosk',1,'Krosk Partners home page',{sizes:'40vw'})}${img('ijf',2,'IJF Foundation programme cards',{sizes:'40vw'})}</div></div></div>
<section class="sec"><div class="wrap split">${lab('What we believe',1)}<div><h2 class="h-l lit">We do not simply create websites. We help organisations solve digital problems through <em>thoughtful design</em> and practical technology.</h2><p class="sub">Our ambition is to grow into a reputable company with several service divisions, a strong client base and a portfolio of successful digital products. Two of those products, OmniCBT and Ballotly, are already live.</p></div></div></section>
<section class="sec paper"><div class="wrap"><div class="split">${lab('How we work',2)}<h2 class="h-l">Three things we hold to on every project.</h2></div><div class="feat">${[['Start with the reader','We write and design for the person who will visit, and we use words they already know.'],['Keep what is yours','Your logo, photographs and voice stay. We build around them and never paste over them.'],['Leave it easy to run','A site should be simple to update and well looked after, long after launch day.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap"><div class="split">${lab('Clients',3)}<h2 class="h-l">Organisations we have worked with.</h2></div><p class="names">${P.filter(p=>!['omnicbt','ballotly'].includes(p.id)).map(p=>`<a href="${pu(p)}">${p.name}</a>`).concat(['AscendWP','Kuboz Digital','Ditrop Inc','CMD Design']).join(', ')}</p></div></section>`});
// Contact
page('/contact/',{t:'Start a project | E65web Studio',d:'Tell E65web Studio about your project. Seven short steps, about five minutes, and we reply by email.',js:`<script src="/assets/contact.js?v=${V.cj}" defer></script>`,
b:`<section class="hero page"><div class="wrap">${lab('Contact')}<h1 class="h-xl">Start a project.</h1><p class="sub">Answer a few questions so we understand what you need before we talk. It takes about five minutes, and you can skip anything you are unsure about.</p></div></section>
<section class="sec" style="padding-top:64px"><div class="wrap brief-g"><aside><ol class="steps">${['About you','What you need','Your business','Your project','Inspiration and brand','Budget and timing','Review'].map((x,i)=>`<li><span>0${i+1}</span>${x}</li>`).join('')}</ol><div><p style="color:var(--body)">Prefer to talk first?</p><p>${lnk('https://wa.me/2348089336259','WhatsApp 0808 933 6259')}</p><p>${lnk('mailto:e65web@gmail.com','e65web@gmail.com')}</p></div></aside><form id="q" class="panel" novalidate><noscript>This form needs JavaScript. Please write to e65web@gmail.com and tell us about your project.</noscript></form></div></section>`});
page('/404.html',{t:'Page not found | E65web Studio',d:'This page could not be found.',b:`<section class="hero page"><div class="wrap"><h1 class="h-xl" style="margin-top:0">This page has moved or never existed.</h1><p class="sub" style="margin-bottom:36px">Try the home page, or go straight to our work.</p>${btn('/','Go to the home page','mt')}</div></section>`});
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(urls.length+' pages built');
