/* artwork and names for chest rewards, pets and the map. Drawn in code, so it works offline and at any size */
const ART=(()=>{
const hx=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+t*k).toString(16).padStart(2,'0')).join('');
const sh=(c,l)=>l>0?hx(c,255,l):hx(c,0,-l);
const poly=(p,f,w=2)=>`<polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="${w}" stroke-linejoin="round"/>`;
const flip=(p,W)=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(W-x)+','+y}).join(' ');
const pair=(p,c,a,b,W,w)=>poly(p,sh(c,a),w)+poly(flip(p,W),sh(c,b),w);

const SKIN=[['Crimson garb','#8e3038'],['Midnight garb','#2f4187'],['Forest garb','#3d6a43'],['Royal garb','#5d3f86'],['Ghost garb','#aeb9bf'],['Sunset garb','#b5652f']];
const CAPE=[['Flame cape','#c2402c','#ffb545'],['Ocean cape','#1f6f9c','#8fe0f0'],['Shadow cape','#3a3052','#8d6be0'],['Golden cape','#b58a25','#fff0b0'],['Frost cape','#b9d2e0','#4f9fcf'],['Toxic cape','#3f7d2a','#c8f25a']];
const FRAME=[['Laurel frame','#7fbf5a'],['Spiked frame','#b8c2c8'],['Gear frame','#c08a4a'],['Flame frame','#ff7a33'],['Star frame','#ffd34d'],['Frost frame','#8fdcf5']];
const PET=[['Drake','#4fa36b'],['Wolf','#8393ab'],['Phoenix','#e2702e'],['Crystal cub','#9a7bd0']];

const cape=(n)=>{const[,c,t]=CAPE[n];return pair('72,78 42,148 24,214 50,206 74,217 100,208 100,78',c,-.1,-.38,200)+pair('30,192 24,214 50,206 74,217 100,208 100,190 74,199 50,188',t,0,-.25,200)+pair('60,112 53,128 60,144 67,128',t,.1,-.15,200)};
/* a ring of leaves, spikes, teeth, flames or stars around an emblem; drawn in the emblem's own 120 x 120 space */
const frame=n=>{
  const c=FRAME[n][1],at=(k,N,r,s)=>{const a=k/N*360;return`<g transform="rotate(${a} 60 60) translate(60 ${60-r}) scale(${s})">`};let o=`<circle cx="60" cy="60" r="67" fill="none" stroke="${sh(c,-.35)}" stroke-width="${n===2?9:5}"/>`;
  const N=[18,16,12,16,10,12][n];for(let k=0;k<N;k++){if(n===0&&(k===0))continue;o+=at(k,N,68,1)+[
    ()=>`<path d="M${k<9?-3:3} 0Q${k<9?-15:15} -9 ${k<9?10:-10} -13Q${k<9?13:-13} -2 ${k<9?-3:3} 0Z" transform="rotate(${k<9?60:-60})" fill="${sh(c,k%2?.2:-.05)}"/>`,
    ()=>`<polygon points="-7,3 0,${k%2?-11:-17} 7,3" fill="${sh(c,k%2?-.2:.15)}"/>`,
    ()=>`<rect x="-7" y="-10" width="14" height="13" rx="2" fill="${sh(c,.05)}"/>`,
    ()=>`<path d="M-9 4Q-9 -7 ${k%2?3:-2} ${k%2?-12:-19}Q3 -7 9 -8Q10 0 8 4Z" fill="${k%2?'#ffc64a':c}"/>`,
    ()=>`<polygon points="0,-13 3.500,-4.500 12,-4 5.500,2 8,11 0,6 -8,11 -5.500,2 -12,-4 -3.500,-4.500" fill="${sh(c,k%2?-.15:.15)}"/>`,
    ()=>`<path d="M0 6V-15M-7 -13L0 -6L7 -13M-6 -3L0 3L6 -3" fill="none" stroke="${sh(c,k%2?-.1:.3)}" stroke-width="3" stroke-linecap="round"/>`][n]()+'</g>'}
  return o;
};

/* pets: 0 egg, 1 baby, 2 grown, 3 legendary. crack: 0 to 1, how close the egg is to hatching */
function pet(sp,st,crack=0){
  const c=PET[sp][1],b=(p,a,d)=>pair(p,c,a,d,120,1.8),P=(p,f)=>poly(p,f,1.8);let o='<svg viewBox="0 0 120 120" class="pet" aria-hidden="true"><ellipse cx="60" cy="113" rx="34" ry="5" fill="#0b0e10" opacity=".7"/>';
  if(!st){o+=b('60,24 42,38 31,64 34,90 48,109 60,112',.28,-.12)+b('60,44 50,52 52,66 60,70',.55,.3)+P('38,72 46,78 42,88 35,84',sh(c,-.35))+P('80,46 87,56 82,64 76,56',sh(c,-.4))+P('72,86 80,84 80,94 73,97',sh(c,-.4));
    if(crack>.3)o+=`<path d="M60 26L54 40L64 50L56 62${crack>.6?'L68 72L60 84M64 50L78 48M56 62L42 60':''}" fill="none" stroke="#fff4cf" stroke-width="3" stroke-linejoin="round"/>`;return o+'</svg>'}
  const k=[0,.74,.9,1][st];
  if(st>2)o+=`<circle cx="60" cy="62" r="56" fill="${c}" opacity=".16"/><circle cx="60" cy="62" r="42" fill="${c}" opacity=".18"/>`;
  o+=`<g transform="translate(60 113) scale(${k}) translate(-60 -113)">`;
  if(sp===0&&st>1)o+=b(st>2?'40,74 4,30 10,58 0,72 14,78 10,98 38,96':'40,76 12,50 16,70 8,82 20,86 20,98 38,96',.15,-.2);
  if(sp===2)o+=b(st>2?'42,72 2,22 8,48 0,58 10,70 6,82 22,88 26,100 42,96':st>1?'42,74 12,46 16,66 10,78 24,88 28,98 42,96':'44,78 26,70 28,84 34,94 44,96',.3,-.05);
  if(sp===1&&st>1)o+=b(st>2?'36,44 16,58 26,66 14,80 28,84 24,100 44,98':'38,50 24,62 32,70 24,82 34,84 34,96 46,94',-.15,-.4);
  if(sp===3&&st>1)o+=b(st>2?'40,78 12,52 18,74 2,78 18,90 36,98':'40,80 22,66 24,80 14,86 36,98',.45,.15);
  o+=b('60,66 42,70 32,94 38,110 60,110',.05,-.2)+b('60,78 50,82 48,102 60,106',.5,.32)+b('34,102 52,102 54,113 30,113',.12,-.1);
  const big=st<2?'translate(60 60) scale(1.18) translate(-60 -56)':'';o+=`<g transform="${big}">`;
  o+=[()=>st>1?b('46,28 26,'+(st>2?0:10)+' 36,36',.6,.3):b('46,28 38,16 40,34',.6,.3),()=>b('40,34 32,'+(st>1?4:10)+' 54,24',.1,-.2)+b('41,28 37,14 48,24',.55,.35),()=>P('60,28 '+(st>1?'50,2':'54,12')+' 60,10 '+(st>1?'70,2':'66,12'),'#ffd34d')+(st>1?b('50,28 34,6 44,32',.35,.1):''),()=>b('46,28 38,'+(st>1?4:14)+' 54,22',.6,.35)+(st>2?P('60,24 54,8 60,-4 66,8',sh(c,.7)):'')][sp]();
  o+=b('60,20 42,27 32,46 40,62 60,70',.22,-.06);
  o+=[()=>b('60,50 48,51 45,62 60,69',.45,.25)+'<circle cx="55" cy="57" r="1.600" fill="#0b0e10"/><circle cx="65" cy="57" r="1.600" fill="#0b0e10"/>',()=>b('60,48 49,54 50,65 60,70',.6,.42)+P('55,53 65,53 60,59','#14181b'),()=>P('51,49 69,49 60,66','#ffc23d')+P('51,49 60,49 60,66','#ffdc7a'),()=>b('60,54 50,56 51,64 60,68',.55,.35)+P('56,56 64,56 60,60','#3a2f55')][sp]();
  const e=st<2?5:4.300;o+=[46,74].map(x=>`<circle cx="${x}" cy="45" r="${e}" fill="#0b0e10"/><circle cx="${x-1.300}" cy="43.300" r="1.700" fill="#fff"/>`).join('');
  if(st>1)o+=b('37,38 52,41 51,37 40,32',-.3,-.45);
  if(sp===3)o+=P('60,26 65,33 60,41 55,33',sh(c,.75));
  o+='</g>';if(st>2)o+=P('60,72 67,81 60,92 53,81','#ffd34d')+P('60,72 67,81 60,81','#fff0b0');
  return o+'</g></svg>';
}
const chest=open=>{
  const w='#8a5a34',m='#e2b03c',P=(p,f)=>poly(p,f,2.2);
  return`<svg viewBox="0 ${open?-38:0} 160 ${open?178:140}" class="chest ${open?'open':''}" aria-hidden="true"><ellipse cx="80" cy="130" rx="62" ry="6" fill="#0b0e10" opacity=".7"/>${open?'<path d="M80 74L4 -38H156Z" fill="#ffd34d" opacity=".28"/><path d="M80 74L42 -38H118Z" fill="#fff0b0" opacity=".35"/>':''}
  <g class="lid" ${open?'transform="translate(0 -26) rotate(-9 24 60)"':''}>${P('22,66 26,38 42,24 118,24 134,38 138,66',sh(w,.12))+P('22,66 26,38 42,24 52,24 46,40 44,66',m)+P('138,66 134,38 118,24 108,24 114,40 116,66',sh(m,-.2))+P('44,46 46,40 114,40 116,46',sh(w,-.2))}</g>
  ${open?P('26,66 134,66 128,78 32,78','#3a2415')+P('38,72 52,62 66,70 80,60 96,70 110,62 122,72 122,78 38,78','#ffd34d'):''}
  ${P('22,70 138,70 132,128 28,128',sh(w,-.08))+P('22,70 44,70 48,128 28,128',m)+P('116,70 138,70 132,128 112,128',sh(m,-.2))+P('46,94 114,94 113,102 47,102',sh(w,-.32))+P('68,62 92,62 92,86 80,94 68,86',sh(m,.2))+'<circle cx="80" cy="74" r="4.500" fill="#2a1a0e"/><path d="M80 75V84" stroke="#2a1a0e" stroke-width="4"/>'}</svg>`;
};

/* the journey: one land for each rank, bottom to top */
const LAND=[
['Copper Canyon','rock','Red cliffs, dusty boots and your first weights.'],['Bronze Foothills','tree','The path climbs through quiet hills.'],['Silver Lake','lake','Still water. You can see how far you have come.'],['Golden Dunes','dune','Every step in the sand takes strong legs.'],['Diamond Glacier','ice','Cold air, steady breathing, heavy bars.'],
['Amethyst Caves','crystal','The walls hum when you lift.'],['Emerald Jungle','tree','Thick, loud and alive. Few make it this far.'],['White Titanium Peaks','ice','Above the clouds, with only the strongest.'],['Obsidian Volcano','lava','The ground shakes. So does the bar.'],['The Bedrock Gate','gate','The bottom of the world, and the top rank.']];
const LH=196;
const px=y=>236+72*Math.sin(y/LH*Math.PI*1.25);
function map(gems,xps,me,frac,emblem,hero,fmt){
  const n=LAND.length,H=n*LH+30,Y=p=>H-34-p*LH,pos=me+Math.min(.93,frac),R=s=>{let x=s*7919%233280;return()=>(x=(x*9301+49297)%233280)/233280};
  const prop={
    rock:(x,y,s,c)=>poly(`${x-22*s},${y} ${x-16*s},${y-30*s} ${x},${y-38*s} ${x},${y}`,sh(c,.05),1.2)+poly(`${x},${y} ${x},${y-38*s} ${x+16*s},${y-26*s} ${x+22*s},${y}`,sh(c,-.3),1.2),
    tree:(x,y,s,c)=>poly(`${x-3*s},${y} ${x-3*s},${y-10*s} ${x+3*s},${y-10*s} ${x+3*s},${y}`,'#4b3a30',1.2)+[0,14,27].map((d,i)=>poly(`${x-(18-i*4)*s},${y-(8+d)*s} ${x},${y-(34+d)*s} ${x},${y-(8+d)*s}`,sh(c,.02+i*.08),1.2)+poly(`${x+(18-i*4)*s},${y-(8+d)*s} ${x},${y-(34+d)*s} ${x},${y-(8+d)*s}`,sh(c,-.3+i*.06),1.2)).join(''),
    lake:(x,y,s,c)=>`<ellipse cx="${x}" cy="${y-6}" rx="${34*s}" ry="${10*s}" fill="${sh(c,-.15)}" stroke="#0b0e10" stroke-width="1.2"/><path d="M${x-16*s} ${y-8}h${18*s}M${x-4*s} ${y-3}h${16*s}" stroke="${sh(c,.5)}" stroke-width="2"/>`,
    dune:(x,y,s,c)=>`<path d="M${x-38*s} ${y}Q${x-8*s} ${y-30*s} ${x+4*s} ${y-22*s}Q${x+10*s} ${y-6*s} ${x+40*s} ${y}Z" fill="${sh(c,-.05)}" stroke="#0b0e10" stroke-width="1.2"/><path d="M${x+4*s} ${y-22*s}Q${x} ${y-8*s} ${x+8*s} ${y}H${x+40*s}Q${x+10*s} ${y-6*s} ${x+4*s} ${y-22*s}Z" fill="${sh(c,-.4)}"/>`,
    ice:(x,y,s,c)=>poly(`${x-26*s},${y} ${x},${y-48*s} ${x},${y}`,sh(c,-.2),1.2)+poly(`${x},${y} ${x},${y-48*s} ${x+26*s},${y}`,sh(c,-.5),1.2)+poly(`${x-10*s},${y-30*s} ${x},${y-48*s} ${x+10*s},${y-30*s} ${x+3*s},${y-24*s} ${x-4*s},${y-31*s}`,'#f3f8fa',1.2),
    crystal:(x,y,s,c)=>[[-11,26,-6],[9,30,5],[0,44,0]].map(([d,h,t])=>poly(`${x+(d-6)*s},${y} ${x+(d-6+t)*s},${y-h*.7*s} ${x+(d+t)*s},${y-h*s} ${x+d*s},${y}`,sh(c,.25),1.2)+poly(`${x+d*s},${y} ${x+(d+t)*s},${y-h*s} ${x+(d+6+t)*s},${y-h*.7*s} ${x+(d+6)*s},${y}`,sh(c,-.2),1.2)).join(''),
    lava:(x,y,s,c)=>poly(`${x-32*s},${y} ${x-9*s},${y-42*s} ${x},${y-40*s} ${x},${y}`,sh(c,.05),1.2)+poly(`${x},${y} ${x},${y-40*s} ${x+9*s},${y-42*s} ${x+32*s},${y}`,sh(c,-.3),1.2)+`<path d="M${x-9*s} ${y-42*s}L${x} ${y-36*s}L${x+9*s} ${y-42*s}L${x+5*s} ${y-26*s}L${x} ${y-14*s}L${x-3*s} ${y-28*s}Z" fill="#ff7a33"/>`};
  prop.gate=prop.rock;
  let o=`<svg viewBox="0 0 360 ${H}" class="map" role="img" aria-label="Map of your journey. You are in ${LAND[me][0]}, land ${me+1} of ${n}.">`;
  for(let k=n-1;k>=0;k--){const c=gems[k],y0=Y(k)+(k?0:40),y1=Y(k+1)-(k===n-1?20:0),r=R(k+3);
    o+=`<path d="M0 ${y0+14}V${y1}${[0,1,2,3,4,5,6].map(i=>`L${i*60} ${y1+(i%2?-9:7)+r()*8}`).join('')}V${y0+14}Z" fill="${sh(c,(k>me?-.85:-.74)+(k%2)*.04)}"/>`;
    const spots=[[34,.95],[92,.7],[150,.85],[330,.8],[120,1.1],[20,.75]];spots.forEach(([x,s],i)=>{const y=y0-22-i*27-r()*10;if(x<200&&y<y1+112)return;if(y<y1+42||Math.abs(px(H-34-y)-x)<52)return;o+=prop[LAND[k][1]](x+r()*10,y,s,sh(c,k>me?-.62:-.28))});
  }
  const pts=(a,b)=>{const l=[];for(let p=a;p<=b+.001;p+=.04)l.push(px((Math.min(p,b))*LH).toFixed(1)+','+Y(Math.min(p,b)).toFixed(1));return l.join(' ')};
  o+=`<polyline points="${pts(0,n-.07)}" fill="none" stroke="#0b0e10" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><polyline points="${pts(0,n-.07)}" fill="none" stroke="#a3afb5" stroke-width="4" stroke-dasharray="2 11" stroke-linecap="round"/><polyline points="${pts(0,pos)}" fill="none" stroke="${gems[me]}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  for(let k=0;k<n;k++){const off=k>me,y=Y(k+1)+58;
    o+=`<g opacity="${off?.8:1}"><text x="16" y="${y}" class="ln">${LAND[k][0]}</text><text x="16" y="${y+19}" class="ls">${k===me?'You are here':off?fmt(xps[k])+' XP':'Travelled'}</text></g>`;
    o+=`<g transform="translate(${px(k*LH)-23} ${Y(k)-25})">${emblem(k).replace('<svg ','<svg width="46" height="46" ')}</g>`}
  o+=`<g id="me" transform="translate(${px(pos*LH)-38} ${Y(pos)-78})">${hero.replace('<svg ','<svg width="76" height="90" ')}</g>`;
  return o+'</svg>';
}
return{SKIN,CAPE,FRAME,PET,LAND,cape,frame,pet,chest,map};
})();
