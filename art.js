/* artwork and names for chest rewards, pets and the map. Drawn in code, so it works offline and at any size */
const ART=(()=>{
const hx=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+t*k).toString(16).padStart(2,'0')).join('');
const sh=(c,l)=>l>0?hx(c,255,l):hx(c,0,-l);
const poly=(p,f,w=2)=>`<polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="${w}" stroke-linejoin="round"/>`;
const flip=(p,W)=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(W-x)+','+y}).join(' ');
const pair=(p,c,a,b,W,w)=>poly(p,sh(c,a),w)+poly(flip(p,W),sh(c,b),w);

const SKIN=[['Crimson garb','#8e3038'],['Midnight garb','#2f4187'],['Forest garb','#3d6a43'],['Royal garb','#5d3f86'],['Ghost garb','#aeb9bf'],['Sunset garb','#b5652f'],['Molten garb','#ff4d1f']];
const CAPE=[['Flame cape','#c2402c','#ffb545'],['Ocean cape','#1f6f9c','#8fe0f0'],['Shadow cape','#3a3052','#8d6be0'],['Golden cape','#b58a25','#fff0b0'],['Frost cape','#b9d2e0','#4f9fcf'],['Toxic cape','#3f7d2a','#c8f25a'],['Aurora cape','#18a888','#e08bff']];
const FRAME=[['Laurel frame','#7fbf5a'],['Spiked frame','#b8c2c8'],['Gear frame','#c08a4a'],['Flame frame','#ff7a33'],['Star frame','#ffd34d'],['Frost frame','#8fdcf5'],['Halo frame','#7ff0e0',()=>{let o='<circle cx="60" cy="60" r="66" fill="none" stroke="#1c6f68" stroke-width="7"/><circle cx="60" cy="60" r="66" fill="none" stroke="#7ff0e0" stroke-width="2.500"/>';for(let k=0;k<24;k++)o+=`<path transform="rotate(${k*15} 60 60)" d="M57 -8L60 ${k%2?-13:-20}L63 -8Z" fill="${['#7ff0e0','#ffd98a','#ff9fc4','#cfa8ff'][k%4]}"/>`;return o}]];
/* auras: small things that float round the picture. Name, two colours, what floats, how (up, dn, tw bursts outwards, go whirls round), its own effect (W wind, R turning rays, A lightning) and how wild it is, 0 Common to 6. See lay */
const AURA=[['Cinder aura','#ff6a4a','#ffd08a','ember','up','R',1],['Starlight aura','#8fa8ff','#f4f6ff','star','tw','R',2],['Leaf aura','#5fb85a','#c8f25a','leaf','go','W',0],['Royal aura','#b98af0','#ffd34d','gem','tw','R',4],['Ghost aura','#dfe8ec','#9fc4d0','wisp','up','W',5],['Sandstorm aura','#d99a4e','#ffe0a0','dust','go','W',3],['Molten aura','#ff4d1f','#ffcf4a','flame','up','A',6]];
/* each is about 18 tall with its middle at 0,0. a is the first colour, b the second */
const MOTE={ember:(a,b)=>`<path d="M0-9L5 0L0 9L-5 0Z" fill="${a}"/><path class="nl" d="M0-4L2 0L0 4L-2 0Z" fill="${b}"/>`,star:(a,b)=>`<path d="M0-10L2.600-2.600L10 0L2.600 2.600L0 10L-2.600 2.600L-10 0L-2.600-2.600Z" fill="${b}"/>`,leaf:(a,b,k)=>`<path d="M-7 7Q-9-7 8-8Q9 8-7 7Z" fill="${k%2?a:b}"/><path class="nl" d="M-6 6L4-4" stroke="#0b0e10" stroke-width="1.200"/>`,gem:(a,b,k)=>`<path d="M-5-7H5L9-2L0 9L-9-2Z" fill="${k%2?a:b}"/><path class="nl" d="M-5-7L0-2L5-7L0-7Z" fill="#fff" opacity=".6"/>`,
wisp:(a,b)=>`<path d="M-6 8Q-9-8 1-9Q9-8 6 8L3 5L0 8L-3 5Z" fill="${a}"/><circle class="nl" cx="-2" cy="-2" r="1.400" fill="#0b0e10"/><circle class="nl" cx="3" cy="-2" r="1.400" fill="#0b0e10"/>`,dust:(a,b,k)=>`<path d="M-8 2L-3-6L6-5L8 3L1 7Z" fill="${k%2?a:b}" transform="scale(.75)"/>`,flame:(a,b)=>`<path d="M1-11C8-4 8 2 5 7Q0 11-5 7C-9 1-3-1 1-11Z" fill="${a}"/><path class="nl" d="M0-2C4 2 3 5 0 7C-4 5-3 2 0-2Z" fill="${b}"/>`,
flake:(a,b)=>`<path d="M0-10L2-3.500L8.700-5L4 0L8.700 5L2 3.500L0 10L-2 3.500L-8.700 5L-4 0L-8.700-5L-2-3.500Z" fill="${b}"/>`,bolt:(a,b)=>`<path d="M2-11L-6 2H-1L-3 11L7-2H1Z" fill="${b}"/>`,petal:(a,b,k)=>`<path d="M0 9C-10 2-6-8 0-5C6-8 10 2 0 9Z" fill="${k%3?a:b}"/>`,ray:(a,b,k)=>`<path d="M0-11L3-4L9-6L6 0L9 6L3 4L0 11L-3 4L-9 6L-6 0L-9-6L-3-4Z" fill="${k%2?a:b}"/><circle class="nl" r="3" fill="#fff" opacity=".7"/>`,bubble:(a,b)=>`<circle r="8" fill="${a}" fill-opacity=".55"/><path class="nl" d="M-4-1A4.500 4.500 0 0 1 0-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,moon:(a,b)=>`<path d="M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z" fill="${b}"/>`,crown:(a,b)=>`<path d="M-9 7L-10-5L-4 0L0-8L4 0L10-5L9 7Z" fill="${b}"/>`};
/* the rarer, the wilder. Every step keeps what the one before had: 0 low flames, 1 streaks, 2 its own effect, 3 shockwaves, 4 wind and rays together, 5 lightning, sparks and a second fire, 6 more of everything */
const wild_=n=>AURA[n][6]??6,lay=n=>{const v=wild_(n),m=AURA[n][5]||'R';return'F'+(v>0?'L':'')+(v>1?m:'')+(v>2?'P':'')+(v>3?'WR':'')+(v>4?'AX':'')};
/* where the pieces float: angle from the top, distance from the middle of the picture, size. The top left is left free for a hat. Only every fourth one is in front of the border */
const floats=n=>{const v=wild_(n),N=[5,7,9,11,14,18,23][v];return[...Array(N)].map((_,k)=>[14+294*k/(N-1),v>4&&k%3===2?130:k%2?114:106,(k%2?1.200:.85)+v*.05])};
const fixed=(...p)=>p.map(v=>+v.toFixed(1)).join(' '),spin_=(k,d)=>{const x=Math.sin(k*127.1+d*311.7)*43758.5453;return x-Math.floor(x)};
/* one frame of the energy round you: tongues of flame all the way round, all leaning up, longest at the top. R how far out, z how tall, q which frame */
const blaze=(R,z,q)=>{const N=15,at=(d,l)=>[Math.sin(d)*l,-Math.cos(d)*l],D=k=>(-2.75+k*5.5/N),b=k=>at(D(k),R-3+4*spin_(k,q));let s='M'+fixed(...b(0));for(let k=0;k<N;k++){const m=D(k+.5)+(spin_(k,q+9)-.5)*.14,up=Math.max(0,Math.cos(m)),h=(19+13*up+(16+8*up)*spin_(k,q+4))*z,[x,y]=at(m,R+h*.45),e=b(k+1),c=b(k),t=[x*.97,y-h*.75];
  s+='Q'+fixed(c[0]*1.090+(t[0]-c[0])*.1,c[1]*1.040+(t[1]-c[1])*.35,...t)+'Q'+fixed(e[0]*1.030+(t[0]-e[0])*.25,e[1]+(t[1]-e[1])*.3,...e)}return s+'Q0 '+(R*1.100).toFixed(1)+' '+fixed(...b(0))+'Z'};
/* three frames that swap like a drawn cartoon. Standing still, only the first shows */
const flames=(n,z,far)=>{const[,a,b]=AURA[n];return[0,1,2].map(q=>far?`<path class="akf ak${q}" d="${blaze(102,z,q*3+n+7)}" fill="${a}" opacity="${q?0:1}"/>`:`<g class="akf ak${q}" ${q?'opacity="0"':''}><path d="${blaze(98,z,q*3+n)}" fill="${a}" opacity=".5"/><path d="${blaze(93,z*.86,q*3+n+1)}" fill="${a}"/><path d="${blaze(89,z*.66,q*3+n+2)}" fill="${b}"/><path d="${blaze(85,z*.42,q*3+n+3)}" fill="#fff" opacity=".85"/></g>`).join('')};
/* the lightning: jagged lines a little outside the border */
const zap=(k,d0,d1,q)=>{let s='';for(let i=0;i<=7;i++){const d=(d0+(d1-d0)*i/7)*Math.PI/180,R=i%7?106+22*spin_(i+k*9,q):108;s+=(i?'L':'M')+fixed(Math.sin(d)*R,-Math.cos(d)*R)}return s};
/* everything behind the border. c is the colour of a full gear set; without an aura n is -1 and only the glow is drawn */
const auraB=(n,c)=>{const g=[[116,.1],[108,.13],[100,.17]].map(([r,o])=>`<path d="${hex(r)}" fill="${c||AURA[n][1]}" opacity="${o}"/>`).join('');if(n<0)return g;const[,a,b]=AURA[n],l=lay(n),v=wild_(n);
  return(l.includes('R')?`<g class="akr" opacity=".6">${[...Array(12)].map((_,k)=>`<path transform="rotate(${k*30})" d="M-11-70L0-${(k%2?122:138)+v*3}L11-70Z" fill="${k%2?a:b}"/>`).join('')}</g>`:'')+(l.includes('P')?[...Array(v>4?3:2)].map((_,k)=>`<path class="akp" style="animation-delay:${(-k*1.600/(v>4?3:2)).toFixed(2)}s" d="${hex(108+k*11)}" fill="none" stroke="${b}" stroke-width="${2+v*.4}" opacity="${.6-k*.2}"/>`).join(''):'')+`<g class="akg">${g}</g>`+(l.includes('L')?[...Array(4+v*3)].map((_,k,q)=>`<path class="akl" style="animation-delay:${(-k*.37).toFixed(2)}s;animation-duration:${(1.150-v*.07+.4*spin_(k,3)).toFixed(2)}s" d="M${((k*7%q.length-(q.length-1)/2)*224/q.length).toFixed(0)} ${(-20-70*spin_(k,1)).toFixed(0)}v-${(22+22*spin_(k,2)).toFixed(0)}" stroke="${k%3?b:'#fff'}" stroke-width="${k%2?2:3.500}" stroke-linecap="round" opacity=".7"/>`).join(''):'')
    +(l.includes('X')?`<g opacity=".45">${[0,1].slice(0,v-4).map(k=>flames(n,1.750+k*.25,1)).join('')}</g>`:'')+(l.includes('W')?wind(n):'')+flames(n,[.45,.62,.8,.95,1.120,1.300,1.450][v])+drift(n,0)};
/* wind: long curved cuts that race round just outside the border */
const wind=n=>{const[,a,b]=AURA[n];return[[107,150,2.600,'#fff'],[115,120,3.400,b],[123,95,4.400,a]].slice(0,wild_(n)<3?2:3).map(([R,w,t,c],i)=>`<g class="akw ${i%2?'akx':''}" style="animation-duration:${t}s">${[0,180].map(d=>{const p=(q,l)=>fixed(Math.sin((q+d+i*50)*Math.PI/180)*l,-Math.cos((q+d+i*50)*Math.PI/180)*l);return`<path d="M${p(0,R)}A${R} ${R} 0 0 1 ${p(w*.6,R)}Q${p(w*.35,R-5)} ${p(0,R)}Z" fill="${c}" opacity=".8"/>`}).join('')}</g>`).join('')};
const mote=(n,k,x,y,z,cl='',st='')=>{const[,a,b,m]=AURA[n];return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z})"><g class="${cl}" style="animation-delay:${(-k*.47).toFixed(2)}s;${st}" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round" paint-order="stroke">${MOTE[m](a,b,k)}</g></g>`};
/* the pieces that float: most behind the border, a few in front. Ones that rise or fall are only in front at the sides, so they never cross the photo */
const drift=(n,front)=>{const go=AURA[n][4],v=wild_(n),s={up:1.700,dn:1.900,tw:1.500,go:1.100}[go]*(1.250-v*.09);return`<g class="aur ${go==='go'?'augo':''}">${floats(n).map(([d,R,z],k)=>{const u=d*Math.PI/180;if((k%4===1&&(!/up|dn/.test(go)||Math.abs(Math.sin(u))>.75))!==!!front)return'';return mote(n,k,Math.sin(u)*R,-Math.cos(u)*R,z.toFixed(2),'au'+go,`animation-duration:${s.toFixed(2)}s;--x:${(Math.sin(u)*(18+v*3)).toFixed(0)}px;--y:${(-Math.cos(u)*(18+v*3)).toFixed(0)}px`)}).join('')}</g>`};
/* the little that comes in front of the border: a few of the pieces, the lightning and the sparks. The border itself has to stay easy to see */
const auraG=n=>{const[,a,b]=AURA[n],l=lay(n),v=wild_(n);return drift(n,1)+(l.includes('X')?[...Array(v>5?22:13)].map((_,k,q)=>{const u=(20+286*k/q.length)*Math.PI/180;return`<path class="akb" style="animation-delay:${(-k*.29).toFixed(2)}s;--x:${(Math.sin(u)*30).toFixed(0)}px;--y:${(-Math.cos(u)*30).toFixed(0)}px" d="M${fixed(Math.sin(u)*112,-Math.cos(u)*112)}L${fixed(Math.sin(u)*126,-Math.cos(u)*126)}" stroke="${k%3?b:'#fff'}" stroke-width="3" stroke-linecap="round" opacity="${k%2?.8:0}"/>`}).join(''):'')+(l.includes('A')?[[25,80],[100,150],[-85,-52],[-150,-100],[60,118],[-122,-72]].slice(0,v>5?6:v>4?4:3).map(([p,q],k)=>`<g class="aka" style="animation-delay:${(-k*.61).toFixed(2)}s;animation-duration:${(1.300+k*.23).toFixed(2)}s" ${k%2?'opacity="0"':''} fill="none" stroke-linejoin="bevel" stroke-linecap="round"><path d="${zap(k,p,q,n)}" stroke="${b}" stroke-width="6" opacity=".55"/><path d="${zap(k,p,q,n)}" stroke="#fff" stroke-width="2.200"/></g>`).join(''):'')};
/* an aura by itself: its flames with one big piece in the middle and small ones round it */
const auraI=n=>`<svg viewBox="-60 -64 120 120" class="gi" aria-hidden="true"><g transform="scale(.38)">${flames(n,[.6,.75,.9,1,1.150,1.300,1.450][wild_(n)])}<circle r="84" fill="${AURA[n][1]}"/><circle r="84" fill="#0b0e10" opacity=".62"/></g>${[0,1,2,3,4,5].map(k=>mote(n,k,Math.sin(k*1.047+.5)*47,-Math.cos(k*1.047+.5)*47,k%2?.75:1,'au'+(AURA[n][4]==='go'?'tw':AURA[n][4]),`--x:${(Math.sin(k*1.047+.5)*9).toFixed(0)}px;--y:${(-Math.cos(k*1.047+.5)*9).toFixed(0)}px`)).join('')}${mote(n,0,0,0,2.300)}</svg>`;
/* name, colour, own drawing (or 0), then e ears, f face, w wings or tail, m markings, t rarity 0 to 6. Number 9 is left out: in saved settings it means 'no pet' */
const PET=[['Drake','#4fa36b',0,{e:0,f:0,w:0,t:0}],['Wolf','#8393ab',0,{e:1,f:1,w:1,t:1}],['Phoenix','#e2702e',0,{e:2,f:2,w:2,t:4}],['Crystal cub','#9a7bd0',0,{e:3,f:3,w:3,m:5,t:3}],['Pebble pup','#8f897e',0,{e:7,f:1,w:5,m:2,t:0}],['Moss toad','#7f9f48',0,{e:10,f:6,w:5,m:2,t:0}],['Ember fox','#dd6f38',0,{e:4,f:1,w:1,t:1}],['Dusk owl','#7d6ba0',0,{e:9,f:2,w:2,t:1}],null,
['Frost lynx','#9fd0e6',0,{e:4,f:4,w:4,m:1,t:2}],['Storm hawk','#5f7fb8',0,{e:9,f:2,w:2,m:4,t:2}],['Iron boar','#8b949b',0,{e:1,f:5,w:5,t:2}],['Shadow panther','#54477a',0,{e:7,f:4,w:4,m:1,t:3}],['Thunder ram','#d8c14a',0,{e:5,f:3,w:5,m:4,t:3}],['Golden lion','#e6ae3a',0,{e:8,f:4,w:4,t:4}],['Tide serpent','#2f9fb0',0,{e:0,f:0,w:7,m:1,t:4}],['Void dragon','#6546c4',0,{e:5,f:0,w:0,m:3,t:5}],['Celestial stag','#b9dcff',0,{e:6,f:3,w:3,m:3,t:5}],['Eclipse fox','#3b3560',0,{e:4,f:1,w:2,m:3,t:6}],['Sun golem','#ff9a4a',0,{e:5,f:3,w:3,m:3,t:6}],
/* fusion pets, 21 to 26: made from two others, never in a chest */
['Magma wolf','#e2452c',0,{e:4,f:1,w:2,m:3,t:8}],['Storm lion','#6fa8ff',0,{e:8,f:4,w:0,m:4,t:8}],['Frost phoenix','#8fe6ff',0,{e:2,f:2,w:3,m:5,t:8}],['Jade serpent','#35c98a',0,{e:5,f:0,w:7,m:3,t:8}],['Shadow stag','#7a4fc9',0,{e:6,f:3,w:2,m:1,t:8}],['Titan boar','#d9b45a',0,{e:5,f:5,w:3,m:5,t:8}]];
/* shiny pets: the same animal with its colour turned round the wheel, and always sparkling */
const shine=h=>{let[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;let H=d?M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4:1;H=(H/6+.42)%1;const l=Math.min(.72,Math.max(.58,(M+m)/2)),s=.78,f=n=>{const k=(n+H*12)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const TCOL=['#a9b4ba','#5fc27e','#5aa5f0','#b98af0','#ffb93d','#ff6f91','#7ff0e0','#ff5a4d','#ff9df0','#ffcf4a'];
const twink=(x,y,r,c,d)=>`<path class="twk" style="animation-delay:-${d}s" d="M${x} ${y-r}L${x+r*.28} ${y-r*.28}L${x+r} ${y}L${x+r*.28} ${y+r*.28}L${x} ${y+r}L${x-r*.28} ${y+r*.28}L${x-r} ${y}L${x-r*.28} ${y-r*.28}Z" fill="${c}"/>`;
/* the rarer it is, the more goes on around it: sparkles, then a turning ring, then orbiting lights, then all colours */
const aura=(t,W,H)=>{if(t<3)return'';const c=TCOL[t],X=W/2,Y=H/2,R=Math.min(W,H)*.47;return'<g class="au">'+(t>3?`<circle cx="${X}" cy="${Y}" r="${R}" fill="${c}" opacity=".1"/><g class="orbit" style="transform-origin:${X}px ${Y}px"><circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="${c}" stroke-width="${W/70}" stroke-dasharray="${W/14} ${W/9}" opacity=".75"/>${t>4?[0,1,2].map(k=>`<circle cx="${X+Math.sin(k*2.09)*R}" cy="${Y-Math.cos(k*2.09)*R}" r="${W/34}" fill="${t>5?TCOL[(k*2+t)%7]:'#fff'}"/>`).join(''):''}</g>`:'')+[[.1,.22,5],[.9,.3,6],[.86,.8,4],[.12,.76,5]].map(([x,y,r],k)=>twink(x*W,y*H,r*W/120*(t>4?1.25:1),k%2?'#fff':c,k*.6)).join('')+'</g>'};

const cape=(n)=>{const[,c,t]=CAPE[n];return pair('72,78 42,148 24,214 50,206 74,217 100,208 100,78',c,-.1,-.38,200)+pair('30,192 24,214 50,206 74,217 100,208 100,190 74,199 50,188',t,0,-.25,200)+pair('60,112 53,128 60,144 67,128',t,.1,-.15,200)};
/* a ring of leaves, spikes, teeth, flames or stars around an emblem; drawn in the emblem's own 120 x 120 space */
/* the hexagon round the picture, measured from its middle. R is always the distance to a corner.
   hexAt walks up the right side: s runs from 0 at the bottom point to 1 at the top point. band is a strip along that walk, with proper corners */
const hexV=R=>[[0,R],[R*.866,R/2],[R*.866,-R/2],[0,-R]],hex=R=>'M'+[...hexV(R),[-R*.866,-R/2],[-R*.866,R/2]].map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
const hexAt=(s,R)=>{const v=hexV(R),k=Math.min(2,Math.floor(s*3)),f=s*3-k;return[v[k][0]+(v[k+1][0]-v[k][0])*f,v[k][1]+(v[k+1][1]-v[k][1])*f]};
const band=(a,b,R,c,w)=>{const l=r=>[a,...[1/3,2/3].filter(x=>x>a&&x<b),b].map(s=>hexAt(s,r).map(v=>v.toFixed(1)).join(' '));return`<path d="M${[...l(R+w/2),...l(R-w/2).reverse()].join('L')}Z" fill="${c}"/>`};
const halves=f=>`<g transform="scale(-1 1)">${f(.07)}</g>${f(-.05)}`,DK='#0b0e10';
/* the metal edge. The middle is left open for the photo */
/* two colours, for the last three ranks: theirs and the one before, mixed all the way round. The frame goes back and forth between them */
const mix2=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join(''),wave=(a,b)=>a?s=>{const k=.5-.5*Math.cos(s*Math.PI*7);return mix2(a,b,k*k*(3-2*k))}:()=>b;
const ring=(g,g0)=>`<path fill-rule="evenodd" d="${hex(83.5)}${hex(72)}" fill="${DK}"/>`+halves(l=>{const c=wave(g0,g),N=g0?16:1;return[[0,-.3],[1/3,-.02],[2/3,.3]].map(([a,q])=>[...Array(N)].map((_,k)=>band(a+k/N/3-(k?.003:0),a+(k+1)/N/3,77.5,sh(c(a+(k+.5)/N/3),q+l),10)).join('')).join('')})+`<path d="${hex(77.5)}" fill="none" stroke="${sh(g,-.4)}" stroke-width="1.2" opacity=".7"/>`;
/* what grows around it, one part every 10 levels. t 0: the plain frame. 1 to 8: one more broken plate up each side. 9: the crown.
   LEAN is how far a plate leans from straight up at each point of the climb: out to the side at the bottom, then more and more upright, closing in at the top.
   PLATE is [outline, light side, dark side], pointing up. CRACK runs up the middle of the same plate. BIG is the size of each plate */
const LEAN=[[0,74],[.2,66],[.333,50],[.45,33],[.66,17],[.8,3],[1,-16]],lean=s=>{for(let i=1;i<LEAN.length;i++)if(s<=LEAN[i][0]){const[a,p]=LEAN[i-1],[b,q]=LEAN[i];return p+(q-p)*(s-a)/(b-a)}return-16};
const PLATE=[['-10,7 -13,-6 -7,-11 -9,-18 5,-34 6,-20 13,-15 10,7','-10,7 -13,-6 -7,-11 -9,-18 5,-34 -1,-13 0,7','6,-20 13,-15 10,7 5,7'],['-11,7 -10,-10 -14,-15 -2,-23 3,-33 8,-18 12,-4 9,7','-11,7 -10,-10 -14,-15 -2,-23 3,-33 0,-12 0,7','8,-18 12,-4 9,7 4,7'],['-10,7 -14,-4 -6,-16 -7,-23 8,-32 7,-19 14,-10 10,7','-10,7 -14,-4 -6,-16 -7,-23 8,-32 1,-14 0,7','7,-19 14,-10 10,7 5,7']];
const CRACK=[['M-10 -3L-3 -8L-4 -15L2 -24','M-3 -8L6 -3'],['M-9 -6L-1 -9L1 -17L4 -25','M-1 -9L7 -8'],['M-10 -2L-2 -9L1 -16L5 -25','M-2 -9L5 0']],BIG=[.72,.82,.96,1.03,1.02,1,.94,.9];
const BOLT=[0,5,-3,6,-2,3,-5,4,0,6,-3,5,-4,3,-2,6,-3,4,-4,5,-2,3,-3,2,0];
/* g and ac are the rank's colours; g0 and ac0 those of the rank before, only for the ranks that mix the two */
function trim(r,t,g,ac,g0,ac0){
  if(!t)return'';
  const n=Math.min(8,t),S=(c,l)=>sh(c,Math.max(-.8,Math.min(.85,l))),duo=(a,b)=>i=>a?[a,b][i%2]:b,cg=duo(g0,g),ca=duo(ac0,ac),hot=i=>g0?hx(ca(i),255,.12):hx(sh(ca(i),.35),255,.3),core=i=>hx(sh(ca(i),g0?.4:.6),255,g0?.3:.55),body=(i,a)=>hx(cg(i),18,a);
  const P=(p,f,w)=>`<polygon points="${p}" fill="${f}"${w?` stroke="${DK}" stroke-width="${w}" stroke-linejoin="round"`:''}/>`,ln=(d,c,w,o)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w.toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"${o||''}/>`;
  /* a crack with a soft halo round it */
  const glow=(d,w,s)=>ln(d,hot(s),7*w,' opacity=".22"')+ln(d,hot(s),3.6*w)+ln(d,core(s),1.5*w);
  const all=f=>{let s='';for(let i=n-1;i>=0;i--)s+=f(i);return s},put=(i,d,R,z,add,b)=>{const u=.05+i*.122+d,q=hexAt(u,R);return`<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(lean(u)+add).toFixed(1)}) scale(${(BIG[i]*z).toFixed(3)})">${b}</g>`};
  const plate=(k,c,l,up,dn,w,c2=c)=>P(PLATE[k][0],S(c,l),w)+P(PLATE[k][1],S(c2,l+up))+P(PLATE[k][2],S(c,l-dn));
  const chip=(i,c,l)=>put(i,.055,87,.72,15,plate((i+2)%3,c,l,.27,.22,1.7));
  const LOOK={
    /* Copper to Gold: nearly black rock with bright cracks */
    lava:l=>all(i=>chip(i,body(i,.72),l-.1)+put(i,0,86,1,0,plate(i%3,body(i,.62),l,.12,.25,1.8)+CRACK[i%3].map(d=>glow(d,1.1,i)).join(''))),
    /* Diamond to Emerald: a gem in every plate, with cracks running out of it */
    gems:l=>all(i=>chip(i,body(i,.25),l-.4)+put(i,0,86,1.03,0,plate(i%3,body(i,.25),l-.1,.27,.22,1.8)+['M1 -14L-4 -20L-3 -25','M1 -14L4 -22L4 -28','M1 -9L8 -5','M-2 -9L-9 -4'].map(d=>glow(d,.55,i)).join('')+`<circle cx="0" cy="-11" r="9" fill="${hot(i)}" opacity=".25"/>`+P('0,-18 5,-11 0,-4 -5,-11',sh(ca(i),.35),1.6)+P('0,-18 5,-11 0,-11 -5,-11',core(i)))),
    /* White titanium to Bedrock: one long bolt that runs through every plate, with small forks (two bolts twisted together when there are two colours). BOLT is how far each bend sits from the middle line */
    bolt:l=>{const m=Math.round(Math.min(1,n*.124+.005)*24),bolt=(f,i,w)=>glow('M'+[...Array(m+1)].map((_,k)=>hexAt(k/24,92.5+BOLT[k]*f).map(v=>v.toFixed(1)).join(' ')).join('L'),w,i);
      return all(i=>chip(i,body(i+1,.3),l-.4)+put(i,0,86,1,0,plate(i%3,body(i,.3),l-.08,.27,.22,1.8,body(i+1,.3))))+all(i=>put(i,.04,93,.8,-4+i%2*16,glow('M0 0L'+(i%2?'4 -7L2 -12L6 -18':'-2 -7L3 -11L2 -17'),.62,i)))+(g0?bolt(-1.1,0,.85)+bolt(1.1,1,.85):bolt(.95,0,1.05))}}[r<4?'lava':r<7?'gems':'bolt'];
  let o=halves(LOOK);
  if(t>8)o+=`<g transform="translate(0 -84) scale(1.08)">${P('-15,6 -21,-9 -11,-7 -12,-17 -4,-11 1,-31 5,-12 13,-20 11,-6 20,-11 14,6 0,1',sh(g0||g,.35),1.8)}${P('1,-31 5,-12 13,-20 11,-6 20,-11 14,6 0,1',sh(g,.02))}${P('0,-15 5,-6 0,3 -5,-6',sh(ac,.45),1.4)}</g>`;
  return o;
}
/* six: around the hexagon picture. The same pieces, spread along the six sides */
const frame=(n,six)=>{
  if(FRAME[n][2])return FRAME[n][2]();
  const c=FRAME[n][1],at=(k,N,r,s)=>{const a=k/N*360;if(six){const m=N/6,u=(k%m+.5)/m*2-1;return`<g transform="rotate(${Math.floor(k/m)*60+30} 60 60) translate(${(60+u*38).toFixed(1)} ${62-r}) scale(${s*.9})">`}return`<g transform="rotate(${a} 60 60) translate(60 ${60-r}) scale(${s})">`};let o=six?`<path transform="translate(60 60)" d="${hex(74)}" fill="none" stroke="${sh(c,-.35)}" stroke-width="${n===2?9:5}"/>`:`<circle cx="60" cy="60" r="67" fill="none" stroke="${sh(c,-.35)}" stroke-width="${n===2?9:5}"/>`;
  const N=six?[18,18,18,18,12,12][n]:[18,16,12,16,10,12][n];for(let k=0;k<N;k++){if(n===0&&k===0&&!six)continue;o+=at(k,N,68,1)+[
    ()=>`<path d="M${k<9?-3:3} 0Q${k<9?-15:15} -9 ${k<9?10:-10} -13Q${k<9?13:-13} -2 ${k<9?-3:3} 0Z" transform="rotate(${k<9?60:-60})" fill="${sh(c,k%2?.2:-.05)}"/>`,
    ()=>`<polygon points="-7,3 0,${k%2?-11:-17} 7,3" fill="${sh(c,k%2?-.2:.15)}"/>`,
    ()=>`<rect x="-7" y="-10" width="14" height="13" rx="2" fill="${sh(c,.05)}"/>`,
    ()=>`<path d="M-9 4Q-9 -7 ${k%2?3:-2} ${k%2?-12:-19}Q3 -7 9 -8Q10 0 8 4Z" fill="${k%2?'#ffc64a':c}"/>`,
    ()=>`<polygon points="0,-13 3.500,-4.500 12,-4 5.500,2 8,11 0,6 -8,11 -5.500,2 -12,-4 -3.500,-4.500" fill="${sh(c,k%2?-.15:.15)}"/>`,
    ()=>`<path d="M0 6V-15M-7 -13L0 -6L7 -13M-6 -3L0 3L6 -3" fill="none" stroke="${sh(c,k%2?-.1:.3)}" stroke-width="3" stroke-linecap="round"/>`][n]()+'</g>'}
  return o;
};

/* pets: 0 egg, 1 baby, 2 grown, 3 legendary. crack: 0 to 1, how close the egg is to hatching */
function pet(sp,st,crack=0,col,shiny){
  if(PET[sp][2]&&!col)return PET[sp][2]((s,c)=>pet(s,st,crack,c),st);
  const G=PET[sp][3]||{e:0,f:0,w:0,t:0},c=col||(shiny?shine(PET[sp][1]):PET[sp][1]),b=(p,a,d)=>pair(p,c,a,d,120,1.8),P=(p,f)=>poly(p,f,1.8);let o='<svg viewBox="0 0 120 120" class="pet" aria-hidden="true"><ellipse cx="60" cy="113" rx="34" ry="5" fill="#0b0e10" opacity=".7"/>'+(col?'':aura(st?G.t:Math.min(G.t,3),120,120))+(shiny?'<g class="au">'+[[12,40,7],[108,46,8],[30,10,6],[92,12,7],[20,98,6],[102,100,7]].map(([x,y,r],k)=>twink(x,y,r,k%2?'#fff':'#ffe58a',k*.4)).join('')+'</g>':'');
  if(!st){o+=b('60,24 42,38 31,64 34,90 48,109 60,112',.28,-.12)+b('60,44 50,52 52,66 60,70',.55,.3)+P('38,72 46,78 42,88 35,84',sh(c,-.35))+P('80,46 87,56 82,64 76,56',sh(c,-.4))+P('72,86 80,84 80,94 73,97',sh(c,-.4));
    if(crack>.3)o+=`<path d="M60 26L54 40L64 50L56 62${crack>.6?'L68 72L60 84M64 50L78 48M56 62L42 60':''}" fill="none" stroke="#fff4cf" stroke-width="3" stroke-linejoin="round"/>`;return o+'</svg>'}
  const k=[0,.74,.9,1][st];
  if(st>2)o+=`<circle class="au" cx="60" cy="62" r="56" fill="${c}" opacity=".16"/><circle class="au" cx="60" cy="62" r="42" fill="${c}" opacity=".18"/>`;
  o+=`<g transform="translate(60 113) scale(${k}) translate(-60 -113)">`;
  o+='<g class="pw">';if(G.w===0&&st>1)o+=b(st>2?'40,74 4,30 10,58 0,72 14,78 10,98 38,96':'40,76 12,50 16,70 8,82 20,86 20,98 38,96',.15,-.2);
  if(G.w===2)o+=b(st>2?'42,72 2,22 8,48 0,58 10,70 6,82 22,88 26,100 42,96':st>1?'42,74 12,46 16,66 10,78 24,88 28,98 42,96':'44,78 26,70 28,84 34,94 44,96',.3,-.05);
  if(G.w===1&&st>1)o+=b(st>2?'36,44 16,58 26,66 14,80 28,84 24,100 44,98':'38,50 24,62 32,70 24,82 34,84 34,96 46,94',-.15,-.4);
  o+='</g>';if(G.w===4&&st)o+=`<g class="pt"><path d="M84 104Q${st>1?116:104} 104 ${st>1?108:100} ${st>1?72:84}" fill="none" stroke="#0b0e10" stroke-width="11" stroke-linecap="round"/><path d="M84 104Q${st>1?116:104} 104 ${st>1?108:100} ${st>1?72:84}" fill="none" stroke="${sh(c,-.12)}" stroke-width="7" stroke-linecap="round"/></g>`;
  if(G.w===7)o+=b(st>1?'40,70 10,56 18,72 4,84 20,92 8,108 40,104':'42,78 24,72 28,84 20,94 42,100',.35,-.1);
  if(G.w===3&&st>1)o+=b(st>2?'40,78 12,52 18,74 2,78 18,90 36,98':'40,80 22,66 24,80 14,86 36,98',.45,.15);
  o+=b('60,66 42,70 32,94 38,110 60,110',.05,-.2)+b('60,78 50,82 48,102 60,106',.5,.32)+b('34,102 52,102 54,113 30,113',.12,-.1);
  const big=st<2?'translate(60 60) scale(1.18) translate(-60 -56)':'';o+=`<g transform="${big}">`;
  o+=[()=>st>1?b('46,28 26,'+(st>2?0:10)+' 36,36',.6,.3):b('46,28 38,16 40,34',.6,.3),()=>b('40,34 32,'+(st>1?4:10)+' 54,24',.1,-.2)+b('41,28 37,14 48,24',.55,.35),()=>P('60,28 '+(st>1?'50,2':'54,12')+' 60,10 '+(st>1?'70,2':'66,12'),'#ffd34d')+(st>1?b('50,28 34,6 44,32',.35,.1):''),()=>b('46,28 38,'+(st>1?4:14)+' 54,22',.6,.35)+(st>2?P('60,24 54,8 60,-4 66,8',sh(c,.7)):''),
    ()=>b('42,38 32,'+(st>1?2:10)+' 56,25',.12,-.18)+b('43,31 37,'+(st>1?10:16)+' 50,25',.6,.4)+P('32,'+(st>1?2:10)+' 29,'+(st>1?-5:5)+' 37,'+(st>1?7:13),'#14181b')+P('88,'+(st>1?2:10)+' 91,'+(st>1?-5:5)+' 83,'+(st>1?7:13),'#14181b'),
    ()=>[-1,1].map(q=>`<path d="M${60+q*12} 27Q${60+q*30} ${st>1?2:12} ${60+q*36} 26Q${60+q*38} 44 ${60+q*26} 42" fill="none" stroke="#0b0e10" stroke-width="${st>1?11:8}" stroke-linecap="round"/><path d="M${60+q*12} 27Q${60+q*30} ${st>1?2:12} ${60+q*36} 26Q${60+q*38} 44 ${60+q*26} 42" fill="none" stroke="${sh('#e8dcc0',q<0?.1:-.15)}" stroke-width="${st>1?7:4.500}" stroke-linecap="round"/>`).join(''),
    ()=>[-1,1].map(q=>{const d=st>1?`M${60+q*9} 25L${60+q*20} 4L${60+q*38} -6M${60+q*20} 4L${60+q*12} -8M${60+q*28} -1L${60+q*36} 9`:`M${60+q*9} 25L${60+q*17} 9M${60+q*14} 15L${60+q*24} 12`;return`<path d="${d}" fill="none" stroke="#0b0e10" stroke-width="7" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff1c4" stroke-width="3.500" stroke-linecap="round"/>`}).join('')+b('42,34 28,30 38,42',.2,-.1),
    ()=>[-1,1].map(q=>`<circle cx="${60+q*20}" cy="26" r="${st>1?9:10}" fill="${sh(c,q<0?.1:-.2)}" stroke="#0b0e10" stroke-width="1.800"/><circle cx="${60+q*20}" cy="26" r="4.500" fill="${sh(c,.55)}"/>`).join(''),
    ()=>[...Array(13)].map((_,i)=>{const q=(i-6)/6*2.5,R=st>1?44:36,x=60+Math.sin(q)*R,y=46-Math.cos(q)*R,p=r=>`${60+Math.sin(q+r)*26},${46-Math.cos(q+r)*26}`;return P(`${p(-.24)} ${x},${y} ${p(.24)}`,sh('#a8552a',i<6?.12:-.18))}).join('')+b('42,30 36,18 50,24',.3,.05),
    ()=>b('46,28 36,'+(st>1?2:12)+' 54,24',.2,-.12)+(st>1?P('60,25 55,4 60,-4 65,4',sh(c,.5)):''),
    ()=>[-1,1].map(q=>`<circle cx="${60+q*15}" cy="29" r="11" fill="${sh(c,q<0?.2:-.08)}" stroke="#0b0e10" stroke-width="1.800"/>`).join('')][G.e]();
  o+=b('60,20 42,27 32,46 40,62 60,70',.22,-.06);
  o+=[()=>b('60,50 48,51 45,62 60,69',.45,.25)+'<circle cx="55" cy="57" r="1.600" fill="#0b0e10"/><circle cx="65" cy="57" r="1.600" fill="#0b0e10"/>',()=>b('60,48 49,54 50,65 60,70',.6,.42)+P('55,53 65,53 60,59','#14181b'),()=>P('51,49 69,49 60,66','#ffc23d')+P('51,49 60,49 60,66','#ffdc7a'),()=>b('60,54 50,56 51,64 60,68',.55,.35)+P('56,56 64,56 60,60','#3a2f55'),
    ()=>b('60,52 50,54 51,64 60,68',.6,.42)+P('56,53 64,53 60,58','#d9707f')+'<path d="M48 58H34M48 62L35 66M72 58H86M72 62L85 66" stroke="#0b0e10" stroke-width="1.400" opacity=".7"/>',
    ()=>b('60,50 48,53 48,65 60,68',.35,.15)+'<ellipse cx="60" cy="59" rx="8" ry="5" fill="#d79a92" stroke="#0b0e10" stroke-width="1.500"/><circle cx="57" cy="59" r="1.500" fill="#0b0e10"/><circle cx="63" cy="59" r="1.500" fill="#0b0e10"/>'+P('48,66 43,52 53,64','#fff6df')+P('72,66 77,52 67,64','#fff6df'),
    ()=>b('60,54 42,55 46,66 60,69',.5,.32)+'<path d="M45 58Q60 67 75 58" fill="none" stroke="#0b0e10" stroke-width="2"/>'][G.f]();
  const e=st<2?5:4.300;o+='<g class="pe">'+[46,74].map(x=>`<circle cx="${x}" cy="45" r="${e}" fill="#0b0e10"/><circle cx="${x-1.300}" cy="43.300" r="1.700" fill="#fff"/>`).join('')+'</g>';
  if(st>1)o+=b('37,38 52,41 51,37 40,32',-.3,-.45);
  if(G.m===1)o+=`<path d="M60 22V32M52 24L54 33M68 24L66 33M37 52L45 54M83 52L75 54" stroke="${sh(c,-.55)}" stroke-width="3" stroke-linecap="round"/>`;
  if(G.m===2)o+=[[51,29,3.5],[66,26,2.6],[80,54,2.8],[70,33,2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${sh(c,-.35)}"/>`).join('');
  if(G.m===3)o+=`<path d="M60 21L62.500 29L70 32L62.500 35L60 43L57.500 35L50 32L57.500 29Z" fill="#fff3bf" stroke="#0b0e10" stroke-width="1"/>`;
  if(G.m===4)o+=P('63,20 54,33 60,33 57,43 67,29 61,29','#ffe45e');
  if(G.m===5)o+=P('60,26 65,33 60,41 55,33',sh(c,.75));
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
const LH=270,NL=LAND.length,MH=NL*LH+60;
/* three camps in each land, at a quarter, half and three quarters of the way to the next rank */
const CAMP=[['Dusty Trailhead','Redstone Ledge','Echo Arch'],['Miller\'s Rest','Fox Hollow','Hilltop Watch'],['Reed Landing','Moonlit Pier','Mirror Shore'],['Oasis Wells','Sunken Pyramid','Scarab Ridge'],['Frostbite Hut','Blue Crevasse','Glacier Hall'],['Lantern Shaft','Singing Geode','Violet Deep'],['Vine Bridge','Moss Temple','Canopy Nest'],['Cloudline Bivouac','Windscar Pass','Summit Citadel'],['Cinder Post','Lava Crossing','Caldera Rim']];
const mx=p=>240+58*Math.sin(p*Math.PI*1.25)+9*Math.sin(p*Math.PI*4.3),my=p=>MH-46-p*LH;
const trail=(a,b)=>{const l=[];for(let p=a;;p+=.02){const q=Math.min(p,b);l.push(mx(q).toFixed(1)+','+my(q).toFixed(1));if(q>=b)break}return l.join(' ')};
const rnd=s=>{let x=s*7919%233280;return()=>(x=(x*9301+49297)%233280)/233280};
const T=(p,c,w=1.2)=>poly(p,c,w),E=(x,y,a,b,f,s='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const at=(x,y,s,h)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})">${h}</g>`;
/* small scenery, drawn with its foot at 0,0 */
const PROP={
  rock:c=>T('-20,0 -15,-24 0,-32 0,0',sh(c,.08))+T('0,0 0,-32 14,-22 20,0',sh(c,-.3)),
  cactus:()=>T('-4,0 -4,-34 0,-38 4,-34 4,0','#4f7a4a')+T('-14,-14 -14,-26 -9,-26 -9,-18 -4,-18 -4,-13','#5d8c56')+T('4,-17 9,-17 9,-29 14,-29 14,-12 4,-12','#3f653c'),
  tree:c=>T('-3,0 -3,-10 3,-10 3,0','#4b3a30')+[0,13,25].map((d,i)=>T(`${-17+i*4},${-8-d} 0,${-32-d} 0,${-8-d}`,sh(c,.04+i*.09))+T(`${17-i*4},${-8-d} 0,${-32-d} 0,${-8-d}`,sh(c,-.3+i*.06))).join(''),
  bush:c=>T('-15,0 -17,-9 -8,-17 2,-15 0,0',sh(c,.05))+T('0,0 2,-15 11,-16 17,-7 14,0',sh(c,-.28)),
  reed:c=>[-9,-3,3,8].map((x,i)=>`<path d="M${x} 0Q${x+1} -12 ${x+3} ${-20-i*3}" stroke="${sh(c,-.1)}" stroke-width="2" fill="none"/>`+E(x+3,-22-i*3,2,5,'#8b6a48')).join(''),
  dune:c=>`<path d="M-36 0Q-8 -28 4 -20Q10 -6 38 0Z" fill="${sh(c,-.02)}"/><path d="M4 -20Q0 -8 8 0H38Q10 -6 4 -20Z" fill="${sh(c,-.4)}"/>`,
  palm:()=>`<path d="M0 0Q5 -18 1 -36" stroke="#7a5a3a" stroke-width="4" fill="none"/>`+T('1,-36 -18,-40 -22,-28 -8,-33','#5f8c48')+T('1,-36 20,-42 25,-29 9,-33','#48703a')+T('1,-36 -6,-52 8,-52','#6fa055'),
  ice:c=>T('-22,0 0,-46 0,0',sh(c,-.1))+T('0,0 0,-46 22,0',sh(c,-.45))+T('-9,-28 0,-46 9,-28 3,-22 -3,-29','#f3f8fa'),
  shard:c=>T('-9,0 -12,-20 -5,-30 0,0',sh(c,.45))+T('0,0 -5,-30 8,-22 9,0',sh(c,-.1)),
  crystal:c=>[[-11,26,-6],[9,30,5],[0,44,0]].map(([d,h,t])=>T(`${d-6},0 ${d-6+t},${-h*.7} ${d+t},${-h} ${d},0`,sh(c,.35))+T(`${d},0 ${d+t},${-h} ${d+6+t},${-h*.7} ${d+6},0`,sh(c,-.15))).join(''),
  fern:c=>[-1,1].map(q=>[10,17,22].map((r,i)=>`<path d="M0 0Q${q*r*.5} ${-26+i*7} ${q*r} ${-15+i*7}" stroke="${sh(c,q<0?.15:-.2)}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`).join('')).join(''),
  lava:c=>T('-28,0 -8,-38 0,-36 0,0',sh(c,.08))+T('0,0 0,-36 8,-38 28,0',sh(c,-.3))+'<path d="M-8 -38L0 -33L8 -38L5 -23L0 -12L-3 -25Z" fill="#ff7a33"/>',
  spike:c=>T('-10,0 -3,-34 0,0',sh(c,.2))+T('0,0 -3,-34 10,0',sh(c,-.3))};
const SET=[['rock','cactus','rock'],['tree','bush','tree'],['reed','tree','bush'],['dune','palm','rock'],['ice','shard','ice'],['crystal','rock','crystal'],['tree','fern','bush'],['ice','rock','ice'],['lava','spike','rock'],['rock','spike','rock']];
/* one landmark for each land, about 120 wide with its foot at 0,0 */
const MARK=[
  c=>T('-58,0 -54,-60 -30,-86 34,-90 56,-58 60,0 32,0 26,-44 4,-60 -20,-50 -28,0',sh(c,.1),2)+T('34,-90 56,-58 60,0 32,0 26,-44 14,-53',sh(c,-.25),2)+`<path d="M-55 -40L-26 -34M-50 -64L-14 -58M28 -40L58 -46M20 -72L46 -74" stroke="${sh(c,-.45)}" stroke-width="2.500" fill="none"/>`,
  c=>E(0,0,56,9,sh(c,-.45))+T('-16,0 -11,-56 11,-56 16,0',sh(c,.35),2)+T('0,0 0,-56 11,-56 16,0',sh(c,.02),2)+T('-15,-54 0,-76 15,-54','#8a4b36',2)+T('-5,0 -5,-15 5,-15 5,0','#2a1d14')+`<g transform="translate(0 -56)"><g class="spin">${[0,90,180,270].map(a=>`<g transform="rotate(${a})">${T('-2,0 -2,-42 11,-42 11,-10 2,-6','#e9dcc0')}<path d="M2 -20H11M2 -31H11" stroke="#8a7a5c"/></g>`).join('')}</g><circle r="4" fill="#3a2a1c"/></g>`+at(42,0,.8,PROP.bush(c)),
  c=>E(0,-16,62,20,'#2b5a74','stroke="#0b0e10" stroke-width="2"')+E(6,-20,44,11,'#3f7f9d')+'<path d="M-40 -14h22M8 -8h26M-8 -26h18" stroke="#bfe4f2" stroke-width="2" opacity=".7"/>'+`<g class="bob">${T('-18,-22 18,-22 12,-12 -12,-12','#7a4d2e',2)+T('0,-25 0,-60 -19,-27',sh(c,.6),2)+T('3,-25 3,-54 18,-27',sh(c,.2),2)}</g>`+at(-54,-2,1,PROP.reed('#7f9a62')),
  c=>'<circle cx="30" cy="-78" r="14" fill="#fff0b0" opacity=".9"/><circle cx="30" cy="-78" r="22" fill="#ffe28a" opacity=".22"/>'+T('-62,0 -14,-72 -8,0',sh(c,.3),2)+T('-8,0 -14,-72 30,0',sh(c,-.3),2)+T('8,0 38,-44 42,0',sh(c,.15),2)+T('42,0 38,-44 66,0',sh(c,-.4),2)+T('-26,0 -26,-13 -18,-17 -14,-13 -14,0','#2a1d10')+'<path d="M-50 -18L-10 -20M-36 -40L-12 -42" stroke="#0b0e10" opacity=".3"/>',
  c=>[[-42,52,11],[42,58,11],[-20,74,12],[21,80,12],[0,98,14]].map(([x,h,w])=>T(`${x-w},0 ${x-w},${-h*.62} ${x},${-h} ${x},0`,sh(c,.55),2)+T(`${x},0 ${x},${-h} ${x+w},${-h*.62} ${x+w},0`,sh(c,-.08),2)).join('')+T('-9,0 -9,-20 0,-30 9,-20 9,0','#173640')+E(0,-46,3,6,'#fff7c9'),
  c=>T('-62,0 -52,-52 -20,-82 24,-84 54,-50 62,0',sh(c,-.45),2)+T('24,-84 54,-50 62,0 30,0 20,-40',sh(c,-.6),2)+T('-34,0 -28,-36 -4,-54 20,-38 28,0','#0d0714',2)+E(0,-8,24,20,c,'opacity=".35" class="glow"')+at(-15,0,.7,PROP.crystal(c))+at(14,0,.9,PROP.crystal(sh(c,.2)))+at(-52,0,.6,PROP.crystal(c)),
  c=>[[58,0,20],[45,20,20],[32,40,20],[19,60,17]].map(([w,y,h],i)=>T(`${-w},${-y} ${-w+5},${-y-h} 0,${-y-h} 0,${-y}`,sh('#8b8f74',.12-i*.02),2)+T(`0,${-y} 0,${-y-h} ${w-5},${-y-h} ${w},${-y}`,sh('#8b8f74',-.28),2)).join('')+T('-9,0 -9,-62 9,-62 9,0',sh('#8b8f74',.3),2)+'<path d="M-9 -12H9M-9 -24H9M-9 -36H9M-9 -48H9" stroke="#0b0e10" opacity=".45"/>'+T('-7,-62 -7,-75 7,-75 7,-62','#12170f')+`<path d="M-44 -20q3 12 -2 20M36 -40q-4 13 2 22M-24 -60q4 10 0 18" stroke="${sh(c,.1)}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
  c=>T('-64,0 -30,-58 -22,-52 0,-92 0,0',sh(c,-.22),2)+T('0,0 0,-92 26,-50 34,-56 64,0',sh(c,-.5),2)+T('-17,-62 0,-92 14,-69 6,-60 0,-67 -8,-57','#fff',1.6)+T('-9,-88 -9,-108 9,-108 9,-88',sh(c,-.1),2)+T('-12,-106 0,-122 12,-106',sh('#4f7fa8',.1),2)+`<path d="M0 -122V-138" stroke="#e9eef0" stroke-width="2"/><g class="flag">${T('0,-138 18,-133 0,-127','#d64f4f')}</g>`+`<g class="cloud" opacity=".85">${E(-32,-34,25,8,'#f3f8fa')+E(-18,-40,16,9,'#fff')}</g>`,
  c=>E(0,-94,22,12,'#5b5560','opacity=".55" class="smoke"')+T('-64,0 -20,-82 -8,-76 0,-79 0,0',sh(c,.12),2)+T('0,0 0,-79 9,-75 20,-82 64,0',sh(c,-.3),2)+'<path class="glow" d="M-20 -82L-8 -76L0 -79L9 -75L20 -82L14 -58L20 -34L8 -20L10 0H-4L-2 -26L-12 -44L-9 -62Z" fill="#ff7a33"/><path d="M-6 -72L6 -72L6 -50L10 -34L3 -14L2 -34L-4 -48Z" fill="#ffd34d"/>',
  c=>E(0,-40,30,42,'#ff8150','opacity=".35" class="glow"')+T('-24,0 -24,-66 0,-78 24,-66 24,0','#2a0f08',2)+E(0,-34,14,28,'#ffb07a','class="glow"')+[-1,1].map(q=>T(`${q*50},0 ${q*46},-84 ${q*24},-84 ${q*22},0`,sh(c,q<0?.18:-.2),2)+T(`${q*54},-80 ${q*54},-94 ${q*20},-94 ${q*20},-80`,sh(c,q<0?.35:-.05),2)).join('')+T('-60,-94 -46,-112 46,-112 60,-94',sh(c,.12),2)+T('0,-108 9,-100 0,-90 -9,-100','#ff8150',1.6)];
/* what drifts through the air: movement, colour, how many */
const AIR=[['side','#e8b48a',7],['up','#ffe28a',7],['tw','#d8f0ff',8],['side','#ffdf8a',10],['down','#f3fbff',12],['tw','#d9a8ff',10],['tw','#c8ff9a',10],['down','#ffffff',14],['up','#ff8a45',13],['up','#ffb07a',10]];
const air=(k,x0,x1,y0,y1,r)=>{const[t,c,n]=AIR[k];return[...Array(n)].map(()=>`<circle class="mo ${t}" cx="${(x0+r()*(x1-x0)).toFixed(0)}" cy="${(y0+r()*(y1-y0)).toFixed(0)}" r="${(1.1+r()*1.6).toFixed(1)}" fill="${c}" style="--t:${(4+r()*5).toFixed(1)}s;--d:-${(r()*9).toFixed(1)}s"/>`).join('')};
const ridge=(y,h,r,step=40)=>{let o='';for(let x=0;x<=360;x+=step)o+=`L${x} ${(y+(r()-.5)*h).toFixed(1)}`;return o};
const grad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
/* the big picture at the top of a land's page */
function scene(k,c,off){
  const r=rnd(k+21),q=off?sh(c,-.45):c;
  return`<svg viewBox="0 0 360 170" class="scene" aria-hidden="true"><defs>${grad('sc'+k,sh(q,-.35),sh(q,-.75))}</defs><rect width="360" height="170" fill="url(#sc${k})"/><path d="M0 170${ridge(86,34,r,30)}V170Z" fill="${sh(q,-.6)}"/><path d="M0 170${ridge(118,18,r,45)}V170Z" fill="${sh(q,-.7)}"/>${at(180,152,1.12,MARK[k](q))}${[[34,158,1.1],[84,150,.8],[286,150,.85],[330,160,1.15]].map(([x,y,s],i)=>at(x,y,s,PROP[SET[k][i%3]](sh(q,-.15)))).join('')}<path d="M0 170${ridge(162,6,r,60)}V170Z" fill="${sh(q,-.82)}"/>${off?'':air(k,10,350,10,150,r)}</svg>`;
}
/* o: gems, xps, me, pos (rank + part of the way), emblem(k), hero, pet, boss {svg,name,p}, camps [{p,on}], next [line, line], fmt */
function map(o){
  const{gems,me,pos}=o,n=NL,C=k=>k>me?sh(gems[k],-.5):gems[k];
  let s=`<svg viewBox="0 0 360 ${MH}" class="map" id="map" role="group" aria-label="Map of your journey. You are in ${LAND[me][0]}, land ${me+1} of ${n}."><defs>${gems.map((g,k)=>grad('mg'+k,sh(g,k>me?-.76:-.6),sh(g,k>me?-.88:-.8))).join('')}</defs>`;
  for(let k=n-1;k>=0;k--){
    const y0=k?my(k):MH,y1=k===n-1?0:my(k+1),r=rnd(k+3),off=k>me,c=C(k),g=gems[k];
    const rg=k===n-1?'H360':ridge(y1,16,r);s+=`<path d="M0 ${y0+16}V${y1}${rg}V${y0+16}Z" fill="url(#mg${k})"/>`;
    [.36,.6,.82].forEach((f,i)=>s+=`<path d="M0 ${y0+16}V${y1+LH*f}${ridge(y1+LH*f,20-i*4,r,i%2?45:36)}V${y0+16}Z" fill="${i%2?'#000':sh(g,.1)}" opacity="${i%2?.13:off?.05:.09}"/>`);
    if(o.snow&&k<n-1&&k!==8)s+=`<path d="M0 ${y1}${rg}" fill="none" stroke="${o.snow}" stroke-width="${o.snow==='#eef5f8'?7:4}" stroke-linejoin="round" opacity="${off?.35:.85}"/>`;
    /* scenery, back to front, clear of the path, the name, the landmark and the boss */
    const mk=y0-68;for(let y=y1+34;y<y0-4;y+=27)for(const x0 of[18,62,108,150,196,284,338]){
      const x=x0+(r()-.5)*24,yy=y+(r()-.5)*14,z=.5+.42*(y-y1)/LH+r()*.12,p=(MH-46-yy)/LH;
      if(r()<.24||Math.abs(mx(p)-x)<27+17*z||Math.abs(mx(p+.06)-x)<25+17*z)continue;if(x<212&&yy-44*z<y1+92)continue;if(x<152&&yy>mk-112&&yy<mk+26)continue;
      if(o.boss&&Math.abs(yy-my(o.boss.p))<74&&Math.abs(x-bossX(o.boss.p))<62)continue;
      if(k===9&&x>228&&Math.abs(yy-DOOR[1]+36)<78)continue;
      s+=at(x,yy,+z.toFixed(2),PROP[SET[k][Math.floor(r()*3)]](sh(c,-.22)))}
    s+=at(76,mk,k===7?.8:.98,MARK[k](c));
  }
  s+=`<polyline points="${trail(0,n-.06)}" class="r1"/><polyline points="${trail(0,n-.06)}" class="r2"/><polyline points="${trail(0,n-.06)}" class="r3"/><polyline id="walked" points="${trail(0,pos)}" class="r4"/>`;
  o.camps.forEach(c=>{const x=mx(c.p),y=my(c.p),d=x>240?-1:1,on=c.on;
    s+=`<g class="cmpg ${on?'on':''}">${at(x+d*30,y+9,.8,E(0,1,17,4,'#0b0e10','opacity=".5"')+T('-15,0 0,-24 3,0',on?'#e9dcc0':'#4a555b')+T('3,0 0,-24 15,0',on?'#a8926a':'#333d43')+T('-4,0 0,-13 3,0','#14181b'))}<circle cx="${x}" cy="${y}" r="10" class="cr"/>${on?`<path class="fire" style="transform-origin:${x}px ${y+6}px" d="M${x} ${y-8}Q${x+7} ${y-1} ${x+4} ${y+5}Q${x} ${y+8} ${x-4} ${y+5}Q${x-7} ${y} ${x} ${y-8}Z"/>`:`<circle cx="${x}" cy="${y}" r="3" fill="#8b979d"/>`}</g>`});
  for(let k=0;k<n;k++){
    const off=k>me,y1=k===n-1?-6:my(k+1),y0=k?my(k):MH;
    if(off)s+=`<g class="${k===me+1?'fog':''}">${[[70,.75,120,30],[290,.5,110,26],[150,.28,130,24]].map(([x,f,a,b])=>E(x,y0-LH*f,a,b,sh(gems[k],-.35),'opacity=".16"')).join('')}</g>`;
    if(Math.abs(k-me)<2)s+=air(k,8,352,y1+20,y0-10,rnd(k+50));
    const w=LAND[k][0].split(' '),two=LAND[k][0].length>16,l=two?[w.slice(0,-1).join(' '),w.at(-1)]:[LAND[k][0]],y=y1+44;
    s+=l.map((t,i)=>`<text x="16" y="${y+i*22}" class="ln ${off?'off':''}">${t}</text>`).join('')+`<text x="16" y="${y+l.length*22-3}" class="ls">${k===me?'You are here':off?o.fmt(o.xps[k])+' XP to enter':'Explored'}</text>`;
    s+=`<g transform="translate(${(mx(k)-25).toFixed(1)} ${my(k)-27})"><circle cx="25" cy="27" r="28" fill="#0b0e10" opacity=".45"/><g ${off?'opacity=".75"':''}>${o.emblem(k).replace('<svg ','<svg width="50" height="54" ')}</g></g>`;
    s+=`<rect x="0" y="${y1}" width="360" height="${y0-y1}" fill="transparent" data-a="land" data-v="${k}" role="button" tabindex="0" aria-label="${LAND[k][0]}, ${k===me?'you are here':off?'not reached yet':'explored'}"/>`;
  }
  {const[x,y]=DOOR,j=9.13;s+=`<path d="M${mx(j)} ${my(j)}Q${x-34} ${y+22} ${x-4} ${y+4}" fill="none" stroke="#a59c8c" stroke-width="2.500" stroke-dasharray="1 9" stroke-linecap="round" opacity=".7"/><g data-a="door" role="button" tabindex="0" aria-label="${o.door.open?'The open door':'A sealed door'}" class="mb"><rect x="${x-54}" y="${y-92}" width="108" height="122" fill="transparent"/>${at(x,y,.9,door(o.door.lit,o.door.open))}<text x="${x}" y="${y+20}" text-anchor="middle" class="bn">${o.door.open?'The open door':'? ? ?'}</text></g>`}
  if(o.boss){const x=bossX(o.boss.p),y=my(o.boss.p);s+=`<g data-a="bossgo" role="button" tabindex="0" aria-label="Boss: ${o.boss.name}" class="mb"><rect x="${x-44}" y="${y-62}" width="88" height="88" fill="transparent"/><g class="idle">${o.boss.svg.replace('<svg ',`<svg x="${x-36}" y="${y-60}" width="72" height="62" `)}</g><text x="${x}" y="${y+16}" text-anchor="middle" class="bn">${o.boss.name}</text></g>`}
  const[x,y]=[mx(pos),my(pos)];
  s+=`<g id="me" transform="translate(${x} ${y})" pointer-events="none"><circle r="17" class="ping"/><g transform="translate(-32 -72)">${o.hero.replace('<svg ','<svg width="64" height="76" ')}</g>${o.pet?`<g transform="translate(16 -27)" class="mpet">${o.pet.replace('<svg ','<svg width="30" height="30" ')}</g>`:''}${o.next?`<g transform="translate(${Math.min(0,266-x).toFixed(1)} 12)"><rect x="${-(o.next[2]||86)}" y="0" width="${2*(o.next[2]||86)}" height="42" rx="8" class="bub"/><text y="18" text-anchor="middle" class="b1">${o.next[0]}</text><text y="34" text-anchor="middle" class="b2">${o.next[1]}</text></g>`:''}</g>`;
  return s+'</svg>';
}
/* the sealed door in the last land. lit: how many of its five runes glow */
const RUNE=['M0 -6V6M-4 -2L0 -6L4 -2','M-4 -6L4 0L-4 6','M0 -6L5 0L0 6L-5 0Z','M-4 -6V6M4 -6V6M-4 0H4','M0 -6V6M-5 -4L5 4M5 -4L-5 4'];
function door(lit,open,big){
  const c='#74706a',g='#ffb45e',arc=[[-31,-22],[-24,-54],[0,-70],[24,-54],[31,-22]];
  return E(0,1,50,8,'#0b0e10','opacity=".6"')+T('-52,0 -56,-34 -42,-72 -18,-94 14,-96 42,-74 55,-36 50,0',sh(c,-.35),2)+T('14,-96 42,-74 55,-36 50,0 30,0 24,-60',sh(c,-.55),2)+T('-38,0 -40,-34 -28,-66 0,-82 28,-66 40,-34 38,0',sh(c,-.08),2)
  +(open?T('-22,0 -22,-40 0,-60 22,-40 22,0','#fff0c0',2)+E(0,-26,36,42,g,'opacity=".35" class="glow"'):T('-22,0 -22,-40 0,-60 0,0',sh(c,-.5),2)+T('0,0 0,-60 22,-40 22,0',sh(c,-.64),2)+`<path d="M0 -58V0" stroke="${g}" stroke-width="${1+lit*.35}" opacity="${.2+lit*.15}" class="${lit?'glow':''}"/><circle cx="-6" cy="-24" r="2.500" fill="${g}" opacity=".7"/><circle cx="6" cy="-24" r="2.500" fill="${g}" opacity=".7"/>`)
  +arc.map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(.72)" d="${RUNE[i]}" fill="none" stroke="${i<lit?g:'#2c2a27'}" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" ${i<lit?'class="glow"':''}/>`).join('');
}
const doorScene=(lit,open)=>{const r=rnd(77);return`<svg viewBox="0 0 360 230" class="scene" aria-hidden="true"><defs>${grad('dg','#1c1a22','#08080b')}</defs><rect width="360" height="230" fill="url(#dg)"/><path d="M0 0H360V34${[...Array(13)].map((_,i)=>`L${360-i*30} ${i%2?58+r()*22:24+r()*12}`).join('')}Z" fill="#111015"/>${at(180,206,1.9,door(lit,open))}${[[40,214,1.3],[92,218,.8],[276,218,.9],[326,212,1.4]].map(([x,y,s])=>at(x,y,s,PROP.rock('#4a4744'))).join('')}${lit?air(9,60,300,60,200,r):''}</svg>`};
const DOOR=[296,my(9.2)];
const bossX=p=>mx(p)+(mx(p)>240?-66:66);
return{trim,ring,hex,twink,TCOL,aura,AURA,auraB,auraG,auraI,SKIN,CAPE,FRAME,PET,LAND,CAMP,cape,frame,pet,chest,map,scene,doorScene,trail,spot:p=>[mx(p),my(p)],MH};
})();
