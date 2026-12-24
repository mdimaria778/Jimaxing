/* more drawings: raid monsters, the base, relics, pet attacks and the lifting figure for replays. Nothing here reads or keeps any data */
const ART2=(()=>{
const hx=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+t*k).toString(16).padStart(2,'0')).join('');
const sh=(c,l)=>l>0?hx(c,255,l):hx(c,0,-l),P=(p,f,w=2)=>`<polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="${w}" stroke-linejoin="round"/>`;
const mir=(p,X)=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(X*2-x)+','+y}).join(' ');

/* raid bosses: one for each quarter of the year. Armour cracks at two thirds of its health, a horn and the wing tips go at one third */
const RAID=[['Frostfang','#6fb7dc','#10202c','The endless winter'],['Thornmaw','#6aa84f','#14210f','The hungry forest'],['Sunscorcher','#e8762c','#2c1408','The burning tyrant'],['The Hollow King','#8d6fd1','#1a1230','Lord of the empty throne']];
const RELIC=[['Frostfang relic','#8fd8f7'],['Thornmaw relic','#8fdc6c'],['Sunscorcher relic','#ff9a4a'],['Hollow crown relic','#b595ff']];
function raid(i,hp){
  const[,c,bg]=RAID[i],eye=hp<=0?'#39424a':hp<.33?'#ff4040':'#ffe36b',w=hp<.33,B=(p,a,b)=>P(p,sh(c,a))+P(mir(p,180),sh(c,b));let o=`<svg viewBox="0 0 360 230" class="raid" aria-hidden="true"><rect width="360" height="230" fill="${bg}"/><circle cx="180" cy="86" r="104" fill="${c}" opacity=".13"/><circle cx="180" cy="86" r="72" fill="${c}" opacity=".13"/>`;
  o+=[[0,60,40],[44,84,30],[300,80,34],[330,54,40]].map(([x,y,q])=>`<path d="M${x-q} 214L${x} ${y}L${x+q} 214Z" fill="${sh(c,-.72)}"/>`).join('')+[18,342].map(x=>`<rect x="${x-13}" y="30" width="26" height="180" fill="${sh(c,-.6)}" stroke="#0b0e10" stroke-width="2"/><rect x="${x-18}" y="22" width="36" height="12" fill="${sh(c,-.45)}" stroke="#0b0e10" stroke-width="2"/><path class="flick" d="M${x-8} 22Q${x-11} 8 ${x} -4Q${x+11} 8 ${x+8} 22Z" fill="${sh(c,.35)}"/>`).join('');
  o+=`<path d="M0 204L60 196L140 206L230 197L360 206V230H0Z" fill="${sh(c,-.78)}"/><g class="${hp>0?'loom':''}">`;
  if(hp>0||1)o+=B(w?'122,112 62,62 74,96 48,108 66,126 50,150 112,150':'122,112 30,22 46,76 8,84 38,114 14,146 112,150',-.28,-.45)+(w?'':`<path d="M122 112L30 22M116 128L8 84M112 146L14 146M238 112L330 22M244 128L352 84M248 146L346 146" stroke="#0b0e10" stroke-width="1.600" opacity=".55"/>`);
  o+=B('152,118 92,100 62,146 78,212 152,212',.05,-.2)+B('92,100 74,78 104,92 112,70 124,104',.35,.1)+B('180,108 148,116 134,168 152,212 180,212',-.1,-.32)+B('180,134 158,140 150,166 160,190 180,198',.28,0);
  o+=B('74,196 48,226 64,220 74,230 86,218 98,226 100,196',.2,-.1);
  o+=B('180,30 146,46 134,78 150,108 180,118',.16,-.12)+B('180,72 160,78 154,100 180,116',.42,.12)+P('166,96 172,112 176,98','#fff6df',1.5)+P('194,96 188,112 184,98','#fff6df',1.5);
  const horn=[['148,48 112,30 98,-2 134,26'],['146,54 100,56 78,22 128,38','152,42 128,14 160,32'],['152,42 134,8 146,-10 166,34','140,62 108,58 116,46'],['146,46 128,16 144,24']][i];o+=horn.map(h=>P(h,sh(c,.55))+(w&&h===horn[0]?'':P(mir(h,180),sh(c,.25)))).join('');
  if(i===3)o+=P('146,40 142,8 160,24 180,0 200,24 218,8 214,40 180,32','#e6b84a')+P('180,8 186,18 180,28 174,18','#ff6f91',1.5);
  if(i===1)o+=B('150,108 130,124 146,120 140,140 158,122',.3,.05);
  o+=`<g class="${hp>0?'glare':''}"><path d="M146 66L170 77L150 81ZM214 66L190 77L210 81Z" fill="${eye}" stroke="#0b0e10" stroke-width="1.500"/><path d="M180 142L194 164L180 188L166 164Z" fill="${eye}" stroke="#0b0e10" stroke-width="2"/></g>`;
  if(hp<.67)o+=`<path d="M96 112L110 134L98 152L114 176M262 108L248 132L258 156M160 40L154 58L166 66" fill="none" stroke="${eye}" stroke-width="3"/>`;
  if(hp<.34)o+=`<path d="M140 128L152 150L142 176M220 124L212 150L226 184M206 44L198 62M80 168L92 190" fill="none" stroke="${eye}" stroke-width="3"/>`;
  return o+'</g></svg>';
}
/* relic: floats beside the fighter once its raid boss is beaten */
const relicG=n=>{const c=RELIC[n][1],s=[['60,14 80,44 60,106 40,44'],['60,16 90,40 78,88 60,104 42,88 30,40'],['60,12 72,46 104,60 72,74 60,108 48,74 16,60 48,46'],['26,84 20,34 42,54 60,18 78,54 100,34 94,84']][n][0];
  return`<circle class="au" cx="60" cy="60" r="54" fill="${c}" opacity=".16"/>`+P(s,c,3)+P(['60,14 80,44 60,52','60,16 90,40 60,56','60,12 72,46 60,60','60,18 78,54 60,66'][n],sh(c,.55),2)+P(['60,52 80,44 60,106','60,56 90,40 78,88 60,104','60,60 104,60 72,74 60,108','60,66 78,54 100,34 94,84'][n],sh(c,-.3),2)+`<g class="au">${[[18,22],[102,24],[98,100]].map(([x,y],k)=>ART.twink(x,y,8,k%2?'#fff':sh(c,.5),k*.7)).join('')}</g>`};
const relic=n=>`<svg viewBox="0 0 120 120" class="relic" aria-hidden="true">${relicG(n)}</svg>`;

/* pet attacks: a shape for each element, thrown at the boss */
const ELEM={fire:['#ff8a3d','M12 0Q3 8 5 15Q6 24 14 24Q23 24 22 14Q21 8 16 11Q18 4 12 0Z'],ice:['#9fe4ff','M12 0L15 8L24 7L18 13L21 23L12 17L3 23L6 13L0 7L9 8Z'],bolt:['#ffe45e','M15 0L3 14H11L8 24L21 9H13Z'],claw:['#f1f4f4','M3 1Q10 10 7 23L11 13Q12 6 9 0L15 11Q17 18 14 24L19 12Q19 5 15 0L23 9Q23 16 20 21L24 8Z'],dark:['#a37bff','M12 0A12 12 0 1 0 24 12A9 9 0 0 1 12 0Z'],leaf:['#8fdc6c','M2 22Q0 4 22 2Q24 22 6 20L14 11L4 19Z'],rock:['#c0b7a8','M6 2L18 1L24 11L19 22L7 23L0 13Z'],star:['#fff1b0','M12 0L15 8L24 9L17 15L19 24L12 19L5 24L7 15L0 9L9 8Z'],wave:['#5fd3e6','M0 20Q2 4 14 3Q24 4 22 13Q18 7 14 11Q12 18 24 20Z']};
const elem=(k,cls='')=>`<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true"><path d="${ELEM[k][1]}" fill="${ELEM[k][0]}" stroke="#0b0e10" stroke-width="1.200" stroke-linejoin="round"/></svg>`;

/* the base: one thing gets built at each rank. Every building stands on 0,0 */
const LAMP='#ffd98a',wood='#8a5a34',stone='#7d858c',roof='#8f3f38';
const BUILD=[
  ['Campfire','Where every legend starts.',()=>P('-16,0 14,-6 16,0 -14,5',wood)+P('16,0 -14,-6 -16,0 14,5',sh(wood,-.25))+'<g class="flick"><path d="M0 -36Q-16 -18 -10 -7Q-6 0 0 0Q9 0 11 -9Q13 -18 5 -20Q6 -28 0 -36Z" fill="#ff8a3d"/><path d="M0 -21Q-7 -12 -4 -5Q0 0 4 -5Q7 -12 0 -21Z" fill="#ffe08a"/></g>'],
  ['Tent','A roof of your own.',()=>P('0,-42 -34,0 0,0','#c9a56a')+P('0,-42 34,0 0,0','#a88448')+P('0,-32 -9,0 9,0','#3b2c1c')],
  ['Training dummy','It has never won a fight.',()=>P('-3,0 3,0 3,-54 -3,-54',wood)+P('-22,-38 22,-38 22,-33 -22,-33',sh(wood,.1))+P('-11,-46 11,-46 9,-18 -9,-18','#c9a56a')+'<circle cx="0" cy="-56" r="9" fill="#d8b878" stroke="#0b0e10" stroke-width="2"/><circle cx="0" cy="-32" r="6" fill="none" stroke="#b03a48" stroke-width="3"/>'],
  ['Weapon rack','Your boss weapons rest here.',()=>P('-26,0 -20,0 -20,-40 -26,-40',wood)+P('20,0 26,0 26,-40 20,-40',wood)+P('-28,-32 28,-32 28,-27 -28,-27',sh(wood,.15))+[-12,0,12].map((x,k)=>P(`${x-1.5},-4 ${x+1.5},-4 ${x+1.5},-44 ${x-1.5},-44`,'#4b3a30',1)+P([`${x-7},-46 ${x},-58 ${x+7},-46 ${x},-38`,`${x-6},-56 ${x+6},-56 ${x+6},-42 ${x-6},-42`,`${x-8},-54 ${x+2},-58 ${x+2},-38 ${x-8},-42`][k],['#a9c7dd','#d9562f','#7d88c9'][k],1.5)).join('')],
  ['Forge','Where gear gets stronger.',()=>P('-32,0 32,0 32,-30 -32,-30',stone)+P('-38,-30 38,-30 22,-50 -22,-50',roof)+P('14,-44 26,-44 26,-66 14,-66',sh(stone,-.2))+P('-18,0 6,0 6,-20 -18,-20','#1b1512')+'<path class="flick" d="M-14 0Q-14 -14 -6 -17Q2 -12 2 0Z" fill="#ff8a3d"/>'+P('12,-10 30,-10 26,-5 24,0 16,0 17,-5','#49535a')],
  ['Pet den','Soft beds and too many toys.',()=>P('-30,0 30,0 30,-22 0,-42 -30,-22','#a8743f')+P('-36,-20 0,-46 0,-38 -31,-15',sh(roof,.15))+P('36,-20 0,-46 0,-38 31,-15',roof)+'<path d="M-12 0V-14A12 12 0 0 1 12 -14V0Z" fill="#241a12" stroke="#0b0e10" stroke-width="2"/><g fill="#ffd98a"><circle cx="0" cy="-29" r="3.500"/><circle cx="-5" cy="-34" r="1.800"/><circle cx="0" cy="-36" r="1.800"/><circle cx="5" cy="-34" r="1.800"/></g>'],
  ['Watchtower','You can see the next boss from here.',()=>P('-14,0 14,0 10,-62 -10,-62',stone)+P('0,0 14,0 10,-62 0,-62',sh(stone,-.25))+P('-18,-62 18,-62 18,-78 -18,-78',sh(stone,.12))+P('-22,-78 22,-78 0,-100',roof)+`<rect x="-5" y="-74" width="10" height="9" fill="${LAMP}"/>`+P('-5,0 5,0 5,-14 -5,-14','#2a1d12')],
  ['Great hall','Long tables and loud stories.',()=>P('-46,0 46,0 46,-32 -46,-32','#9a6b3f')+P('-54,-30 54,-30 34,-66 -34,-66',roof)+P('-54,-30 0,-30 0,-66 -34,-66',sh(roof,.14))+P('-10,0 10,0 10,-24 0,-30 -10,-24','#2a1d12')+[-32,-20,20,32].map(x=>`<rect x="${x-4}" y="-24" width="8" height="11" fill="${LAMP}" stroke="#0b0e10" stroke-width="1.500"/>`).join('')],
  ['Hero statue','Guess who.',()=>P('-20,0 20,0 16,-14 -16,-14',stone)+P('-13,-14 13,-14 10,-44 -10,-44','#c9b06a')+P('0,-14 13,-14 10,-44 0,-44','#a48c4a')+P('-20,-42 20,-42 12,-58 -12,-58','#dcc47e')+'<circle cx="0" cy="-65" r="9" fill="#c9b06a" stroke="#0b0e10" stroke-width="2"/>'+P('18,-20 22,-20 22,-84 18,-84','#8b7a48',1.5)+P('12,-84 28,-84 24,-96 16,-96','#dcc47e',1.5)],
  ['Bedrock castle','Nothing in the game stands taller.',()=>P('-60,0 60,0 60,-50 -60,-50','#5d6268')+P('0,0 60,0 60,-50 0,-50','#4b5056')+[-60,60].map(x=>P(`${x-14},0 ${x+14},0 ${x+14},-78 ${x-14},-78`,'#6d737a')+P(`${x-18},-78 ${x+18},-78 ${x},-108`,'#ff824d')).join('')+P('-24,-50 24,-50 24,-96 -24,-96','#747a82')+P('-30,-96 30,-96 0,-134','#ff824d')+'<path d="M-13 0V-20A13 13 0 0 1 13 -20V0Z" fill="#17110d" stroke="#0b0e10" stroke-width="2"/>'+[[-40,-34],[40,-34],[0,-76]].map(([x,y])=>`<rect x="${x-4}" y="${y}" width="8" height="12" fill="${LAMP}" stroke="#0b0e10" stroke-width="1.500"/>`).join('')]];
const SPOT=[[178,262,1],[88,252,1.05],[292,268,.95],[236,222,.9],[318,214,.92],[44,224,.88],[134,182,.8],[256,166,.82],[142,222,.78],[190,140,.86]];
const build=(i,cls='')=>{const w=[80,84,84,84,100,90,120,130,120,170][i];return`<svg viewBox="${-w/2} ${-w+w*.1} ${w} ${w}" class="bld ${cls}" aria-hidden="true">${BUILD[i][2]()}</svg>`};
const shield=(x,y,c,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${P('-9,-11 9,-11 9,2 0,13 -9,2',c,1.5)}${P('0,-11 9,-11 9,2 0,13',sh(c,-.25),1)}<path d="M-5 -3L-1 -1L-5 1ZM5 -3L1 -1L5 1Z" fill="#ffdf6b"/><path d="M-6 -11L-11 -18L-2 -12ZM6 -11L11 -18L2 -12Z" fill="${sh(c,.4)}" stroke="#0b0e10" stroke-width="1"/></g>`;
/* o: {rank, night, hero, pets, bosses (colours), raids (0 to 3)} */
function base(o){
  const n=o.night,sky=n?['#0b1026','#1d2347']:['#3f7fae','#a9cfe0'],g=n?'#22382c':'#4f7f45',at=(s,x,y,w)=>s.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);let s=`<svg viewBox="0 0 360 300" class="base" role="img" aria-label="Your base"><defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect width="360" height="300" fill="url(#bsky)"/>`;
  s+=n?`<path d="M302 22A18 18 0 1 0 318 50A15 15 0 0 1 302 22Z" fill="#f3ecd0"/>`+[[24,30],[70,52],[118,22],[160,44],[214,20],[248,54],[340,84],[42,82]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${k%3?1.2:1.9}" fill="#fff" opacity="${k%2?.6:.95}"/>`).join(''):'<circle cx="300" cy="42" r="20" fill="#ffe08a"/><g fill="#fff" opacity=".75"><path d="M40 46Q46 34 58 40Q68 30 78 42Q90 42 88 52H38Q32 48 40 46Z"/><path d="M196 34Q202 24 212 29Q222 22 230 32Q240 32 238 40H194Q190 36 196 34Z"/></g>';
  s+=`<path d="M0 138L52 74L96 120L150 62L206 122L262 80L360 136V300H0Z" fill="${n?'#1a2438':'#6f93a4'}"/><path d="M0 150Q90 118 180 134Q280 120 360 148V300H0Z" fill="${sh(g,-.22)}"/><path d="M0 196Q110 172 200 188Q290 176 360 194V300H0Z" fill="${g}"/><path d="M178 300Q150 262 184 236Q214 208 190 142" fill="none" stroke="${n?'#5a4a38':'#b99a6a'}" stroke-width="13" stroke-linecap="round" opacity=".75"/>`;
  s+=[6,20,340,354].map((x,k)=>P(`${x},${148+k%2*8} ${x-13},${186+k%2*8} ${x+13},${186+k%2*8}`,n?'#1c3a2c':'#2f6b43',1.5)).join('');
  const order=[9,7,6,4,5,8,3,1,0,2];                      // back to front
  s+=order.map(i=>{const[x,y,k]=SPOT[i];return i<=o.rank?`<g data-a="build" data-v="${i}" role="button" tabindex="0" aria-label="${BUILD[i][0]}"><ellipse cx="${x}" cy="${y+1}" rx="${[18,36,18,30,38,36,20,54,24,76][i]*k}" ry="5" fill="#0b0e10" opacity=".35"/><g transform="translate(${x} ${y}) scale(${k})">${BUILD[i][2]()}</g></g>`:''}).join('');
  if(o.bosses.length||o.raids.length){const l=o.bosses,W=l.length*20+o.raids.length*30+12,x0=180-W/2;s+=`<rect x="${x0}" y="277" width="${W}" height="6" rx="3" fill="${wood}" stroke="#0b0e10" stroke-width="1.500"/>`+l.map((c,k)=>shield(x0+16+k*20,288,c,.8)).join('')+o.raids.map((r,k)=>at(relic(r),x0+8+l.length*20+k*30,272,26)).join('')}
  s+=at(o.hero.replace('viewBox="0 0 200 236"','viewBox="0 0 200 236" preserveAspectRatio="xMidYMax"'),196,206,62);
  s+=o.pets.slice(0,7).map((p,k)=>{const[x,y,d]=[[118,262,34],[232,268,-30],[62,264,26],[262,228,-24],[150,232,22],[18,262,20],[322,268,-26]][k];return`<g class="stroll" style="--d:${d}px;animation-duration:${9+k*1.7}s;animation-delay:-${k*2.3}s">${at(p,x-14,y-26,28)}</g>`}).join('');
  return s+'</svg>';
}

/* the lifting figure, side view. Each lift is two poses, and a frame is any point between them */
const F_={stand:{an:[100,148],kn:[103,118],hp:[99,88],sh:[100,54],hd:[102,37]}};
const LIFT={
  squat:[{an:[100,148],kn:[126,120],hp:[80,116],sh:[108,84],hd:[116,68],el:[96,100],ha:[100,84]},{...F_.stand,el:[90,70],ha:[94,54]}],
  dead:[{an:[100,148],kn:[114,122],hp:[78,106],sh:[106,74],hd:[118,60],el:[111,98],ha:[114,126]},{...F_.stand,el:[103,72],ha:[108,92]}],
  bench:[{an:[152,148],kn:[142,114],hp:[114,108],sh:[72,104],hd:[54,102],el:[76,126],ha:[82,96]},{an:[152,148],kn:[142,114],hp:[114,108],sh:[72,104],hd:[54,102],el:[79,82],ha:[80,58]}],
  ohp:[{...F_.stand,el:[114,72],ha:[112,50]},{...F_.stand,el:[108,36],ha:[103,14]}],
  curl:[{...F_.stand,el:[99,78],ha:[112,98]},{...F_.stand,el:[101,78],ha:[118,58]}],
  row:[{an:[100,148],kn:[108,120],hp:[82,94],sh:[116,72],hd:[130,62],el:[118,96],ha:[118,118]},{an:[100,148],kn:[108,120],hp:[82,94],sh:[116,70],hd:[130,60],el:[92,76],ha:[104,94]}],
  pull:[{an:[90,162],kn:[96,136],hp:[100,106],sh:[100,70],hd:[104,54],el:[104,48],ha:[106,24]},{an:[84,140],kn:[92,112],hp:[98,80],sh:[98,44],hd:[104,28],el:[116,48],ha:[106,24]}],
  flex:[{...F_.stand,el:[104,76],ha:[110,96]},{...F_.stand,el:[116,36],ha:[108,14]}]};
function lift(k,t,c,o={}){
  const[a,b]=LIFT[k],q={};for(const j in a)q[j]=a[j].map((v,i)=>v+(b[j][i]-v)*t);
  const L=(p,r,w,f)=>`<path d="M${p.map(n=>q[n][0].toFixed(1)+' '+q[n][1].toFixed(1)).join('L')}" fill="none" stroke="#0b0e10" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${r} 0)"/><path d="M${p.map(n=>q[n][0].toFixed(1)+' '+q[n][1].toFixed(1)).join('L')}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" transform="translate(${r} 0)"/>`;
  const dk=sh(c,-.45),[hx_,hy]=q.ha,[x,y]=q.hd,R=o.big||20;let s=`<ellipse cx="104" cy="156" rx="62" ry="5" fill="#0b0e10" opacity=".6"/>`;
  if(k==='bench')s+='<rect x="44" y="114" width="92" height="7" rx="3" fill="#49535a" stroke="#0b0e10" stroke-width="2"/><path d="M58 121V152M124 121V152" stroke="#49535a" stroke-width="6"/>';
  if(k==='pull')s+='<path d="M40 24H168" stroke="#0b0e10" stroke-width="9" stroke-linecap="round"/><path d="M40 24H168" stroke="#9aa6ad" stroke-width="5" stroke-linecap="round"/>';
  const bar=o.w&&k!=='pull'&&k!=='flex'?`<circle cx="${hx_}" cy="${hy}" r="${R}" fill="${o.pc||'#d0433a'}" stroke="#0b0e10" stroke-width="2.500"/><circle cx="${hx_}" cy="${hy}" r="${R*.66}" fill="none" stroke="#0b0e10" stroke-width="1.500" opacity=".5"/><circle cx="${hx_}" cy="${hy}" r="4.500" fill="#d5dde1" stroke="#0b0e10" stroke-width="1.500"/>`:'';if(k==='squat'||k==='ohp')s+=bar;              // behind the head, so the face stays in view
  s+=L(['hp','kn','an'],-5,10,dk)+L(['sh','el','ha'],-4,8,dk)+L(['hp','sh'],0,20,'#46525b')+L(['hp','kn','an'],0,11,c);
  const an=q.an;s+=P(`${an[0]-7},${an[1]+7} ${an[0]+13},${an[1]+7} ${an[0]+8},${an[1]-2} ${an[0]-6},${an[1]-3}`,sh(c,-.2));
  s+=`<circle cx="${x}" cy="${y}" r="12.500" fill="${sh(c,.25)}" stroke="#0b0e10" stroke-width="2"/><path d="M${x+3} ${y-3}H${x+12}V${y+3}H${x+5}Z" fill="#12181b"/><path d="M${x-9} ${y-9}Q${x-2} ${y-24} ${x+9} ${y-13}Q${x} ${y-14} ${x-3} ${y-8}Z" fill="${sh(c,.6)}" stroke="#0b0e10" stroke-width="1.500"/>`;
  s+=`<circle cx="${q.sh[0]}" cy="${q.sh[1]}" r="10" fill="${sh(c,.35)}" stroke="#0b0e10" stroke-width="2"/>`;
  return s+(k==='squat'||k==='ohp'?'':bar)+L(['sh','el','ha'],0,9,c);
}
return{RAID,RELIC,raid,relic,relicG,ELEM,elem,BUILD,build,base,lift};
})();
