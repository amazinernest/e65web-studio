// Every letter is one heavy block with thin slits cut into it. The E turned on its back is the W.
const rr=(x,y,w,h,[a,b,c,d])=>`M${x+a} ${y}H${x+w-b}${b?`A${b} ${b} 0 0 1 ${x+w} ${y+b}`:''}V${y+h-c}${c?`A${c} ${c} 0 0 1 ${x+w-c} ${y+h}`:''}H${x+d}${d?`A${d} ${d} 0 0 1 ${x} ${y+h-d}`:''}V${y+a}${a?`A${a} ${a} 0 0 1 ${x+a} ${y}`:''}Z`;
const E='M30 0H97A3 3 0 0 1 100 3V25A3 3 0 0 1 97 28H45.500A5.500 5.500 0 0 0 45.500 39H97A3 3 0 0 1 100 42V58A3 3 0 0 1 97 61H45.500A5.500 5.500 0 0 0 45.500 72H97A3 3 0 0 1 100 75V97A3 3 0 0 1 97 100H30A30 30 0 0 1 0 70V30A30 30 0 0 1 30 0Z';
const slot=(x,y,w,h=11)=>{const r=h/2;return `M${x+r} ${y}A${r} ${r} 0 0 0 ${x+r} ${y+h}H${x+w-r}A${r} ${r} 0 0 0 ${x+w-r} ${y}Z`};
const G={
E:[100,E],
6:[90,'M32 0H84A3 3 0 0 1 87 3V25A3 3 0 0 1 84 28H45.500A5.500 5.500 0 0 0 45.500 39H58A32 32 0 0 1 90 71V68A32 32 0 0 1 58 100H32A32 32 0 0 1 0 68V32A32 32 0 0 1 32 0Z'+slot(38,64,16)],
5:[90,'M3 0H84A3 3 0 0 1 87 3V25A3 3 0 0 1 84 28H45.500A5.500 5.500 0 0 0 45.500 39H58A30.500 30.500 0 0 1 58 100H3A3 3 0 0 1 0 97V75A3 3 0 0 1 3 72H46.500A5.500 5.500 0 0 0 46.500 61H3A3 3 0 0 1 0 58V3A3 3 0 0 1 3 0Z'],
B:[93,'M3 0H63A25 25 0 0 1 80 43.300V53.070A25 25 0 0 1 68 100H3A3 3 0 0 1 0 97V3A3 3 0 0 1 3 0Z'+slot(38,27,20,12)+slot(38,61,24,12)]};
export {G,E};
export function word(gap=7){let x=0,o='';for(const c of ['E','6','5','W','E','B']){if(c=='W')o+=`<g class="w"><path transform="translate(${x} 0) rotate(-90 50 50)" d="${E}"/></g>`;else o+=`<path transform="translate(${x} 0)" d="${G[c][1]}"/>`;x+=(c=='W'?100:G[c][0])+gap}return [x-gap,o]}
