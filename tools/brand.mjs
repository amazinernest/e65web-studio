// Writes the logo files into assets/brand
import fs from 'fs';import path from 'path';import {fileURLToPath} from 'url';import {word,E} from './logo.mjs';
const o=path.join(path.dirname(fileURLToPath(import.meta.url)),'../assets/brand/'),[w,p]=word();
const L=(f,c)=>fs.writeFileSync(o+f,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 100" fill="${c}">${p.replace('<g class="w">','').replace('</g>','')}</svg>`);
L('e65web-black.svg','#0A0A0A');L('e65web-white.svg','#FFFFFF');L('e65web-green.svg','#1FE36B');
const I=(f,bg,c,r=38)=>fs.writeFileSync(o+f,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">${bg?`<rect width="160" height="160" rx="${r}" fill="${bg}"/>`:''}<path transform="translate(33 33) scale(.94)" fill="${c}" d="${E}"/></svg>`);
I('icon.svg','#1FE36B','#0A0A0A');I('icon-black.svg','#0A0A0A','#1FE36B');I('icon-square.svg','#1FE36B','#0A0A0A',0);
