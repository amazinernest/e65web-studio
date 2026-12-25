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
const WA='<svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M16.01 2.93A13.07 13.07 0 0 0 2.93 16a12.94 12.94 0 0 0 1.75 6.53L2.84 29.16l6.8-1.78A12.93 12.93 0 0 0 16.01 29 13.07 13.07 0 0 0 29.08 16 13.07 13.07 0 0 0 16.01 2.93Zm7.6 18.4c-.32.9-1.87 1.72-2.58 1.83s-1.35.26-2.17-.14a19.7 19.7 0 0 1-4.4-2.7 17.16 17.16 0 0 1-3.6-4c-.94-1.25-1-2.61-.1-3.65a1.68 1.68 0 0 1 1.2-.58h.73c.32 0 .63.01.82.63.24.72.83 2.55.9 2.74.08.18.14.4.03.64s-.16.37-.32.57-.33.44-.47.6c-.17.17-.34.36-.15.7s.9 1.5 1.94 2.43a8.83 8.83 0 0 0 2.81 1.7c.35.17.55.15.75-.09s.87-1 1.1-1.36.46-.3.78-.18 2.02.95 2.37 1.13.58.26.66.4c.1.14.1.83-.22 1.73Z"/></svg>';

const BOLT='<svg class="bolt" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9.6 1 2 9.2h5L6.4 15 14 6.8H9z"/></svg>';
const TICK='<svg class="bolt" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m2.5 8.5 3.6 3.6 7.4-8"/></svg>';
const MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M21 3 3 10l7 3.4L13.500 21z"/><path d="m21 3-11 10.400"/></svg>';
const WAS=WA.replace('width="28" height="28"','');
const CHEV='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.200" aria-hidden="true"><path d="m3.500 6 4.500 4.500L12.500 6"/></svg>';
const SL='<i class="sl" aria-hidden="true"><b>/</b><b>/</b><b>/</b><b>/</b><b>/</b></i>';
const bar=(t,n,c='')=>`<div class="bar ${c}"><span>${t}${SL}</span>${n?`<span>( + ${String(n).padStart(2,'0')} )</span>`:''}</div>`;
const hd=(a,b,c='')=>`<h2 class="hd ${c}">${a}<br><span>${b}</span></h2>`;
const btn=(h,t,c='',x='')=>`<a class="btn ${c}" href="${h}"${x}><span>${t}</span>${AR}</a>`;
const img=(id,n,alt,o={})=>{const f=`assets/work/${id}-${n}`,[w,h]=dim(f+'.webp');return `<img ${o.cls?`class="${o.cls}" `:''}src="/${f}${o.sm?'-sm':''}.webp"${o.sm?'':` srcset="/${f}-sm.webp 760w, /${f}.webp ${w}w" sizes="${o.sizes||'100vw'}"`} width="${w}" height="${h}" alt="${alt}"${o.eager?'':' loading="lazy"'} decoding="async">`};
const on=c=>{const [r,g,b]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b>.3?'#07130D':'#fff'};
const vars=p=>`--bg:${p.bg};--fg:${p.fg};--ac:${p.accent};--on:${on(p.accent)}`;
const pu=p=>`/work/${p.slug}/`,su=s=>`/services/${s.slug}/`,host=p=>p.url.replace(/https:\/\/(www\.)?|\/$/g,'');

const by=id=>P.find(p=>p.id==id);
const NAV=[['/','Home'],['/work/','Work'],['/services/','Services'],['/about/','About'],['/contact/','Contact']];
const logo='<a class="logo" href="/" aria-label="E65web Studio home"><img src="/assets/img-88a4db87.png" alt="" width="42" height="42"><span>E65web Studio</span></a>';
const SOC=[['https://wa.me/2348089336259','WhatsApp',WAS],['https://www.linkedin.com/in/ernestokpako','LinkedIn','<b>in</b>'],['https://github.com/amazinernest','GitHub','<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.530 15.590c.4.070.55-.170.55-.380v-1.340c-2.230.480-2.700-1.070-2.700-1.070-.360-.930-.890-1.170-.890-1.170-.730-.500.060-.490.060-.490.800.060 1.230.830 1.230.830.710 1.220 1.870.870 2.330.660.070-.520.280-.870.500-1.070-1.780-.200-3.640-.890-3.640-3.950 0-.870.310-1.590.820-2.150-.080-.200-.360-1.020.080-2.120 0 0 .670-.210 2.200.820a7.600 7.600 0 0 1 4 0c1.530-1.040 2.200-.820 2.200-.820.440 1.100.160 1.920.080 2.120.510.560.820 1.270.820 2.150 0 3.070-1.870 3.750-3.650 3.950.290.250.540.730.540 1.480v2.200c0 .210.150.460.550.380A8 8 0 0 0 8 0Z"/></svg>'],['mailto:e65web@gmail.com','Email',MAIL]];
const ext=u=>u.startsWith('http')?' target="_blank" rel="noopener"':'';
const inq=c=>`<div class="inq ${c}"><a href="mailto:e65web@gmail.com"><i>${MAIL}</i><span>Project inquiry</span><b>e65web@gmail.com</b></a><a href="https://wa.me/2348089336259" target="_blank" rel="noopener"><i>${WAS}</i><span>WhatsApp</span><b>0808 933 6259</b></a></div>`;
const short={websites:'Websites',design:'UI/UX Design',mobile:'Mobile Apps',marketing:'Marketing and SEO',social:'Social Media',maintenance:'Maintenance'};

const urls=[];
function page(u,{t,d,b,js='',og='/assets/og.jpg',ld,dark=0,pre}){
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
<meta name="theme-color" content="${dark?'#000000':'#EEEEEE'}">
<meta property="og:type" content="website"><meta property="og:site_name" content="E65web Studio"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}"><meta property="og:url" content="${SITE}${nf?'/':u}"><meta property="og:image" content="${SITE}${og}"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/jakarta.woff2" as="font" type="font/woff2" crossorigin>
${pre?`<link rel="preload" as="image" href="${pre}">`:''}
<link rel="stylesheet" href="/assets/site.css?v=${V.css}">
${ld?`<script type="application/ld+json">${JSON.stringify(ld)}</script>`:''}
</head>
<body${dark?' class="on-dark"':''}>
<a class="skip" href="#main">Skip to content</a>
<header class="head"><div class="wrap">${logo}<p class="av"><b><i></i>Available for new projects</b><a href="mailto:e65web@gmail.com">e65web@gmail.com</a></p><p class="tm"><b>Lagos, Nigeria</b><span id="clock">West Africa Time</span></p><button class="mb" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu"><span></span><span></span></button></div>
<div class="menu" id="menu"><nav aria-label="Main">${cur}</nav><div class="mf"><a href="mailto:e65web@gmail.com"><i>${MAIL}</i><span>Project inquiry</span><b>e65web@gmail.com</b></a><a href="https://wa.me/2348089336259" target="_blank" rel="noopener"><i>${WAS}</i><span>WhatsApp</span><b>0808 933 6259</b></a><p>${SOC.slice(1,3).map(x=>`<a href="${x[0]}" aria-label="${x[1]}"${ext(x[0])}>${x[2]}</a>`).join('')}</p></div></div></header>
<main id="main">
${b}
</main>
<footer class="foot"><div class="wrap">
${logo}<ul class="soc">${SOC.map(x=>`<li><a href="${x[0]}"${ext(x[0])}><i>${x[2]}</i>${x[1]}</a></li>`).join('')}</ul>
<div class="fg"><div><h2>Work inquiry</h2><a href="mailto:e65web@gmail.com"><i>${MAIL}</i>e65web@gmail.com</a><a href="https://wa.me/2348089336259" target="_blank" rel="noopener"><i>${WAS}</i>0808 933 6259</a></div>
<div><h3>Learn more</h3><ul>${NAV.slice(1).map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div>
<div><h3>Services</h3><ul>${S.map(s=>`<li><a href="${su(s)}">${short[s.id]}</a></li>`).join('')}</ul></div>
<div><h3>Our products</h3><ul><li><a href="https://www.omnicbt.online" target="_blank" rel="noopener">OmniCBT</a></li><li><a href="https://www.ballotly.online" target="_blank" rel="noopener">Ballotly</a></li></ul></div></div>
<div class="legal"><span>© ${new Date().getFullYear()} E65web Studio. All rights reserved.</span><span>Digital experiences. Built with purpose.</span></div>
</div></footer>
<a class="wa" href="https://wa.me/2348089336259" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${WA}</a>
<script src="/assets/site.js?v=${V.js}" defer></script>${js}
</body>
</html>
`.replace(/\n\n+/g,'\n');
 const f=nf?'404.html':path.join(u.slice(1),'index.html');fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),html)}
const mark='<img src="/assets/img-88a4db87.png" alt="" width="56" height="56">';
const live=c=>`<a class="live ${c}" href="/work/">${mark}<span><b>${N} live projects</b>Open and use them today</span></a>`;
const work=(p,h='h3')=>`<a class="wk" href="${pu(p)}" style="${vars(p)}"><span class="im">${img(p.id,1,'',{sizes:'(max-width:700px) 86vw, 44vw'})}</span><span class="ft"><${h}>${p.name}</${h}><span class="tg">${p.tags.map(x=>`<i>${x}</i>`).join('')}</span></span></a>`;
const story=p=>`<a class="wk st" href="${pu(p)}" style="${vars(p)}"><span class="im">${img(p.id,2,'',{sizes:'(max-width:700px) 86vw, 44vw'})}</span><span class="ft"><span class="tg">${p.tags.map(x=>`<i>${x}</i>`).join('')}</span><h3>${p.h}</h3><span class="ln">${p.line}</span></span></a>`;
const half=t=>{const w=t.split(' ');return `<b>${w.slice(0,9).join(' ')}</b> ${w.slice(9).join(' ')}`};
const ART=['<path d="M22 8h50M22 92h50"/><ellipse cx="22" cy="50" rx="18" ry="42"/><ellipse cx="22" cy="50" rx="12" ry="30"/><ellipse cx="22" cy="50" rx="6" ry="17"/><path d="M72 8a18 42 0 0 1 0 84"/>','<circle cx="46" cy="50" r="42"/><circle cx="54" cy="50" r="34"/><circle cx="61" cy="50" r="27"/><circle cx="68" cy="50" r="20"/><circle class="f" cx="73" cy="50" r="15"/>','<rect x="6" y="6" width="50" height="88" rx="10"/><rect x="20" y="6" width="50" height="88" rx="10"/><rect x="34" y="6" width="50" height="88" rx="10"/><circle class="f" cx="59" cy="78" r="6"/>','<path d="M6 92 34 60l18 14 40-56"/><path d="M6 78 34 46l18 14 40-46"/><path d="M6 64 34 32l18 14 36-38"/><circle class="f" cx="90" cy="16" r="8"/>','<circle cx="30" cy="34" r="24"/><circle cx="66" cy="34" r="24"/><circle cx="48" cy="66" r="24"/><circle class="f" cx="48" cy="45" r="8"/>','<path d="M50 6 88 20v30c0 22-16 36-38 44C28 86 12 72 12 50V20z"/><path d="M50 20 76 30v20c0 16-11 25-26 31-15-6-26-15-26-31V30z"/><circle class="f" cx="50" cy="49" r="11"/>'];
const svc=(s,i,h='h3')=>`<a class="sv" href="${su(s)}"><span class="no"><i>//</i><i>0${i+1}</i></span><${h}>${s.name}</${h}><ul>${s.inc.slice(0,5).map(x=>`<li>${BOLT}${x[0]}</li>`).join('')}</ul><svg class="ic" viewBox="0 0 100 100" aria-hidden="true">${ART[i]}</svg></a>`;
const svcs=h=>`<div class="svs">${S.map((s,i)=>svc(s,i,h)).join('')}</div>`;
const QS=[['How do I start a project?','Fill in the project brief. It has seven short steps and takes about five minutes, and you can skip anything you are unsure about. We read it and reply by email.'],['How much will it cost?','It depends on what you need, so we quote after reading your brief. The form asks for a budget range in naira, and you can choose “Not sure, please advise” if you would like guidance first.'],['Can I update the website myself?','Yes, if that is what you want. We can build on a system such as WordPress, or give you a private dashboard, so you can change text, pictures and posts without a developer.'],['Can you improve a website I already have?','Yes. Many of our projects are redesigns. We keep what works, such as your logo, photographs and content, and rebuild the rest.'],['Who writes the text and finds the pictures?','You can supply everything, supply some of it, or ask us to help you write and source it. Tell us in the brief.'],['What happens after launch?','We offer maintenance that covers updates, security, backups, content changes and monthly reports. You can also call on us only when something comes up.']];
const faq=n=>`<section class="sec wrap">${bar('FAQ',n)}<div class="fq"><div>${hd('Your questions,','answered clearly')}<div class="cd help"><p class="who">${mark}<span><b>E65web Studio</b>Lagos, Nigeria</span></p><h3>Didn’t find your answer?</h3><p>Send us a message. We are happy to answer questions before you commit to anything.</p>${btn('https://wa.me/2348089336259','Ask a question','',' target="_blank" rel="noopener"')}</div></div><div class="faq">${QS.map((x,i)=>`<details><summary><span>/ 0${i+1}</span>${x[0]}<i>${CHEV}</i></summary><p>${x[1]}</p></details>`).join('')}</div></div></section>`;
const quick=n=>`<section class="talk"><div class="wrap">${bar('Get in touch',n)}<div class="tk">${inq('')}<form id="quick" novalidate>${hd('Let’s start','the conversation')}<div class="two"><label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Service you need<select name="service"><option value="">Select one</option>${S.map(s=>`<option>${s.name}</option>`).join('')}<option>Not sure yet</option></select></label><label>Budget<select name="budget"><option value="">Select one</option>${['Under 300,000 naira','300,000 to 800,000 naira','800,000 to 2,000,000 naira','Above 2,000,000 naira','Not sure, please advise'].map(x=>`<option>${x}</option>`).join('')}</select></label></div><label>Message<textarea name="message" rows="4" required></textarea></label><p class="stat" role="status"></p><button class="btn full" type="submit"><span>Send message</span></button><p class="alt">Have more to tell us? <a href="/contact/">Fill in the full project brief</a></p></form></div></div></section>`;
// Home
const F=P.slice(0,4),INC={new:['Website or product strategy','User interface design','Responsive build and testing','SEO foundations','Content and image support','Dashboard or CMS if you need it','Launch and handover','Support after launch'],care:S.find(s=>s.id=='maintenance').c.slice(0,8)};
page('/',{dark:1,pre:'/assets/hero-light.webp',t:'E65web Studio | Digital experiences. Built with purpose.',d:'E65web designs and builds websites, web platforms and mobile apps for businesses and organisations in Nigeria and beyond.',
ld:{'@context':'https://schema.org','@type':'ProfessionalService',name:'E65web Studio',url:SITE+'/',logo:SITE+'/assets/img-88a4db87.png',image:SITE+'/assets/og.jpg',email:'e65web@gmail.com',telephone:'+2348089336259',areaServed:'NG'},
b:`<section class="hero"><img class="art" src="/assets/hero-light.webp" alt="" width="2000" height="1333" fetchpriority="high"><div class="wrap"><h1 aria-label="E65web Studio"><span class="w1" aria-hidden="true">E65web<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-linecap="round"><path d="M84 26A42 42 0 1 1 60 9.200" stroke-width="10"/><path d="M66 35H49a13 13 0 0 0-13 13v4a13 13 0 0 0 13 13h17M37 50h29" stroke-width="8.500"/></svg></span><span class="w2" aria-hidden="true">studio</span></h1>
<div class="sy"><p>We build the websites, platforms and mobile apps that organisations run on, from first idea to launch and beyond.</p>${btn('/contact/','Start a project')}</div>
<div class="hb"><span>© ${new Date().getFullYear()} E65web Studio ${SL}</span>${live('gl')}</div></div></section>
<section class="story wrap"><div class="col"><p class="tag">Our story${SL}</p><div class="lit"><p>At E65web, we do not simply create websites. We help organisations solve digital problems.</p><p>We are a digital studio in Nigeria that turns complicated work into pages people understand.</p><p>From the first conversation to the finished product, design and technology stay in the same room. Whether you are launching something new or rebuilding what you have, we stay with you after launch.</p></div></div>
<div class="tri"><div class="cd nb"><p>Projects live right now</p><strong>${N}</strong></div><div class="cd qt"><svg viewBox="0 0 40 32" fill="currentColor" aria-hidden="true"><path d="M0 32V19C0 8 5 2 16 0v7c-4 1-6 4-6 8h6v17zM22 32V19C22 8 27 2 38 0v7c-4 1-6 4-6 8h6v17z"/></svg><p><b>Good technology should make your work easier,</b> from the first message to long after launch.</p><footer><b>E65web Studio</b> What we believe</footer></div><div class="cd br"><h2>Organisations we have built for</h2><div>${['krosk','vrosk','nwiu','ijf','induc','omaaf'].map(i=>by(i)).map(p=>`<a href="${pu(p)}">${{krosk:'Krosk',vrosk:'Vrosk',nwiu:'NWIU',ijf:'IJF',induc:'Induc',omaaf:'OMAAF'}[p.id]}</a>`).join('')}</div></div></div></section>
<section class="sec wrap">${bar('Work showcase',2)}<h2 class="hd c">Selected work<sup>(0${F.length})</sup></h2><div class="wks">${F.map(p=>work(p)).join('')}</div><p class="mid">${btn('/work/','See all work')}</p></section>
<section class="dark"><div class="wrap">${bar('Digital services',3)}${hd('All your digital work,','handled by one studio','c')}${svcs('h3')}</div></section>
<section class="sec wrap">${bar('Results',4)}<div class="hr">${hd('What our work','makes possible')}${live('sq')}</div><div class="rs"><div class="cd nb"><p class="dots">${['krosk','nwiu','vrosk'].map(i=>`<span style="background:${by(i).bg}">${by(i).name[0]}</span>`).join('')}<span class="g">+${N-3}</span><small>Finance, energy,<br>education and more</small></p><div><strong>${N}<em>/${N}</em></strong><p>projects online today</p></div></div>${['krosk','nwiu'].map(by).map(p=>`<a class="cd qt" href="${pu(p)}">${BOLT}<p>${half(p.so)}</p><footer><img src="/assets/work/${p.id}-1-sm.webp" alt="" width="48" height="48" loading="lazy"><span><b>${p.name}</b>${p.sector}</span></footer></a>`).join('')}</div></section>
<section class="wrap"><div class="ap">${bar('Our approach',5)}${hd('We don’t guess','We ask first','c')}<ol>${[['Understand','We learn about your organisation, the people you serve and what this project must achieve.'],['Plan','We agree the pages, features and content, so everyone knows what is being made.'],['Design and build','We design around your brand, refine with your feedback, then build and test.'],['Launch and support','We put it live, then stay close with updates, security and backups.']].map((x,i)=>`<li><img src="/assets/step-${i+1}.webp" alt="" width="660" height="1000" loading="lazy"><i class="tl" aria-hidden="true">${'<b></b>'.repeat(4)}</i><div><h3>${x[0]}</h3><p>${x[1]}</p></div></li>`).join('')}</ol></div></section>
<section class="sec wrap">${bar('Pricing',6)}${hd('A clear quote for','the work you need','c')}<div class="pr"><div class="cd"><i class="ib">${BOLT}</i><h3>Get started fast</h3><p>Tell us what you need and we price that, with no packages you have to squeeze into.</p><div class="pb"><p><strong>Your quote</strong> / after a short brief</p><div class="tog" role="group" aria-label="Type of work"><button type="button" aria-pressed="true" data-t="new">New project</button><button type="button" aria-pressed="false" data-t="care">Ongoing care</button></div></div>${Object.entries(INC).map(([k,v])=>`<ul class="ck" id="inc-${k}"${k=='care'?' hidden':''}>${v.map(x=>`<li>${TICK}${x}</li>`).join('')}</ul>`).join('')}${btn('/contact/','Start a project','full')}</div>
<div class="cd"><h3>Talk to us first</h3><p class="who bx">${mark}<span><b>Ernest Okpako</b>Founder</span><small>On WhatsApp</small></p><ul class="ck one">${['Advice before you commit','A budget range that suits you','Clear timelines','Replies by email or WhatsApp'].map(x=>`<li>${TICK}${x}</li>`).join('')}</ul>${btn('https://wa.me/2348089336259','Chat on WhatsApp','ol full',' target="_blank" rel="noopener"')}<a class="em" href="mailto:e65web@gmail.com"><i>${MAIL}</i><span>Do you prefer email?<b>e65web@gmail.com</b></span></a></div></div></section>
<section class="sec wrap">${bar('Live now',7)}<h2 class="hd aw">Judge us by the <span>work you can open yourself</span></h2><div class="aws"><div class="pv" aria-hidden="true">${P.map((p,i)=>`<img${i?'':' class="on"'} src="/assets/work/${p.id}-1-sm.webp" alt="" loading="lazy" width="760" height="475">`).join('')}</div><ul>${P.map((p,i)=>`<li><a href="${p.url}" target="_blank" rel="noopener" data-i="${i}"><span>/ 0${i+1}</span><b>${p.name}</b><small>${host(p)}</small>${AR}</a></li>`).join('')}</ul></div></section>
${faq(8)}
<section class="sec wrap">${bar('Case studies',9)}${hd('The stories behind','the finished screens','c')}<div class="wks">${['ijf','omaaf'].map(i=>story(by(i))).join('')}</div></section>
${quick(10)}`});
const big=(im,l,r,a,b)=>`<section class="big"><img class="art" src="/assets/${im}.webp" alt="" width="1600" height="1000" fetchpriority="high"><div class="wrap"><span>// ${l}</span><h1>${a?`<small>${a}</small>`:''}${b}</h1><span>${r}</span></div></section>`;
// Work
page('/work/',{dark:1,t:'Work and case studies | E65web Studio',d:'Case studies from E65web Studio: websites and software for finance, energy, education, advocacy and industry.',
b:`${big('h-work','Work',`${N} live projects`,'Selected','Work')}
<section class="sec wrap">${bar('All projects',1)}<p class="lead">Every project here is live. Read how we approached it, then visit the site and judge for yourself.</p><div class="wks">${P.map(p=>work(p,'h2')).join('')}</div></section>${quick(2)}`});
P.forEach((p,i)=>{const nx=P[(i+1)%N];
page(pu(p),{t:`${p.name} case study | E65web Studio`,d:p.ov.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
b:`<section class="post wrap"><p class="tag">Work${SL}</p><div><h1>${p.h}</h1><p class="lead">${p.ov}</p><dl>${[['Client',p.name],['Industry',p.sector],['Scope of work',p.role],['Live site',`<a href="${p.url}" target="_blank" rel="noopener">${host(p)}</a>`]].map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div><span class="cn">( 0${i+1} / 0${N} )</span></section>
<div class="shotw" style="${vars(p)}">${img(p.id,1,`The ${p.name} home page`,{eager:1,sizes:'90vw'})}</div>
<section class="post wrap"><p class="tag">The challenge${SL}</p><div><h2 class="hd">${p.line}</h2><p class="lead">${p.ch}</p><div class="tri3">${p.f.slice(0,3).map(x=>`<div class="cd"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>
<div class="figs wrap">${[2,3].map(n=>`<figure><div style="${vars(p)}">${img(p.id,n,`${p.name}: ${p.cap[n-2]}`,{sizes:'(max-width:700px) 92vw, 46vw'})}</div><figcaption>${p.cap[n-2]}</figcaption></figure>`).join('')}</div>
<section class="post wrap"><p class="tag">Our approach${SL}</p><div><p class="lead xl">${p.ap}</p></div></section>
<section class="post wrap"><p class="tag">The result${SL}</p><div><p class="lead xl">${p.so}</p>${p.f.length>3?`<div class="tri3">${p.f.slice(3).map(x=>`<div class="cd"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>`:''}<p class="mid l">${btn(p.url,'Visit the live site','',' target="_blank" rel="noopener"')}</p></div></section>
<section class="sec wrap">${bar('Next project')}<div class="wks" style="margin-top:32px">${work(nx,'h2')}${work(P[(i+2)%N],'h2')}</div></section>`})});
// Services
page('/services/',{dark:1,t:'Services | E65web Studio',d:'Websites, UI/UX design, mobile apps, marketing and SEO, social media and website maintenance from E65web Studio.',
b:`${big('h-about','Services','Six disciplines','What we','Do')}
<section class="dark"><div class="wrap">${bar('Digital services',1)}${hd('Six services.','One standard.','c')}${svcs('h2')}</div></section>${faq(2)}${quick(3)}`});
const rel={websites:['vrosk','ijf'],design:['omnicbt','krosk'],mobile:['omnicbt','ballotly'],marketing:['krosk','vrosk'],social:['nwiu','omaaf'],maintenance:['nwiu','induc']};

S.forEach((s,i)=>{const nx=S[(i+1)%S.length],show=['websites','design'].includes(s.id);
page(su(s),{t:`${s.name} | E65web Studio`,d:s.d.split('. ').slice(0,2).join('. ').replace(/\.?$/,'.'),
b:`<section class="post wrap"><p class="tag">Services${SL}</p><div><h1>${s.h}</h1><p class="lead">${s.d}</p><p class="mid l">${btn('/contact/?service='+encodeURIComponent(s.name),'Start a project')}</p></div><span class="cn">( 0${i+1} / 0${S.length} )</span></section>
<section class="post wrap"><p class="tag">Why it matters${SL}</p><div><p class="lead xl">${s.why}</p></div></section>
<section class="dark"><div class="wrap">${bar('What is included',2)}<h2 class="hd c">${s.name}</h2><div class="svs three">${s.inc.map((x,j)=>`<div class="sv"><span class="no"><i>//</i><i>0${j+1}</i></span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>
<section class="post wrap"><p class="tag">Our approach${SL}</p><div><p class="lead xl">${s.ap}</p></div></section>
<section class="post wrap" style="padding-top:0"><p class="tag">Everything we cover${SL}</p><div><ul class="ck cov">${s.c.map(c=>`<li>${TICK}${c}</li>`).join('')}</ul></div></section>
${show?`<section class="sec wrap" style="padding-top:0">${bar('Related work')}<div class="wks" style="margin-top:32px">${rel[s.id].map(x=>work(by(x),'h2')).join('')}</div></section>`:''}
<section class="wrap nxw"><a class="nx" href="${su(nx)}"><span>Next service</span><b>${short[nx.id]}</b>${AR}</a></section>`})});
// About
page('/about/',{dark:1,t:'About | E65web Studio',d:'E65web is a digital studio serving businesses, organisations, entrepreneurs and professionals in Nigeria and internationally.',
b:`${big('h-about','About','Lagos, Nigeria','','Our<br>Story')}
<section class="sec wrap">${bar('Our story',1)}<div class="ab">${live('rd')}<div><p class="hd lit">We help organisations solve digital problems through thoughtful design and practical technology.</p><p class="lead">E65web serves businesses, organisations, entrepreneurs and professionals in Nigeria and internationally. We combine design, technology and strategy to help clients establish, improve and grow their digital presence.</p></div></div>
<div class="tri f4">${[[N,'Live projects','Sites and products you can open now'],[S.length,'Services','From design to long term care'],[2,'Our own products','OmniCBT and Ballotly'],[7,'Short steps','To send us a project brief']].map(x=>`<div class="cd nb"><p>${x[1]}</p><div class="rw"><strong>${x[0]}</strong><small>${x[2]}</small></div></div>`).join('')}</div></section>
<section class="dark"><div class="wrap">${bar('How we work',2)}${hd('Three things we hold to','on every project','c')}<div class="svs three">${[['Start with the reader','We write and design for the person who will visit, and we use words they already know.'],['Keep what is yours','Your logo, photographs and voice stay. We build around them and never paste over them.'],['Leave it easy to run','A site should be simple to update and well looked after, long after launch day.']].map((x,j)=>`<div class="sv"><span class="no"><i>//</i><i>0${j+1}</i></span><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></div></section>
<section class="sec wrap">${bar('Where we are going',3)}<div class="ab"><p class="tag"></p><p class="lead xl">Our ambition is to grow into a reputable company with several service divisions, a strong client base and a portfolio of successful digital products. Two of those products, OmniCBT and Ballotly, are already live.</p></div><div class="wks">${['omnicbt','ballotly'].map(i=>work(by(i),'h2')).join('')}</div></section>
<section class="sec wrap" style="padding-top:0">${bar('Clients',4)}<p class="names">${P.filter(p=>!['omnicbt','ballotly'].includes(p.id)).map(p=>`<a href="${pu(p)}">${p.name}</a>`).concat(['AscendWP','Kuboz Digital','Ditrop Inc','CMD Design'].map(x=>`<span>${x}</span>`)).join('')}</p></section>${quick(5)}`});
// Contact
page('/contact/',{t:'Start a project | E65web Studio',d:'Tell E65web Studio about your project. Seven short steps, about five minutes, and we reply by email.',js:`<script src="/assets/contact.js?v=${V.cj}" defer></script>`,
b:`<section class="ct wrap"><aside><p class="tag">Contact us${SL}</p>${inq('lt')}<ol class="steps">${['About you','What you need','Your business','Your project','Inspiration and brand','Budget and timing','Review'].map((x,i)=>`<li><span>/ 0${i+1}</span>${x}</li>`).join('')}</ol></aside><div><h1 class="hd">Let’s start<br><span>the conversation</span></h1><p class="lead">Answer a few questions so we understand what you need. It takes about five minutes, and you can skip anything you are unsure about.</p><form id="q" class="panel" novalidate><noscript>This form needs JavaScript. Please write to e65web@gmail.com and tell us about your project.</noscript></form></div></section>`});
page('/404.html',{t:'Page not found | E65web Studio',d:'This page could not be found.',b:`<section class="post wrap" style="min-height:70vh"><p class="tag">404${SL}</p><div><h1>This page has moved or never existed.</h1><p class="lead">Try the home page, or go straight to our work.</p><p class="mid l">${btn('/','Go to the home page')}</p></div></section>`});
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(root,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(urls.length+' pages built');
