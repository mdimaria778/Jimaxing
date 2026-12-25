/* the Tower, seasons, classes and the rival: names, numbers and drawings. What a workout is worth is worked out in app.js.
   Nothing here can take XP, gear or progress away */
const ADV=(()=>{
  const hx=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-Math.abs(k))+(k>0?255:0)*Math.abs(k)).toString(16).padStart(2,'0')).join(''),K='#0b0e10';
  const P=(p,f,w=2)=>`<polygon points="${p}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round"/>`,flip=p=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(200-x)+','+y}).join(' '),B=(p,c,a=.18,b=-.2)=>P(p,hx(c,a))+P(flip(p),hx(c,b));

  /* ---- the Tower: 100 floors. k says what is counted, a to b is how the target grows from floor 1 to 100, rounded to st */
  const T=[
    {k:'g',g:'Back',a:30,b:80,st:5,t:'{n} reps for your back'},{k:'cs',a:3,b:6,st:1,t:'{n} core sets'},{k:'g',g:'Chest',a:30,b:80,st:5,t:'{n} reps for your chest'},{k:'pull',a:10,b:40,st:2,t:'{n} pull-ups or chin-ups'},
    {k:'ex',a:4,b:7,st:1,t:'{n} different exercises'},{k:'g',g:'Legs',a:30,b:80,st:5,t:'{n} reps for your legs'},{k:'hold',a:40,b:180,st:10,t:'{n} seconds of holds'},{k:'push',a:20,b:80,st:5,t:'{n} push-ups'},
    {k:'g',g:'Shoulders',a:30,b:80,st:5,t:'{n} reps for your shoulders'},{k:'min',a:10,b:30,st:5,t:'{n} minutes of cardio'},{k:'g',g:'Arms',a:30,b:90,st:5,t:'{n} reps for your arms'},{k:'sets',a:12,b:20,st:1,t:'{n} sets'}];
  const G=['Gate Guard','Stone Watcher','Iron Warden','Bell Keeper','Storm Sentry','Glass Knight','Ash Guard','Moon Warden','Last Watch','Tower King'];
  const FL=100,floor=n=>{const q=(n-1)/99;if(n%10===0)return{n,king:G[n/10-1],k:'sets',v:Math.round(14+q*8),t:`${Math.round(14+q*8)} sets`};let i=(n-1-Math.floor(n/10))%T.length;const x=T[i],v=Math.round((x.a+(x.b-x.a)*q)/x.st)*x.st;return{n,k:x.k,g:x.g,v,t:x.t.replace('{n}',v)}};
  const tower=(f,big)=>{const N=5,on=Math.floor(f/FL*N*2);let o=`<svg viewBox="0 0 100 ${big?118:96}" aria-hidden="true"><ellipse cx="50" cy="${big?112:90}" rx="38" ry="5" fill="${K}"/>`;const y0=big?110:88,h=big?17:13;
    for(let i=0;i<N;i++){const w=30-i*2.6,y=y0-i*h,l=i%2?-.12:.04;o+=P(`${50-w},${y} ${50-w+1.6},${y-h} 50,${y-h} 50,${y}`,hx('#7f8a99',l+.12),1.5)+P(`${50+w},${y} ${50+w-1.6},${y-h} 50,${y-h} 50,${y}`,hx('#7f8a99',l-.28),1.5);[-1,1].forEach((s,k)=>{o+=`<path d="M${50+s*w*.5-3} ${y-3}V${y-h+6}Q${50+s*w*.5} ${y-h+2} ${50+s*w*.5+3} ${y-h+6}V${y-3}Z" fill="${i*2+k<on?'#ffd34d':'#1a2026'}" stroke="${K}"/>`})}
    const y=y0-N*h;return o+P(`30,${y} 30,${y-9} 36,${y-9} 36,${y-5} 43,${y-5} 43,${y-9} 50,${y-9} 50,${y}`,'#a5afbb',1.5)+P(`70,${y} 70,${y-9} 64,${y-9} 64,${y-5} 57,${y-5} 57,${y-9} 50,${y-9} 50,${y}`,'#66707d',1.5)+(f>=FL?P(`50,${y-9} 50,${y-24} 66,${y-19} 50,${y-14}`,'#ffd34d',1.5):'')+'</svg>'};

  /* ---- seasons: eight weeks each, six themes that come round again. name, colour, garb, cape and its trim, hat */
  const S=[
    ['Frostfall','#7fcdf2',['Glacier garb','#4f8fb5'],['Snowdrift cape','#dcebf4','#7fcdf2'],['Ice crown',P('76,30 70,2 84,16 90,-12 100,8 110,-12 116,16 130,2 124,30','#bfeaff')+P('100,8 110,-12 116,16 130,2 124,30 100,30','#7fc3e6')+P('76,34 124,34 124,26 76,26','#e9f8ff')+P('100,24 106,30 100,36 94,30','#3f8fd0')],'Snow over the gym, and the bar is freezing.'],
    ['Thunderfall','#ffd84a',['Stormchaser garb','#4a5480'],['Thunder cape','#2f3963','#ffd84a'],['Storm circlet',P('75,34 125,34 125,25 75,25','#6b78ad')+P('97,26 86,4 98,8 94,-18 112,6 101,4 108,26','#ffd84a')+B('82,26 66,10 76,10 70,-6 88,12 80,12 90,26','#ffd84a',.2,-.12)],'The sky cracks open. Lift before the thunder does.'],
    ['Bloomtide','#ff9ac0',['Meadow garb','#4f8a52'],['Blossom cape','#e88bb0','#fff0c4'],['Flower wreath','<path d="M74 34Q100 18 126 34" fill="none" stroke="#3d6b3a" stroke-width="8" stroke-linecap="round"/>'+[[76,32,'#ff9ac0'],[88,24,'#fff0c4'],[100,20,'#ff6f91'],[112,24,'#fff0c4'],[124,32,'#ff9ac0']].map(([x,y,c])=>[0,72,144,216,288].map(a=>`<circle cx="${(x+5*Math.sin(a/57.3)).toFixed(1)}" cy="${(y-5*Math.cos(a/57.3)).toFixed(1)}" r="4" fill="${c}" stroke="${K}" stroke-width="1"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3" fill="#ffc53d" stroke="${K}" stroke-width="1"/>`).join('')],'Everything grows this time of year. So do you.'],
    ['Sunfire','#ff9a3d',['Sunforged garb','#c9702a'],['Sunrise cape','#ff8a3d','#ffe07a'],['Sun crown',[-60,-40,-20,0,20,40,60].map((a,i)=>`<g transform="rotate(${a} 100 46)">${P(`94,16 100,${i%2?-6:-16} 106,16`,i%2?'#ff9a3d':'#ffd34d')}</g>`).join('')+P('74,34 126,34 122,22 100,16 78,22','#ffb93d')+`<circle cx="100" cy="27" r="6" fill="#e2452c" stroke="${K}" stroke-width="2"/>`],'The sun never sets on a finished workout.'],
    ['Deepwater','#3fc6c0',['Diver garb','#1f6f78'],['Kraken cape','#1b5560','#59e0cf'],['Coral crown',B('78,32 66,14 58,16 62,4 70,6 72,-6 80,2 80,14 90,26','#ff7f6b',.15,-.15)+P('94,28 90,4 100,-8 110,4 106,28','#ff9d8a')+P('74,36 126,36 126,27 74,27','#59e0cf')+`<circle cx="100" cy="31" r="4.500" fill="#f4fbff" stroke="${K}" stroke-width="1.500"/>`],'Pressure builds the deeper you go.'],
    ['Nightfall','#a58bff',['Starless garb','#3a3266'],['Midnight cape','#241f45','#a58bff'],['Moon crest','<path d="M100 -20A20 20 0 1 0 118 10A15 15 0 1 1 100 -20Z" fill="#e6dcff" stroke="#0b0e10" stroke-width="2"/>'+P('75,34 125,34 125,26 75,26','#5b4aa0')+[[80,16],[122,18],[114,-4]].map(([x,y])=>P(`${x},${y-7} ${x+2},${y-2} ${x+7},${y} ${x+2},${y+2} ${x},${y+7} ${x-2},${y+2} ${x-7},${y} ${x-2},${y-2}`,'#ffe9a0',1)).join('')],'The stars come out for the ones still training.']];
  /* a wide picture of a season: its sky, its ground and what is falling */
  const scene=k=>{const c=S[k][1],r=(i=>()=>(i=(i*9301+49297)%233280)/233280)(k*991+7),N=(n,f)=>[...Array(n)].map((_,i)=>f(Math.round(r()*320),Math.round(r()*150),r(),i)).join('');
    const top=hx(c,-.86),low=hx(c,-.55),hill=(y,l)=>`<path d="M0 170V${y}${[...Array(8)].map((_,i)=>`L${(i+.5)*40} ${y-10-Math.round(r()*26)}L${(i+1)*40} ${y-Math.round(r()*8)}`).join('')}V170Z" fill="${hx(c,l)}"/>`;
    const fall=[
      ()=>N(34,(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${(1+q*2.4).toFixed(1)}" fill="#fff" opacity="${(.4+q*.5).toFixed(2)}"/>`),
      ()=>[60,170,262].map((x,i)=>`<path d="M${x} -4L${x-16} 40L${x-3} 38L${x-20} ${92-i*12}L${x+14} 28L${x+1} 30L${x+14} -4Z" fill="#ffe98a" opacity="${.9-i*.25}"/>`).join('')+N(26,(x,y)=>`<path d="M${x} ${y}l-3 12" stroke="#b9c6ff" stroke-width="1.500" opacity=".5"/>`),
      ()=>N(26,(x,y,q)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.800" transform="rotate(${Math.round(q*180)} ${x} ${y})" fill="${q>.5?'#ffc4dc':'#fff0c4'}" opacity=".85"/>`),
      ()=>`<circle cx="236" cy="52" r="30" fill="#ffe07a"/><circle cx="236" cy="52" r="46" fill="#ffe07a" opacity=".22"/><circle cx="236" cy="52" r="66" fill="#ffe07a" opacity=".12"/>`+N(20,(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${(1+q*1.6).toFixed(1)}" fill="#ffd34d" opacity=".8"/>`),
      ()=>N(24,(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${(2+q*5).toFixed(1)}" fill="none" stroke="#c9fff6" stroke-width="1.500" opacity=".65"/>`),
      ()=>`<path d="M246 18a26 26 0 1 0 24 36A22 22 0 0 1 246 18Z" fill="#e6dcff"/>`+N(36,(x,y,q)=>`<circle cx="${x}" cy="${y}" r="${(.7+q*1.500).toFixed(1)}" fill="#fff" opacity="${(.4+q*.6).toFixed(2)}"/>`)][k]();
    return`<svg viewBox="0 0 320 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="nx${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs><rect width="320" height="170" fill="url(#nx${k})"/>${k===3?fall:''}${hill(122,-.62)}${hill(148,-.76)}${k===3?'':fall}</svg>`};
  const LV=30,STEP=20;
  /* what each season level gives: s shards, x XP, or a piece of the season's gear */
  const prize=l=>l===10?{k:'cape'}:l===20?{k:'skin'}:l===30?{k:'hat'}:l%5===0?{x:100}:l%2?{s:10}:{x:30};

  /* gear from here sits at number 21 and up, so it never meets anything added to the lists later */
  const BASE=20,TWR={frame:30,cape:50,skin:70,hat:100},add={SKIN:[],CAPE:[],FRAME:[]},hats=[];
  S.forEach((s,i)=>{add.SKIN[BASE+i]=s[2];add.CAPE[BASE+i]=s[3];hats[BASE+i]=[s[4][0],s[1],s[4][1]]});
  add.SKIN[BASE+6]=['Tower knight garb','#59636f'];add.CAPE[BASE+6]=['Tower banner','#6b2333','#e8c65a'];
  hats[BASE+6]=['Tower crown','#ffd34d',P('72,34 70,2 80,2 80,12 90,12 90,-4 100,-4 100,34','#ffe07a')+P('128,34 130,2 120,2 120,12 110,12 110,-4 100,-4 100,34','#d9a02c')+P('100,14 107,22 100,30 93,22','#e2452c')];
  add.FRAME[BASE+6]=['Battlement frame','#8c97a5',()=>{let o=`<circle cx="60" cy="60" r="67" fill="none" stroke="${K}" stroke-width="12"/><circle cx="60" cy="60" r="67" fill="none" stroke="#7d8896" stroke-width="8"/>`;for(let k=0;k<16;k++)o+=`<g transform="rotate(${k*22.5} 60 60)"><rect x="54" y="-19" width="12" height="13" fill="${k%4?'#a9b4c0':'#ffd34d'}" stroke="${K}" stroke-width="2"/></g>`;return o}];
  const put=()=>{for(const k in add)add[k].forEach((x,i)=>ART[k][i]=x);hats.forEach((x,i)=>ART2.HAT[i]=x)};
  /* run f with this gear lifted out of the lists, so what f adds gets the numbers it always had */
  const aside=f=>{const mine=k=>{ART[k].length=ART[k].findLastIndex((x,i)=>x&&!add[k][i])+1};Object.keys(add).forEach(mine);const r=f();put();return r};
  put();ART.TCOL[10]='#8fd0ff';ART.TCOL[11]='#d8b98a';
  const ids=[...S.keys()].flatMap(i=>['cape','skin','hat'].map(k=>k+'-'+(BASE+1+i))).concat(Object.keys(TWR).map(k=>k+'-'+(BASE+7)));
  const isT=id=>+id.split('-')[1]===BASE+7;

  /* ---- classes. Every set belongs to exactly one of them */
  const C=[
    {n:'Warrior',c:'#d9503f',t:'Heavy sets',how:'Weights for 8 reps or fewer.',p:'Crush',say:'Heavy sets'},
    {n:'Ranger',c:'#5cae5a',t:'Long sets and cardio',how:'Weights for 9 reps or more, and all cardio.',p:'Volley',say:'Long sets and cardio'},
    {n:'Monk',c:'#f0a03c',t:'Bodyweight and holds',how:'Anything without added weight, and all holds.',p:'Focus',say:'Bodyweight sets and holds'}];
  const TOP=20,need=l=>5*l*(l-1),level=n=>{let l=1;while(l<TOP&&n>=need(l+1))l++;return l},power=l=>5+l;
  /* worn over the armour: first piece at level 1, headpiece at 5, back piece at 10. back is drawn before the body */
  const look=(c,l,hat)=>{const back=l<10?'':c===1?[1,-1].map(d=>`<g transform="translate(100 96) scale(${d} 1) rotate(38)">${P('-4,-84 4,-84 4,60 -4,60','#6f4d35')}${P('4,-84 30,-94 36,-66 28,-44 4,-54','#b9c4cc')}</g>`).join(''):c===2?`<path d="M150 6Q206 96 150 190" fill="none" stroke="${K}" stroke-width="10"/><path d="M150 6Q206 96 150 190" fill="none" stroke="#8a5a34" stroke-width="6"/><path d="M150 6V190" stroke="#e8e2cf" stroke-width="1.500"/>`+[0,1,2].map(i=>`<g transform="translate(${46+i*9} ${30+i*3}) rotate(-24)">${P('-1.5,0 1.5,0 1.5,60 -1.5,60','#c9a36a',1)}${P('-6,-12 0,-4 6,-12 6,2 0,10 -6,2','#5cae5a',1.5)}</g>`).join(''):`<circle cx="100" cy="66" r="62" fill="none" stroke="#f0a03c" stroke-width="3" opacity=".7"/>`+[0,1,2,3,4,5,6].map(i=>{const a=(i*30-90)/57.3;return`<circle cx="${(100+62*Math.sin(a)).toFixed(1)}" cy="${(66-62*Math.cos(a)).toFixed(1)}" r="7" fill="${i%2?'#ffd98a':'#f0a03c'}" stroke="${K}" stroke-width="2"/>`}).join('');
    const body=c===1?P('74,80 88,76 128,130 118,140','#b8322c')+P('88,76 92,76 131,126 128,130','#e8c65a',1):c===2?P('126,80 112,76 72,130 82,140','#3f7d43')+P('97,98 107,98 107,110 97,110','#e8c65a',1.5):B('76,80 92,78 100,96 100,106 88,98','#f0a03c',.15,-.1)+[[80,92],[85,103],[92,111],[100,114],[108,111],[115,103],[120,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.500" fill="#8a4b2a" stroke="${K}" stroke-width="1.500"/>`).join('');
    const head=l<5||hat?'':c===1?B('82,34 62,30 50,12 54,-8 62,10 74,18 88,20','#efe4c8',.2,-.12)+P('80,38 120,38 122,28 100,22 78,28','#b8322c'):c===2?P('100,8 74,26 66,62 76,88 82,60 86,40 100,32','#4f9452')+P('100,8 126,26 134,62 124,88 118,60 114,40 100,32','#356e3b'):P('78,40 122,40 122,30 78,30','#f0a03c')+P('121,31 146,24 140,36 121,38','#ffc06b')+P('121,36 142,46 130,50 120,41','#d9822a');
    return{back,body,head}};

  /* ---- the rival. A new one turns up after three wins */
  const R=[['Vex','#7d3b46','#ff5a4d',1],['Korra','#3b5a7d','#5fd3e6',2],['Dusk','#56407d','#c79aff',3],['Brakk','#7d5a3b','#ffb93d',1],['Sable','#3a4149','#8fe6a0',2],['Onyx','#2f3b46','#ff9df0',3],['Riven','#6b6b3a','#ffe07a',1],['Echo','#3b7d73','#e9f8ff',2]];
  const SAY=[['Was that it? Next week I bring more.','Lucky. I slipped.','Fine. You earned that one.','I need a rest day after that.'],['Close. See you next Friday.','I trained while you slept. Come back stronger.','Good fight. Same time next week?','You had me worried there.']];
  /* how much of the week's work the rival has done by the end of each day, Sunday first */
  const DAYS=[0,.22,.41,.6,.8,1,1];
  return{FL,floor,tower,S,scene,LV,STEP,prize,BASE,TWR,aside,ids,isT,C,TOP,need,level,power,look,R,SAY,DAYS};
})();
