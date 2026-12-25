/* dungeon runs: monsters, boss moves and powers. Only names, drawings and rules. What happens on a set is in app.js.
   Moves and powers only ever add damage. Nothing here can take XP, health or progress away */
const DUN=(()=>{
  const hx=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+t*k).toString(16).padStart(2,'0')).join(''),K='#0b0e10';
  const draw=c=>{const t=l=>l>0?hx(c,255,l):hx(c,0,-l),P=(p,l)=>`<polygon points="${p}" fill="${t(l)}" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>`,m=p=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(100-x)+','+y}).join(' ');
    return{P,B:(p,a,b)=>P(p,a)+P(m(p),b),E:(x,y,s=1,f='#ffdf6b')=>[x,100-x].map((q,i)=>{const d=i?-1:1;return`<path d="M${q-5*s*d} ${y-3*s}L${q+5*s*d} ${y+1*s}L${q-3*s*d} ${y+4*s}Z" fill="${f}" stroke="${K}" stroke-width="1"/>`}).join('')}};
  /* name, colour, drawing */
  const M={
    Chest:['Stone troll','#8f9a8b',d=>d.B('34,68 48,70 46,90 26,90',-.2,-.4)+d.B('22,34 32,32 30,62 22,80 8,76 12,50',.05,-.3)+d.P('26,34 50,28 50,74 32,72',.1)+d.P('74,34 50,28 50,74 68,72',-.2)+d.B('30,30 14,14 38,20',.5,.2)+d.P('32,20 50,10 50,46 34,42',.3)+d.P('68,20 50,10 50,46 66,42',-.05)+d.E(41,28)+'<path d="M42 38L45 32L48 38ZM58 38L55 32L52 38Z" fill="#f1ead2" stroke="#0b0e10"/>'],
    Back:['Cave bat','#7a6aa8',d=>d.B('42,44 26,18 4,26 10,38 2,54 16,50 18,64 30,54 38,64',.05,-.25)+d.B('42,30 36,10 48,24',.35,.1)+d.P('50,20 38,34 40,60 50,76',.2)+d.P('50,20 62,34 60,60 50,76',-.12)+d.E(44,40,.8,'#ff8a6b')+'<path d="M45 52L47 60L49 52ZM55 52L53 60L51 52Z" fill="#f1ead2" stroke="#0b0e10"/>'],
    Legs:['Root walker','#9b7048',d=>d.B('40,62 50,66 44,90 22,90 34,80',-.15,-.4)+d.B('32,40 12,46 6,66 16,62 20,54 34,56',.05,-.25)+d.P('34,26 50,22 50,72 36,68 30,48',.12)+d.P('66,26 50,22 50,72 64,68 70,48',-.2)+'<g transform="translate(0 -1)"><polygon points="50,2 24,14 30,30 50,26" fill="#6fa55a" stroke="#0b0e10" stroke-width="2"/><polygon points="50,2 76,14 70,30 50,26" fill="#4d7d42" stroke="#0b0e10" stroke-width="2"/></g>'+d.E(42,42)+'<path d="M44 56L50 53L56 56L50 60Z" fill="#0b0e10"/>'],
    Shoulders:['Horned imp','#c2503f',d=>d.B('42,64 50,66 48,90 34,90',-.2,-.4)+d.B('36,48 14,30 18,56 10,58 30,66',-.1,-.35)+d.P('38,46 50,44 50,72 40,70',.1)+d.P('62,46 50,44 50,72 60,70',-.2)+d.B('34,22 18,4 22,28 34,34',.6,.3)+d.P('50,12 32,22 36,42 50,50',.22)+d.P('50,12 68,22 64,42 50,50',-.1)+d.E(42,30)+'<path d="M42 40L50 43L58 40L50 46Z" fill="#0b0e10"/>'],
    Arms:['Crystal crab','#4fa3b8',d=>d.B('30,62 16,72 10,88 22,78 34,72',-.2,-.4)+d.B('40,68 32,80 34,90 42,78',-.1,-.3)+d.B('26,46 14,34 4,38 4,18 18,14 14,26 26,22 28,34 34,42',.25,-.05)+d.P('50,32 28,40 24,58 36,72 50,74',.1)+d.P('50,32 72,40 76,58 64,72 50,74',-.18)+d.B('38,36 32,16 46,30',.55,.25)+d.P('43,32 50,12 57,32 50,38',.45)+d.E(40,52)],
    Core:['Cave slime','#6fb35a',d=>d.P('50,24 30,34 16,62 12,86 50,90',.12)+d.P('50,24 70,34 84,62 88,86 50,90',-.12)+d.P('32,42 42,34 38,52 28,60',.55)+d.E(40,60,1.2,'#f7f3d6')+'<path d="M38 74L50 78L62 74L50 84Z" fill="#0b0e10"/>'],
    Cardio:['Marsh wisp','#e08a3a',d=>d.P('50,4 40,26 26,22 28,46 16,54 32,82 50,90',.1)+d.P('50,4 60,26 74,22 72,46 84,54 68,82 50,90',-.12)+d.P('50,34 36,56 42,78 50,82',.6)+d.P('50,34 64,56 58,78 50,82',.42)+d.E(43,60,.9,'#33211a')],
    Other:['Mimic','#a8763f',d=>d.P('10,52 50,58 50,90 14,84',0)+d.P('90,52 50,58 50,90 86,84',-.25)+d.P('10,40 18,18 50,14 50,40',.25)+d.P('90,40 82,18 50,14 50,40',.02)+'<path d="M12 42L88 42L88 54L50 60L12 54Z" fill="#2a1512" stroke="#0b0e10" stroke-width="2"/><path d="M16 42L22 50L28 42L34 50L40 42L46 50L52 42L58 50L64 42L70 50L76 42L82 50L86 42Z" fill="#f1ead2" stroke="#0b0e10"/>'+d.E(38,28)],
  };
  M.Mobility=M.Other;
  const RANKN=['','Angry ','Giant ','Elder ','Savage ','Ancient ','Cursed ','Endless '],SH=[0,.18,-.22,.3,-.32,.1,-.12,.24];
  const low=s=>s[0].toLowerCase()+s.slice(1);
  /* groups: the muscle group of every room in order. Repeats get a new name and shade, the last room is a king */
  const rooms=g=>{const c={};return g.map((x,i)=>{const m=M[x]||M.Other,k=c[m[0]]=(c[m[0]]??-1)+1,king=i===g.length-1&&g.length>1;return{n:king?m[0]+' king':k?RANKN[k%8]+low(m[0]):m[0],m,k,king}})};
  const mon=r=>{const s=SH[r.k%8],c=s>0?hx(r.m[1],255,s):hx(r.m[1],0,-s);return`<svg viewBox="0 -12 100 106" aria-hidden="true"><ellipse cx="50" cy="90" rx="36" ry="4" fill="${K}"/>${r.m[2](draw(c))}${r.king?'<path d="M34 8L31 -9L42 -1L50 -11L58 -1L69 -9L66 8Z" fill="#ffd34d" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/>':''}</svg>`};
  const A=['Sunken','Frozen','Burning','Forgotten','Hollow','Silent','Broken','Crimson','Drowned','Howling','Moonlit'],N=['crypt','mine','keep','cavern','temple','forge','halls','vault','tower','pit','gardens','library','barracks'];
  const name=h=>`The ${A[h%A.length].toLowerCase()} ${N[(h>>>8)%N.length]}`;
  /* powers: name, what it does, extra damage in percent, sets it lasts, workouts to unlock, when it counts (s set, i exercise, last set of the exercise), icon */
  const POW=[
    ['Double strike','Your next set hits twice.',100,1,0,()=>true,'M8 30L24 14L30 20L14 36ZM18 40L34 24L40 30L24 46Z'],
    ['Heavy blow','Your next set of 6 reps or fewer hits 2.5 times as hard.',150,1,0,(s,i)=>!i.s&&s.r<=6,'M8 8H34V24H8ZM18 24H25V44H18Z'],
    ['Finisher','The next final set of an exercise hits 2.5 times as hard.',150,1,0,(s,i,l)=>l,'M12 6V44M12 8H40L32 17L40 26H12'],
    ['Long burn','Your next set of 12 reps or more hits 2.5 times as hard.',150,1,3,(s,i)=>!i.s&&s.r>=12,'M24 4L34 18L38 30L32 42L24 45L16 42L10 30L16 24L18 30Z'],
    ['Fury','Your next 3 sets hit 50% harder.',50,3,8,()=>true,'M28 3L10 27H22L18 46L38 20H26Z'],
    ['Breaker','Your next set beats the boss\'s move, whatever it is. Play it while a move is showing.',50,1,15,(s,i,l,mv)=>!!mv,'M6 24L18 18L24 5L30 18L43 24L30 30L24 43L18 30Z'],
    ['Lucky charm','Clear the dungeon in this workout for 5 extra shards.',0,0,25,()=>false,'M24 22L14 6L6 14L22 24L6 34L14 42L24 26L34 42L42 34L26 24L42 14L34 6Z'],
  ].map(([n,t,b,l,u,ok,d])=>({n,t,b,l,u,ok,d}));
  const icon=p=>`<svg viewBox="0 0 48 50" aria-hidden="true"><path d="${p.d}" fill="currentColor" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/></svg>`;
  return{rooms,mon,name,POW,icon,MOVE:50,OPEN:2,LAST:3,GAP:5};
})();
