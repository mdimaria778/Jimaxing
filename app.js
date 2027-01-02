/* an update that lands while the old page is still loading can leave old and new files mixed: load once more */
if((typeof REALM==='undefined'||typeof WILD==='undefined'||typeof VERSE==='undefined'||typeof TITLES==='undefined')&&!sessionStorage.mix){sessionStorage.mix=1;location.reload()}
{
const $=i=>document.getElementById(i),main=$('main'),dlg=$('dlg');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const clone=o=>JSON.parse(JSON.stringify(o));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)&&n>=0?n:null};
let full=false;
const mem={},ls={get(k,d){try{const v=localStorage.getItem('gym.'+k);return v?JSON.parse(v):d}catch{return mem[k]??d}},set(k,v){mem[k]=v;try{localStorage.setItem('gym.'+k,JSON.stringify(v));full=false}catch{full=true}}};
const BY=Object.fromEntries(EX.map(e=>[e.n,e]));
/* the big library. An exercise picked from it is marked in prefs.kinds ('l', or 'lr' 'ls' 'lc' when the way it counts was changed), so names typed in by hand before keep counting as they did */
const LX=LIB.split('\n').map(l=>{const[n,g,f='',a='',b='',x='']=l.split('|'),k=t=>t?t.split(' '):[];return{n,g,b:f.includes('b'),s:f.includes('s'),c:f.includes('c'),w:f.includes('w'),m:[k(a),k(b)],x,how:[],lib:1}}),LB=Object.fromEntries(LX.map(e=>[e.n,e]));
const libOf=n=>{const k=prefs.kinds?.[n];if(BY[n]||k?.[0]!=='l'||!LB[n])return null;const e=LB[n],t=k[1];return t?{...e,s:t!=='r',c:t==='c',b:e.b&&t==='r'}:e};
const mus=n=>MUS[n]||libOf(n)?.m;
/* kinds: reps, seconds (s) or minutes with a distance (s and c). For exercises typed in by hand the choice is kept in prefs.kinds */
const info=n=>{const l=BY[n]||libOf(n);if(l)return l;const k=prefs.kinds?.[n];return{n,g:k==='c'?'Cardio':'Other',how:[],...(k?{s:true}:{}),...(k==='c'?{c:true}:{})}};
const setN=(n,s)=>info(n).c?Math.max(1,Math.floor(s.r/5)):1;            // cardio earns a set's XP for every 5 minutes

/* saved data. 'pend' holds everything, keyed w/ (workouts), r/ (routines) and prefs */
let F={},BL={},H={},G={},ML={},CL={},CH={},MZ={},UP={},EV={},FU={},VS={},TK={},TD={},ST={};   // UP gear levels {l, s: fusions done}, EV things bought for shards {i, c: price, t}
                                             // CL claimed quests, CH opened weekly chests {i: reward, t: when}                                        // food by day, bodyweight by day (kg)
let W={},RT={},prefs={unit:'lb',rest:90,bw:null},pend=ls.get('pend',{}),act=ls.get('active',{at:0,w:null});
let tab=ls.get('tab','train'),period='all',draft=null,D,rest=ls.get('rest',null),ac;
const put=(k,v)=>{if(k[1]==='/'){const m={w:W,r:RT,f:F,b:BL,h:H,g:G,l:ML,c:CL,k:CH,z:MZ,u:UP,e:EV,n:FU,v:VS,o:TK,i:TD,s:ST}[k[0]];if(v)m[k.slice(2)]=v;else delete m[k.slice(2)]}else if(k==='prefs')prefs={...prefs,...v}};
function save(k,v){v=v&&clone(v);put(k,v);pend[k]=v;ls.set('pend',pend);D=null;if(full)setTimeout(()=>toast('This phone is out of storage. Your last change may not be saved.'))}
/* quests pay out when they are claimed: c/KEY marks one as claimed */
function claimed(ks){if(!ks.length)return;ks.forEach(k=>{put('c/'+k,1);pend['c/'+k]=1});ls.set('pend',pend);D=null}
const unclaimed=()=>Object.values(derive().items).filter(i=>i.un);
function claimOld(){claimed(unclaimed().map(i=>i.key))}
const saveAct=()=>{act.at=Date.now();ls.set('active',act)};

/* helpers */
const conv=(w,from)=>w==null?null:from===prefs.unit?w:Math.round((from==='kg'?w*2.20462:w/2.20462)*2)/2;
const kg=(w,u)=>w==null?0:u==='kg'?w:w/2.20462;
const out=k=>prefs.unit==='kg'?k:k*2.20462;                 // kg to the unit on screen
const dU=()=>prefs.unit==='kg'?'km':'mi',dOut=k=>k==null?null:Math.round((prefs.unit==='kg'?k:k/1.60934)*100)/100,dIn=v=>v?Math.round((prefs.unit==='kg'?v:v*1.60934)*1000)/1000:null;   // distance is kept in km
const fmt=n=>(Math.round(n*100)/100).toLocaleString('en-US');
const mass=k=>fmt(Math.round(out(k)))+' '+prefs.unit;
const hist=()=>Object.values(W).sort((a,b)=>b.start-a.start);
const day=t=>new Date(t).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',...(new Date(t).getFullYear()===new Date().getFullYear()?{}:{year:'numeric'})});
const ymd=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* weeks run Sunday to Saturday */
const sunday=t=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-d.getDay());return d};
let wkOff=4;
const dayNo=t=>{const d=new Date(t);return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
const weekNo=t=>Math.floor((dayNo(t)+wkOff)/7);           // changes on Sundays (3 was Mondays, only used to compare when moving over)
const clock=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s%60).padStart(2,'0')};
const e1=(w,r)=>r===1?w:w*(1+r/30);
const prev=(n,skip)=>{const h=hist().filter(w=>w.id!==skip&&w.ex.some(e=>e.n===n)),full=h.filter(w=>!w.dl);for(const w of full.length?full:h){const e=w.ex.find(e=>e.n===n);if(e)return e.sets.map(s=>({...convS(s,w.unit)}))}return[]};
/* a drop set is one set with lighter parts in s.dr. For XP, reps and weight moved every part counts */
const flat=ss=>ss.flatMap(s=>s.dr?.length?[s,...s.dr.filter(x=>x.r)]:[s]);
const dropTxt=s=>(s.dr||[]).filter(x=>x.r).map(x=>' → '+(x.w?fmt(x.w)+' × ':'')+x.r).join('');
const convS=(s,u)=>({...s,w:conv(s.w,u),...(s.dr?{dr:s.dr.map(x=>({...x,w:conv(x.w,u)}))}:{})});
/* time and distance: s.r is whole minutes (what XP and totals use), s.sx the exact seconds when they were given */
const durTxt=s=>!s.sx||s.sx%60===0?(s.sx?s.sx/60:s.r)+' min':s.sx<60?s.sx+' sec':clock(s.sx),mmOf=s=>s?.sx?Math.floor(s.sx/60):s?.r??null,ssOf=s=>s?.sx?s.sx%60:null;
function setDur(s,m,q){const t=Math.min(86400,Math.round((m||0)*60)+Math.round(q||0));s.sx=t&&(q!=null||t%60)?t:null;s.r=t?Math.max(1,Math.round(t/60)):null}
const setTxt=(s,n)=>{const i=info(n);return i.c?durTxt(s)+(s.d?', '+fmt(dOut(s.d))+' '+dU():''):(i.s?(s.w?fmt(s.w)+' × ':'')+s.r+' s':(s.w?fmt(s.w)+' × ':'')+s.r+(s.w||s.dr?.some(x=>x.r)?'':' reps')+dropTxt(s))+({l:' left',r:' right'}[s.h]||'')};
const best=(e,u)=>e.sets.reduce((b,s)=>{const w=conv(s.w,u)||0,v=w?e1(w,s.r):0;return v>b.v||(v===b.v&&s.r>b.r)?{v,w,r:s.r}:b},{v:0,w:0,r:0});
const beats=(a,b)=>a.v>b.v+.01||(a.v===b.v&&a.r>b.r);
const names=()=>[...new Set(hist().flatMap(w=>w.ex.map(e=>e.n)))];
const series=n=>hist().reverse().flatMap(w=>w.ex.filter(e=>e.n===n).map(e=>({t:w.start,...best(e,w.unit)})));
const top=n=>series(n).reduce((a,b)=>beats(b,a)?b:a);
const routines=()=>[...Object.values(RT).filter(r=>!BUILT.some(b=>b.id===r.id)),...BUILT.map(b=>RT[b.id]||(prefs.nob?{deleted:true}:b))].filter(r=>!r.deleted);
const R=(id,name,l)=>({id,name,ex:l.map(([n,s,r])=>({n,s,r}))});
const BUILT=[
R('push','Push',[['Bench press',4,6],['Overhead press',3,8],['Incline dumbbell press',3,10],['Lateral raise',3,15],['Triceps pushdown',3,12]]),
R('pull','Pull',[['Deadlift',3,5],['Lat pulldown',3,10],['Seated cable row',3,10],['Face pull',3,15],['Dumbbell curl',3,12]]),
R('legs','Legs',[['Squat',4,6],['Romanian deadlift',3,8],['Leg press',3,10],['Leg curl',3,12],['Calf raise',4,12]]),
R('full','Full body',[['Squat',3,5],['Bench press',3,5],['Barbell row',3,8],['Overhead press',2,8],['Hanging leg raise',3,10]])];

/* the game. Everything is worked out from the workouts, so edits and deletes stay fair */
/* each day keeps the target it was logged against (g), so a later change never takes XP away */
const WATER_XP=20,waterDone=d=>H[d].ml>=(H[d].g||waterGoal(d));
/* steps. ST by day: {n steps, k what the walk burned on top of resting, g the goal it was logged against} */
const ST_XP=20,ST_GOAL=8000,ST_MAX=100000,stGoal=()=>prefs.stg||ST_GOAL;
const blankM=()=>({w:0,sets:0,reps:0,vol:0,prs:0,boss:0,goals:0,quests:0,water:0,bar:0,hold:0,mins:0,km:0,time:0,lifted:0,streak:0,ex:new Set(),gr:new Set(),days:new Set(),groups:{},rr:[0,0,0],eff:[0,0,0]});
function add(m,w,prs){
  m.w++;m.days.add(ymd(w.start));m.prs+=prs;if(w.end-w.start>60000)m.time+=w.end-w.start;
  for(const e of w.ex){const i=info(e.n);m.ex.add(e.n);if(i.g!=='Other'&&i.g!=='Mobility'&&!i.c)m.gr.add(i.g);m.groups[i.g]=(m.groups[i.g]||0)+flat(e.sets).length;
    for(const s of flat(e.sets)){m.sets++;if(s.e)m.eff[s.e-1]++;if(i.b)m.bar=Math.max(m.bar,kg(s.w,w.unit));if(i.c){m.mins+=s.r;m.km+=s.d||0;continue}if(i.s){m.hold+=s.r;continue}m.reps+=s.r;m.vol+=kg(s.w,w.unit)*s.r;if(s.w)m.lifted+=s.r;m.rr[s.r<6?0:s.r<13?1:2]++}}
}
const dmgOf=(n,s,u,g)=>{const i=info(n);return i.c?(g?50*s.r:0):i.s?(g?5*s.r:0):s.w?kg(s.w,u)*s.r:g?20*s.r:0};
/* every boss has a weak muscle group and a trait, each worth 50% extra damage. Counts for workouts saved from this version on (g:3) */
const WEAK=['Legs','Back','Chest','Shoulders','Arms','Core','Back','Legs','Shoulders','Chest','Arms','Legs'],TRAIT=[['Heavy sets of 5 reps or fewer',(s,i)=>!i.s&&s.w>0&&s.r<=5],['Sets of 12 reps or more',(s,i)=>!i.s&&s.r>=12],['Sets in a combo',s=>s.c>0],['Drop sets',s=>!!s.dr?.some(x=>x.r)]];
const multOf=(n,s,mn)=>{const i=info(n);return 1+(i.g===WEAK[mn%12]?.5:0)+(TRAIT[mn%4][1](s,i)?.5:0)};
const hitOf=(n,s,u,g,mn)=>flat([s]).reduce((a,x)=>a+dmgOf(n,x,u,g),0)*(g>2?multOf(n,s,mn)*(1+(s.m||0)/100):1);
const comboXp=ex=>Math.min(100,ex.reduce((a,e)=>a+flat(e.sets).reduce((b,s)=>b+2*Math.min(5,s.c||0),0),0));
/* skill paths: a step is reached with its target in enough sets of one workout. Reaching a later step counts the earlier ones too */
const PATH_XP=75,pathNs=q=>[q[1],...q.slice(4)],pathSets=(q,w)=>w.ex.filter(e=>pathNs(q).includes(e.n)).flatMap(e=>e.sets.map(s=>s.r)),pathHit=(q,w)=>pathSets(q,w).filter(r=>r>=q[2]).length>=q[3];   // every matching set in the workout counts, even when the exercise is in it twice
const daily=t=>[DAILY[dayNo(t)%DAILY.length]];
const weekly=t=>{const n=weekNo(t);return[{t:'Train on 3 days',xp:100,g:()=>3,v:m=>m.days.size,k:'days'},...[0,1,2].map(i=>WEEKLY[(n*3+i)%WEEKLY.length])]};
const BOSS=[['Rust Golem','#b4623a'],['Frost Titan','#6fb6d6'],['Moss Colossus','#5c9a55'],['Storm Warden','#7d88c9'],['Ember Brute','#d9562f'],['Bone Tyrant','#cfc6ae'],['Tide Breaker','#2f98a0'],['Sand Reaper','#d1a04c'],['Shadow Maul','#6d5a8c'],['Iron Behemoth','#8d99a0'],['Blood Ogre','#b03a48'],['Winter King','#a9c7dd']],BOSS_XP=300,GRUDGE_XP=350,TREAS_XP=200,MS_AT=[10,50,120],MS_XP=[20,60,200];
const monthNo=t=>{const d=new Date(t);return d.getFullYear()*12+d.getMonth()};
/* a boss has a little more health than you moved the month before, within limits */
const bossHp=(mo,n)=>Math.round(Math.min(200000,Math.max(40000,(mo[n-1]||0)*1.05))/1000)*1000;
/* weekends pay double, on everything. Weapons add a little to what is earned while they are equipped:
   each workout (and each day's water) keeps the weapon it was done with, and it only counts if that boss was already beaten */
const weekend=t=>[0,6].includes(new Date(t).getDay()),dbl=(xp,t=Date.now())=>xp*(weekend(t)?2:1);
/* boss weapons. The first 10 of each main bonus has always been there and is worked out from the weapon itself (see kind()), the rest is saved with the workout like other gear */
const BFX=[{b:35},{b:35},{b:35}],BASE=['b','q','p'];
const qxp=(xp,k,f=0)=>Math.round(xp*(1+(k===1?.1:0)+f/100));
const held=()=>has(prefs.wpn)?0:-1;                          // every boss weapon does one thing: more boss damage. Workouts before g:11 keep the three kinds they were done with
/* raid bosses last a quarter of the year. The first one starts on 24 December 2026 and runs to the end of March.
   Its health is fourteen of your best weeks from before it came. Weak spots, gear and pets add damage, so it takes about three months of steady training */
const RAID_XP=1500,GHOST_XP=30,GOLD_XP=200,Q1=2027*4,raidNo=t=>Math.max(Q1,Math.floor(monthNo(t)/3)),raidStart=q=>+(q===Q1?new Date(2026,11,24):new Date(Math.floor(q/4),q%4*3,1)),raidEnd=q=>+new Date(Math.floor(q/4),q%4*3+3,1);
const raidHp=v=>Math.round(Math.min(1500000,Math.max(180000,v*14))/5000)*5000;
const raidNow=()=>{const d=derive(),q=raidNo(Date.now()),hp=d.rhp[q]??raidHp(d.bestWk),dmg=d.rdm[q]||0,dead=!!d.items['r'+q];return{q,i:q%4,hp,dmg,left:dead?0:Math.max(0,hp-dmg),dead,name:ART2.RAID[q%4][0],days:Math.max(1,Math.ceil((raidEnd(q)-Date.now())/864e5))}};
/* mystery events: about two weeks in three have one, for 2 or 3 days. Worked out from the week number, so it never changes once it's there */
const rnd=n=>{n=Math.imul(n^n>>>15,2246822519);n=Math.imul(n^n>>>13,3266489917);return(n^n>>>16)>>>0},EVT=['shop','gold','star','storm'],EV1=weekNo(+new Date(2026,11,24,12));
const evOf=t=>{const n=weekNo(t);let k,a,l;if(n<EV1)return null;if(n===EV1){k='shop';a=4;l=3}else{const h=rnd(n*7919+13);if(h%3===0)return null;k=EVT[(h>>>5)%4];a=(h>>>9)%5;l=2+(h>>>13)%2}const g=new Date(t).getDay();return g>=a&&g<a+l?{k,n,left:a+l-1-g}:null};
const evNow=()=>evOf(Date.now());
/* the Tower, seasons and classes. Season 1 starts on 20 December 2026 */
const SEA0=weekNo(+new Date(2026,11,20,12)),seaNo=wn=>Math.floor((wn-SEA0)/8),lvS=n=>Math.min(ADV.LV,Math.floor((n||0)/ADV.STEP)),RV_XP=100,RV_SH=20,MY_SH=10;
/* which class a set belongs to, and what a floor counts in a workout */
const clsOf=(n,s)=>{const i=info(n);return i.c?2:i.s||!s.w?3:s.r<=8?1:2};
const flV=(F,w)=>{let n=0;const ex=new Set();for(const e of w.ex){const i=info(e.n),l=flat(e.sets);if(l.length)ex.add(e.n);for(const s of l)n+=F.k==='sets'?setN(e.n,s):F.k==='g'?(!i.s&&i.g===F.g?s.r:0):F.k==='cs'?+(i.g==='Core'):F.k==='pull'?(!i.s&&/pull-?ups?\b|chin-?ups?\b/i.test(e.n)?s.r:0):F.k==='push'?(!i.s&&/push-?ups?\b/i.test(e.n)?s.r:0):F.k==='hold'?(i.s&&!i.c?s.r:0):F.k==='min'?(i.c?s.r:0):0}return F.k==='ex'?ex.size:n};
/* until: work it out as things stood then, for a recap */
function derive(until){
  if(D&&!until)return D;
  const all=blankM(),wk={},dy={},mo={},dm={},items={},xpOf={},pb={},prOf={},rhp={},rdm={},hhp={},hdm={};let run=0,lastW=null,bestWk=0,storm=0;const tw={f:0,n:0},sz={},cs=[0,0,0],kl=[],gr={on:null,won:[]},tm={n:0,p:0,s:0,m:1},ms={},tk={};let firstT=null,lastE=null;
  const wake=t=>{const q=kl.find(x=>x.t<t&&!gr.won.includes(x.i));if(q)gr.on={i:q.i,t:q.t,x:q.x,d:0,hp:Math.round(bossHp(mo,monthNo(t))*1.2/1000)*1000}};
  const kind=(n,g=0)=>n&&Object.keys(items).some(k=>/^m\d/.test(k)&&k.slice(1)%12===n-1)?g>10?0:(n-1)%3:-1;
  const give=(key,label,xp,w,t=w?.start)=>{if(!items[key]){if(t)xp=dbl(xp,t);const un=/^[dqheS]/.test(key)&&!CL[key];items[key]={key,label,xp,un};if(w&&!un)xpOf[w.id]=(xpOf[w.id]||0)+xp;const c={d:'quests',q:'quests',e:'quests',m:'boss',g:'goals'}[key[0]];if(c)all[c]++}};
  const skills=(w,t)=>ACH.forEach(q=>{if((!q.p||items['a'+q.p])&&q.v(all)>=q.g)give('a'+q.id,'Skill unlocked: '+q.n,q.xp,w,t);if(!items['a'+APEX.id]&&ACH.every(q=>items['a'+q.id]))give('a'+APEX.id,'Every skill unlocked: '+APEX.n,APEX.xp,w,t)});
  for(const w of hist().reverse()){
    if(until&&w.start>=until)break;
    const kd=kind(w.wpn,w.g),fx=w.fx||{},prs=[];for(const e of w.ex){const b=best(e,'kg'===prefs.unit?'kg':prefs.unit);if(pb[e.n]&&beats(b,pb[e.n]))prs.push(e.n);if(!pb[e.n]||beats(b,pb[e.n]))pb[e.n]=b}
    prOf[w.id]=prs;const wn=weekNo(w.start),dn=dayNo(w.start),m=wk[wn]??=blankM(),d=dy[dn]??=blankM();
    add(all,w,prs.length);add(m,w,prs.length);add(d,w,prs.length);
    if(wn!==lastW){run=lastW===wn-1?run+1:1;lastW=wn}all.streak=Math.max(all.streak,run);
    const n=w.ex.reduce((a,e)=>a+flat(e.sets).length,0),nx=w.ex.reduce((a,e)=>a+flat(e.sets).reduce((b,s)=>b+setN(e.n,s),0),0);
    give('w'+w.id,'Workout finished',50+(fx.f||0),w);give('s'+w.id,`${n} ${w.dl?'deload ':''}set${n===1?'':'s'}`,Math.min(w.dl?nx*2:nx,40)*10,w);const cx=comboXp(w.ex);if(cx)give('c'+w.id,'Combo bonus',cx,w);
    prs.forEach(p=>give('p'+w.id+p,'New best: '+p,(kd===2?50:40)+(fx.p||0),w));
    daily(w.start).forEach(q=>{if(q.v(d)>=q.g())give('d'+dn,'Daily quest: '+qt(q,q.g()),qxp(q.xp,kd,fx.q),w)});
    weekly(w.start).forEach((q,i)=>{const g=q.g(wk[wn-1]);if(q.v(m)>=g)give('q'+wn+'-'+i,'Weekly quest: '+qt(q,g),qxp(q.xp,kd,fx.q),w)});
    const mn=monthNo(w.start),rq=raidNo(w.start);if(rhp[rq]==null&&w.start>=raidStart(rq))rhp[rq]=raidHp(bestWk);let dg=0;const vol=w.ex.reduce((a,e)=>a+(info(e.n).s?0:flat(e.sets).reduce((b,s)=>b+kg(s.w,w.unit)*s.r,0)),0);mo[mn]=(mo[mn]||0)+vol;const st=tk[mn]??={s:0,heal:0};if(w.g>8&&!items['m'+mn]){const h=healOf(mn,st,w.start);if(h){st.heal+=h;dm[mn]=Math.max(0,(dm[mn]||0)-h*bossHp(mo,mn))}}const tq=w.g>8?trkMul(mn,w,st):1;dm[mn]=(dm[mn]||0)+tq*(dg=w.g?w.ex.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+hitOf(e.n,s,w.unit,w.g,mn)*boost(fx,kd,s),0),0):vol*(1+(kd===0?.1:0)+(fx.b||0)/100));if(w.g>8&&trkOf(mn)?.[0]==='pb')dm[mn]+=Math.min(5,prs.length)*.02*bossHp(mo,mn);if(trkOf(mn)?.[0]==='shield')st.s+=grpSets(w,trkOf(mn)[1]);st.wk=wn;st.t=w.start;st.g=w.g;
    firstT??=w.start;WILD.FIND.forEach((f,i)=>{if(!items['O'+i]&&f[3](w,{first:firstT,gap:lastE?(w.start-lastE)/864e5:0,day:d.w,prs:prs.length,kg,info,flat,bw:prefs.bw,bd:prefs.bd}))give('O'+i,'Discovery: '+f[0],w.g>8?100:0,w)});lastE=w.end;
    if(dm[mn]>=bossHp(mo,mn)&&!items['m'+mn])kl.push({i:mn%12,t:w.start,x:w.ex.at(-1).n});if(dm[mn]>=bossHp(mo,mn))give('m'+mn,'Boss defeated: '+BOSS[mn%12][0],BOSS_XP,w);
    /* raids and events started with g:4 workouts, so nothing older changes */
    if(w.g>3){rdm[rq]=(rdm[rq]||0)+dg;if(rdm[rq]>=rhp[rq])give('r'+rq,'Raid boss defeated: '+ART2.RAID[rq%4][0],RAID_XP,w);
      if(w.gh)give('o'+w.id,'Ghost beaten',GHOST_XP,w);const ev=evOf(w.start);if(ev?.k==='storm')storm++;if(ev?.k==='gold'&&d.sets>=12)give('e'+ev.n,'Golden quest: Do 12 sets in a day',GOLD_XP,w)}
    /* holiday bosses count from g:5 */
    if(w.g>4){const h=holAt(w.start);if(h){hhp[h.key]??=holHp(bestWk);hdm[h.key]=(hdm[h.key]||0)+dg;if(hdm[h.key]>=hhp[h.key])give('j'+h.key,'Holiday boss defeated: '+HOLI[h.i][1],HOL_XP,w)}}
    /* the Tower counts from g:6. Up to three floors a workout, and a door that stays shut opens by itself on the third try */
    if(w.g>5&&tw.f<ADV.FL){let c=0;while(c<3&&tw.f<ADV.FL){const F=ADV.floor(tw.f+1);if(flV(F,w)<F.v&&!(!c&&tw.n>1))break;tw.f++;tw.n=0;c++;give('t'+tw.f,F.king?`Tower floor ${tw.f}: ${F.king} beaten`:`Tower floor ${tw.f}`,F.king?150:30,w)}if(!c)tw.n++}
    /* seasons: 10 stars for a workout and one for each set, up to 20 */
    {const s=seaNo(wn);if(s>=0){const a=lvS(sz[s]);sz[s]=(sz[s]||0)+10+Math.min(20,nx);for(let l=a+1;l<=lvS(sz[s]);l++){const p=ADV.prize(l);if(p.x)give('z'+s+'-'+l,`${ADV.S[s%ADV.S.length][0]} level ${l}`,p.x,w)}if(w.td){give('n'+s,'Test day',200,w);prs.forEach(p=>give('n'+s+p,'Test day best: '+p,50,w))}}}
    for(const e of w.ex)for(const s of e.sets)cs[clsOf(e.n,s)-1]+=setN(e.n,s);
    /* mastery counts every workout, but only pays XP from g:8, so nobody's level jumps */
    for(const e of w.ex){const a=ms[e.n]||0,b=ms[e.n]=a+e.sets.reduce((q,s)=>q+setN(e.n,s),0);if(w.g>7)MS_AT.forEach((x,i)=>{if(a<x&&b>=x)give('L'+i+e.n,`${['Bronze','Silver','Gold'][i]} mastery: ${e.n.replace(' (seconds)','')}`,MS_XP[i],w)})}
    /* grudges count from g:7. Treasure maps were only in g:7 to 9, and what they paid stays. A beaten boss comes back a fifth stronger and stays until it falls. Four map pieces, then a trail of five workouts */
    if(w.g>6){if(!gr.on)wake(w.start);if(gr.on){gr.on.d+=dg;if(gr.on.d>=gr.on.hp){const i=gr.on.i;gr.won.push(i);gr.on=null;give('B'+i,'Grudge settled: '+BOSS[i][0],GRUDGE_XP,w)}}
      if(w.g<10)if(tm.p<REALM.PIECES){if(tm.m||rnd(Math.floor(w.start/1000)%99991*13+7)%100<55){tm.p++;tm.m=0}else tm.m=1}else if(++tm.s>=REALM.STEPS){give('M'+tm.n,'Treasure found: '+REALM.T[tm.n%8][0],TREAS_XP,w);tm.n++;tm.p=tm.s=0;tm.m=1}}
    bestWk=Math.max(bestWk,m.vol);
    for(const[id,g]of Object.entries(G))if(w.end>=g.made&&w.ex.some(e=>e.n===g.n&&e.sets.some(s=>kg(s.w,w.unit)>=g.kg-.3)))give('g'+id,`Goal reached: ${g.n}`,GOAL_XP,w);
    for(const P of PATHS){const k=P.s.findLastIndex(q=>pathHit(q,w));for(let i=0;i<=k;i++)give('y'+P.id+i,`${P.n} step: ${P.s[i][0]}`,PATH_XP,w)}
    skills(w);
  }
  for(const d of Object.keys(H).sort())if((!until||d<ymd(until))&&waterDone(d)){all.water++;give('h'+d,'Daily quest: Drink your water',qxp(WATER_XP,kind(H[d].w))+(H[d].x||0),null,noon(d));if(all.w)skills(null,noon(d))}
  for(const d of Object.keys(ST).sort())if((!until||d<ymd(until))&&ST[d].n>=ST[d].g)give('S'+d,'Daily quest: Steps',ST_XP,null,noon(d));
  for(const[n,v]of Object.entries(prefs.rv||{}))if(v.m>=v.h&&(!until||v.t<until))give('v'+n,'Rival beaten',RV_XP,null,v.t);
  if(prefs.keep)give('x','Kept when weeks moved to Sunday',prefs.keep);
  for(const n in CH)if(CH[n].i==='xp'&&(!until||CH[n].t<until))give('k'+n,'Treasure chest',CHEST_XP);
  if(all.w)skills();
  for(const d of Object.keys(TD).sort())if(TD[d].p&&(!until||d<ymd(until)))give('D'+d,'All tasks done',TD[d].p.x,null,noon(d));
  if(!gr.on)wake(until||Date.now());
  /* a boss that heals has done so by the time you look */
  if(!until){const mn=monthNo(Date.now()),st=tk[mn],h=st?.g>8&&!items['m'+mn]?healOf(mn,st,Date.now()):0;if(h){st.heal+=h;dm[mn]=Math.max(0,dm[mn]-h*bossHp(mo,mn))}}
  const xp=Object.values(items).reduce((a,i)=>a+(i.un?0:i.xp),0);
  const loot=new Set(Object.keys(items).filter(k=>/^m\d/.test(k)).map(k=>k.slice(1)%12));
  const ps=(prefs.pres||[]).filter(p=>!until||p.t<until);
  const o={rx:Math.max(0,xp-(ps.at(-1)?.x||0)),st:ps.length,hhp,hdm,all,wk,dy,mo,dm,rhp,rdm,bestWk,storm,tw,sz,cs,kl,gr,tm,ms,tk,items,xpOf,prOf,xp,loot,now:lastW!=null&&lastW>=weekNo(Date.now())-1?run:0};return until?o:D=o;
}
const qt=(q,g)=>q.t.replace('{}',mass(g));
const rankOf=xp=>RANKS.findLastIndex(r=>xp>=r.xp);

function golem(i,hp,col){
  const c=col||BOSS[i][1],t=(l)=>l>0?mix(c,255,l):mix(c,0,-l),P=(p,l)=>`<g><polygon points="${p}" fill="${t(l)}" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/>${SHINE.over(p,'r')}</g>`,both=(p,a,b)=>P(p,a)+P(p.split(' ').map(q=>{const[x,y]=q.split(',');return(200-x)+','+y}).join(' '),b);
  const horn=['74,40 58,8 86,28','72,46 40,34 46,12 80,32','84,30 80,4 95,24'][i%3],eye=hp<=0?'#3a4247':'#ffdf6b';
  return`<svg viewBox="0 0 200 172" aria-hidden="true"><ellipse cx="100" cy="164" rx="78" ry="7" fill="#0b0e10"/>`
  +both('70,120 92,124 90,162 58,162',-.3,-.48)+both('30,64 52,58 50,104 38,122 16,116',-.12,-.36)+both('14,112 42,116 46,140 32,154 10,146',.1,-.22)+both('26,48 66,38 72,66 48,84 20,72',.26,-.1)
  +P('62,56 100,50 100,132 70,126 56,90',.05)+P('138,56 100,50 100,132 130,126 144,90',-.24)+P('62,56 100,50 100,78 70,82',.3)+P('138,56 100,50 100,78 130,82',.04)
  +both(horn,.45,.1)+P('78,28 100,20 100,64 84,60 72,44',.2)+P('122,28 100,20 100,64 116,60 128,44',-.12)
  +`<path d="M80 42L95 47L82 50ZM120 42L105 47L118 50Z" fill="${eye}"/><path d="M100 88L112 100L100 116L88 100Z" fill="${eye}" stroke="#0b0e10" stroke-width="2"/>`
  +(hp<.66?`<path d="M66 70L78 84L72 98L82 112M134 62L124 76L132 90" fill="none" stroke="${eye}" stroke-width="2.6"/>`:'')+(hp<.85?`<path d="M112 34L118 44L113 52" fill="none" stroke="${eye}" stroke-width="2"/>`:'')+(hp<.5?`<path d="M158 60L166 72L160 82L168 92M86 104L92 116" fill="none" stroke="${eye}" stroke-width="2.4"/>`:'')+(hp<.33?`<path d="M30 58L42 68L36 78M150 128L140 140M104 24L98 36L106 44M120 98L128 110L122 124" fill="none" stroke="${eye}" stroke-width="2.6"/>`:'')+'</svg>';
}
/* the holiday golem wears the hat you can win */
const holGolem=(i,hp)=>golem([0,2,1,0,1,2][i],hp,ART2.HCOL[i]).replace('</svg>',`<g transform="translate(20 6) scale(.8)">${ART2.HAT[i][2]}</g></svg>`).replace('viewBox="0 0 200 172"','viewBox="0 -18 200 190"');
/* loot: each boss drops its own weapon and a colour theme. prefs keep boss number + 1 */
const LOOT=[['Rust Cleaver','Rust'],['Frost Mace','Frost'],['Mossheart','Moss'],['Storm Axe','Storm'],['Ember Mace','Ember'],['Bone Shard','Bone'],['Tide Axe','Tide'],['Sandstar','Sand'],['Nightshard','Shadow'],['Iron Axe','Iron'],['Bloodstar','Blood'],['Winterheart','Winter']];
const has=n=>!!n&&derive().loot.has(n-1);
/* outfits and relics are no longer worn: they sit on the trophy shelf in the collection, and the best of each gives its bonus by itself. An outfit from a chest also gives the aura with the same number.
   chest rewards: 'aura-1', 'cape-3' and so on. prefs.aura, cape, frame, hat and pet hold the number in use. pet 9 means none */
const KITS={aura:ART.AURA,cape:ART.CAPE,frame:ART.FRAME,relic:ART2.RELIC,hat:ART2.HAT,pet:ART.PET,skin:ART.SKIN},CHEST_XP=100;
const REWARDS=Object.entries(KITS).flatMap(([k,l])=>l.map((x,i)=>x&&k+'-'+(i+1))).filter(x=>x&&x!=='pet-1'&&!/^(relic|hat|skin)/.test(x)&&!ADV.ids.includes(x)&&!(x.startsWith('pet')&&ART.PET[x.slice(4)-1][3]?.t===8));
const FUS=ART.PET.map((x,i)=>x?.[3]?.t===8?i+1:0).filter(Boolean),FUSE_SH=150,SHINY=.05;
/* shiny pets: one egg in twenty */
const shiny=n=>Object.values(CH).some(c=>c.y&&c.p==='pet-'+n)||Object.values(EV).some(e=>e.y&&e.i==='pet-'+n)||!!FU[n]?.y,rollY=()=>Math.random()<SHINY*(evNow()?.k==='star'?3:1);
const petArt=(n,s,crack=0)=>ART.pet(n-1,s,crack,undefined,shiny(+n));
/* rarity: seven tiers. A chest rolls a tier by these weights, and luck makes epic and rarer likelier. The same thing can come out again: see copies and stars below */
const TIER=['Common','Uncommon','Rare','Epic','Legendary','Mythical','Secret','Raid','Fused','Holiday','Season','Tower'],TW=[34,26,18,12,6,3,1];
const isRw=x=>REWARDS.includes(x)||/^skin-[1-7]$/.test(x);
/* the same in a word or two, for the line under your picture */
const FXSH={b:n=>`+${n}% boss damage`,a:n=>`+${n}% pet damage`,f:n=>`+${n} XP a workout`,q:n=>`+${n}% quest XP`,p:n=>`+${n} XP a best`,l:n=>`+${n}% luck`};
const GT={aura:[1,2,0,4,5,3,6],skin:[1,2,0,4,5,3,6],cape:[4,1,3,5,2,0,6],frame:[0,2,1,4,5,3,6],relic:[7,7,7,7],hat:[9,9,9,9,9,9]};
const tierOf=id=>{const[k,n]=id.split('-');if(ADV.ids.includes(id)||k==='skin'&&n>ADV.BASE)return ADV.isT(id)?11:10;return k==='pet'?ART.PET[n-1][3]?.t??6:GT[k][n-1]??6};
/* bonuses: how strong each kind is at each tier, and which ones an item has. Rarer means stronger and more of them */
const FXT={q:[3,4,6,8,11,15,20,24,18,9,11,15],b:[4,6,9,13,18,24,32,38,28,14,18,24],f:[3,5,7,10,14,18,25,30,22,15,14,18],p:[3,5,7,10,14,18,25,30,22,15,14,18],w:[2,3,5,7,10,14,20,24,17,8,10,14],l:[5,10,15,25,35,50,75,80,60,30,35,50]};
const FXN={q:n=>`+${n}% XP from quests`,b:n=>`+${n}% boss damage`,f:n=>`+${n} XP for each workout`,p:n=>`+${n} XP for each personal best`,w:n=>`+${n} XP for your daily water`,l:n=>`+${n}% luck in chests`,a:n=>`Pet attacks: +${n}% damage`};
/* every kind has one job, and how many times the table above it counts. Auras are the best gear there is: they do what a hat and a cape do, only stronger, and personal bests too. Pets hit the boss, boss weapons make every hit harder */
const JOB={hat:[['f',2]],cape:[['q',1.5]],frame:[['l',1.5]],aura:[['f',2.5],['q',2],['p',2.5]]},JOBN={hat:'More XP for each workout',cape:'More XP from quests',frame:'Better luck in chests',aura:'The best gear you can get. More XP for workouts, quests and personal bests',wpn:'More boss damage',pet:'Attacks the boss with you'},GFX={skin:'fqpw',relic:'bfqp'};
/* shards are counted up from what was done, minus what was spent on chests. They used to buy upgrades (UP[id].l, +1 to +5) and metal (prefs.mt) too. Those are gone: the numbers are still saved but do nothing and cost nothing, so the shards came back */
/* copies and stars. Everything that ever came out of a chest stays saved (CH and EV), so copies are simply counted. Three the same fuse into one with a star, three of those into two stars, up to three.
   UP[id].s = how many times each step was done. cn(id) = how many you hold with 0, 1, 2 and 3 stars. */
const SMUL=[1,1.25,1.5,2];
function cn(id){
  const n=Object.values(CH).reduce((a,c)=>a+(c.i===id||c.p===id||id.startsWith('aura')&&c.i===id.replace('aura','skin')),0)+Object.values(EV).reduce((a,e)=>a+(e.i===id||id.startsWith('aura')&&e.i===id.replace('aura','skin')),0),s=UP[id]?.s||[],o=[Math.max(n,ownsKit(id)?1:0),0,0,0];
  for(let i=0;i<3;i++){const f=Math.min(s[i]||0,Math.floor(o[i]/3));o[i]-=3*f;o[i+1]=f}return o;
}
const starOf=id=>UP[id]?.s?Math.max(0,cn(id).findLastIndex(x=>x>0)):0,STAR=n=>n?`<span class="stars" aria-label="${dsN(n,'star')}">${'★'.repeat(n)}</span>`:'';
/* the step that can be done now: 0 is three plain ones into one star. -1 when there is none, or it has all three stars */
const fuseAt=id=>{const c=cn(id);return c[3]?-1:c.slice(0,3).findIndex(x=>x>2)},spare=id=>cn(id).reduce((a,x)=>a+x,0);
const TREAS_SH=80,GRUDGE_SH=60,pitSh=()=>{const p=prefs.ar;return p?(p.w||0)*10+Math.floor((p.w||0)/5)*20+(p.l||0)*3:0};
const BOSS_SH=40,RAID_SH=150,GOLD_SH=30;
/* the bonus for doing every exercise of a workout (dn). Worked out from the workout itself, so it never changes: usually 8 shards, sometimes 15, now and then 30 */
const dunPay=w=>{if(!w.dn)return 0;const k=rnd(Math.floor(w.start/1000)%4294967291)%20;return(k?k<5?15:8:30)+(w.dn===2?5:0)};
function shards(){const d=derive(),k=Object.keys(d.items),got=(prefs.ds?.s||0)+d.tm.n*TREAS_SH+d.gr.won.length*GRUDGE_SH+pitSh()+(prefs.tr?.h||0)+tkSh()+Object.values(VS).reduce((a,v)=>a+(v.w>0?duelPay(v.d):0),0)+d.all.w*5+hist().reduce((a,w)=>a+dunPay(w)*(w.my?2:1)+(w.my?MY_SH:0),0)+Math.floor(d.tw.f/10)*30+Object.values(d.sz).reduce((a,n)=>{for(let l=1;l<=lvS(n);l++)a+=ADV.prize(l).s||0;return a},0)+k.filter(x=>/^v\d/.test(x)).length*RV_SH+d.storm*10+Object.values(CH).reduce((a,c)=>a+(c.s||20),0)+k.filter(x=>/^m\d/.test(x)).length*BOSS_SH+k.filter(x=>/^r\d/.test(x)).length*RAID_SH+k.filter(x=>/^e\d/.test(x)).length*GOLD_SH+k.filter(x=>/^j\d/.test(x)).length*HOL_SH;
  return Math.max(0,got-[...Object.values(EV),...Object.values(FU)].reduce((a,e)=>a+(e.c||0),0))}
/* pet attacks: every ticked set the pet hits too, and every fourth set is its special move, five times as strong */
const PMOVE={1:['Dragon breath','fire'],2:['Howling slash','claw'],3:['Rebirth flare','fire'],4:['Prism burst','ice'],5:['Boulder bounce','rock'],6:['Bog bomb','leaf'],7:['Ember dash','fire'],8:['Silent dive','dark'],10:['Glacier claw','ice'],11:['Thunder dive','bolt'],12:['Tusk charge','rock'],13:['Midnight pounce','dark'],14:['Thunderclap','bolt'],15:['Royal roar','star'],16:['Tidal crush','wave'],17:['Black hole','dark'],18:['Falling heavens','star'],19:['Total eclipse','dark'],20:['Solar smash','star'],21:['Lava fangs','fire'],22:['Tempest roar','bolt'],23:['Frozen rebirth','ice'],24:['Coil of ages','leaf'],25:['Antler eclipse','dark'],26:['Quake charge','rock']};
const PA=[4,5,7,9,12,15,20,20,17],ZX=5,moveOf=n=>PMOVE[n]||['Constellation storm','star'];
const petA=(n,s=petStage(petN(n)),sr=starOf('pet-'+n))=>s?Math.round(PA[Math.min(8,tierOf('pet-'+n))]*[0,1,1.25,1.5][s]*(shiny(n)?1.25:1)*SMUL[sr]):0;
/* what one set does to the boss with this gear on */
const boost=(fx,kd,s)=>1+(kd===0?.1:0)+((fx.b||0)+(fx.a||0)*(s.z?ZX:1))/100;
const scarred=i=>derive().gr.won.includes(i),wfx=i=>Object.fromEntries(Object.entries(BFX[i%3]).map(([x,v])=>[x,Math.round(v*(scarred(i)?1.25:1))]));
/* your own weapon: prefs.fw = {s shape, c colour, n name, t when it was made, on}. In lists it is wpn-99. */
const mine_=()=>!!prefs.fw?.on&&!has(prefs.wpn),fwN=()=>prefs.fw?hist().filter(w=>w.end>prefs.fw.t).length:0,fwLv=()=>REALM.lvl(fwN()),fwFx=()=>REALM.power(fwLv());
const fxOf=(id,st=1,sr=starOf(id))=>{const[k,n]=id.split('-'),t=tierOf(id),v=(x,m)=>[x,Math.round(FXT[x][t]*m*SMUL[sr])];return k==='pet'?[['a',petA(+n,st,sr)]]:JOB[k]?JOB[k].map(x=>v(...x)):[...GFX[k].slice(0,[1,1,1,2,2,3,4,4,4,2,2,3][t])].map(x=>v(x,1))};
/* the best outfit and the best relic, which count without being worn */
const oldBest=()=>['skin','relic'].map(k=>bagOf(k).reduce((x,y)=>!x||might(y)>might(x)?y:x,null)).filter(Boolean);
/* everything you have on, added up. Saved with each workout, so changing gear later never changes XP you already earned */
const apexOn=()=>!!derive().items['a'+APEX.id],skOf=id=>id===APEX.id?APEX:ACH.find(q=>q.id===id);
function fxNow(){const o={};const h=held();for(const id of[...['aura','cape','frame','hat','pet'].filter(worn).map(k=>k+'-'+worn(k)),...oldBest()])for(const[x,v]of fxOf(id,id.startsWith('pet')?petStage(petN(+id.slice(4))):1))if(v)o[x]=(o[x]||0)+v;if(h>=0){const y=wfx(prefs.wpn-1);for(const x in y)o[x]=(o[x]||0)+y[x]-(x===BASE[h]?10:0)}if(mine_()){const y=fwFx();for(const x in y)o[x]=(o[x]||0)+y[x]}const gs=setNow();if(gs)for(const x in gs.fx)o[x]=(o[x]||0)+gs.fx[x];if(apexOn())for(const x in APEX.fx)o[x]=(o[x]||0)+APEX.fx[x];const st=Math.min(8,derive().st);if(st)for(const[x,v]of[['f',15],['b',5],['q',2]])o[x]=(o[x]||0)+v*st;return Object.keys(o).length?o:null}
const fxAll=()=>{const o=fxNow(),h=held();if(h>=0)o[BASE[h]]=(o[BASE[h]]||0)+10;return o};
const fxList=(id,st)=>fxOf(id,st).map(([x,v])=>`<span class="fxl">${FXN[x](v)}</span>`).join('');
const chip=t=>`<span class="tier t${t}" style="--c:${ART.TCOL[t]}">${TIER[t]}</span>`;
/* what can come out of each kind of chest: 'aura', 'gear' (capes and frames) or 'pet' */
const boxOf=id=>/^(aura|pet)/.exec(id)?.[0]||'gear',pool=k=>REWARDS.filter(x=>boxOf(x)===k);
function odds(k_){const l=pool(k_),k=(1+(fxNow()?.l||0)/100)*(evNow()?.k==='star'?3:1),w=TW.map((x,t)=>l.some(i=>tierOf(i)===t)?x*(t>2?k:1):0),s=w.reduce((a,b)=>a+b,0);return w.map(x=>s?x/s*100:0)}
function roll(k){const l=pool(k);if(!l.length)return null;const o=odds(k);let r=Math.random()*100,t=o.findIndex(x=>(r-=x)<0&&x>0);if(t<0)t=o.findLastIndex(x=>x>0);const c=l.filter(i=>tierOf(i)===t);return c[Math.floor(Math.random()*c.length)]}
/* how hard something is to get: the chance in the next chest, or where it comes from */
const startOf=id=>{const t=tierOf(id);return t===8?'Fusion':t===9?HOLI[id.slice(4)-1][0]:t>9?TIER[t]:id==='pet-1'?'Starter':secret(id)?'One of a kind':pc1(TW[t]/REWARDS.filter(x=>boxOf(x)===boxOf(id)&&tierOf(x)===t).length)};
const nowOf=id=>{const k=boxOf(id),t=tierOf(id);return t>9?Math.floor(advPct(id)*100)+'%':t>7||!isRw(id)?startOf(id):pc1(odds(k)[t]/pool(k).filter(x=>tierOf(x)===t).length)};
const pc1=x=>x>=9.95?Math.round(x)+'%':x>=.95?Math.round(x*10)/10+'%':x>0?Math.max(.1,Math.round(x*10)/10)+'%':'';
/* the door in the last land. What is behind it sits scrambled in vault.js and only runs once it is open */
const DOOR_XP=190000;let vault=null;
const unlockV=()=>vault??=ADV.aside(()=>new Function('c',new TextDecoder().decode(Uint8Array.from(atob(VAULT),x=>x.charCodeAt(0))))({ART,derive,rankOf:()=>rankOf(derive().rx),fighter,hist,mass,fmt,tone,noise,row:kitRow,on:()=>!!prefs.glow,pet:()=>worn('pet')?petPic(worn('pet')):'',date:t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}),lifts:()=>names().filter(n=>!info(n).s&&!info(n).c).map(n=>[n,top(n),project(n)]).filter(x=>x[1]?.w).sort((a,b)=>(b[2]?.cur||0)-(a[2]?.cur||0)).slice(0,5).map(x=>[esc(x[0]),setTxt(x[1],x[0])])}));
const secret=id=>!!vault?.ids.includes(id),lit=xp=>Math.min(5,Math.floor(xp/(DOOR_XP/5)));
function door(){
  const xp=derive().xp,n=lit(xp),aw=away(DOOR_XP-xp);if(prefs.vault){unlockV();return open(bar('Behind the door')+vault.page())}
  open(bar('A sealed door')+`<div style="margin-block:12px" id="dsc">${ART.doorScene(n)}</div><p>${n>4?'Every rune is burning. The stone is warm.':n?'Some of the runes glow. Something behind the stone is humming.':'Five dead runes, and no handle.'}</p><span class="bar" style="margin-block:14px 6px"><i style="width:${pct(xp,DOOR_XP)}%"></i></span><p class="dim">${n>4?'The door is ready.':`${fmt(xp)} of ${fmt(DOOR_XP)} XP. ${n} of 5 runes lit. The next one lights at ${fmt((n+1)*DOOR_XP/5)} XP${aw?`. The door is ${aw}`:''}.`}</p><div class="row" style="margin-top:16px">${n>4?'<button class="go sp" data-a="unseal">Open the door</button>':'<button class="sp" data-a="knock">Knock</button>'}</div><p id="kn" class="dim" role="status" style="margin-top:10px;min-height:24px"></p>`);
}
let kn=0;function knock(){snd('knock');buzz([40,120,40]);const d=$('dsc');d.classList.remove('shk');void d.offsetWidth;d.classList.add('shk');setTimeout(()=>{if($('kn'))$('kn').textContent=['Silence.','Dust falls from the arch.','Something knocks back, once.','You are not strong enough yet.'][kn++%4]},900)}
function unseal(v,_i,_j,b){
  if(prefs.vault||derive().xp<DOOR_XP)return;b.disabled=true;save('prefs',{...prefs,vault:Date.now()});unlockV();if(!prefs.mute&&ac)try{heard++;vault.snd()}catch{}buzz([200,80,200,80,500]);const d=$('dsc');d.classList.add('shk','rum');
  setTimeout(()=>{if(!$('dsc'))return render();d.classList.remove('shk','rum');d.innerHTML=ART.doorScene(5,true);sparks(d,22)},1500);setTimeout(()=>{render();if($('dsc')){open(bar('Behind the door')+vault.page(true))}},3300);
}
/* season gear stays yours for good. Tower gear comes at set floors */
const advPct=id=>{const[k,n]=id.split('-'),d=derive();if(ADV.isT(id))return Math.min(1,d.tw.f/ADV.TWR[k]);const g={cape:10,aura:20,hat:30}[k];return Math.min(1,Math.max(0,...Object.entries(d.sz).filter(([s])=>s%ADV.S.length===n-ADV.BASE-1).map(x=>x[1]))/(g*ADV.STEP))},advGot=id=>advPct(id)>=1;
const ownsKit=id=>id.startsWith('skin')&&id.slice(5)>ADV.BASE?!!prefs.ofs?.l.includes(+id.slice(5)):id==='pet-1'||ADV.ids.includes(id)&&advGot(id)||secret(id)||(id.startsWith('relic')?Object.keys(derive().items).some(k=>/^r\d/.test(k)&&k.slice(1)%4===id.slice(6)-1):id.startsWith('hat')?Object.keys(derive().items).some(k=>/^j\d/.test(k)&&+k.split('-')[1]===id.slice(4)-1):id.startsWith('pet')&&FU[id.slice(4)]?true:id.startsWith('aura')&&ownsKit(id.replace('aura','skin'))||Object.values(CH).some(c=>c.i===id||c.p===id)||Object.values(EV).some(e=>e.i===id));
const worn=k=>{const v=prefs[k];return k==='pet'?(v===9?0:v&&ownsKit('pet-'+v)?v:1):v&&ownsKit(k+'-'+v)?v:0};
const kitName=id=>{const[k,n]=id.split('-');return(k==='pet'&&shiny(n)?'Shiny '+KITS[k][n-1][0].toLowerCase():KITS[k][n-1][0])};
/* pets grow with every workout finished after you got them, whether they are out or not. Nothing makes them shrink */
const GROW=[3,12,30],STAGE=['Egg','Baby','Grown','Elder'];
const petFrom=n=>n===1?prefs.egg||Infinity:FU[n]?FU[n].t:secret('pet-'+n)?prefs.vault:Math.min(...Object.values(CH).filter(c=>c.i==='pet-'+n||c.p==='pet-'+n).concat(Object.values(EV).filter(e=>e.i==='pet-'+n)).map(c=>c.t));   // the first egg counts, so another one never sets it back
const petN=n=>{const t=petFrom(n);return hist().filter(w=>w.end>t).length},petStage=c=>GROW.filter(g=>c>=g).length;
const petPic=n=>{const c=petN(n);return petArt(n,petStage(c),c/GROW[0])};
const petLine=n=>{const c=petN(n),s=petStage(c),l=GROW[s]-c;return s>2?'Fully grown':`${l} more workout${l===1?'':'s'} ${['to hatch','to grow up','to become an elder'][s]}`};
const framed=i=>{const f=worn('frame'),e=emblem(i);return f?e.replace('viewBox="0 0 120 120"','viewBox="-20 -20 160 160" class="fr"').replace('aria-hidden="true">','aria-hidden="true">'+ART.frame(f-1)):e};
/* an outfit, cape or hat by itself, with nobody in it. Hats sit where a head would be, so each is moved to the middle: x, y, width, height */
const HATBOX={1:[63,-9,74,43],2:[59,-1,82,23],3:[66,-26,68,56],4:[56,-1,88,57],5:[64,-2,72,80],6:[66,-12,90,49],21:[70,-12,60,48],22:[66,-18,68,52],23:[67,11,66,29],24:[43,-14,113,51],25:[58,-8,84,44],26:[73,-20,56,54],27:[70,-4,60,38]};
const sway=()=>!still_()&&!prefs.lite;
function gearItem(k,n,t,mv){
  const sh=(c,l)=>l>0?mix(c,255,l):mix(c,0,-l),P=(p,f)=>`<polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="2.500" stroke-linejoin="round"/>`,flip=p=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(200-x)+','+y}).join(' '),both=(p,c,a,b)=>P(p,sh(c,a))+P(flip(p),sh(c,b));
  let box,s;
  if(k==='hat'){box=HATBOX[n]||[50,-20,100,80];s=ART2.HAT[n-1][2]}
  else if(k==='cape'){const[,c,g]=ART.CAPE[n-1];box=[20,58,160,162];s=(mv&&sway()?ART.capeW:ART.cape)(n-1)+both('100,66 70,70 60,88 82,92 100,84',c,.22,-.08)+`<circle cx="100" cy="80" r="9" fill="${g}" stroke="#0b0e10" stroke-width="2.500"/><circle cx="97" cy="77" r="2.500" fill="#fff" opacity=".8"/>`}
  else{const c=ART.SKIN[n-1][1],le='#6f4d35';box=[34,18,132,186];
    s=both('77,140 100,140 97,202 74,202',c,-.1,-.3)+both('73,190 98,190 97,202 73,202',c,-.3,-.45)   // trousers
      +both('66,78 48,92 34,142 54,148 72,108',c,.12,-.12)+both('37,132 58,138 54,150 33,144',le,.1,-.15)   // sleeves
      +both('66,78 100,72 100,142 76,142 70,110',c,.05,-.15)+both('75,132 100,132 100,145 75,145',le,.1,-.1)+P('91,129 109,129 109,148 91,148','#d9b45a')
      +both('100,20 80,30 72,56 64,80 82,92 100,98',c,.18,-.08)+P('100,36 86,45 84,62 91,76 100,82 109,76 116,62 114,45','#12181b')}   // hood, empty
  const z=Math.min(150/box[2],176/box[3]);
  return`<svg viewBox="0 0 200 236" class="gi" aria-hidden="true">${ART.aura(t,200,236)}<g transform="translate(100 118) scale(${z.toFixed(2)}) translate(${-(box[0]+box[2]/2)} ${-(box[1]+box[3]/2)})">${s}</g></svg>`;
}
const kitPic=id=>{const[k,n]=id.split('-');return k==='pet'?petPic(+n):k==='relic'?ART2.relic(n-1):k==='aura'?ART.auraI(n-1):k==='frame'?`<svg viewBox="-24 -24 168 168" aria-hidden="true">${ART.frame(n-1)}</svg>`:gearItem(k,+n,tierOf(id))};
/* a chest for every week in which all weekly quests were finished */
const chests=()=>{const it=derive().items;return[...new Set(Object.keys(it).filter(k=>/^q\d+-0$/.test(k)).map(k=>+k.slice(1,-2)))].filter(n=>!CH[n]&&[1,2,3].every(i=>it['q'+n+'-'+i])).sort((a,b)=>a-b)};
function kitRow(id){const[k,n]=id.split('-'),on=worn(k)===+n,t=tierOf(id),s=k==='pet'?petStage(petN(+n)):1;return`<div class="kit tb t${t} up${starOf(id)}" style="--c:${ART.TCOL[t]}" data-kit="${id}">${kitPic(id)}<div>${chip(t)}<b>${kitName(id)}</b>${STAR(starOf(id))}${k==='pet'?`<span class="dim">${STAGE[s]}. ${petLine(+n)}.</span>`:''}${s?fxList(id,s)+(k==='pet'?`<span class="fxl">${moveOf(+n)[0]}: every 4th set</span>`:''):'<span class="dim">Its bonuses start when it hatches.</span>'}${SLOT[k]?`<button data-a="kit" data-v="${id}" aria-pressed="${on}">${k==='pet'?(on?'With you':'Bring along'):on?'Wearing':'Wear'}</button>`:'<span class="dim">Your best one always counts.</span>'}</div></div>`}
let lo='mine';
/* the inventory: six places to put something, and everything you own for the one that is open. A tap puts it on or takes it off */
const SLOT={hat:'Hat',aura:'Aura',cape:'Cape',wpn:'Weapon',frame:'Frame',pet:'Pet'},SLOTW={hat:'Beat holiday bosses, finish a season or reach the top of the Tower.',aura:'Aura chests hold auras. You can also win them in seasons and the Tower.',cape:'Weekly chests, Gear chests, seasons and the Tower hold capes.',wpn:'Beat the monthly boss to win its weapon.',frame:'Weekly chests, Gear chests and the Tower hold frames.',pet:'Weekly chests and Egg chests hold eggs.'};
let slot='hat';
const onIn=k=>k==='wpn'&&mine_()?99:k==='wpn'?has(prefs.wpn)?+prefs.wpn:0:worn(k),bagOf=k=>(k==='wpn'?[...(prefs.fw?['wpn-99']:[]),...LOOT.map((_,i)=>has(i+1)?k+'-'+(i+1):0).filter(Boolean)]:KITS[k].map((x,i)=>x&&k+'-'+(i+1)).filter(x=>x&&ownsKit(x)).sort((x,y)=>tierOf(y)-tierOf(x)||starOf(y)-starOf(x)));
const bagFx=id=>{const k=id.split('-')[0];if(id==='wpn-99')return Object.entries(fwFx());if(k==='wpn')return Object.entries(wfx(id.slice(4)-1));const s=k==='pet'?petStage(petN(+id.slice(4))):1;return s?fxOf(id,s):[]};
const bagT=id=>/^wpn/.test(id)?4:tierOf(id),boxK=id=>id.split('-')[0],canStar=id=>REWARDS.includes(id),cntB=id=>{if(!canStar(id))return'';const n=spare(id),f=fuseAt(id)>=0;return n>1?`<i class="cnt ${f?'ok':''}">${f?'Fuse':'×'+n}</i>`:''};
/* how strong something is: each bonus measured against the best one of its kind */
const might=id=>bagFx(id).reduce((t,[x,v])=>t+v/(FXT[x]?.[7]||20),0);
function setOn(o){o={...o};if('wpn'in o&&prefs.fw){const m=o.wpn===99;o.fw={...prefs.fw,on:m?1:null};if(m)o.wpn=null}save('prefs',{...prefs,...o});render()}
function eq(id){const[k,n]=id.split('-');if(!SLOT[k]||!ownsG(id))return;slot=k;setOn({[k]:onIn(k)===+n?(k==='pet'?9:null):+n})}
const wearing=()=>Object.fromEntries(Object.keys(SLOT).map(k=>[k,k==='wpn'&&mine_()?99:prefs[k]??null]));
function eqbest(){
  const was=wearing(),o={};for(const k in SLOT){const now=onIn(k)?k+'-'+onIn(k):null,b=bagOf(k).reduce((x,y)=>might(y)>(x?might(x):0)+1e-9?y:x,now);if(b&&b!==now)o[k]=+b.split('-')[1]}
  const n=Object.keys(o).length;if(!n)return toast('You already have your strongest gear on');setOn(o);toast('Strongest gear on',()=>setOn(was));
}
function eqnone(){const was=wearing();if(!Object.keys(SLOT).some(onIn))return toast('Nothing is on');setOn({...Object.fromEntries(Object.keys(SLOT).map(k=>[k,null])),pet:9});toast('Everything is off',()=>setOn(was))}
function vBag(){
  const id=onIn(slot)?slot+'-'+onIn(slot):null,l=bagOf(slot),fx=fxAll(),all=Object.keys(SLOT).reduce((n,k)=>n+bagOf(k).length,0),pet=slot==='pet';
  const sl=k=>{const n=onIn(k),x=k+'-'+n;return`<button class="slt ${slot===k?'at':''} ${n?'':'mt'}" data-a="slot" data-v="${k}" aria-pressed="${slot===k}" aria-label="${SLOT[k]}: ${n?esc(nameOf(x)):'empty'}" style="--c:${n?ART.TCOL[bagT(x)]:'var(--line)'}"><span class="slp">${n?k==='cape'?gearItem(k,n,tierOf(x),1):picOf(x):''}</span><span>${SLOT[k]}</span></button>`},ks=Object.keys(SLOT);
  return`<section><div class="row hd2"><h2 class="sp">Inventory</h2><span class="dim">${dsN(all,'item')}</span></div><div class="card inv">${worn('aura')?ART.auraR(worn('aura')-1):''}<div class="invg"><div>${ks.slice(0,3).map(sl).join('')}</div><button class="invf" data-a="fighter" aria-label="Your picture">${fighter(rankOf(derive().rx))}${worn('pet')?`<span class="invp">${petPic(worn('pet'))}</span>`:''}</button><div>${ks.slice(3).map(sl).join('')}</div></div><p class="invx">${fx?[...'bafqpl'].filter(x=>fx[x]).map(x=>`<span>${FXSH[x](fx[x])}</span>`).join(''):'<span>No bonuses on yet</span>'}</p>
  <div class="row"><button class="sp" data-a="eqbest">Equip strongest</button><button class="sp" data-a="eqnone">Take all off</button></div>${setRow()}</div></section>
  <section id="bag"><div class="row hd2"><h2 class="sp">${{hat:'Hats',aura:'Auras',cape:'Capes',wpn:'Weapons',frame:'Picture frames',pet:'Pets'}[slot]}</h2><span class="dim">${l.length?'Tap to put on or take off':''}</span></div><p class="dim jobn">${JOBN[slot]}.</p>
  ${id?`<div class="card bagi"><div class="row"><span class="sp"><b>${esc(nameOf(id))}</b> ${STAR(starOf(id))} ${slot==='aura'?`<span class="tier">${KITS.aura[onIn(slot)-1][4]}</span>`:''}<span class="dim">${pet?`${STAGE[petStage(petN(onIn('pet')))]}. ${petLine(onIn('pet'))}.`:bagFx(id).map(([x,v])=>FXN[x](v)).join(', ')}</span></span>${canStar(id)&&spare(id)>1&&!cn(id)[3]?`<button class="${fuseAt(id)>=0?'go':''}" data-a="merge" data-v="${id}">Fuse</button>`:''}${pet?'<button data-a="pet">About</button>':id==='wpn-99'?'<button data-a="fwork">Open</button>':''}</div></div>`:''}
  ${l.length?`<div class="idx three">${l.map(x=>{const on=x===id;return`<button class="ix tb t${bagT(x)} ${on?'won':''}" style="--c:${ART.TCOL[bagT(x)]}" data-a="eq" data-v="${x}" data-kit="${x}" aria-pressed="${on}">${picOf(x)}${cntB(x)}<b>${esc(nameOf(x))}</b>${STAR(starOf(x))}<span class="pct">${on?'On':x==='wpn-99'?'Yours':slot==='wpn'?'Boss':TIER[tierOf(x)]}</span></button>`}).join('')}</div>`:`<div class="card"><p>Nothing here yet. ${SLOTW[slot]}</p>${/aura|cape|frame|pet/.test(slot)?'<button class="go" data-a="shop">Open the chest shop</button>':''}</div>`}${slot==='wpn'&&!prefs.fw?`<div class="card fwc" style="margin-top:10px"><div>${REALM.wpic(0,1,5)}</div><div><h3>Make your own weapon</h3><p class="dim">Pick the shape, colour and name. It gets stronger every time you train.</p><button class="go" data-a="fwork">Start</button></div></div>`:''}</section>`;
}
function vKit(){
  const l=chests(),n=weekNo(Date.now()),it=derive().items,q=[0,1,2,3].filter(i=>it['q'+n+'-'+i]).length;
  const row=(x,t,s,go)=>`<button class="tdr" data-a="${x}"><span class="sp"><b>${t}</b><span class="${go?'acc':'dim'}">${s}</span></span><i class="chev"></i></button>`;
  return vBag()+`<section class="card tdl">${row(l.length?'chest':'chestq','Weekly chest',l.length?`${l.length===1?'A chest is':l.length+' chests are'} ready to open`:CH[n]?'Opened this week':`${q} of 4 weekly quests done`,l.length)}${row('shop','Chest shop',boxCan()?`You have enough for ${/^[aeiou]/i.test(boxCan())?'an':'a'} ${boxCan()}`:'Spend your shards on auras, gear and eggs',boxCan())}${row('stack','Fuse',mergeN()?`${dsN(mergeN(),'item')} ready to fuse`:'Three the same make a stronger one',mergeN())}${row('titles','Titles',ttNow()?`Wearing ${ttNow()}`:`${ttAll().filter(x=>x.p>=1).length} of ${TITLES.length} rare titles found`)}</section>`;
}
function chestq(){
  const n=weekNo(Date.now()),it=derive().items,q=[0,1,2,3].filter(i=>it['q'+n+'-'+i]).length;
  open(bar('Weekly chest')+`<div class="card ch" style="margin-top:14px">${ART.chest()}<div>${CH[n]?'<h3>Opened this week</h3><p class="dim">Next chance starts Sunday.</p>':`<h3>${q} of 4 weekly quests</h3><p class="dim">Finish all four for a chest. Every chest holds an egg and a cape or frame.</p><span class="bar" style="margin-top:8px"><i style="width:${q*25}%"></i></span>`}</div></div>`);
}
/* the index: everything there is, by rarity. Secret ones stay hidden until you find them */
function vIndex(pet){
  const all=REWARDS.concat('pet-1',FUS.filter(n=>FU[n]).map(n=>'pet-'+n),HOLI.map((h,i)=>'hat-'+(i+1)),ADV.ids,vault?vault.ids:[]).filter(x=>x.startsWith('pet')===pet),o=pet?odds('pet'):[],mine=all.filter(ownsKit).length,luck=fxNow()?.l;
  return`<section><h2>${pet?'Pet':'Gear'} index</h2><p>${mine} of ${all.length} found.</p><details class="fold in"><summary>How the chances work</summary><p class="dim" style="padding-bottom:10px">The percentages are your chances in your next chest, for each rarity and each one in it. You can get the same one again. Three the same fuse into a stronger one with a star.${pet?' One egg in twenty is shiny: different colours and 25% stronger.':' Auras come from Aura chests, capes and frames from weekly chests and Gear chests. Holiday hats come from holiday bosses, and season and Tower gear is earned, so those show how far along you are.'}${luck?` Your ${luck}% luck is included: it makes epic and rarer more likely.`:''}</p></details></section>${TIER.map((n,t)=>{const l=all.filter(x=>tierOf(x)===t),h=l.filter(ownsKit).length;return l.length?`<section class="tsec" style="--c:${ART.TCOL[t]}"><div class="thd"><h3>${n}</h3><span class="dim">${h} of ${l.length} found</span><b>${o[t]?pc1(o[t]):h===l.length?'Complete':''}</b></div><div class="idx">${l.map(x=>{const got=ownsKit(x),hid=t===6&&!got;return`<button class="ix tb t${t} ${got?'':'no'}" data-a="item" data-v="${x}">${pet?petArt(x.slice(4),got?petStage(petN(+x.slice(4))):2):kitPic(x)}<b>${hid?'? ? ?':kitName(x)}</b>${got?STAR(starOf(x))+cntB(x):''}<span class="pct">${got&&tierOf(x)>6?startOf(x):nowOf(x)}</span></button>`}).join('')}</div></section>`:''}).join('')}${pet?'':trophies()}`;
}
/* relics and the outfits from before there were auras */
const trophies=()=>{const l=[1,2,3,4].map(n=>'relic-'+n).concat(ART.SKIN.map((x,i)=>x&&'skin-'+(i+1)).filter(x=>x&&ownsKit(x)));return`<section class="tsec"><div class="thd"><h3>Trophy shelf</h3></div><p class="dim" style="margin-bottom:10px">You don't wear these. Your best ${l.length>4?'relic and best outfit always give their bonuses':'relic always gives its bonus'}.</p><div class="idx">${l.map(x=>{const got=ownsKit(x);return`<button class="ix tb t${tierOf(x)} ${got?'':'no'}" style="--c:${ART.TCOL[tierOf(x)]}" data-a="item" data-v="${x}">${kitPic(x)}<b>${kitName(x)}</b><span class="pct">${got?'Yours':'Raid boss'}</span></button>`}).join('')}</div></section>`};
function item(id){
  const[k,n]=id.split('-'),got=ownsKit(id),t=tierOf(id),pet=k==='pet',hid=t===6&&!got,s=pet&&got?petStage(petN(+n)):1,bx=boxOf(id),left=pool(bx).filter(x=>tierOf(x)===t).length,tro=!SLOT[k],ch=tro?0:odds(bx)[t]/left,rw=REWARDS.includes(id);
  open(bar(hid?'? ? ?':kitName(id))+`<div class="win ${got?'':'no'}" style="--c:${ART.TCOL[t]}"><div class="stage itm">${pet?petArt(n,got?s:2,got?petN(+n)/GROW[0]:0):kitPic(id)}</div><p style="margin-block:10px">${chip(t)}${k==='aura'&&!hid?` <span class="tier">${KITS.aura[n-1][4]}</span>`:''}</p></div>
  ${hid?'<p style="text-align:center">Nobody can tell you what this is. You have to find it.</p>':`<h3 style="margin-bottom:8px">Bonus${pet&&!(got&&s)?' once hatched':''}</h3><div class="fxs">${fxOf(id,Math.max(1,s)).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join('')}</div>${pet?`<p style="margin-top:14px"><b>${moveOf(+n)[0]}</b></p><p class="dim">Its special move, every 4th set you tick. It hits with ${petA(+n,Math.max(1,s))*ZX}% of that set's damage, and ${petA(+n,Math.max(1,s))}% on the others.</p><div class="sts">${STAGE.map((l,i)=>`<div class="${got&&i<=s?'':'no'}">${petArt(n,i)}<span class="dim">${l}</span></div>`).join('')}</div>`:''}`}
  <p class="dim" style="margin-block:14px">${got?(pet?`${STAGE[s]}. ${petLine(+n)}.`:tro?'On your trophy shelf. Your best one always counts.':'In your collection.')+(rw?` About ${pc1(ch)} chance of another in your next ${BOX[bx].n}.`:''):tro?`Beat the raid boss ${ART2.RAID[n-1][0]} to win it.`:t===8?'Made by fusing two elder pets. It never comes in a chest.':t===9?`Beat ${HOLI[n-1][1]} to win it. It comes every year: ${HOLI[n-1][0]}.`:t>9?ADV.isT(id)?`Reach floor ${ADV.TWR[k]} of the Tower to win it.`:`Reach level ${{cape:10,aura:20,hat:30}[k]} in a ${ADV.S[n-ADV.BASE-1][0]} season. Every season comes round again.`:`Not found yet. About ${pc1(ch)} chance in your next ${BOX[bx].n}.`}</p>${got&&rw?starBox(id):''}${!got&&rw?'<button class="go w" data-a="shop">Open the chest shop</button>':''}${got&&!tro?`<button class="go w" data-a="kit" data-v="${id}">${worn(k)===+n?pet?'Leave it home':'Take it off':pet?'Bring it along':'Wear it'}</button>`:''}`);
}
function chest(){
  const l=chests();if(!l.length)return toast('No chest yet. Finish all 4 weekly quests.');const o=odds('pet');
  open(bar('Weekly chest')+`<div class="win"><div class="chw">${ART.chest()}</div><p style="margin-block:10px 14px">You finished every weekly quest.</p><button class="go w" data-a="chestgo" data-v="${l[0]}">Open</button>${pool('pet').length?`<p class="dim" style="margin-block:16px 8px">Your egg chances</p><div class="odds">${o.map((x,t)=>x?`<span style="--c:${ART.TCOL[t]}">${TIER[t]}<b>${pc1(x)}</b></span>`:'').join('')}</div>`:''}</div>`);
}
function chestGo(v,_i,_j,b){
  if(CH[v]||!chests().includes(+v))return;b.disabled=true;const sh_=20+5*Math.floor(Math.random()*5);const p=roll('pet'),g=roll('gear'),had=[p,g].filter(ownsKit),x=dlg.querySelector('.chw'),t=Math.max(p?tierOf(p):0,g?tierOf(g):0);
  save('k/'+v,{i:g||'xp',t:Date.now(),s:sh_,...(p?{p,...(rollY()?{y:1}:{})}:{})});x.classList.add('shk');snd('drum');dlg.querySelector('.odds')?.previousElementSibling.remove();dlg.querySelector('.odds')?.remove();
  setTimeout(()=>{if(!x.isConnected)return render();if(p&&shiny(p.slice(4))){toast('A shiny egg!')}snd(t>2||p&&shiny(p.slice(4))?'fan':'chest');x.classList.remove('shk');x.innerHTML=ART.chest(1);buzz(t>2?[60,60,60,60,300]:[40,60,90]);sparks(x,18+t*5);
    const more=chests().length,card=(id,pic,txt)=>`<div class="kit tb t${tierOf(id)} prz" style="--c:${ART.TCOL[tierOf(id)]}"><div class="prize">${pic}</div><div>${chip(tierOf(id))}<b>${txt}</b>${had.includes(id)?againTxt(id):fxList(id)}</div></div>`;
    x.parentNode.querySelector('p').outerHTML=`<div class="kits two">${p?card(p,petArt(p.slice(4),0),kitName(p)+' egg'):''}${g?card(g,kitPic(g),kitName(g)):`<div class="kit"><div><b>+${CHEST_XP} XP</b><span class="dim">You already have every cape and frame.</span></div></div>`}</div><p style="margin-top:12px"><b class="acc">+${sh_} shards</b> to spend</p>${p&&!had.includes(p)?`<p class="dim" style="margin-block:6px 14px">The egg hatches after ${GROW[0]} workouts, even while it stays home.</p>`:'<p style="height:14px"></p>'}`;
    b.outerHTML=[p,g].filter(x=>had.includes(x)&&fuseAt(x)>=0).map(x=>`<button class="go w" data-a="merge" data-v="${x}" style="margin-bottom:8px">Fuse the ${esc(kitName(x).toLowerCase())}</button>`).join('')+(g&&worn(boxK(g))!==+g.split('-')[1]?`<button class="go w" data-a="kit" data-v="${g}" style="margin-bottom:8px">Wear the ${esc(kitName(g).toLowerCase())}</button>`:'')+(more?'<button class="w" style="margin-bottom:8px" data-a="chest">Open the next one</button>':'')+'<button class="w" data-a="close">Close</button>';render()},950);
}
function kit(id){
  const[k,n]=id.split('-');if(!SLOT[k]||!ownsKit(id))return;const on=worn(k)===+n;save('prefs',{...prefs,[k]:on?(k==='pet'?9:null):+n});
  if(dlg.open)dlg.close();render();toast(on?(k==='pet'?kitName(id)+' stays home. It still grows.':'Taken off'):k==='pet'?kitName(id)+' is with you':kitName(id)+' on');
}
function petCard(){
  const n=worn('pet');if(!n)return;const c=petN(n),s=petStage(c),a=s?GROW[s-1]:0;
  open(bar(kitName('pet-'+n))+`<div class="stage">${petPic(n)}</div><p style="text-align:center;margin-block:8px"><b class="big acc" style="font-size:28px">${STAGE[s]}</b></p>${s>2?'':`<span class="bar"><i style="width:${pct(c-a,GROW[s]-a)}%"></i></span>`}<p style="text-align:center;margin-block:8px">${chip(tierOf('pet-'+n))}</p><p style="text-align:center;margin-block:8px 12px">${petLine(n)}.</p><div class="fxs" style="margin-bottom:14px">${s?fxOf('pet-'+n,s).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join(''):'<span>Bonuses start when it hatches</span>'}</div><p class="dim">It grows each time you finish a workout. Rest days never hurt it. Every weekly chest holds an egg.</p><button class="w" style="margin-top:14px" data-a="pets">See the pet index</button>`);
}
function themeCol(i){                                        // lighten until it reads well on the dark background
  const c=BOSS[i][1],lum=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,k)=>a+v*[.2126,.7152,.0722][k],0);
  let k=0,h=c;while(lum(h)<.32&&k<.9)h=mix(c,255,k+=.05);return h;
}
const accent=()=>prefs.glow&&vault?vault.accent:has(prefs.theme)?themeCol(prefs.theme-1):RANKS[rankOf(derive().rx)].accent;
function weapon(i){
  const c=BOSS[i][1],sh=l=>l>0?mix(c,255,l):mix(c,0,-l),P=(p,f)=>`<g><polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/>${SHINE.over(p,'m')}</g>`,two=(p,a,b)=>P(p,sh(a))+P(p.split(' ').map(q=>{const[x,y]=q.split(',');return(280-x)+','+y}).join(' '),sh(b));
  const tw=ART.twink(108,8,8,'#fff',.4)+ART.twink(174,18,6,sh(.6),1.1)+ART.twink(170,74,7,'#fff',1.8);
  const star=(R,q)=>[...Array(16)].map((_,k)=>{const a=k*Math.PI/8,d=k%2?q:R;return(140+d*Math.sin(a)).toFixed(1)+','+(42-d*Math.cos(a)).toFixed(1)}).join(' ');
  return`<g class="au"><circle cx="140" cy="42" r="42" fill="${c}" opacity=".2"/>${tw}</g>`+P('136,50 144,50 144,214 136,214','#4b3a30')+P('134,196 146,196 146,216 134,216',sh(-.2))+[
    ()=>two('137,30 122,16 109,27 105,48 114,68 137,57',.35,-.15)+two('116,30 109,40 110,56 116,62',.65,.2)+P('133,30 140,8 147,30 147,60 133,60',sh(.1)),
    ()=>P(star(34,20),sh(-.15))+P(star(19,15),sh(.35))+P('140,32 148,42 140,52 132,42',sh(.75)),
    ()=>two('130,64 110,50 106,24 126,36',.15,-.3)+P('140,4 140,68 130,64 125,30',sh(.5))+P('140,4 140,68 150,64 155,30',sh(-.05))][i%3]()+(scarred(i)?REALM.crack:'');
}
const gearPic=i=>`<svg viewBox="90 -8 100 100" aria-hidden="true"><g class="au orbit" style="transform-origin:140px 42px">${[...Array(12)].map((_,k)=>`<path transform="rotate(${k*30} 140 42)" d="M140 42L133 -8L147 -8Z" fill="${BOSS[i][1]}" opacity="${k%2?.16:.32}"/>`).join('')}</g>${weapon(i)}</svg>`;
const mName=(i,l='long')=>new Date(2026,i,1).toLocaleDateString('en-US',{month:l});
const lootRow=i=>{const got=has(i+1),w=prefs.wpn===i+1,t=prefs.theme===i+1,now=new Date().getMonth()===i;return`<div class="loot ${got?'':'off no'}" style="--c:${mix(BOSS[i][1],255,.35)}" data-loot="${i}">${gearPic(i)}<div><span class="tier">Boss</span><b>${nameOf('wpn-'+(i+1))}</b><span class="dim"><i style="background:${got?themeCol(i):'#000'}"></i>${LOOT[i][1]} colours</span>${Object.entries(wfx(i)).map(([x,v])=>`<span class="fx">${FXN[x](v)}</span>`).join('')}${got?`<span class="row"><button data-a="wield" data-v="${i+1}" aria-pressed="${w}">${w?'Equipped':'Equip'}</button><button data-a="theme" data-v="${i+1}" aria-pressed="${t}">${t?'Colours on':'Use colours'}</button></span>`:`<span class="dim">${now?'Beat':'Dropped by'} ${BOSS[i][0]}${now?' this month':' in '+mName(i)}. 100% drop.</span>`}</div></div>`};
const CAMPS=ART.CAMP.flatMap((l,k)=>l.map((n,i)=>({k,i,n,p:k+(i+1)/4,xp:Math.round((RANKS[k].xp+(RANKS[k+1].xp-RANKS[k].xp)*(i+1)/4)/10)*10})));
/* levels. Each rank is 60 levels, spread evenly over its XP: it starts with a plain frame and no stars.
   Every level adds a piece to the border and every 10 a star. After five stars and one more full border, the next rank starts from scratch in its own colour. The last border is finished at level 600 (MAX_XP) */
const lvIn=i=>i*60,lvRank=l=>Math.min(9,Math.floor(l/60)),lvTop=600;
const lvXp=l=>{const i=lvRank(l),z=RANKS[i].xp,e=RANKS[i+1]?.xp??MAX_XP;return Math.ceil(z+(l-lvIn(i))/60*(e-z)-1e-6)};
const lvAt=x=>{const i=rankOf(x),z=RANKS[i].xp,e=RANKS[i+1]?.xp??MAX_XP;let l=lvIn(i)+Math.floor((x-z)/(e-z)*60);while(lvXp(l+1)<=x)l++;while(l&&lvXp(l)>x)l--;return l};
const starsOf=l=>Math.min(5,Math.floor((l-lvIn(lvRank(l)))/10)),partOf=l=>l<lvTop?l%10:9,pieceNo=l=>Math.min(l,lvTop-1),lvT=l=>fmt(l),lvN=l=>RANKS[lvRank(l)].n,rankN=x=>lvN(lvAt(x)),nextStar=l=>l<lvTop-10?(Math.floor(l/10)+1)*10:0,starN=l=>l%60?'your next star':RANKS[l/60].n;
const campNew=(a,b)=>CAMPS.filter(c=>c.xp>a&&c.xp<=b).at(-1);
/* where an XP total stands on the map: the land, plus how far through it */
const posOf=xp=>{const k=rankOf(xp),x=RANKS[k+1];return x?k+Math.min(.97,(xp-RANKS[k].xp)/(x.xp-RANKS[k].xp)):k+.42};
/* workouts to go, from what your last ten earned on average */
function away(need){const d=derive(),l=hist().slice(0,10).map(w=>d.xpOf[w.id]||0),a=l.reduce((x,y)=>x+y,0)/(l.length||1);if(!a)return'';const n=Math.ceil(need/a);return n>200?'':`about ${n} workout${n===1?'':'s'} at your recent pace`}
function vMapJ(){
  const d_=derive(),dx=d_.xp,xp=d_.rx,me=rankOf(xp),nx=RANKS[me+1],L=ART.LAND,pos=posOf(xp),nc=CAMPS.find(c=>c.xp>xp),toRank=nx&&(!nc||nc.k>me),b=bossNow(),aw=nx?away((toRank?nx:nc).xp-xp):'';
  let bp=pos+.36;if(bp%1>.86)bp=Math.ceil(bp)+.06;
  return`<section><h2>${L[me][0]}</h2><p>${L[me][2]}</p><div class="nums mapn"><p><b>${me+1}<span> of ${L.length}</span></b>Lands reached</p><p><b>${CAMPS.filter(c=>c.xp<=xp).length}<span> of ${CAMPS.length}</span></b>Camps lit</p></div><p class="dim" style="margin-bottom:12px">${nx?`Next stop: ${toRank?L[me+1][0]:nc.n}, ${fmt((toRank?nx:nc).xp-xp)} XP away${aw?`, ${aw}`:''}. Tap any land to look around.`:prefs.vault?'You made it to the end of the road, and through the door.':dx<DOOR_XP?`Only the sealed door is left, ${fmt(DOOR_XP-dx)} XP away.`:'The sealed door is ready. Tap it.'}</p>
  <div class="jump"><button class="go" data-a="jump" data-v="me">Find me</button><div>${RANKS.map((r,k)=>`<button data-a="jump" data-v="${k}" class="${k===me?'now':k>me?'off':''}" aria-label="Go to ${L[k][0]}">${emblem(k)}</button>`).join('')}</div></div>
  <div class="wx mapw">${ART.map({gems:RANKS.map(r=>r.gem),xps:RANKS.map(r=>r.xp),me,pos,emblem,hero:fighter(me),pet:worn('pet')?petPic(worn('pet')):'',boss:b.dead||bp>9.8?null:{svg:golem(b.i,b.left/b.hp),name:b.name,p:bp},camps:CAMPS.map(c=>({p:c.p,on:c.xp<=xp})),door:{lit:lit(dx),open:!!prefs.vault},next:nx?['Next: '+(toRank?L[me+1][0]:nc.n),fmt((toRank?nx:nc).xp-xp)+' XP to go']:prefs.vault?null:['The sealed door',dx<DOOR_XP?fmt(DOOR_XP-dx)+' XP to go':'It is ready',61],fmt,snow:({winter:'#eef5f8',autumn:'#d0702c',spring:'#8fc777'})[season()]})}${ART2.fall(season(),18)}</div></section>`;
}
function hop(v){const s=$('map');if(!s)return;const q=s.getBoundingClientRect(),y=v==='me'?ART.spot(posOf(derive().rx))[1]-40:ART.spot(+v+.55)[1];scrollTo({top:scrollY+q.top+y/ART.MH*q.height-innerHeight/2,behavior:still_()?'auto':'smooth'})}
/* since you last looked at the map, your fighter walked this far */
function walk(){
  const g=$('me');if(!g)return;const xp=derive().rx,to=posOf(xp),from=Math.min(to,posOf(ls.get('mapat',RANKS[rankOf(xp)].xp)));ls.set('mapat',xp);
  if(to-from<.01||still_())return;
  const ms=Math.min(3200,900+(to-from)*2600),line=$('walked'),put=p=>{const[x,y]=ART.spot(p);g.setAttribute('transform',`translate(${x} ${y})`);line.setAttribute('points',ART.trail(0,p))};put(from);g.classList.add('go_');let t0=0,st=0;
  requestAnimationFrame(function f(t){if(!g.isConnected)return;t0||=t;const k=Math.min(1,(t-t0)/ms);put(from+(to-from)*(k<.5?2*k*k:1-2*(1-k)*(1-k)));if(t-t0>st*270&&k<.94){st++;snd('step',st)}if(k<1)requestAnimationFrame(f);else{g.classList.remove('go_');snd('camp')}});
}
function land(v){
  const k=+v,xp=derive().rx,me=rankOf(xp),r=RANKS[k],nx=RANKS[k+1],off=k>me,l=CAMPS.filter(c=>c.k===k),aw=off?away(r.xp-xp):'';
  open(bar(ART.LAND[k][0])+`<div style="margin-block:12px">${ART.scene(k,r.gem,off)}</div><p>${ART.LAND[k][2]}</p><div class="row" style="margin-block:14px;flex-wrap:nowrap">${emblem(k).replace('<svg ','<svg width="58" height="58" style="flex:none" ')}<div><b style="color:${r.accent}">${r.n}, from level ${lvT(lvIn(k))}</b><p class="dim">${off?`${fmt(r.xp-xp)} XP away${aw?', '+aw:''}`:k===me?'You are here':'Explored'}</p></div></div>
  ${off?'':`<span class="bar"><i style="width:${nx?pct(xp-r.xp,nx.xp-r.xp):100}%;background:${r.accent}"></i></span>`}
  ${l.length?`<ul class="camps"><li class="on"><i style="--c:${r.accent}"></i><span><b>Enter ${ART.LAND[k][0]}</b></span><span class="dim">${fmt(r.xp)} XP</span></li>${l.map(c=>`<li class="${c.xp<=xp?'on':''}"><i style="--c:${r.accent}"></i><span><b>${c.n}</b></span><span class="dim">${c.xp<=xp?'Lit':fmt(c.xp-xp)+' XP to go'}</span></li>`).join('')}</ul>`:'<p style="margin-block:12px">The last land. In its far corner stands a door nobody has opened.</p><button class="w" data-a="door">Go to the door</button>'}
  <div class="row" style="margin-top:14px"><button class="sp" data-a="land" data-v="${k-1}" ${k?'':'disabled'}>‹ Land before</button><button class="sp" data-a="land" data-v="${k+1}" ${nx?'':'disabled'}>Next land ›</button></div>`);
  if(off)dlg.querySelector('.camps li')?.classList.remove('on');
}
function vRanks(){
  const d=derive(),xp=d.rx,me=rankOf(xp);
  return preCard()+`<section><h2>All ranks</h2><p class="dim" style="margin-bottom:12px">You have ${fmt(xp)} XP${d.st?` since your last prestige, and ${fmt(d.xp)} in total`:''}. The numbers are the total XP you need for each rank. Every level adds a piece to your border, and every 10 levels a star. After five stars and a full border you move up a rank and start a new border.</p><ol class="rk">${RANKS.map((x,k)=>`<li class="${k===me?'now':k>me?'off':''}" ${k===me?'aria-current="true"':''}>${emblem(k)}<div><span class="dim">Level ${lvT(lvIn(k))}${k<9?' to '+fmt(lvIn(k+1)-1):' and up'}</span><b style="color:${x.accent}">${k===me?rankN(xp):x.n}</b></div><div class="need"><b>${fmt(x.xp)}</b>XP<span class="dim">${k===me?'You are here':k<me?'Reached':fmt(x.xp-xp)+' to go'}</span></div>${k===me+1?`<span class="bar"><i style="width:${pct(xp-RANKS[me].xp,x.xp-RANKS[me].xp)}%"></i></span>`:''}</li>`).join('')}</ol></section>`;
}
/* collector cards: l:exercise, b:boss number, p:pet number */
const cardLifts=()=>names().filter(n=>!info(n).s&&!info(n).c&&top(n)?.w).map(n=>[n,project(n)?.cur||0]).sort((x,y)=>y[1]-x[1]).slice(0,12).map(x=>x[0]);
function cardOf(id){
  const k=id[0],v=id.slice(2);
  if(k==='l'){const b=top(v),s=std(v),P=s&&project(v),me=P?kg(P.cur-P.bw,prefs.unit):0,t=s?s.findLastIndex(q=>me>=q):-1;return{n:v,s:`${fmt(b.w)} ${prefs.unit} × ${b.r}`,t:t<0?'Personal best':TIERS[t][0],c:ART.TCOL[Math.max(0,t)],art:SHINE.bar(kg(b.w,prefs.unit)+(info(v).w?20:0)),got:1}}
  if(k==='b'){const i=+v,got=derive().loot.has(i),b=bossNow(),n=Object.keys(derive().items).filter(q=>/^m\d/.test(q)&&q.slice(1)%12===i).length;return{n:BOSS[i][0],s:got?`Beaten ${n===1?'once':n+' times'}`:`Comes in ${mName(i)}`,t:'Boss',c:BOSS[i][1],art:golem(i,got?1:.99),got,p:b.i===i&&!got?Math.min(99,Math.floor(b.dmg/b.hp*100))+'%':'0%'}}
  const x='pet-'+v,got=ownsKit(x),t=tierOf(x),hid=t===6&&!got;return{n:hid?'? ? ?':kitName(x),s:got?STAGE[petStage(petN(+v))]:'Not found yet',t:TIER[t],c:ART.TCOL[t],art:got?petPic(+v):petArt(v,2),got,p:nowOf(x)};
}
const cardBtn=id=>{const x=cardOf(id);return`<button class="cc ${x.got?'':'no'}" style="--c:${x.c}" data-a="card" data-v="${esc(id)}"><span class="ca">${x.art}</span><b>${esc(x.n)}</b><span>${x.got?x.s:x.p}</span></button>`};
function vCards(){
  const l=cardLifts(),d=derive(),bs=[...Array(12)].map((_,i)=>i),ps=REWARDS.concat('pet-1',FUS.filter(n=>FU[n]).map(n=>'pet-'+n),vault?vault.ids:[]).filter(x=>x.startsWith('pet')).sort((a,b)=>ownsKit(b)-ownsKit(a)||tierOf(a)-tierOf(b)),n=ps.filter(ownsKit).length;
  return`<section><h2>Best lifts</h2>${l.length?`<div class="ccs">${l.map(n=>cardBtn('l:'+n)).join('')}</div>`:'<p>Finish a workout with weights and your first card appears here.</p>'}</section><section><div class="row hd2"><h2 class="sp">Bosses</h2><span class="dim">${d.loot.size} of 12</span></div><div class="ccs">${bs.sort((a,b)=>d.loot.has(b)-d.loot.has(a)||a-b).map(i=>cardBtn('b:'+i)).join('')}</div></section><section><div class="row hd2"><h2 class="sp">Pets</h2><span class="dim">${n} of ${ps.length}</span></div><div class="ccs">${ps.map(x=>cardBtn('p:'+x.slice(4))).join('')}</div></section>`;
}
async function drawCC(x){
  const c=document.createElement('canvas');c.width=900;c.height=1260;const g=c.getContext('2d'),{T,big,sm,ink}=pen(g),rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
  await Promise.all(['700 80px "Barlow Condensed"','600 30px Barlow'].map(f=>document.fonts.load(f)));
  const vb=x.art.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number),k=Math.min(700/vb[2],600/vb[3]),w=vb[2]*k,h=vb[3]*k,im=await svgImg(x.art,Math.round(w),Math.round(h));
  const fo=g.createLinearGradient(0,0,900,1260);[mix(x.c,255,.5),x.c,'#fff6d8',mix(x.c,0,.35),mix(x.c,255,.65),x.c].forEach((q,i)=>fo.addColorStop(i/5,q));g.fillStyle=fo;rr(0,0,900,1260,56);g.fill();g.fillStyle='#10161a';rr(26,26,848,1208,38);g.fill();
  g.save();rr(56,56,788,800,26);g.clip();const bg=g.createRadialGradient(450,440,30,450,456,600);bg.addColorStop(0,mix(x.c,0,.3));bg.addColorStop(1,mix(x.c,0,.84));g.fillStyle=bg;g.fillRect(56,56,788,800);g.globalAlpha=.1;g.fillStyle='#fff';for(let q=0;q<16;q++){const a=q/16*Math.PI*2;g.beginPath();g.moveTo(450,456);g.lineTo(450+Math.cos(a)*800,456+Math.sin(a)*800);g.lineTo(450+Math.cos(a+.17)*800,456+Math.sin(a+.17)*800);g.fill()}g.globalAlpha=1;g.drawImage(im,450-w/2,456-h/2,w,h);
  const sn=g.createLinearGradient(56,56,844,856);[[.28,0],[.4,.2],[.45,.04],[.52,.15],[.62,0]].forEach(([o,q])=>sn.addColorStop(o,`rgba(255,255,255,${q})`));g.fillStyle=sn;g.fillRect(56,56,788,800);g.restore();
  T(x.t.toUpperCase(),70,928,sm(32,600),x.c);let z=100;g.font=big(z);while(g.measureText(x.n).width>760&&z>54)g.font=big(z-=4);T(x.n,70,1030,big(z),ink,'left',760);T(x.s,70,1118,big(64),x.c,'left',760);T('MDS',830,1196,sm(26,600),'#a3afb5','right');
  return new Promise(ok=>c.toBlob(ok,'image/png'));
}
async function card(id){
  const x=cardOf(id);
  if(!x.got){if(id[0]==='p')return item('pet-'+id.slice(2));return open(bar(esc(x.n))+`<div class="cwr"><div class="ccd no" style="--c:${x.c}"><span class="ca">${x.art}</span><b>${esc(x.n)}</b><span>${x.p}</span></div></div><p style="text-align:center">Beat it in ${mName(+id.slice(2))} to win this card.</p>`)}
  const me=rcp={};open(bar('Card')+`<div class="cwr"><div class="ccd" id="ccd" style="--c:${x.c}"><i class="foil"></i><span class="ca">${x.art}</span><small>${x.t}</small><b>${esc(x.n)}</b><span>${x.s}</span><i class="glare"></i></div></div><p class="dim" style="text-align:center;margin-block:4px 12px">Drag the card to tilt it.</p><button class="go w" data-a="share" id="rcs" disabled>Share or save</button>${id[0]==='l'?`<button class="w" style="margin-top:8px" data-a="show" data-v="${esc(id.slice(2))}">See this lift</button>`:id[0]==='p'?`<button class="w" style="margin-top:8px" data-a="item" data-v="pet-${id.slice(2)}">See its bonuses</button>`:''}`);
  tilt($('ccd'));try{const b=await drawCC(x);if(rcp!==me||!dlg.open)return;me.file=new File([b],'card.png',{type:'image/png'});if(rurl)URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(b);$('rcs').disabled=false}catch{}
}
function tilt(e){
  const set=(x,y)=>{e.style.setProperty('--x',x.toFixed(3));e.style.setProperty('--y',y.toFixed(3))};let on=false;
  const mv=v=>{if(!on&&v.pointerType!=='mouse')return;const q=e.parentNode.getBoundingClientRect();set(Math.max(-1,Math.min(1,(v.clientX-q.left)/q.width*2-1)),Math.max(-1,Math.min(1,(v.clientY-q.top)/q.height*2-1)))};
  e.onpointerdown=v=>{on=true;e.classList.add('held');try{e.setPointerCapture(v.pointerId)}catch{}mv(v)};e.onpointermove=mv;e.onpointerup=e.onpointercancel=e.onpointerleave=()=>{on=false;e.classList.remove('held');set(0,0)};
}
function vLoot(){
  const d=derive(),cur=new Date().getMonth(),l=[...Array(12)].map((_,k)=>(cur+k)%12),mine=l.filter(i=>d.loot.has(i)),rest_=l.filter(i=>!d.loot.has(i));
  const coll=['pets','gear','boss'].includes(lo),sg=seg3('lo',[['mine','Inventory'],[coll?lo:'pets','Collection']],lo)+(coll?seg3('lo',[['pets','Pets'],['gear','Gear'],['boss','Bosses']],lo).replace('class="seg"','class="seg sub_"'):'');if(lo==='mine')return sg+vKit();if(lo!=='boss')return sg+vIndex(lo==='pets');
  return sg+`<section><h2>Boss loot</h2><p class="dim" style="margin-bottom:12px">Chests are luck. Boss loot is earned: beat the monthly boss and it always drops its weapon and colour theme. They all make you hit bosses 35% harder, so hold the one you like best.</p><p class="dim" style="margin-bottom:12px">Bosses come back each year, so you can catch one you miss. The bonus counts for workouts you finish while it's equipped. You can hold one at a time.</p>${mine.length?`<div class="grid">${mine.map(lootRow).join('')}</div>`:`<div class="card"><p>Nothing yet. Beat the ${BOSS[cur][0]} this month for your first drop.</p></div>`}</section>${rest_.length?`<section><h2>Still to win</h2><div class="grid">${rest_.map(lootRow).join('')}</div></section>`:''}`;
}
/* you: a hexagon picture. Your own photo, or your fighter's face when there is none. The border is your rank, and grows from the bottom every level, with a star for every 10 (o.l is the level to show, o.e leaves the middle empty).
   myPic is {u address, b bitmap}. The photo is kept in this phone's photo store under '!me' and never goes into a backup, the online copy or to friends */
let myPic=null;
function fighter(i,o={}){
  if(o.cls!=null)return figure(2,o);
  const me=rankOf(derive().rx),lv=o.l??(i===me?lvAt(derive().rx):i<me?lvIn(i+1)-1:lvIn(i)),T=partOf(lv),R=RANKS[i],st=derive().st,am=st&&ARM[prefs.arm-1]&&prefs.arm<=st?ARM[prefs.arm-1]:null,g=am?am[1]:R.gem,ac=am?am[2]:R.accent,X=100,Y=118,K='#0b0e10',sh=(c,l)=>l>0?mix(c,255,l):mix(c,0,-l),f=worn('frame');
  let s='<svg viewBox="0 0 200 236" class="hero-f ava" overflow="visible" aria-hidden="true">';
  /* the colours of a rank's border. The two darkest ranks are made stronger, so that you can see them mix */
  const tone=k=>am?[g,ac]:k===8?['#5b4a96','#a98cff']:k===9?['#8a7a70','#ff7440']:[RANKS[k].gem,RANKS[k].accent];
  const mid=x=>`<g transform="translate(${X} ${Y})">${x}</g>`;
  s+='<!--b-->';
  if(i>8)s+=mid([[104,.16],[95,.2]].map(([r,a])=>`<path d="${ART.hex(r)}" fill="${ac}" opacity="${a}"/>`).join(''));
  /* gear on the picture: an aura floats round it with a glow behind, a full set glows in its own colour and the cape hangs out behind the bottom. The hat sits on the top left edge of a photo; the hooded fighter wears it. Border previews (o.e) stay plain */
  const cp=o.e?0:worn('cape'),ht=o.e||!myPic?0:worn('hat'),gs=o.e?null:setNow(),au=o.e?0:worn('aura');
  if(gs)s+=mid(ART.auraS(gs.c));
  if(au)s+=mid(ART.auraB(au-1));
  if(cp)s+=`<g class="gcp" transform="translate(${X} ${Y}) scale(1.08 1.06) translate(-100 -112)">${sway()?ART.capeW(cp-1):ART.cape(cp-1)}</g>`;
  if(f)s+=`<g transform="translate(${X} ${Y}) scale(${ART.FRAME[f-1][2]?1.46:T>2?1.4:1.2}) translate(-60 -60)">${ART.frame(f-1,1)}</g>`;
  if(o.w)s+=`<g class="wg"><g transform="translate(12 -14) rotate(15 140 145)">${has(prefs.wpn)?weapon(prefs.wpn-1):mine_()?REALM.W(prefs.fw.s,prefs.fw.c,fwLv()):`<g stroke="${K}" stroke-width="2" stroke-linejoin="round"><polygon points="136,56 144,56 144,214 136,214" fill="#6f4d35"/><polygon points="114,30 166,30 166,68 114,68" fill="#8d989f"/><polygon points="117,24 129,24 129,74 117,74" fill="#b4bfc6"/><polygon points="151,24 163,24 163,74 151,74" fill="#737e85"/></g>`}</g></g>`;
  s+='<!--/b-->';                                                            // everything between these two marks is behind the picture (see svgImg)
  s+=mid(((c,p)=>ART.trim(i,T,c[0],c[1],p[0],p[1])+ART.ring(c[0],p[0]))(tone(i),i>6&&!am?tone(i-1):[0,0])+`<path class="avd" d="${ART.hex(72)}" fill="${blend('#20282d',g,.3)}"/>`)+(o.e?'':`<g clip-path="url(#avc)">${myPic?`<image class="avi" href="${myPic.u}" x="28" y="46" width="144" height="144" preserveAspectRatio="xMidYMid slice"/>`:figure(2,{x:1}).replace('<svg viewBox="0 0 200 236" class="hero-f" overflow="visible"','<svg x="28" y="46" width="144" height="144" viewBox="46 -6 108 108"')}</g>`)+mid(`<path d="${ART.hex(72.5)}" fill="none" stroke="${K}" stroke-width="2"/>`);
  if(au)s+=mid(ART.auraG(au-1));
  /* the stars hang just below the two bottom sides, with their top tip touching, and reach the corners: always the same on both sides. All are one size; an even number leaves the middle empty. Each number is how far out a star sits */
  const n=starsOf(lv),st_=(x,c)=>`<polygon transform="translate(${X+x} ${(Y+(x?99.5:98.5)-Math.abs(x)*.577).toFixed(1)}) scale(1.5)" points="${[...Array(10)].map((_,k)=>{const r=k%2?5:11,a=k*Math.PI/5;return(Math.sin(a)*r).toFixed(1)+','+(-Math.cos(a)*r).toFixed(1)}).join(' ')}" fill="${sh(c,.55)}" stroke="${K}" stroke-width="3.500" stroke-linejoin="round" paint-order="stroke"/>`;
  [[],[0],[19],[0,35],[19,54],[0,35,69]][n].slice().reverse().forEach((x,k,l)=>{const c=i>6&&!am&&(l.length-k)%2===0?tone(i-1)[0]:tone(i)[0];s+=x?st_(-x,c)+st_(x,c):st_(0,c)});
  if(ht){const b=HATBOX[ht]||[50,-20,100,80];s+=`<g class="ght" transform="translate(62 58) rotate(-30) scale(${Math.min(.8,44/b[3]).toFixed(2)}) translate(-100 ${4-b[1]-b[3]})">${ART2.HAT[ht-1][2]}</g>`}
  return s+'</svg>';
}
/* the same picture for the small bars, cropped close */
const mini_=(i,o)=>fighter(i,o).replace('viewBox="0 0 200 236"','viewBox="-4.3 4 208.6 227"');
function figure(i,o={}){
  const own=o.skin==null&&o.cape==null,rl=o.relic||0,glow=own?['aura','cape','frame','hat'].reduce((a,k)=>a+(worn(k)?starOf(k+'-'+worn(k)):0),0):0;
  const cz=o.cls!=null?[o.cls,o.cl||1]:own&&!o.plain&&prefs.cls?[prefs.cls,clsLv(prefs.cls)]:null,cv=cz&&cz[0]?ADV.look(cz[0],cz[1],own?worn('hat'):o.hat):null,skin=o.skin||0,cp=o.cape??worn('cape'),ht=own?worn('hat'):o.hat||0,g=RANKS[i].gem,ac=RANKS[i].accent,cl=o.plain?'#46525b':skin?ART.SKIN[skin-1][1]:'#46525b',le='#6f4d35',sh=(c,l)=>l>0?mix(c,255,l):mix(c,0,-l),P=(p,f,s='',k='')=>k?`<g><polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round" ${s}/>${SHINE.over(p,k)}</g>`:`<polygon points="${p}" fill="${f}" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round" ${s}/>`,K=SHINE.kind(i),flip=p=>p.split(' ').map(q=>{const[x,y]=q.split(',');return(200-x)+','+y}).join(' '),both=(p,c,a=.18,b=-.2)=>{const k=c===g?K:c===cl?'r':'';return P(p,sh(c,a),'',k)+P(flip(p),sh(c,b),'',k)};
  let s='<svg viewBox="0 0 200 236" class="hero-f" overflow="visible" aria-hidden="true"><ellipse cx="100" cy="228" rx="62" ry="6" fill="#0b0e10"/>'+(o.x?'':ART.aura(Math.max(skin?tierOf('skin-'+skin):0,cp?tierOf('cape-'+cp):0),200,236))+(own&&!o.plain&&!o.x?wildLook():'')+(glow?`<g class="au"><ellipse cx="100" cy="120" rx="${74+glow}" ry="${104+glow*.6}" fill="#ffd34d" opacity="${Math.min(.3,.05+glow*.012).toFixed(3)}"/>${[[26,40],[172,58],[20,150],[180,160],[60,10],[150,205]].slice(0,Math.ceil(glow/3)).map(([x,y],k)=>ART.twink(x,y,7+glow/5,'#ffe9a0',k*.5)).join('')}</g>`:'')+(rl?`<g class="flo"><g transform="translate(-2 -6) scale(.5)">${ART2.relicG(rl-1)}</g></g>`:'');
  if(i>8)s+=`<circle cx="100" cy="112" r="96" fill="${ac}" opacity=".13"/><circle cx="100" cy="112" r="74" fill="${ac}" opacity=".13"/>`;
  if(i>7)s+=both('66,92 8,30 24,74 2,84 26,102 12,124 60,122',g,.3,.05)+both('66,92 24,74 26,102',g,.5,.2);
  if(cv)s+=cv.back;
  if(cp)s+=ART.cape(cp-1);else if(i>4)s+=both('74,80 54,150 44,216 72,210 100,220 100,80',g,-.35,-.55);
  if(!o.x)s+=`<g class="wg"><g transform="rotate(15 140 145)">${has(prefs.wpn)&&!o.plain?weapon(prefs.wpn-1):!o.plain&&mine_()?REALM.W(prefs.fw.s,prefs.fw.c,fwLv()):`${P('136,56 144,56 144,214 136,214',le)}${P('134,196 146,196 146,216 134,216',sh(g,-.2),'',K)}${P('114,44 166,44 166,54 114,54',sh('#9aa6ad',-.1),'','m')}${P('117,24 127,24 127,74 117,74',sh(g,.25),'',K)}${P('128,30 136,30 136,68 128,68',g,'',K)}${P('153,24 163,24 163,74 153,74',sh(g,-.25),'',K)}${P('144,30 152,30 152,68 144,68',sh(g,-.1),'',K)}`}</g></g>`;
  s+=both('77,140 99,140 97,184 79,184',cl,-.1,-.3)+both('79,182 97,182 95,216 81,216',i>3?g:le,.12,-.2)+both('80,212 96,212 97,228 68,228 71,220',i>3?g:le,-.1,-.35);
  if(i>3)s+=both('76,176 98,176 94,194 82,194',g,.4,.05);
  s+=both('70,78 100,74 100,142 78,142 72,112',cl,.05,-.15);
  if(i>1)s+=both('74,108 100,114 100,136 79,134',g,-.08,-.35)+both('68,78 100,82 100,112 88,118 71,108',g,.32,0);
  if(i>8)s+=`<path d="M84 86L92 98L86 108M118 90L110 100L116 114L108 126" fill="none" stroke="${ac}" stroke-width="2.6"/>`;
  if(cv)s+=cv.body;
  if(i>5)s+=P('100,88 109,98 100,110 91,98',ac,'','g');
  if(i>3)s+=both('77,142 96,142 92,166 72,162',g,.1,-.25);
  s+=both('76,134 100,134 100,144 77,144',le,.1,-.1)+P('93,132 107,132 107,146 93,146',sh(g,.35));
  s+=both('68,80 56,88 51,116 63,118 73,98',cl,.12,-.12)+both('50,112 64,114 67,140 55,142',g,.22,-.15)+both('54,140 68,138 69,151 57,153',le,.05,-.15);
  if(i>0)s+=both(i>6?'78,72 56,66 40,84 44,104 68,98':'76,74 58,72 47,88 51,100 70,95',g,.4,.05);
  if(i>6)s+=both('60,70 42,42 48,78',g,.55,.2)+both('48,80 26,66 42,92',g,.45,.1);
  if(i>2){const x=46,y=134,R=30,h=k=>[[0,-1],[.87,-.5],[.87,.5],[0,1],[-.87,.5],[-.87,-.5]].map(([a,b])=>(x+a*R*k).toFixed(1)+','+(y+b*R*1.15*k).toFixed(1)).join(' ');s+=P(h(1),sh(g,-.3))+P(h(.76),sh(g,.2))+`<path d="M${x} ${y-15}L${x+9} ${y}L${x} ${y+15}L${x-9} ${y}Z" fill="${ac}" stroke="#0b0e10" stroke-width="2"/>`}
  if(i>5&&!ht&&!cv?.head)s+=P('97,28 90,8 106,0 126,8 134,34 118,26 106,30',ac);
  if(i>7&&!ht&&!cv?.head)s+=both('84,38 62,24 60,2 74,20 90,26',g,.45,.1);
  s+=i>2?both('100,22 84,28 79,50 83,70 94,78 100,74',g,.35,-.02)+P('85,46 115,46 113,55 104,57 103,72 97,72 96,57 87,55','#12181b')
    :both('100,22 82,31 75,56 82,74 100,82',cl,.15,-.1)+P('100,38 87,45 86,60 93,70 100,73 107,70 114,60 113,45','#12181b');
  return s+`<path class="eye" d="M88 49.5L96 51.5L89 53.5ZM112 49.5L104 51.5L111 53.5Z" fill="${ac}"/>${cv?cv.head:''}${ht?ART2.HAT[ht-1][2]:''}</svg>`;
}
const arena=(hp,i,hit)=>`<div class="arena ${hit?'hit':''}">${fighter(rankOf(derive().rx),{w:1})}${golem(i,hp)}${hit?`<b class="dmg">−${mass(hit)}</b>`:''}</div>`;
function wardrobe(v){
  const x0=derive().rx,at=lvAt(x0),l=v==null||v===''?at:+v,k=lvRank(l),r=RANKS[k],me=lvRank(at),ns=nextStar(at),np=at+1,h0=l<lvTop?Math.floor(l/10)*10:lvTop-10,hs=[...Array(6)].map((_,q)=>lvIn(k)+q*10);
  open(bar('Your picture')+`<div class="stage avs" style="--a:${r.accent}">${fighter(k,{l})}</div><p style="text-align:center;margin-block:10px 12px"><b class="big acc" style="font-size:28px;display:block;color:${r.accent}">${lvN(l)}</b>Level ${lvT(l)}<span class="dim" style="display:block">${l===at?(at<lvTop?`${np%10?`New piece at level ${fmt(np)}, ${fmt(lvXp(np)-x0)} XP to go<br>`:''}${ns?`${ns%60?'New star':starN(ns)} at level ${fmt(ns)}, ${fmt(lvXp(ns)-x0)} XP to go`:`Finished at level ${fmt(lvTop)}`}`:'You finished every border'):l<at?'Reached':`${fmt(lvXp(l)-x0)} XP to go`}</span></p>
  <div class="row" style="flex-wrap:nowrap"><button class="${myPic?'':'go '}sp" data-a="picadd">${myPic?'Change picture':'Add your picture'}</button>${myPic?'<button class="x" data-a="picdel">Remove</button>':''}</div><p class="dim" style="margin-block:8px 16px">Your picture stays on this phone. Friends don't see it.</p>
  ${derive().st?`<h3 style="margin-bottom:8px">Prestige border colours</h3><div class="arms">${ARM.slice(0,derive().st).map((a,i)=>`<button data-a="arm" data-v="${i+1}" aria-pressed="${prefs.arm===i+1}"><i style="background:${a[1]}"></i>${a[0]}</button>`).join('')}</div>`:''}<h3 style="margin-bottom:8px">${r.n} borders</h3><div class="seg four" style="margin-bottom:10px" role="group" aria-label="Stars">${hs.map(h=>`<button class="sp" data-a="fighter" data-v="${h}" aria-pressed="${h===h0}" aria-label="${dsN(starsOf(h),'star')}">${starsOf(h)}★</button>`).join('')}</div><div class="bds">${[...Array(10)].map((_,q)=>{const z=h0+q,on=Math.min(l,lvTop-1)===z;return`<button class="${z>at?'off':''}" data-a="fighter" data-v="${z}" aria-pressed="${on}" aria-label="Level ${lvT(z)}">${mini_(k,{l:z,e:1})}<b>${lvT(z)}</b></button>`}).join('')}</div><h3 style="margin-block:18px 4px">Ranks</h3><div>${RANKS.map((q,n)=>`<button class="pick gearb" data-a="fighter" data-v="${n===me?at:n<me?lvIn(n+1)-1:lvIn(n)}" aria-pressed="${n===k}">${emblem(n)}<span class="sp">${q.n}</span><span class="dim">${n<me?'Reached':n===me?'You are here':'Level '+fmt(lvIn(n))}</span></button>`).join('')}</div>
  <button class="w" data-a="classes" style="margin-top:14px">${prefs.cls?`Class: ${ADV.C[prefs.cls-1].n}, level ${clsLv(prefs.cls)}`:'Pick a class'}</button>`);
}
/* choosing the part of the photo to use: drag it about, slide to zoom */
let crop=null;
async function setPic(bl){const b=bl?await createImageBitmap(bl):null;if(myPic)URL.revokeObjectURL(myPic.u);myPic=bl?{u:URL.createObjectURL(bl),b}:null}
const cropDraw=(c,n)=>{const{b,x,y,z}=crop,k=n/Math.min(b.width,b.height)*z,w=b.width*k,h=b.height*k,g=c.getContext('2d');g.fillStyle='#20282d';g.fillRect(0,0,n,n);g.drawImage(b,(n-w)*x,(n-h)*y,w,h)};
async function picOpen(file){
  try{let b=await createImageBitmap(file);const k=Math.min(1,1600/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=Math.max(1,b.width*k);c.height=Math.max(1,b.height*k);c.getContext('2d').drawImage(b,0,0,c.width,c.height);crop={b:c,x:.5,y:.5,z:1}}catch{return toast('That picture could not be opened')}
  open(bar('Your picture')+`<p class="dim" style="margin-block:8px 12px">Drag to move it. Slide to zoom.</p><div class="crp"><canvas id="crc" width="600" height="600" aria-label="Your picture"></canvas></div><input type="range" id="crz" min="1" max="4" step=".02" value="1" aria-label="Zoom" class="w"><button class="go w" data-a="picsave" style="margin-top:14px">Use this picture</button>`);
  const c=$('crc'),d=()=>cropDraw(c,600);d();let p=null;
  c.onpointerdown=e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>p=null;
  c.onpointermove=e=>{if(!p)return;const{b,z}=crop,n=c.clientWidth,k=n/Math.min(b.width,b.height)*z,mv=(q,d,s)=>s>n+.5?Math.min(1,Math.max(0,q-d/(s-n))):q;crop.x=mv(crop.x,e.clientX-p[0],b.width*k);crop.y=mv(crop.y,e.clientY-p[1],b.height*k);p=[e.clientX,e.clientY];d()};
  $('crz').oninput=e=>{crop.z=+e.target.value;d()};
}
async function picsave(){
  if(!crop)return;const c=document.createElement('canvas');c.width=c.height=512;cropDraw(c,512);
  try{const bl=await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(),'image/jpeg',.88));const buf=await bl.arrayBuffer();await done((await store('readwrite')).put(buf,'!me'));await setPic(bl)}catch{return toast('That picture could not be saved')}
  crop=null;render();wardrobe();toast('Looking good')
}
async function picdel(){
  const was=myPic&&await(await fetch(myPic.u)).blob();try{await done((await store('readwrite')).delete('!me'))}catch{return toast('That picture could not be removed')}
  await setPic(null);render();wardrobe();toast('Picture removed',async()=>{const buf=await was.arrayBuffer();await done((await store('readwrite')).put(buf,'!me'));await setPic(was);render()})
}
const bossNow=()=>{const d=derive(),n=monthNo(Date.now()),hp=bossHp(d.mo,n),dmg=d.dm[n]||0;return{i:n%12,hp,dmg,left:Math.max(0,hp-dmg),dead:!!d.items['m'+n],name:BOSS[n%12][0]}};
const bossCard=()=>{const b=bossNow(),n=new Date(),days=new Date(n.getFullYear(),n.getMonth()+1,1)-new Date(n.getFullYear(),n.getMonth(),n.getDate()),d=Math.round(days/864e5),kills=Object.keys(derive().items).filter(k=>/^m\d/.test(k)).length;
  return`<section><h2>${n.toLocaleDateString('en-US',{month:'long'})} boss</h2><div class="card">${arena(b.dead?0:b.left/b.hp,b.i)}<div><h3>${b.name}</h3><p style="margin-block:6px">${b.dead?`Beaten. You earned ${derive().items['m'+monthNo(Date.now())].xp} XP.`:`Every kg you move does ${fxAll()?.b?(1+fxAll().b/100).toFixed(2).replace(/0$/,'')+' damage with your bonuses':'1 damage'}. Bodyweight reps, holds and cardio hit too.`}</p>${b.dead?'':`<p style="margin-block:6px"><b class="acc">Weak to ${WEAK[b.i].toLowerCase()}</b>: +50% damage. ${TRAIT[b.i%4][0]}: +50%.</p>`+trkTxt()}<span class="bar"><i style="width:${b.dead?0:b.left/b.hp*100}%"></i></span><p class="dim" style="margin-top:6px">${b.dead?`${mass(b.dmg)} of damage this month.`:`${mass(b.left)} of ${mass(b.hp)} health left, ${d} day${d===1?'':'s'} to go. Worth ${dbl(BOSS_XP)} XP${has(b.i+1)?'':`, and it drops the ${LOOT[b.i][0]}`}.`}${kills?` Bosses beaten: ${kills}.`:''}</p></div></div></section>`};

/* goals: lift a chosen weight, for at least one rep */
const goalFor=n=>Object.entries(G).find(([id,g])=>g.n===n&&!derive().items['g'+id]);
function goalRow([id,g],link){
  const ok=!!derive().items['g'+id],P=names().includes(g.n)?project(g.n):null,me=P?kg(P.cur-P.bw,prefs.unit):g.from,frac=ok?100:Math.max(3,pct(me-g.from,g.kg-g.from)),need=P?out(g.kg)+P.bw:0;let t='';
  if(ok)t='Reached';else if(me>=g.kg)t='Your estimated max is there. Warm up well, use safeties and try it.';
  else{t=`Estimated max ${half(out(me))} ${prefs.unit}. `;let w=0;if(P?.ok&&P.slope>0){while(w<104&&P.at(w)<need)w++;t+=w<104?`On pace for ${day(Date.now()+w*6048e5)}.`:'At this pace it is more than 2 years away.'}else t+=P?.ok?'Level lately, so no date yet.':'A date appears after 3 sessions over 2 weeks.';
    if(g.by){const l=(noon(g.by)-Date.now())/6048e5;t+=l>0?` You want it by ${day(noon(g.by))}, about ${fmt(Math.round(out(g.kg-me)/Math.max(1,l)*10)/10)} ${prefs.unit} a week.`:' Your date has passed.'}}
  return`<div class="q ${ok?'ok':''}"><b>${esc(g.n)}: ${half(out(g.kg))} ${prefs.unit}</b><b>${ok?'Done':'+'+dbl(GOAL_XP)+' XP'}</b><span class="bar"><i style="width:${frac}%"></i></span><span class="dim" style="${link?'':'grid-column:1/-1'}">${t}</span>${link&&!ok?`<button data-a="show" data-v="${esc(g.n)}">View</button>`:''}</div>`;
}
const GOAL_XP=150;

/* what to aim for: one more rep than last time until the top of the range, then a little more weight */
const dls=()=>prefs.dls||[];
const jump=w=>prefs.unit==='kg'?(w<10?1:2.5):(w<20?2.5:5);
/* the last sessions of a lift, newest first: estimated max and heaviest weight */
const lastFew=(n,skip)=>hist().filter(w=>w.id!==skip&&!w.dl&&w.ex.some(x=>x.n===n)).slice(0,4).map(w=>{const x=w.ex.find(x=>x.n===n);return{t:w.start,v:best(x,w.unit).v,top:Math.max(...x.sets.map(s=>conv(s.w,w.unit)||0))}});
const eased=l=>l.length>1&&l[0].top>0&&l[0].top<=l[1].top*.93;                // the newest session was a planned step back
/* 'flat': no better than four sessions ago. 'down': the last two were both clearly worse. Never straight after easing off or a deload */
function stalled(n,skip){
  const l=lastFew(n,skip);if(l.length<3||!l[0].v)return'';
  const clear=k=>!dls().some(d=>noon(d.e)>l[k].t&&d.s<=ymd(Date.now()))&&!l.slice(0,k).some((x,i)=>eased(l.slice(i)));
  if(clear(2)&&l[0].v<l[2].v*.975&&l[1].v<l[2].v*.975)return'down';
  return l.length>3&&clear(3)&&Math.max(l[0].v,l[1].v,l[2].v)<=l[3].v+.01?'flat':'';
}
/* a plan for a stuck lift: the next four times you do it. prefs.fix = {name: {k: plan, t: start, w,r,s: the sets you were stuck on, v: best estimate then, u}} */
const FIX={1:['Step back, then push','Two lighter days let you recover, then you go past where you got stuck.'],2:['Change the reps','A different rep range is a new challenge for the same muscles.'],3:['One more set','A little more work each time is often all a lift needs.']},FIXN=4;
const fixOn=n=>prefs.fix?.[n]&&fixAt(n)<FIXN?prefs.fix[n]:null,fixDone=(n,skip)=>hist().filter(w=>w.id!==skip&&!w.dl&&w.start>=prefs.fix[n].t&&w.ex.some(x=>x.n===n)),fixAt=(n,skip)=>prefs.fix?.[n]?fixDone(n,skip).length:0;
function fixDay(n,x,d){                                        // [weight, reps, sets] for day 0 to 3
  const f=info(n),u=prefs.unit,W=x.w?conv(x.w,x.u):null,rd=w=>Math.max(jump(w),Math.round(w/jump(w))*jump(w)),R=x.r,up=f.s?5:1,mx=W?e1(W,R):0;
  if(x.k===1)return d<3?W?[d<2?rd(W*[.9,.95][d]):W,R,x.s]:[null,Math.max(1,Math.round(R*[.75,.9,1][d])),x.s]:[W,R+up,x.s];
  if(x.k===2&&W){const heavy=R>6,q=heavy?5:10,w=rd(mx/(1+(q+2)/30));return d<3?[d===2?w+jump(w):w,q+(d===1?1:0),x.s]:[W,R+1,x.s]}
  return d<3?[W,R,x.s+1]:[W,R+up,x.s];
}
const fixAim=(n,skip)=>{const x=prefs.fix?.[n],d=x?fixAt(n,skip):9;if(d>=FIXN)return null;const[w,r_,s]=fixDay(n,x,d);return{sets:Array.from({length:s},()=>({w,r:r_})),why:`${FIX[x.k][0]}, day ${d+1} of ${FIXN}.${d===3?' Go for it.':''}`}};
/* when a lift last set a new best */
const lastBest=n=>{let m=null,t=0;hist().filter(w=>!w.dl&&w.ex.some(x=>x.n===n)).reverse().forEach(w=>{const b=best(w.ex.find(x=>x.n===n),w.unit);if(!m||(b.v?b.v>m.v+.01:beats(b,m))){m=b;t=w.start}});return t};
/* stuck for two weeks or more, still being trained and not on a plan yet */
const stuckL=()=>names().filter(n=>{if(info(n).c||prefs.fix?.[n]||badFor(n).length||easyOn(n).length)return false;const l=lastFew(n);return l.length>2&&l[0].t>Date.now()-21*864e5&&Date.now()-lastBest(n)>=13*864e5&&!!stalled(n)});
function fixWhy(n){                                            // [why it may be stuck, the plan that suits it]
  const l=hist().filter(w=>!w.dl&&w.start>Date.now()-28*864e5&&w.ex.some(x=>x.n===n)),ss=l.flatMap(w=>w.ex.filter(x=>x.n===n).flatMap(x=>x.sets)),e=ss.map(s=>s.e).filter(Boolean),wt=ss.some(s=>s.w);
  if(e.length>3&&e.filter(x=>x===3).length/e.length>=.5)return['Most of your sets on it feel hard, so you may need a breather first.',1];
  if(stalled(n)==='down')return['It dropped two sessions in a row, which often means you need a breather.',1];
  if(ss.length/4<=4)return[`You do about ${dsN(Math.max(1,Math.round(ss.length/4)),'set')} of it a week, so there is room for more.`,3];
  return wt?['You have done the same kind of sets for a while, so try a change.',2]:['It has been level for a while, so step back and build up again.',1];
}
let fxK=0;
function fixit(n,_i,_j,b){
  const cur=prefs.fix?.[n],why=fixWhy(n),wt=prev(n).some(s=>s.w),ks=[1,2,3].filter(k=>k!==2||wt);if(b?.dataset.k)fxK=+b.dataset.k;else fxK=cur?.k||why[1];
  const x=cur&&cur.k===fxK?cur:fixBase(n,fxK);if(!x)return toast('Log it a few times first');const at=cur?fixAt(n):-1;
  open(bar(esc(n))+`${cur?`<p style="margin-block:8px 12px"><b class="acc">Your plan: ${FIX[cur.k][0].toLowerCase()}.</b> ${FIX[cur.k][1]}</p>`:`<p style="margin-block:8px 12px">${why[0]}</p><div class="hand" role="group" aria-label="Plan">${ks.map(k=>`<button data-a="fixit" data-v="${esc(n)}" data-k="${k}" aria-pressed="${k===fxK}">${FIX[k][0]}</button>`).join('')}</div><p class="dim" style="margin-block:10px">${k_(fxK,why[1])}${FIX[fxK][1]}</p>`}
  <section style="margin-block:14px"><h3>The next ${FIXN} times you do it</h3>${[0,1,2,3].map(d=>{const[w,r_,s]=fixDay(n,x,d);return`<div class="fd ${d<at?'dim':''}"><span><b>${d===3?'Go past it':'Day '+(d+1)}</b></span><b class="${d===at||(!cur&&d===3)?'acc':''}">${d<at?'Done':`${setTxt({w,r:r_},n)} <span class="dim">${dsN(s,'set')}</span>`}</b></div>`}).join('')}</section>
  <p class="dim" style="margin-bottom:14px">${cur?'Your aim follows it when you train.':'Your aim follows this when you train. If a day feels wrong, just do less. Eating and sleeping enough matter as much as any plan.'}</p>
  ${cur?`<button class="w" data-a="fixend" data-v="${esc(n)}">Stop this plan</button>`:`<button class="go w" data-a="fixgo" data-v="${esc(n)}">Start this plan</button>`}`);
}
const k_=(k,b)=>k===b?'<b class="acc">Best fit.</b> ':'';
function fixBase(n,k){const u=prefs.unit,l=prev(n);if(!l.length)return null;const b=best({sets:l},u),s=l.reduce((x,y)=>(y.w||0)>(x.w||0)||((y.w||0)===(x.w||0)&&y.r>x.r)?y:x);return{k,t:Date.now(),w:s.w||null,r:s.r,s:Math.min(8,l.length),v:Math.max(b.v,...lastFew(n).map(x=>x.v)),u}}
function fixgo(n){const x=fixBase(n,fxK),o=prefs.fix||null;if(!x)return;if(Object.keys(o||{}).length>4)return toast('Finish one of your plans first');save('prefs',{...prefs,fix:{...(o||{}),[n]:x}});dlg.close();render();toast('Plan started for '+n,()=>{save('prefs',{...prefs,fix:o});render()})}
function fixend(n){const o={...prefs.fix};delete o[n];save('prefs',{...prefs,fix:Object.keys(o).length?o:null});if(dlg.open)dlg.close();render()}
function fixx(n){ls.set('stuckx',{...ls.get('stuckx',{}),[n]:Date.now()});render()}
/* on Train: a finished plan first, then a lift that needs one */
function fixNote(){
  const c=(h,t,b)=>`<section class="card"><h3>${h}</h3><p class="dim">${t}</p><div class="row">${b}</div></section>`,dn=Object.keys(prefs.fix||{}).find(n=>fixAt(n)>=FIXN);
  if(dn){const x=prefs.fix[dn],l=hist().filter(w=>w.start>=x.t).flatMap(w=>w.ex.filter(e=>e.n===dn).map(e=>best(e,w.unit))),v=Math.max(0,...l.map(b=>b.v)),up=x.w?v>conv(x.v,x.u)*1.004:Math.max(0,...l.map(b=>b.r))>x.r;
    return c(up?`${esc(dn)} is moving again`:`${esc(dn)} plan finished`,up?'You went past where you were stuck. Your normal aims carry on from here.':'Still level. That happens. A different plan or a deload week could do it.',`<button class="go" data-a="fixend" data-v="${esc(dn)}">${up?'Nice':'Got it'}</button>`)}
  const off=ls.get('stuckx',{}),n=stuckL().find(n=>Date.now()-(off[n]||0)>21*864e5);if(!n)return'';const w=Math.max(2,Math.round((Date.now()-lastBest(n))/6048e5));
  return c(`${esc(n)} is stuck`,`No new best in about ${w} weeks. A short plan can get it moving.`,`<button class="go" data-a="fixit" data-v="${esc(n)}">See the plan</button><button class="x" data-a="fixx" data-v="${esc(n)}">Not now</button>`);
}
function aim(e,skip,dl){                                                    // same hand as last time, and distance at the same pace
  if(info(e.n).c){const p=prev(e.n,skip);if(p.some(s=>s.sx&&s.sx<300))return{sets:p,why:'Match last time, or go a little faster.'}}
  if(e.sk)return{sets:e.sk.l.map(r=>({w:null,r})),why:e.sk.t?'Test day: first go for as much as you can with clean form.':'Practice: stop each set with a little left.'};
  const a=aimSets(e,skip,dl),p=a&&prev(e.n,skip),ez=a&&!dl?easyOn(e.n):[];if(ez.length)return{sets:p.map(s=>({...s,dr:null})),why:`Easy on your ${areaN(ez)}: match last time or go lighter.`};return a&&{...a,sets:a.sets.map((s,i)=>({...s,h:p[i]?.h,dr:dl?null:p[i]?.dr,d:p[i]?.d?Math.round(p[i].d*s.r/p[i].r*10)/10:null}))};
}
function aimSets(e,skip,dl){
  const n=e.n,f=info(n),mine=hist().filter(w=>w.id!==skip&&w.ex.some(x=>x.n===n)),ses=mine.some(w=>!w.dl)?mine.filter(w=>!w.dl):mine;if(!ses.length)return null;
  if(dl)return{sets:prev(n,skip).map(s=>s.w?{w:Math.max(jump(s.w),Math.floor(s.w*.9/jump(s.w)+.001)*jump(s.w)),r:s.r}:{w:s.w,r:Math.max(1,Math.round(s.r*.7))}),why:'Deload: lighter on purpose.'};
  const last=prev(n,skip),gap=(Date.now()-ses[0].start)/864e5,hi=e.r||12,step=jump;
  if(gap>21)return{sets:last,why:`It's been ${Math.round(gap/7)} weeks, so match last time first.`};
  const pl=fixAim(n,skip);if(pl)return pl;
  const stuck=!last.every(s=>s.e===1)&&stalled(n,skip),less=(w,k)=>w?Math.max(step(w),Math.round(w*k/step(w))*step(w)):w;
  if(stuck)return{down:true,sets:last.map(s=>({w:less(s.w,.9),r:s.r})),why:(stuck==='down'?'Down two sessions in a row.':'No progress for 3 sessions.')+' Drop about 10%, then build back up.'};
  const rc=lastFew(n,skip);
  if(eased(rc)&&!last.every(s=>s.e===3)){const k=rc[1].top*.95/rc[0].top;return{sets:last.map(s=>({w:s.w?Math.max(s.w,less(s.w,k)):s.w,r:s.r})),why:'Building back up after the lighter session.'}}
  const next=s=>{
    if(s.e===3)return{w:s.w,r:s.r};                                        // nothing left last time: match it first
    if(f.c)return{w:s.w,r:s.r+(s.e===1?5:2)};
    if(f.s)return{w:s.w,r:s.r+(s.e===1?10:5)};
    const small=s.w&&step(s.w)/s.w<=.06;
    if(s.e===1&&small)return{w:s.w+step(s.w),r:Math.min(s.r,hi)};          // plenty left: more weight straight away
    if(s.w&&s.r>=hi)return{w:s.w+step(s.w),r:hi>=8?hi-3:hi};
    return{w:s.w,r:s.r+(s.e===1?2:1)};
  },hard=last.filter(s=>s.e===3).length,ez=last.filter(s=>s.e===1).length;
  return{sets:last.map(next),why:hard===last.length?'All hard last time, so match it before adding more.':hard&&ez?'Easy sets go up, hard sets stay the same.':hard?'Your hard sets stay the same. The rest go up.':ez?'Easy last time, so this is a bigger step.':''};
}
function warm(n,w){
  const u=prefs.unit,b=u==='lb'?45:20,s=u==='lb'?5:2.5,seen={},l=[[0,10],[.5,5],[.7,3],[.85,1]].map(([k,r])=>({w:Math.max(b,Math.round(w*k/s)*s),r})).filter(x=>x.w<w&&!seen[x.w]&&(seen[x.w]=1));
  open(bar('Warm-up')+`<p style="margin-block:12px">For ${esc(n)} at ${fmt(w)} ${u}. Rest about a minute between these. They aren't logged.</p>${l.length?l.map(x=>`<div class="fd"><span><b class="big" style="font-size:28px">${fmt(x.w)} × ${x.r}</b><span class="plates">${plates(x.w)}</span></span></div>`).join(''):'<p>This is close to the empty bar, so a light set of 10 is enough.</p>'}`);
}

/* emblems: a cut stone or metal plate, each facet shaded by the way it faces */
const mix=(h,t,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*(1-k)+t*k).toString(16).padStart(2,'0')).join('');
function emblem(i){
  const r=RANKS[i],g=r.gem,P=r.p,n=P.length,I=P.map(([x,y])=>[50+(x-50)*r.cut,50+(y-50)*r.cut]),pt=a=>a.map(p=>p.map(v=>v.toFixed(1)).join()).join(' ');
  const tone=l=>l>0?mix(g,255,l*.62):mix(g,0,-l*.6);let s='<svg viewBox="0 0 120 120" aria-hidden="true">';
  for(let k=0;k<Math.ceil(i/3);k++){const y=44+k*17,o=k*5;s+=`<path d="M30 ${y}L${2+o} ${y-12}L${9+o} ${y+3}L30 ${y+13}ZM90 ${y}L${118-o} ${y-12}L${111-o} ${y+3}L90 ${y+13}Z" fill="${mix(g,0,.3+k*.12)}" stroke="#0b0e10" stroke-width="1.5"/>`}
  s+=`<path d="M60 3L108 31V89L60 117L12 89V31Z" fill="#0b0e10"/><path d="M60 8L103 33V87L60 112L17 87V33Z" fill="${mix(g,0,.74)}" stroke="${g}" stroke-width="2.5"/><g transform="translate(17 17) scale(.86)">`;
  for(let k=0;k<n;k++){const a=P[k],b=P[(k+1)%n],nx=b[1]-a[1],ny=a[0]-b[0],L=Math.hypot(nx,ny),l=(nx*-.5+ny*-.86)/L;
    s+=`<polygon points="${pt(r.cut?[a,b,I[(k+1)%n],I[k]]:[a,b,[50,50]])}" fill="${tone(l*.9)}" stroke="${tone(l*.9)}" stroke-width=".6"/>`}
  if(r.cut){s+=`<polygon points="${pt(I)}" fill="${mix(g,255,.12)}"/><polygon points="${pt([I[0],I[1],[50,50],I[n-1]])}" fill="${mix(g,255,.36)}"/>`}
  if(i===9)s+='<path d="M50 9L46 30L56 44L47 60L53 74L50 91M46 30L28 38L14 34M56 44L74 50L86 46M47 60L30 72" fill="none" stroke="#ff8150" stroke-width="3.2" stroke-linejoin="round"/>';
  if(i===8)s+='<path d="M58 6L48 40L54 94M48 40L76 34M50 62L32 68" fill="none" stroke="#c9bdf0" stroke-width="1.6"/>';
  s+=SHINE.over(pt(P),SHINE.kind(i))+'</g>'+`<path d="M60 8L103 33V87L60 112L17 87V33Z" fill="none" stroke="url(#sh-m)" stroke-width="3.4"/>`;
  if(i>3)s+=[[34,34,6],[84,46,4.5],[50,88,4]].slice(0,i>6?3:2).map(([x,y,q],k)=>ART.twink(x,y,q,'#fff',k*.9)).join('');
  return s+'</svg>';
}

/* pictures. A photo of your own replaces the drawing */
const mine={};let idb;
const store=m=>new Promise((ok,no)=>{const go=()=>ok(idb.transaction('photos',m).objectStore('photos'));if(idb)return go();const q=indexedDB.open('gym',1);q.onupgradeneeded=()=>q.result.createObjectStore('photos');q.onsuccess=()=>{idb=q.result;go()};q.onerror=()=>no(q.error)});
const done=q=>new Promise((ok,no)=>{q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
async function loadPhotos(){try{const s=await store('readonly'),k=done(s.getAllKeys()),v=done(s.getAll()),[ks,vs]=await Promise.all([k,v]);shots=[];ks.forEach((n,i)=>{const b=new Blob([vs[i]],{type:'image/jpeg'});if(n==='!me')return;const u=URL.createObjectURL(b);if(n[0]==='@')shots.push({k:n,t:noon(n.slice(1,11)),u,b});else mine[n]=u});shots.sort((a,b)=>a.t-b.t);const q=ks.indexOf('!me');if(q>=0){await setPic(new Blob([vs[q]],{type:'image/jpeg'}));head()}if(ks.length&&!main.contains(document.activeElement))render()}catch{}}
const layer=u=>`<i style="-webkit-mask-image:url(pics/${u}.webp);mask-image:url(pics/${u}.webp)"></i>`;
const DB='<i style="-webkit-mask-image:url(pics/none.svg);mask-image:url(pics/none.svg)"></i>';
const inner=(n,both)=>{const e=info(n);return mine[n]?`<img src="${mine[n]}" alt="">`:e.pic?layer(e.pic+'-a')+(both&&!e.one?layer(e.pic+'-b'):''):DB};
const fig=n=>`<span class="fig">${inner(n)}</span>`;

/* plates */
const PL={lb:[[45,'#2f6be0',44,9],[35,'#e8b928',39,8],[25,'#2f9e58',34,8],[10,'#d8dcde',26,7],[5,'#d8362e',20,6],[2.5,'#8b969b',16,6]],kg:[[25,'#d8362e',44,9],[20,'#2f6be0',44,8],[15,'#e8b928',40,8],[10,'#2f9e58',35,7],[5,'#d8dcde',26,7],[2.5,'#d8362e',20,6],[1.25,'#8b969b',16,6]]};
function plates(w){
  const u=prefs.unit,bw=u==='lb'?45:20;if(w==null)return'';if(w<bw)return`<span>Under the ${bw} ${u} bar</span>`;
  let r=(w-bw)/2;const ps=[];for(const p of PL[u])while(r>=p[0]-1e-6&&ps.length<14){ps.push(p);r-=p[0]}
  let x=34,s='<rect y="22" width="28" height="4" fill="#8b969b"/><rect x="27" y="17" width="5" height="14" rx="1" fill="#a3afb5"/><rect x="32" y="20" width="86" height="8" rx="1" fill="#c3ccd0"/>';
  for(const[,c,h,t]of ps){s+=`<rect x="${x}" y="${24-h/2}" width="${Math.min(t,78/ps.length)}" height="${h}" rx="1.5" fill="${c}"/>`;x+=Math.min(t,78/ps.length)+1}
  const c={};ps.forEach(p=>c[p[0]]=(c[p[0]]||0)+1);const l=Object.keys(c).map(Number).sort((a,b)=>b-a).map(k=>(c[k]>1?c[k]+' × ':'')+k).join(', ');
  return`<svg viewBox="0 0 120 48" aria-hidden="true">${s}</svg><span>${l?'Each side: '+l:'Empty bar'}${r>.01?` (${fmt(r*2)} ${u} short)`:''}</span>`;
}

/* projection: straight-line trend of the last 12 weeks, slowed a little each week */
const withBw=n=>info(n).w&&prefs.bw?conv(prefs.bw,'kg'):0;
function project(n){
  const bw=withBw(n),all=hist().filter(w=>w.ex.some(e=>e.n===n)),full=all.filter(w=>!w.dl),raw=(full.length?full:all).reverse().flatMap(w=>w.ex.filter(e=>e.n===n).map(e=>({t:w.start,y:Math.max(...e.sets.map(s=>{const x=(conv(s.w,w.unit)||0)+bw;return x?e1(x,s.r):0}))})));
  if(!raw.length||!raw.some(p=>p.y))return null;
  const now=Date.now(),W1=6048e5,pts=raw.filter(p=>p.t>now-12*W1),use=pts.length?pts:raw.slice(-1),cur=Math.max(...use.slice(-6).map(p=>p.y));
  const span=use.length>1?(use.at(-1).t-use[0].t)/W1:0,ok=use.length>=3&&span>=2;let slope=0;
  if(ok){const X=use.map(p=>p.t/W1),mx=X.reduce((a,b)=>a+b)/X.length,my=use.reduce((a,p)=>a+p.y,0)/X.length;slope=X.reduce((a,x,i)=>a+(x-mx)*(use[i].y-my),0)/X.reduce((a,x)=>a+(x-mx)**2,0);slope=Math.min(slope,cur*.015)}
  const at=w=>cur+(slope>0?slope*(1-.94**w)/.06:0);
  return{raw,bw,cur,ok,slope,at,n:use.length,span};
}
const half=v=>fmt(Math.max(0,Math.round(v*2)/2));

/* views */
const I={train:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',quests:'<path d="M5 21V4h13l-3 4 3 4H5"/>',hero:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 8v7M9 11h6"/>',stats:'<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',food:'<path d="M12 7c-3-3-8-1-8 5 0 5 3 9 5.500 9 1 0 1.500-.6 2.500-.6s1.500.6 2.500.6C17 21 20 17 20 12c0-6-5-8-8-5zM12 7c0-2 1-4 3-4"/>'},NAVN={stats:'Progress'};
/* five buttons at the bottom. Hero is the game side, with Mastery (everything you have earned) as its last tab (both qv), Progress holds stats, coach, lifts, history and body */
const VIEWS=['train','quests','lifts','food','stats','log'],HERO=['loot','map','base'],MAST=['feats','tree','ranks','tro','cards'],navOf=()=>tab==='quests'?(HERO.includes(qv)||MAST.includes(qv)?'hero':'quests'):tab==='lifts'||tab==='log'?'stats':tab;let heroV='loot',mastV='feats',tv='';
$('nav').innerHTML=`<div id="rest" hidden><i id="restp"></i><div class="in"><b id="restt"></b><span class="sp">Rest</span><button data-a="rest" data-v="-15">−15</button><button data-a="rest" data-v="15">+15</button><button data-a="rest" data-v="0">Skip</button></div></div><div class="in tabs">${Object.keys(I).map(k=>`<button data-a="nav" data-v="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${NAVN[k]||k[0].toUpperCase()+k.slice(1)}</button>`).join('')}</div>`;
const pct=(a,b)=>Math.min(100,Math.max(0,a/b*100));
/* the whole app takes a tint of the rank colour: background, panels, lines and quiet text, not just the buttons */
const blend=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
let painted='';
const still_=()=>!!prefs.still||matchMedia('(prefers-reduced-motion:reduce)').matches;
function paint(){
  document.documentElement.classList.toggle('calm',still_());
  const a=accent();document.documentElement.classList.toggle('prism',!!prefs.glow&&!!vault);if(a===painted)return;painted=a;const s=document.documentElement.style;s.setProperty('--a',a);
  for(const[k,c,m]of[['bg','#0c1012',.055],['p','#171d21',.105],['p2','#20282d',.17],['line','#323c42',.36],['dim','#a3afb5',.25]])s.setProperty('--'+k,blend(c,a,m));
  document.querySelector('meta[name=theme-color]').content=blend('#171d21',a,.105);
}
/* weekends: a heading across the top of every page. An edited old workout keeps the XP of its own day, so it is hidden there */
const dblBar=()=>weekend(Date.now())&&!(act.w?.edit&&tab==='train')?`<p class="dbl"><b>Double XP</b><span>${new Date().getDay()===6?'All weekend':'Ends tonight'}</span></p>`:'';
function head(){
  const d=derive(),i=rankOf(d.rx),r=RANKS[i],sp_=lvAt(d.rx),nx=nextStar(sp_)?{xp:lvXp(nextStar(sp_))}:null,p=xpPct(d.rx);paint();
  const gear='<button class="gear" data-a="settings" aria-label="Settings"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="vertical-align:middle"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg></button>';
  if(act.w&&tab==='train'){const q=prefs.lite&&!act.w.edit;$('top').innerHTML=(q?'':dblBar())+`<div class="mini">${q?'':mini_(i)}<div class="sp"><h1>${esc(act.w.name)}</h1><p class="dim" id="sub"></p></div>${gear}</div>`;return sub()}
  const big=tab==='train'&&!pgNow();   // the hero menu has its own fighter, with the gear around it
  $('top').innerHTML=(big?SHINE.sky(i,new Date().getHours(),prefs.glow&&vault?accent():r.gem,mix):'')+dblBar()+sunBar()+(big?`<div class="tbar">${dsTag()}${shTag()}${shopBtn}${gameIc}<span class="sp"></span>${gear}</div><div class="hero"><button class="fb" data-a="fighter" aria-label="Your picture${myPic?'':'. Tap to add one'}">${fighter(i)}${myPic?'':'<i class="addp" aria-hidden="true">+</i>'}</button>${worn('pet')?`<button class="pb" data-a="pet" aria-label="Your pet, ${kitName('pet-'+worn('pet'))}">${petPic(worn('pet'))}</button>`:''}<div class="rkto"><button data-a="ranks" aria-label="${lvN(sp_)}. See all the ranks"></button><p>Level ${lvT(sp_)}${d.st?` <span class="stars" aria-label="${d.st} prestige star${d.st>1?'s':''}">${'★'.repeat(d.st)}</span>`:''}</p><h1>${lvN(sp_)}<i class="chev" aria-hidden="true"></i></h1>${ttOn()?`<p class="ttp">${ttH(ttOn())}</p>`:prefs.glow&&vault?`<p><b class="tts">${vault.title}</b></p>`:d.items['a'+prefs.title]?`<p class="${prefs.title===APEX.id?'gldt':''}"><b class="tts">${skOf(prefs.title).n}</b></p>`:''}<p class="dim" style="margin-block:6px"><span class="xpn">${fmt(d.rx)}</span>${nx?` of ${fmt(nx.xp)} XP`:' XP. Top rank.'}</p><span class="bar xpbar"><i style="width:${p}%"></i></span></div></div>`
  :`<div class="mini"><button class="mfb" data-a="fighter" aria-label="Your picture">${mini_(i)}</button><div class="sp"><b class="mrk ${r.n.length>9?'lg':''}">${lvN(sp_)}${d.st?` <span class="stars">${'★'.repeat(d.st)}</span>`:''}</b><span class="dim">Level <span class="xpn" data-lv="1">${lvT(sp_)}</span></span><span class="bar xpbar"><i style="width:${p}%"></i></span></div>${dsTag()}${shTag()}${gear}</div>`);
}
function sub(){const w=act.w,e=$('sub');if(!e||!w)return;main.querySelectorAll('.pto[data-p]').forEach(o=>{const h=pathNow(skP(o.dataset.p));if(o.dataset.h!==h){o.innerHTML=h;o.dataset.h=h}});const n=w.ex.reduce((a,x)=>a+flat(x.sets.filter(s=>s.done)).reduce((b,s)=>b+setN(x.n,s),0),0);cgoSee();if(prefs.lite&&!w.edit){const l=w.ex.flatMap(x=>x.sets);e.innerHTML=`${clock((Date.now()-w.start)/1000)}, ${l.filter(s=>s.done).length} of ${dsN(l.length,'set')}`;return}e.innerHTML=w.edit?'Editing '+day(w.start):`${clock((Date.now()-w.start)/1000)} <b class="acc">${n?`+${dbl(50+(fxNow()?.f||0)+Math.min(w.dl?n*2:n,40)*10+comboXp(w.ex.map(x=>({sets:x.sets.filter(s=>s.done)}))),w.start)} XP${weekend(w.start)?', double':''}`:'0 XP'}</b>`}
/* moving between pages: the page slides in from the side its button is on, and bars and numbers run up to their value */
let seenV=null,tapAt=null,slideT=0;
const viewK=()=>[tab,tab==='train'&&act.w?'w'+act.w.id:'',tab==='quests'?qv+(qv==='loot'?lo:''):'',tab==='lifts'?lv:'',tab==='stats'?sv:'',tab==='log'?gv:'',tab==='train'?tv:''].join('|');
const viewN=()=>['train','quests','hero','stats','food'].indexOf(navOf())*100+(navOf()==='hero'?[...HERO,...MAST].indexOf(qv):tab==='train'||tab==='quests'?+!!pgNow():navOf()==='stats'?tab==='lifts'?20+(lv==='path'):tab==='log'?30:sv==='over'?0:sv==='coach'?10:40:0)*2+(qv==='loot'?['mine','pets','gear','boss'].indexOf(lo)/10:0);
const barsIn=()=>[...main.querySelectorAll('.bar>i')];
function glide(was,old){
  const k=viewK(),n=viewN(),first=!was,moved=was&&was.k!==k;seenV={k,n};if(first||still_())return;
  const l=barsIn();if(l.length<90)l.forEach((e,i)=>{const to=e.style.width,from=moved?'0%':l.length===old.length?old[i]:to;if(to&&from!==to)e.animate([{width:from},{width:to}],{duration:moved?650:500,easing:'cubic-bezier(.2,.8,.3,1)'})});
  if(!moved)return;
  const R=document.documentElement.classList;R.add('sliding');clearTimeout(slideT);slideT=setTimeout(()=>R.remove('sliding'),260);
  main.animate([{opacity:0,transform:`translateX(${n===was.n?0:n>was.n?30:-30}px)`},{opacity:1,transform:'none'}],{duration:230,easing:'cubic-bezier(.2,.8,.3,1)'});
  main.querySelectorAll('.nums b').forEach(e=>{const t=e.textContent,m=t.match(/^([\d,]+)( kg| lb)?$/),v=m&&+m[1].replace(/,/g,'');if(!v||v<10||e.children.length)return;const t0=performance.now(),end=()=>{e.textContent=t};
    requestAnimationFrame(function f(){const q=Math.min(1,(performance.now()-t0)/550);if(q>=1||!e.isConnected)return end();e.textContent=fmt(Math.round(v*(1-(1-q)**3)))+(m[2]||'');requestAnimationFrame(f)});setTimeout(end,800)});
}
/* windows grow out of the button you tapped */
function growIn(){
  if(still_())return;const q=dlg.getBoundingClientRect(),p=tapAt&&performance.now()-tapAt.t<700?tapAt:{x:q.left+q.width/2,y:q.bottom};
  dlg.style.transformOrigin=`${p.x-q.left}px ${p.y-q.top}px`;dlg.animate([{opacity:0,transform:'scale(.55)'},{opacity:1,offset:.45},{opacity:1,transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.9,.3,1)'});
}
function shrink(){
  if(still_()||!dlg.open)return;const q=dlg.getBoundingClientRect(),e=document.createElement('div');e.className='shell';e.style.cssText=`left:${q.left}px;top:${q.top}px;width:${q.width}px;height:${q.height}px;transform-origin:${dlg.style.transformOrigin||'50% 100%'}`;document.body.append(e);
  const z=()=>e.remove();e.animate([{opacity:.9,transform:'none'},{opacity:0,transform:'scale(.6)'}],{duration:170,easing:'ease-in',fill:'forwards'}).onfinish=z;setTimeout(z,300);
}
function render(){
  if(tab==='tasks')tab=qv='quests';if(!VIEWS.includes(tab))tab='train';const was=seenV,old=was&&was.k===viewK()?barsIn().map(e=>e.style.width):[];
  if(act.w)tv='';document.querySelectorAll('.tabs button').forEach(b=>b.dataset.v===navOf()?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  const nt=tkLeft(today()),nq=unclaimed().length+chests().length+netNew()+nt,qb=document.querySelector('.tabs [data-v=quests]');if(nq){qb.dataset.n=nq;qb.setAttribute('aria-label',`Quests, ${nq} waiting${nt?`, ${dsN(nt,'task')} left today`:''}`)}else{delete qb.dataset.n;qb.removeAttribute('aria-label')}
  const ti=$('tnew'),typed=ti?.value,typing=ti&&document.activeElement===ti;
  document.body.classList.toggle('calm',!!prefs.still);document.body.classList.toggle('act',tab==='train'&&!!act.w&&!act.w.edit);head();main.innerHTML={train:()=>act.w?vAct():vStart(),quests:vQuests,lifts:vLifts,food:vFood,stats:vStats,log:vLog}[tab]();if(typed&&$('tnew')){$('tnew').value=typed;if(typing)$('tnew').focus({preventScroll:true})}drawStr();drawM();walk();glide(was,old);cgoSee();ttSee();
}
/* tap a quest to see how to do it, and what is done and still to do */
const qName=(t,k)=>`<button class="qn" data-a="qinfo" data-v="${k}">${t}<i class="chev"></i></button>`;
const SIX=['Chest','Back','Legs','Shoulders','Arms','Core'];
const qTick=(ok,n,x)=>`<li class="${ok?'ok':''}"><svg viewBox="0 0 24 24" role="img" aria-label="${ok?'Done':'To do'}">${ok?'<path d="M5 12.500l4.500 4.500L19 7.500"/>':''}</svg><span class="sp"><b>${n}</b>${x?`<span class="dim">${x}</span>`:''}</span></li>`;
function qInfo(v){
  const D_=derive(),t=Date.now(),win=(h,how,p,bar_,list,xp)=>open(bar(h)+`<p style="margin-block:10px 14px">${how}</p>${bar_==null?'':`<span class="bar" style="height:10px"><i style="width:${bar_}%"></i></span>`}<p style="margin-block:8px 14px"><b>${p}</b></p>${list?`<ul class="qtk">${list}</ul>`:''}<p class="dim" style="margin-top:14px">Worth ${fmt(xp)} XP.${act.w&&!act.w.edit&&!/^(steps|water)$/.test(v)?' The workout you are doing now counts once you finish it.':''}</p>`);
  if(v==='steps'){const n=ST[today()]?.n||0,g=stGoal(),o=D_.items['S'+today()];return win(`Walk ${fmt(g)} steps`,"Copy today's steps from your phone's health app. Tap Add steps on the quest to put them in.",n>=g?'Done':`${fmt(g-n)} steps to go`,pct(n,g),'',o?o.xp:dbl(ST_XP))}
  if(v==='water'){const n=H[today()]?.ml||0,g=waterGoal(today()),o=D_.items['h'+today()];return win(`Drink ${litres(g)} of water`,`Tap +250 ml on the quest each time you finish a glass.${trained(today())?' Today has 0.5 L extra because you trained.':''}`,n>=g?'Done':`${litres(g-n)} to go, about ${dsN(Math.ceil((g-n)/250),'glass').replace('glasss','glasses')}`,pct(n,g),'',o?o.xp:dbl(qxp(WATER_XP,held())+(fxNow()?.w||0)))}
  const dq=v[0]==='d',n=dq?+v.slice(1):+v.slice(1).split('-')[0],q=dq?daily(t)[0]:weekly(t)[+v.split('-')[1]];if(!q||n!==(dq?dayNo(t):weekNo(t)))return render();
  const m=(dq?D_.dy:D_.wk)[n]||blankM(),g=q.g(D_.wk[n-1]),ws=hist().filter(w=>(dq?dayNo:weekNo)(w.start)===n).reverse(),val=q.v(m),left=Math.max(0,g-val),when=dq?'today':'this week',it=D_.items[v],xp=it?it.xp:dbl(qxp(q.xp,held(),fxNow()?.q)),k=q.k;
  const names=[...new Set(routines().flatMap(x=>(x.ex||[]).map(e=>e.n)))],did=[...new Set(ws.flatMap(w=>w.ex.map(e=>e.n)))],or=l=>l.map(esc).join(' or ');
  const part=w=>{const o=blankM();add(o,w,0);return q.v(o)},past=hist().slice(0,8).map(part).filter(Boolean),av=past.length?past.reduce((a,b)=>a+b,0)/past.length:0,more=left&&av?` That is about ${dsN(Math.max(1,Math.ceil(left/av)),'more workout')} for you.`:'';
  const byW=f=>ws.filter(part).map(w=>qTick(1,esc(w.name),`${dq?'':day(w.start)+', '}${f(part(w))}`)).join('');
  const X={
    gr:()=>[`Train ${g>5?'every group below':`any ${g} of the groups below`} ${when}. One finished set of an exercise is enough to tick its group. Cardio and stretching don't count.`,`${Math.min(val,g)} of ${g} done`,[...SIX,...[...m.gr].filter(x=>!SIX.includes(x))].sort((a,b)=>m.gr.has(b)-m.gr.has(a)).map(x=>{const y=names.filter(e=>info(e).g===x),s=(y.length?y:EX.filter(e=>e.g===x).map(e=>e.n)).slice(0,2);return m.gr.has(x)?qTick(1,x,did.filter(e=>info(e).g===x).slice(0,3).map(esc).join(', ')):qTick(0,x,'Try '+or(s))}).join('')],
    ex:()=>[`Do ${g} different exercises ${when}. Doing the same one again doesn't add to it.`,`${Math.min(val,g)} of ${g} done`,did.map(e=>qTick(1,esc(e))).join('')+(left?(l=>l.map(e=>qTick(0,esc(e),names.includes(e)?'In your workouts':'An idea')).join(''))([...new Set([...names,...EX.map(e=>e.n)])].filter(e=>!did.includes(e)).slice(0,Math.min(6,left))):'')],
    days:()=>[`Finish a workout on ${g} different days this week. Two workouts on one day count as one day. The week ends on Saturday night.`,`${Math.min(val,g)} of ${g} days done`,[0,1,2,3,4,5,6].map(i=>{const s=sunday(t);s.setDate(s.getDate()+i);const key=ymd(s),w=ws.filter(w=>ymd(w.start)===key);return qTick(w.length,dayName(i),w.length?w.map(x=>esc(x.name)).join(', '):key===today()?'Today':key<today()?'No workout':'Still to come')}).join('')],
    prs:()=>[`Beat your own best on ${g} exercises this week: lift more weight for the same reps, or do more reps with the same weight. Doing an exercise for the first time doesn't count.`,`${Math.min(val,g)} of ${g} done`,ws.flatMap(w=>(D_.prOf[w.id]||[]).map(e=>qTick(1,esc(e),'New best on '+day(w.start)))).join('')],
    sets:()=>[`Finish ${g} sets ${when}. Every set you tick counts, on any exercise.`,left?`${left} to go.${more}`:'Done',byW(x=>dsN(x,'set'))],
    reps:()=>[`Do ${fmt(g)} reps ${when}, added up over all your sets. Three sets of 10 is 30 reps. Timed holds and cardio don't count.`,left?`${fmt(left)} to go.${more}`:'Done',byW(x=>dsN(x,'rep').replace(/^\d+/,fmt(x)))],
    vol:()=>[`${!/last week/.test(q.t)||g<=3000?`Lift ${mass(g)} in total ${when}`:`Lift more in total than last week, which was ${mass(D_.wk[n-1]?.vol||0)}`}. Each set adds its weight times its reps, so ${prefs.unit==='kg'?'50 kg for 10 reps adds 500 kg':'100 lb for 10 reps adds 1,000 lb'}.`,left?`${mass(left)} to go.${more}`:'Done',byW(mass)]
  }[k]();
  win(qt(q,g),X[0],it?'Done. Your XP is ready to claim.':X[1],it?100:pct(val,g),X[2],xp);
}
const quest=(q,m,g,key)=>{const d=derive(),it=d.items[key],ok=!!it,v=q.v(m);if(ok&&!it.un)return'';return`<div class="q ${it?.un?'ready':ok?'ok':''}" ${it?.un?`data-k="${key}"`:''} data-a="qinfo" data-v="${key}">${qName(qt(q,g),key)}<b>${it?.un?`+${it.xp} XP`:ok?'Done':'+'+dbl(qxp(q.xp,held(),fxNow()?.q))+' XP'}</b><span class="bar"><i style="width:${ok?100:pct(v,g)}%"></i></span><span class="dim">${q.kg?`${fmt(Math.floor(out(v)))} of ${mass(g)}`:`${fmt(Math.min(v,g))} of ${fmt(g)}`}</span></div>`};
const claimBtn=k=>`<button class="go" data-a="claim" data-v="${k}">Claim</button>`;
const dailyQ=()=>{const d=derive(),t=Date.now();return daily(t).map(q=>quest(q,d.dy[dayNo(t)]||blankM(),q.g(),'d'+dayNo(t))).join('')+(xon('water')?waterQ():'')+(xon('step')?stepQ():'')||'<p>All done for today. New quests tomorrow.</p>'};
function stepQ(){
  const d=today(),o=ST[d],n=o?.n||0,ok=!!o&&n>=o.g,g=ok?o.g:stGoal(),it=derive().items['S'+d];if(ok&&it&&!it.un)return'';
  return`<div class="q ${it?.un?'ready':''}" ${it?.un?`data-k="${it.key}"`:''} data-a="qinfo" data-v="steps">${qName(`Walk ${fmt(g)} steps`,'steps')}<b>+${it?.un?it.xp:dbl(ST_XP)} XP</b><span class="bar"><i style="width:${pct(n,g)}%"></i></span><span class="dim">${fmt(n)} of ${fmt(g)}</span>${ok?'':`<button data-a="stadd" data-v="${d}">Add steps</button>`}</div>`;
}
function waterQ(){
  if(!full_())return`<div class="q"><b>Drink your water</b><b>+${dbl(qxp(WATER_XP,held())+(fxNow()?.w||0))} XP</b><span class="dim">Add your details to get your target.</span><button data-a="tab" data-v="food">Set up</button></div>`;
  const d=ymd(Date.now()),ml=H[d]?.ml||0,ok=!!H[d]&&waterDone(d),g=ok?H[d].g||waterGoal(d):waterGoal(d),it=derive().items['h'+d];if(ok&&it&&!it.un)return'';
  return`<div class="q ${it?.un?'ready':ok?'ok':''}" ${it?.un?`data-k="${it.key}"`:''} data-a="qinfo" data-v="water">${qName(`Drink ${litres(g)} of water`,'water')}<b>${it?.un?`+${it.xp} XP`:ok?'Done':'+'+dbl(qxp(WATER_XP,held())+(fxNow()?.w||0))+' XP'}</b><span class="bar"><i style="width:${ok?100:pct(ml,g)}%"></i></span><span class="dim">${litres(ml)} of ${litres(g)}</span>${ok?'':'<button data-a="drink" data-v="250">+250 ml</button>'}</div>`;
}
function nudge(){
  const last=ls.get('backed',0),own=hist().some(w=>!w.id.startsWith('my-start'));if(!own||(safe&&!safe.no)||Date.now()<ls.get('later',0)||Date.now()-last<30*864e5)return'';
  return`<section class="card"><h3>${last?"It's been a month since your last backup":'Protect your progress'}</h3><p class="dim">Your workouts and rank are only on this phone. Keep a locked copy online, or save a backup file yourself.</p><div class="row"><button class="go" data-a="safeon">Turn on safe copy</button><button data-a="backup">Back up</button><button class="x" data-a="later">Later</button></div></section>`;
}
/* deload weeks: prefs.dls lists them as {s: first day, e: the day after the last} */
const today=()=>ymd(Date.now()),dlNow=()=>dls().find(d=>d.s<=today()&&today()<d.e),dlNext=()=>dls().find(d=>d.s>today()),dlRecent=()=>dls().find(d=>d.e<=today()&&d.e>shift(today(),-21));
const setDls=l=>save('prefs',{...prefs,dls:l.sort((a,b)=>a.s<b.s?-1:1)});
function hardWeeks(){                                        // full weeks in a row of real training, counting back from last week
  const d=derive();let n=0;
  for(let k=weekNo(Date.now())-1;;k--){
    const m=d.wk[k],b=[1,2,3].map(i=>d.wk[k-i]?.vol).filter(Boolean);
    if(!m||m.days.size<2||dls().some(x=>weekNo(noon(x.s))<=k&&weekNo(noon(shift(x.e,-1)))>=k)||(b.length>1&&m.vol<.6*b.reduce((a,v)=>a+v)/b.length))return n;n++;
  }
}
function fatigue(){
  const l=hist().filter(w=>!w.dl&&w.start>Date.now()-14*864e5),e=l.flatMap(w=>w.ex.flatMap(x=>x.sets.map(s=>s.e).filter(Boolean))),hard=e.length>=10&&e.filter(x=>x===3).length/e.length>=.6,st=[...new Set(l.flatMap(w=>w.ex.map(x=>x.n)))].filter(n=>stalled(n)).length;
  return{hard,st};
}
function dlDue(){
  if(dlNow()||dlNext()||dlRecent())return'';const n=hardWeeks(),f=n>=4?fatigue():null;if(n<6&&!(n>=4&&(f.hard||f.st>1)))return'';
  return`You've trained ${n} full weeks in a row${f.hard&&f.st>1?`, most sets feel hard and ${f.st} lifts have stalled`:f.hard?' and most sets feel hard':f.st>1?` and ${f.st} lifts have stalled`:''}.`;
}
function dlCard(){
  const d=dlNow(),x=dlNext();
  if(d){const k=Math.round((noon(today())-noon(d.s))/864e5)+1,t=Math.round((noon(d.e)-noon(d.s))/864e5);return`<section class="card"><h3>Deload week, day ${k} of ${t}</h3><p class="dim">Train your usual days. Workouts start with half the sets and about 10% less weight. Each set pays double, so resting up doesn't cost you XP.</p><div class="row"><button data-a="deload">Details</button></div></section>`}
  if(x)return`<section class="card"><p>Deload week starts ${day(noon(x.s))}.</p><div class="row"><button data-a="deload">Change</button></div></section>`;
  const why=Date.now()<ls.get('dlsnooze',0)?'':dlDue();return why?`<section class="card"><h3>Time for a lighter week?</h3><p class="dim">${why}</p><div class="row"><button class="go" data-a="deload">Plan a deload</button><button class="x" data-a="dlsnooze">Not now</button></div></section>`:'';
}
function deload(){
  const d=dlNow(),x=dlNext(),p=dlRecent(),n=hardWeeks(),t=today(),mon=ymd(+sunday(Date.now())+7.5*864e5),isMon=ymd(sunday(Date.now()))===t,late=[4,5,6].includes(new Date().getDay());
  const now=`<button class="${late?'':'go '}w" data-a="dlstart" data-v="${t}">Start today</button>`,nxt=`<button class="${late?'go ':''}w" data-a="dlstart" data-v="${mon}">Start ${day(noon(mon))}</button>`;
  open(bar('Deload week')+`<p style="margin-block:12px">A planned lighter week, so tiredness can fade before you push again. Keep your usual training days.</p><ul style="margin:0 0 14px;padding-left:20px"><li>Half the sets, about 10% less weight</li><li>Stop every set with plenty left</li><li>Each set pays double XP</li><li>Your Aim and projections pick up from your last normal workout</li></ul>
  ${d?`<p style="margin-bottom:12px">Your deload runs until ${day(noon(shift(d.e,-1)))}.</p><button class="w" data-a="dlend">End it now</button>`:x?`<p style="margin-bottom:12px">Yours starts ${day(noon(x.s))}.</p><button class="w" data-a="dlend">Cancel it</button>`:`<p style="margin-bottom:12px">${p?`Your last deload ended ${day(noon(shift(p.e,-1)))}, so you probably don't need another yet.`:dlDue()||(n?`The app has seen ${n} full week${n>1?'s':''} of training in a row. It suggests a deload after 6, or after 4 if your lifts stall or most sets feel hard.`:'The app suggests a deload after 6 full weeks of training, or after 4 if your lifts stall or most sets feel hard.')} If you trained hard before using the app, you may be due sooner.</p><div style="display:grid;gap:8px">${isMon?now:late?nxt+now:now+nxt}</div>`}
  <p class="dim" style="margin-top:16px">Lifters who plan deloads take one about every 5 to 6 weeks (<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10948666/">survey</a>). It isn't proven that you need them: in <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10809978/">one trial</a>, a full week off didn't help growth and slowed strength a little. That's why this is a lighter week, not a week off.</p>`);
}

/* weekly plan: every routine you use, with the weights and reps to aim for. Next week's settles once this week is done */
const WD=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'],sat=()=>new Date().getDay()===6;
const fit=(a,n)=>Array.from({length:Math.max(1,n)},(_,k)=>a.sets[k]||a.sets.at(-1));
/* the choice for a week: overload or deload. from is the first day it can still change */
const wkSpan=nxt=>{const m=ymd(+sunday(Date.now())+.5*864e5);return nxt?[shift(m,7),shift(m,14)]:[today(),shift(m,7)]};
const wkDl=nxt=>{const[a]=wkSpan(nxt);return dls().some(x=>x.s<=a&&a<x.e)};
function setWeek(v){
  const nxt=v[0]==='1',dl=v[1]==='d',o=prefs.dls||null,[a,z]=wkSpan(nxt);if(wkDl(nxt)===dl)return;
  const l=dls().flatMap(x=>x.e<=a||x.s>=z?[x]:x.s<a?[{s:x.s,e:a}]:[]);setDls(dl?[...l,{s:a,e:z}]:l);
  const show_=()=>{render();if(dlg.open)plan(v[0])};show_();toast(`${nxt?'Next week':'This week'} is ${dl?'a deload':'progressive overload'}`,()=>{save('prefs',{...prefs,dls:o});show_()});
}
const choice=nxt=>`<div class="ch" role="group" aria-label="${nxt?'Next week':'This week'}">${[['o','Overload','Add reps or weight'],['d','Deload','Half the sets, 10% lighter']].map(([k,t,d])=>`<button data-a="week" data-v="${nxt?1:0}${k}" aria-pressed="${wkDl(nxt)===(k==='d')}"><b>${t}</b>${d}</button>`).join('')}</div>`;
const rday=r=>r.d??(i=>i<0?null:i)(WD.indexOf(r.name.trim().toLowerCase())),dayName=i=>WD[i][0].toUpperCase()+WD[i].slice(1);
const planned=()=>{const h=hist(),k=r=>rday(r)??9;return routines().filter(r=>!r.off).filter(r=>r.ex.length&&h.some(w=>w.rid===r.id&&w.start>Date.now()-42*864e5)).sort((a,b)=>k(a)-k(b))};
const doneNow=r=>hist().find(w=>w.rid===r.id&&w.start>=+sunday(Date.now()));
const weekDone=()=>{const l=planned();return l.length>0&&(sat()||l.every(doneNow))};
function planDay(r,nxt){
  const i=rday(r)??1,mon=ymd(+sunday(Date.now())+(nxt?7.5:.5)*864e5),d0=shift(mon,i),d=!nxt&&d0<today()?today():d0,dl=dls().some(x=>x.s<=d&&d<x.e);
  return{r,dl,ex:fitHurt(r.ex).ex.map(e=>{const a=aim({n:e.n,r:e.r},null,dl),n=dl?Math.ceil(e.s/2):e.s;if(!a)return{n:e.n,k:'new'};const s=fit(a,n),l=prev(e.n),up=s.some((x,j)=>{const y=l[j]||l.at(-1);return(x.w||0)>(y.w||0)||x.r>y.r&&(x.w||0)>=(y.w||0)});return{n:e.n,s,l,why:a.why,k:dl?'dl':a.down?'down':up?'up':'same'}})};
}
const PK={up:['↑','going up'],same:['=','staying the same'],down:['↓','dropping 10%'],dl:['↓','lighter for your deload'],new:['–','to log first']};
const tally=l=>Object.entries(PK).map(([k,[,t]])=>[l.filter(x=>x.k===k).length,t]).filter(x=>x[0]).map(x=>x.join(' ')).join(', ');
function planCard(){
  const l=planned();if(!l.length)return'';const nxt=weekDone(),left=nxt?l:l.filter(r=>!doneNow(r)),ex=left.flatMap(r=>planDay(r,nxt).ex);
  if(!nxt)return`<button class="tdr" data-a="plan" data-v="0"><span class="sp"><b>Weekly plan</b><span class="dim">${left.length} workout${left.length===1?'':'s'} to go, ${wkDl(false)?'deload':'progressive overload'}</span></span><i class="chev"></i></button>`;
  return`<section class="card" ${nxt?'style="border:1.5px solid var(--a)"':''}><h3>${nxt?"Next week's plan is ready":"This week's plan"}</h3><p class="dim">${nxt?'Set from your latest workouts':`${left.length} workout${left.length===1?'':'s'} left`}. Exercises: ${tally(ex)}.</p>${choice(nxt)}<div class="row"><button class="${nxt?'go':''}" data-a="plan" data-v="${nxt?1:0}">See the plan</button></div></section>`;
}
function plan(v){
  const nxt=v==='1',l=planned(),ok=weekDone();
  open(bar('Weekly plan')+`<div class="seg" style="margin-block:12px">${['This week','Next week'].map((t,k)=>`<button class="sp" data-a="plan" data-v="${k}" aria-pressed="${nxt===!!k}">${t}</button>`).join('')}</div>
  ${choice(nxt)}<p class="dim" style="margin-block:10px 16px">${nxt&&!wkDl(true)&&dlDue()?`<b>A deload might suit you.</b> ${dlDue()} `:''}${wkDl(nxt)?'':'Lifts that have stalled drop about 10% so you can build back up. '}${nxt?ok?'Set from your latest workouts. Each one starts with these numbers in place.':'A first look. It keeps updating until you finish this week.':'Each workout starts with these numbers in place.'}</p>
  ${l.map(r=>{const p=planDay(r,nxt),w=!nxt&&doneNow(r);return`<section><h2>${esc(r.name)}${p.dl?' <span class="dim">Deload</span>':''}</h2>${w?'<p class="dim">Done this week.</p>':p.ex.map(x=>`<div class="pl ${x.k}"><i aria-label="${PK[x.k][1]}">${PK[x.k][0]}</i><div><b>${esc(x.n)}</b>${x.k==='new'?'<span class="dim">No numbers yet. Log it once and it joins the plan.</span>':`<span>${x.s.map(s=>`<span class="nb">${setTxt(s,x.n)}</span>`).join(', ')}</span><span class="dim">Last: ${x.l.map(s=>setTxt(s,x.n)).join(', ')}</span>${x.why&&x.k!=='dl'?`<span class="dim">${x.why}</span>`:''}`}</div></div>`).join('')}</section>`}).join('')}`);
}

/* sore spots: prefs.hurt = {area: {l: 1 sore or 2 hurts, d: the day it was set}}. Sore avoids the hardest exercises for that joint, hurts avoids everything that loads it */
const strain=(n,k)=>{const h=HURT[k],m=mus(n);return h.no.test(n)?0:h.ok.test(n)?1:h.hi.test(n)?2:h.lo.test(n)||m?.[0].some(x=>h.m.includes(x))?1:0};
const sore=()=>Object.keys(prefs.hurt||{}),badFor=n=>sore().filter(k=>strain(n,k)>=3-prefs.hurt[k].l),easyOn=n=>sore().filter(k=>strain(n,k)>0);
const andL=l=>l.length<2?l.join(''):l.slice(0,-1).join(', ')+' and '+l.at(-1),areaN=ks=>andL(ks.map(k=>HURT[k].n.toLowerCase()));
const SKN=new Set(PATHS.flatMap(p=>p.s.flatMap(pathNs)));
function fitHurt(ex){                                          // returns the workout as it should be done today, and what had to go
  if(!sore().length)return{ex,out:[]};const have=new Set(ex.map(e=>e.n)),out=[],l=[];
  for(const e of ex){
    const by=badFor(e.n);if(!by.length||e.sets?.some(s=>s.done)){l.push(e);continue}
    const f=info(e.n),x=swaps(e.n,have,y=>!badFor(y.n).length&&!SKN.has(y.n)&&!/handstand/i.test(y.n)&&!y.s===!f.s)[0];
    if(l.length)l.at(-1).ss=false;
    if(x){have.add(x.n);l.push({...e,n:x.n,note:'',ss:false,was:e.was||e.n,wasNote:e.was?e.wasNote:e.note||'',by,...(e.sets?{sets:blank(e.sets.length),sk:undefined}:{})})}else out.push({...e,ss:false,by});
  }
  return{ex:l,out};
}
function hurt(){
  const on=prefs.hurt||{},w=act.w&&!act.w.edit?null:todayCard(routines().filter(x=>!x.off&&x.ex.length))[1],q=w&&routines().find(x=>x.id===w),f=q&&fitHurt(clone(q.ex)),ch=f?[...f.ex.filter(e=>e.was).map(e=>[e.was,e.n]),...f.out.map(e=>[e.n,''])]:[];
  open(bar('Something hurts')+`<p class="dim" style="margin-block:8px 14px">Your workouts change to go easier on it until you set it back to Fine.</p>${Object.entries(HURT).map(([k,h])=>`<div class="hu"><b>${h.n}</b><div class="seg">${['Fine','Sore','Hurts'].map((t,l)=>`<button data-a="hset" data-v="${k}" data-k="${l}" aria-pressed="${(on[k]?.l||0)===l}">${t}</button>`).join('')}</div></div>`).join('')}
  <p class="dim" style="margin-top:12px"><b>Sore</b> takes out the hardest exercises for that spot. <b>Hurts</b> takes out everything that loads it.</p>
  ${sore().length&&q?`<section><h2>Changes to ${esc(q.name)}</h2>${ch.length?ch.map(([x,y])=>`<div class="fd"><span><b>${esc(x)}</b><span class="dim">${y?'Becomes '+esc(y):'Left out, nothing similar is easy on it'}</span></span></div>`).join(''):'<p>None. Nothing in it is hard on that spot.</p>'}</section>`:''}
  ${act.w&&!act.w.edit&&act.w.ex.some(e=>badFor(e.n).length&&!e.sets.some(s=>s.done))?`<button class="go w" style="margin-top:14px" data-a="hfix">Change the rest of this workout</button>`:''}
  <section class="card"><h3>When to get it checked</h3><p>Stop any exercise that makes the pain worse. The app only knows general rules, not your injury.</p><p>See a doctor or physio if it's getting worse or no better after two weeks. Go sooner for bad pain, a lot of swelling, numbness, a joint that looks out of shape, or if you can't put weight on it.</p><p class="dim"><a href="https://www.nhs.uk/conditions/sprains-and-strains/">NHS: sprains and strains</a></p></section>`);
}
function hset(k,_i,_j,b){
  const l=+b.dataset.k,o={...(prefs.hurt||{})},y=dlg.scrollTop;if(l)o[k]={l,d:o[k]?.d||today()};else delete o[k];save('prefs',{...prefs,hurt:Object.keys(o).length?o:null});render();hurt();dlg.scrollTop=y;
}
function hfix(){const u=undoable('Workout adjusted'),{ex,out}=fitHurt(act.w.ex);act.w.ex=ex;if(out.length)act.w.out=[...(act.w.out||[]),...out];optI=-1;dlg.close();saveAct();render();u()}
function hurtRow(){
  const ks=sore();if(!ks.length)return'';const n=Math.max(...ks.map(k=>dsGap(prefs.hurt[k].d,today())));
  return`<section class="card rewd"><span class="sp"><b>Going easy on your ${areaN(ks)}</b><span class="dim">${n>13?"It's been two weeks. Worth having it checked.":n>4?'Any better? Update it when it is.':n?`Day ${n+1}`:'Workouts are adjusted'}</span></span><button data-a="hurt">Update</button></section>`;
}
function unswap(_,i){const e=act.w.ex[i];if(e.sets.some(s=>s.done))return toast('You already started this one');act.w.ex[i]={n:e.was,r:e.r,note:e.wasNote||'',ss:false,sets:blank(e.sets.length)};saveAct();render()}
function putback(_,i){const[e]=act.w.out.splice(i,1);act.w.ex.push({n:e.n,r:e.r,note:e.note||'',ss:false,sets:e.sets});saveAct();render();toast(e.n+' is back at the end')}

/* skill goals: prefs.sk = {path id: [weekdays]}. A short practice goes first in the workout on those days, sized from your best in the last 60 days */
const skP=id=>PATHS.find(p=>p.id===id),skGoals=()=>Object.keys(prefs.sk||{}).map(skP).filter(p=>p&&pathAt(p)<p.s.length),skNs=p=>p.s.flatMap(pathNs);
const skWeek=p=>{const s=new Set(skNs(p));return new Set(hist().filter(w=>w.start>=+sunday(Date.now())&&w.ex.some(e=>s.has(e.n))).map(w=>ymd(w.start)))};
const skDue=()=>skGoals().filter(p=>prefs.sk[p.id].includes(new Date().getDay())&&!skWeek(p).has(today()));
const skBest=(ns,days)=>Math.max(0,...hist().filter(w=>w.start>Date.now()-days*864e5).flatMap(w=>w.ex.filter(e=>ns.includes(e.n)).flatMap(e=>e.sets.map(s=>s.r))));
function skPlan(p){
  const q=p.s[pathAt(p)],hold=!!info(q[1]).s,T=q[2],b=skBest(pathNs(q),60),low=hold?3:1,wk=Math.min(T,Math.max(low,Math.round((b||T*.6)*.65))),n=hold?Math.min(6,Math.max(3,Math.ceil(45/wk))):4,test=!!b&&skWeek(p).size>=prefs.sk[p.id].length-1;
  const l=!test?Array(n).fill(wk):b>=T*.8?[...Array(q[3]).fill(T),wk,wk]:[Math.min(T,b+(hold?2:1)),...Array(n-1).fill(wk)];
  const o=p.s[pathAt(p)-1],hb=o&&o[1]!==q[1]?skBest(pathNs(o),90):0;
  return{q,l,test,help:hb?{n:o[1],l:Array(2).fill(Math.max(1,Math.round(hb*.6)))}:null};
}
const skT=(n,l)=>`${l.every(x=>x===l[0])?l.length+' × '+l[0]:l.join(', ')}${info(n).s?' s':' reps'}`;
function skEx(p){
  const x=skPlan(p),mk=(n,l,test)=>({n,r:null,note:'',ss:false,sets:blank(l.length),sk:{p:p.n,l,t:test?1:0}});
  return[mk(x.q[1],x.l,x.test),...(x.help?[mk(x.help.n,x.help.l)]:[])].filter(e=>!badFor(e.n).length);
}
function skCard(p){
  const x=skPlan(p),d=prefs.sk[p.id],dn=skWeek(p).size,by=badFor(x.q[1]);
  return`<div class="skg"><div class="row"><b class="sp">${dn} of ${d.length} this week</b><span class="pips" aria-hidden="true">${d.map((_,i)=>`<i class="${i<dn?'on':''}"></i>`).join('')}</span></div><div class="wdays" role="group" aria-label="Practice days">${WD.map((w,i)=>`<button data-a="skday" data-v="${p.id}" data-k="${i}" aria-pressed="${d.includes(i)}" aria-label="${dayName(i)}">${w[0].toUpperCase()}</button>`).join('')}</div>
  <p>${by.length?`Paused while your ${areaN(by)} recovers.`:`<b>${x.test?'Test day':'Next practice'}:</b> ${skT(x.q[1],x.l)}${x.help?`, then ${esc(x.help.n.toLowerCase().replace(' (seconds)',''))} ${skT(x.help.n,x.help.l)}`:''}.`}</p><p class="dim">It goes first in your workout on those days, and it's shorter than the step on purpose. You can go for the step on any day.</p></div>`;
}
function skgoal(v){
  const o=prefs.sk||null,l={...(o||{})};if(l[v])delete l[v];else{for(const k in l)if(!skP(k)||pathAt(skP(k))>=skP(k).s.length)delete l[k];if(Object.keys(l).length>1)return toast('Two skills at a time is plenty. Stop one first');l[v]=[1,3,5]}
  save('prefs',{...prefs,sk:Object.keys(l).length?l:null});render();toast(l[v]?skP(v).n+' is your goal':'Goal stopped',()=>{save('prefs',{...prefs,sk:o});render()});
}
function skday(v,_i,_j,b){const k=+b.dataset.k,d=prefs.sk[v],n=d.includes(k)?d.filter(x=>x!==k):[...d,k].sort();if(!n.length)return toast('Keep at least one day');if(n.length>4)return toast('Four days is the most, so your joints can rest');save('prefs',{...prefs,sk:{...prefs.sk,[v]:n}});render()}
function skgo(v){const p=skP(v),l=skEx(p);if(!l.length)return toast(`Paused while your ${areaN(badFor(skPlan(p).q[1]))} recovers`);begin(p.n+' practice',null,l,true)}

/* swap: exercises that share the main muscles, the ones you already do first */
function swaps(n,have,ok){
  const M=mus(n),f=info(n),mine=new Set(names());if(f.c)return EX.filter(e=>e.c&&e.n!==n&&!have.has(e.n)&&(!ok||ok(e)));if(!M)return[];
  return EX.filter(e=>e.n!==n&&!have.has(e.n)&&MUS[e.n]&&(!ok||ok(e))).map(e=>{const m=MUS[e.n],s=m[0].filter(k=>M[0].includes(k)).length;return{e,s,v:s*4-(m[0].length-s)-(M[0].length-s)*2+m[1].filter(k=>M[1].includes(k)).length*.5+(mine.has(e.n)?1.5:0)-(e.s===f.s&&!e.c===!f.c?0:4)}}).filter(x=>x.s).sort((a,b)=>b.v-a.v).slice(0,8).map(x=>x.e);
}
const simRow=(x,act_,skip)=>{const p=prev(x.n,skip);return`<button class="pick" data-a="${act_}" data-v="${esc(x.n)}">${fig(x.n)}<span class="sp">${esc(x.n)}<span class="dim" style="display:block">${MUS[x.n]?MUS[x.n][0].map(k=>MNAME[k]).join(', '):x.g}</span></span><span class="dim">${p[0]?'Last: '+setTxt(p[0],x.n):''}</span></button>`};
let swapI=0;
function swap(_,i){
  swapI=i;const e=act.w.ex[i],l=swaps(e.n,new Set(act.w.ex.map(x=>x.n)),x=>!badFor(x.n).length);if(e.sets.every(s=>s.done))return toast('Every set here is already done');
  open(bar('Swap '+esc(e.n))+`<p class="dim" style="margin-block:10px">${e.sets.some(s=>s.done)?'The sets you finished stay. The rest move to the new exercise.':'This changes today only. Your routine stays the same.'}</p>${l.map(x=>simRow(x,'swapto',act.w.id)).join('')||'<p>No close match for this one.</p>'}<button class="w" style="margin-top:14px" data-a="swapany">Search all exercises</button>`);
}
function swapTo(n){
  const w=act.w,e=w.ex[swapI];dlg.close();if(w.ex.some(x=>x.n===n))return toast(n+' is already in this workout');
  const u=undoable('Swapped to '+n),left=e.sets.filter(s=>!s.done).length,x={n,r:!info(n).s===!info(e.n).s&&!info(n).c===!info(e.n).c?e.r:null,note:'',sets:blank(left)};
  if(left<e.sets.length){e.sets=e.sets.filter(s=>s.done);w.ex.splice(swapI+1,0,x)}else w.ex[swapI]=x;
  rate='';saveAct();render();u();
}
/* a routine as one line: tap the name for the exercises, or start it straight away */
const rowR=r=>{const l=hist().find(w=>w.rid===r.id)?.start,d=rday(r);return`<div class="wr"><button class="wrb" data-a="rview" data-v="${esc(r.id)}">${r.ex[0]?fig(r.ex[0].n):''}<span><b>${esc(r.name)}</b><span class="dim">${d!=null&&dayName(d)!==r.name.trim()?dayName(d)+', ':''}${dsN(r.ex.length,'exercise')}${l?', last '+sgDay(l):''}</span></span></button><button data-a="start" data-v="${esc(r.id)}" aria-label="Start ${esc(r.name)}">Start</button></div>`};
const bigR=(r,tag)=>{const f=fitHurt(r.ex),n=f.ex.filter(e=>e.was).length,sk=skDue().filter(p=>!badFor(skPlan(p).q[1]).length);return`<section class="card tdy"><p class="acc"><b>${tag}</b></p><h2>${esc(r.name)}</h2><div class="strip">${f.ex.slice(0,5).map(e=>fig(e.n)).join('')}</div>${sk.map(p=>`<p><b class="acc">First:</b> ${p.n.toLowerCase()} practice, ${skT(skPlan(p).q[1],skPlan(p).l)}</p>`).join('')}<p class="dim">${f.ex.map(e=>esc(e.n)).join(', ')}</p>${n||f.out.length?`<p><b class="acc">Adjusted for your ${areaN(sore())}:</b> ${andL([n?dsN(n,'swap'):'',f.out.length?f.out.length+' left out':''].filter(Boolean))}</p>`:''}<button class="go w big_" data-a="start" data-v="${esc(r.id)}">Start workout</button><div class="row"><button class="sp" data-a="redit" data-v="${esc(r.id)}">Edit</button><button class="sp" data-a="short" data-v="${esc(r.id)}">Short on time?</button></div></section>`};
/* a practice day with no workout to put it in */
const skRow=()=>skDue().map(p=>`<section class="card rewd"><span class="sp"><b>${p.n} practice</b><span class="dim">${badFor(skPlan(p).q[1]).length?'Paused while you recover':skT(skPlan(p).q[1],skPlan(p).l)+', about 10 minutes'}</span></span><button data-a="skgo" data-v="${p.id}">Start</button></section>`).join('');
function nextR(rs){                                          // the next one by weekday, or the one you did longest ago
  const now=new Date().getDay(),D_=rs.filter(r=>rday(r)!=null),h=hist(),l=r=>h.find(w=>w.rid===r.id)?.start||0;
  return D_.length?D_.sort((a,b)=>((rday(a)-now+6)%7)-((rday(b)-now+6)%7))[0]:rs.slice().sort((a,b)=>l(a)-l(b))[0];
}
function todayCard(rs){                                      // returns [html, id of the routine it shows in full]
  if(!rs.length)return[`<section class="card tdy"><h2>Make your first workout</h2><p>Start from a ready push, pull, legs plan, or build your own from ${(EX.length+LX.length).toLocaleString()} exercises.</p><button class="go" data-a="plans">See the plans</button><button data-a="redit" data-v="">Make my own</button></section>`];
  const t=today(),did=hist().filter(w=>ymd(w.start)===t),now=new Date().getDay(),td=rs.find(r=>rday(r)===now&&!did.some(w=>w.rid===r.id)),n=nextR(rs),nd=rday(n),when=nd==null?'':(nd-now+7)%7===1?' tomorrow':' on '+dayName(nd),nx=`Next up: <b>${esc(n.name)}</b>${nd!=null&&dayName(nd)===n.name.trim()?'':when}.`;
  if(did.length&&!td)return[`<section class="card tdy"><p class="acc"><b>Done for today</b></p><h2>${esc(did[0].name)}</h2><p class="dim">${nx}</p></section>`];
  if(prefs.wo&&weekend(Date.now()))return[`<section class="card tdy"><p class="acc"><b>Weekend off</b></p><h2>Rest up</h2><p>Your streak is safe. ${nx}</p><p class="dim">If you do train, XP counts double today.</p></section>`];
  return td?[bigR(td,'Today'),td.id]:[bigR(n,'Up next'+(nd!=null&&dayName(nd)===n.name.trim()?'':when)),n.id];
}
/* one reminder at a time. Dismiss it and the next one shows */
const oneNote=()=>[dlCard,fixNote,nudge].reduce((h,f)=>h||f(),'');
/* everything waiting to be claimed, in one card on Quests */
const claimCard=()=>{const l=unclaimed();return l.length?`<section class="card rewd clm"><span class="sp"><b>${dsN(l.length,'reward')} ready</b><span class="acc">+${fmt(l.reduce((s,i)=>s+i.xp,0))} XP</span></span><button class="go" data-a="claim" data-v="*">Claim${l.length>1?' all':''}</button></section>`:''};
function vStart(){
  const h=hist(),all=routines(),idle=r=>r.off||(BUILT.some(b=>b.id===r.id)&&!RT[r.id]&&!h.some(w=>w.rid===r.id)),on=all.filter(r=>!idle(r)),away_=all.filter(idle),[card,id]=todayCard(on);
  const wd=weekDone();
  if(tv==='list')return pgBar()+`${on.length?`<div class="card wrs">${on.slice().sort((a,b)=>(rday(a)??9)-(rday(b)??9)).map(rowR).join('')}</div>`:'<p style="margin-bottom:14px">Nothing here yet. Pick a ready plan or make your own.</p>'}<div class="btns" style="margin-block:16px 24px"><button data-a="redit" data-v="">New workout</button><button data-a="plans">Ready plans</button></div>${away_.length?dsFold('ta',`Put away (${away_.length})`,`<div class="card wrs">${away_.map(rowR).join('')}</div>`):''}`;
  if(tv==='sun'&&xon('tan'))return pgBar()+vSun();
  if(tv==='tools')return pgBar()+`<section class="card tdl">${wd?'':planCard()}${[['start','Empty workout','Add exercises as you go'],['deload','Deload week','An easier week to rest up'],['pg','Skill goals','Handstand, front lever and more','path'],['hurt','Something hurts','Swap out moves that make it worse'],...(xon('tan')?[['pg','Tan mode',sunTx(),'sun']]:[])].map(([x,t,s,v])=>`<button class="tdr" data-a="${x}" data-v="${v||''}"><span class="sp"><b>${t}</b><span class="dim">${s}</span></span><i class="chev"></i></button>`).join('')}</section>`;
  return quoteCard()+card+(id?'':skRow())+hurtRow()+oneNote()+(wd?planCard():'')+(k=>k?`<section class="card tdl">${k}</section>`:'')(tkRow())+tiles('list tools');
}
function rview(v){
  const r=routines().find(r=>r.id===v);if(!r)return;const d=rday(r);
  open(bar(esc(r.name))+`<p class="dim" style="margin-block:8px">${d!=null?dayName(d)+', ':''}${r.ex.reduce((a,e)=>a+e.s,0)} sets</p>${r.ex.map(exLine).join('')}<div class="row" style="margin-top:14px"><button class="go sp" data-a="start" data-v="${esc(r.id)}">Start workout</button><button data-a="redit" data-v="${esc(r.id)}">Edit</button><button class="x" data-a="raway" data-v="${esc(r.id)}">${r.off?'Bring back':'Put away'}</button></div>`);
}
const exLine=e=>`<button class="pick" data-a="show" data-v="${esc(e.n)}">${fig(e.n)}<span class="sp">${esc(e.n)}${e.note?`<span class="dim" style="display:block">${esc(e.note)}</span>`:''}</span><b>${e.s}${e.r?' × '+e.r+({minutes:' min',seconds:' s'}[unitOf(e.n)]||''):info(e.n).c?'':dsN(e.s,' set').slice(String(e.s).length)}</b></button>`;
function raway(v){const r=routines().find(r=>r.id===v),o=RT[v]||null;save('r/'+v,{...clone(r),off:r.off?0:1});dlg.close();render();toast(r.off?r.name+' is back':r.name+' put away',()=>{save('r/'+v,o);render()})}
/* ready-made plans, from PLANS in data.js */
const planEx=x=>x[2].map(([n,s,r,note])=>({n,s,r,note})),planOn=p=>p.w.every((_,i)=>RT[p.id+'-'+i]&&!RT[p.id+'-'+i].deleted&&!RT[p.id+'-'+i].off);
/* a plan's workouts: yours once it is added, or with the changes you made before adding it (kept in planTmp until then) */
let planTmp={},planO=-1;
const planOrig=(p,i)=>cleanR({id:p.id+'-'+i,name:p.w[i][0],d:p.w[i][1],ex:planEx(p.w[i])}),planR=p=>p.w.map((_,i)=>planOn(p)?RT[p.id+'-'+i]:planTmp[p.id+'-'+i]||planOrig(p,i)),planCh=(p,i,q)=>JSON.stringify(cleanR({...q,off:0}))!==JSON.stringify(planOrig(p,i));
function plans(){
  open(bar('Ready plans')+`<p class="dim" style="margin-block:8px 14px">Push, pull, legs, three ways. Push is chest, shoulders and triceps. Pull is back and biceps.</p>${PLANS.map((p,i)=>`<button class="card plc" data-a="planv" data-v="${i}"><span>${p.best?'<b class="tagw">Best for weekdays</b>':''}${planOn(p)?'<b class="tagw">Added</b>':''}</span><h3>${p.n}</h3><b>${p.t}</b><span class="dim">${p.who}</span></button>`).join('')}`);
}
const PMU=[['Chest',['ch']],['Back',['la']],['Shoulders',['sh','rd']],['Biceps',['bi']],['Triceps',['tr']],['Quads',['qu']],['Hamstrings',['ha']],['Glutes',['gl']],['Calves',['ca']]];
const planSets=p=>{const o={};planR(p).forEach(x=>x.ex.forEach(e=>mus(e.n)?.forEach((l,h)=>l.forEach(k=>o[k]=(o[k]||0)+e.s*(h?.5:1)))));return PMU.map(([n,k])=>[n,k.reduce((a,q)=>a+(o[q]||0),0)])};
function planv(v){
  const p=PLANS[v],on=planOn(p),l=planR(p),ch=l.some((q,i)=>planCh(p,i,q)),others=routines().filter(r=>!r.off&&!r.id.startsWith(p.id+'-')).length;
  open(bar(p.n)+`<p class="acc" style="margin-top:8px"><b>${p.t}</b></p><p style="margin-block:8px 16px">${p.p}</p>
  <div class="pwl">${l.map((q,i)=>`<details class="fold" data-pw="${i}" ${planO===i?'open':''}><summary>${q.ex[0]?fig(q.ex[0].n):''}<span class="sp"><b>${esc(q.name)}</b><span class="dim">${rday(q)!=null?dayName(rday(q))+', ':''}${dsN(q.ex.length,'exercise')}${planCh(p,i,q)?', <b class="acc">edited</b>':''}</span></span></summary>${q.ex.map(exLine).join('')}<button class="w" style="margin-top:12px" data-a="planed" data-v="${v}" data-i="${i}">Edit this workout</button></details>`).join('')}</div>
  ${on?`<p class="dim" style="margin-bottom:12px">You're using this plan.</p>${ch?`<button class="w" data-a="planadd" data-v="${v}">Reset it to the original</button>`:''}`:`${others?'<label class="sw" style="margin-bottom:12px"><span><b>Put my other workouts away</b><span class="dim">Nothing is deleted. They wait at the bottom of Train.</span></span><input type="checkbox" id="paway" checked></label>':''}<button class="go w" data-a="planadd" data-v="${v}">Use this plan</button>${ch?`<button class="x w" data-a="planun" data-v="${v}">Undo my changes</button>`:''}`}
  <details class="fold" style="margin-top:22px"><summary>More about this plan</summary>
  <h3 style="margin-block:4px 8px">Sets per muscle each week</h3>${planSets(p).map(([n,s])=>`<div class="h"><span>${n}</span><span class="bar"><i style="width:${pct(s,20)}%"></i></span><span>${fmt(s)}</span></div>`).join('')}<p class="dim" style="margin-top:8px">Helper muscles count as half a set.</p>
  <h3 style="margin-block:18px 8px">How to run it</h3><ol class="tips"><li>Pick a weight you could lift for one to three more reps than the plan says.</li><li>Reach the reps on every set, then the app moves the weight up for you.</li><li>Rest 2 to 3 minutes on the first lift, and 1 to 2 on the rest.</li></ol>
  <h3 style="margin-block:18px 8px">Why these exercises</h3><p>About 10 or more sets a week is a common target for each muscle. The five and six day plans get most muscles there, the three day one gets close. Seated leg curls and standing calf raises are in because studies found more growth than with lying curls or seated raises. Overhead triceps work beat pushdowns in another study.</p><p class="dim" style="margin-top:8px">Based on ${[...p.src,['weekly sets, review','https://pmc.ncbi.nlm.nih.gov/articles/PMC8884877/'],['leg curl study','https://pubmed.ncbi.nlm.nih.gov/33009197/'],['calf raise and triceps','https://pmc.ncbi.nlm.nih.gov/articles/PMC10753835/'],['rest times, review','https://www.frontiersin.org/articles/10.3389/fspor.2024.1429789/full']].map(([t,u])=>`<a href="${u}">${t}</a>`).join(', ')}. Adjusted for this app, so it isn't an exact copy of any of them.</p></details>`);
}
function planed(v,i){planO=i;const q=clone(planR(PLANS[v])[i]);edit(q,{v:+v,on:planOn(PLANS[v])})}
function planun(v){PLANS[v].w.forEach((_,i)=>delete planTmp[PLANS[v].id+'-'+i]);planv(v)}
function planadd(v){
  const p=PLANS[v],old={},put_=(id,x)=>{old[id]=RT[id]||null;save('r/'+id,x)},away_=$('paway')?.checked;
  if(away_)routines().filter(r=>!r.off&&!r.id.startsWith(p.id+'-')).forEach(r=>put_(r.id,{...clone(r),off:1}));
  const l=planOn(p)?p.w.map((_,i)=>planOrig(p,i)):planR(p);l.forEach((q,i)=>put_(p.id+'-'+i,cleanR({...q,off:0})));p.w.forEach((_,i)=>delete planTmp[p.id+'-'+i]);
  dlg.close();tab='train';tv='';ls.set('tab',tab);render();scrollTo(0,0);toast(p.n+' is ready',()=>{for(const id in old)save('r/'+id,old[id]);render()});
}
/* one-handed sets: 'l' or 'r' on the set. A new set starts on the hand it was done with last time */
const dropOn=(e,p)=>!info(e.n).s&&(e.dm??(/drop set/i.test(e.note||'')||e.sets.some(s=>s.dr?.length)||p.some(s=>s.dr?.length)));
const dropRows=(i,j,s,q,n)=>(s.dr||[]).map((x,k)=>{const y=q?.dr?.[k];return`<div class="set drop"><span>↳</span><span class="dim">${y?(y.w?fmt(y.w)+' × ':'')+y.r:'Drop'}</span><input inputmode="decimal" data-f="dw" data-i="${i}" data-j="${j}" data-k="${k}" aria-label="${esc(n)} set ${j+1} drop ${k+1} weight" value="${x.w??''}" placeholder="${y?.w??''}"><input inputmode="numeric" data-f="dr" data-i="${i}" data-j="${j}" data-k="${k}" aria-label="${esc(n)} set ${j+1} drop ${k+1} reps" value="${x.r??''}" placeholder="${y?.r??''}"><span></span><button class="x" data-a="deldrop" data-i="${i}" data-j="${j}" data-k="${k}" aria-label="Remove drop ${k+1}">×</button></div>`}).join('')+`<button class="x adddrop" data-a="adddrop" data-i="${i}" data-j="${j}">+ Add a drop to set ${j+1}</button>`;
/* supersets: ss on an exercise links it to the one below. You rest once the whole round is done */
const ssGroup=i=>{const x=act.w.ex;let a=i,b=i;while(a>0&&x[a-1].ss)a--;while(b<x.length-1&&x[b].ss)b++;return[a,b]};
function ssNext(i){const x=act.w.ex,[a,b]=ssGroup(i),n=k=>x[k].sets.filter(s=>s.done).length;if(a===b)return-1;for(let q=1;q<=b-a;q++){const k=a+(i-a+q)%(b-a+1);if(n(k)<n(i)&&x[k].sets.some(s=>!s.done))return k}return-1}
const ssTag=i=>{const[a,b]=ssGroup(i);return a===b?'':`<p class="sst"><b>Superset ${i-a+1} of ${b-a+1}</b>${i<b?`Go straight to ${esc(act.w.ex[i+1].n)}`:'Rest after this one'}</p>`};
/* in a workout: what this exercise needs to finish its step, counted as sets are ticked */
const pathTag=n=>{const P=PATHS.find(P=>{const q=P.s[pathAt(P)];return q&&pathNs(q).includes(n)});return P?`<p class="pto" data-p="${P.id}">${pathNow(P)}</p>`:''};
const pathNow=P=>{const q=P.s[pathAt(P)],n=Math.min(q[3],act.w.ex.filter(e=>pathNs(q).includes(e.n)).flatMap(e=>e.sets).filter(s=>s.done&&s.r>=q[2]).length);return n>=q[3]?`<b>${P.n}: step done</b>Finish your workout to move on.`:`<b>${P.n}: to move on</b>${pathDo(q)}.${q[3]>1?` ${n} of ${q[3]} done.`:''}`};
const handOn=(e,p)=>!info(e.n).c&&(e.hand??(/^Farmer/.test(e.n)||e.sets.some(s=>s.h)||p.some(s=>s.h)));
const handOf=(s,q)=>s.h||(!act.w?.edit&&q?.h)||'b';
const handRow=(i,j,h)=>`<div class="hand" role="group" aria-label="Hand used for set ${j+1}">${[['b','Both hands'],['l','Left'],['r','Right']].map(([k,l])=>`<button data-a="hand" data-v="${k}" data-i="${i}" data-j="${j}" aria-pressed="${h===k}">${l}</button>`).join('')}</div>`;
const EFF=['Easy','Good','Hard'],EFFT=['4+ reps left','1–3 left','Nothing left'];
let rate='';   // the set whose effort buttons are open, as "exercise,set"
const effRow=(i,j,s)=>`<div class="eff" role="group" aria-label="How hard was set ${j+1}?">${EFF.map((l,k)=>`<button data-a="effort" data-v="${k+1}" data-i="${i}" data-j="${j}" aria-pressed="${s.e===k+1}"><b>${l}</b>${info(act.w.ex[i].n).s?['Lots left','A bit left','Nothing left'][k]:EFFT[k]}</button>`).join('')}</div>`;
const lastCell=(p,n,s,i,j)=>{const c=info(n).c;return s.done?`<button class="rate" data-a="rate" data-i="${i}" data-j="${j}" aria-label="Set ${j+1} effort: ${s.e?EFF[s.e-1]:'not rated'}">${p?(c?'Last time ':'')+setTxt({...p,dr:null},n):c?'':'–'}<b>${s.e?EFF[s.e-1]:'Rate it'}</b></button>`:`<span class="dim">${p?(c?'Last time ':'')+setTxt({...p,dr:null},n):c?'':'–'}</span>`};
/* short on time: keeps the exercises that do the most, in their usual order, and only the sets that fit */
const pace=()=>{const l=hist().filter(w=>!w.my&&!w.ex.some(e=>info(e.n).c)).slice(0,8).map(w=>{const t=w.ex.flatMap(e=>e.sets.map(s=>s.t||0)).filter(Boolean).sort((x,y)=>x-y);return t.length>5?(t.at(-1)-t[0])/(t.length-1)/1000:0}).filter(x=>x>45&&x<420).sort((x,y)=>x-y);return l.length>2?Math.min(270,Math.max(75,l[l.length>>1])):prefs.rest+50};
const worth=(e,i)=>{const m=mus(e.n);return(m?m[0].length+m[1].length*.7:1)+(info(e.n).b?1.5:0)-i*.45};
function trim(ex,min){
  const c=e=>info(e.n).c,dn=e=>e.sets.filter(s=>s.done).length,lift=ex.filter(e=>!c(e)),todo=ex.filter(e=>dn(e)<e.sets.length);
  if(!lift.length){const run=todo[0],keep=ex.filter(e=>dn(e)||e===run).map(clone);const k=keep.find(e=>e.n===run?.n);if(k){k.sets=k.sets.filter((s,i,l)=>s.done||i===l.findIndex(x=>!x.done));const s=k.sets.find(x=>!x.done),a=aim(run,act.w?.id)?.sets[0]||prev(run.n,act.w?.id)[0],was=s.r||a?.r||run.r||0;if(!was||was>min){s.r=min;s.sx=null;if(a?.d&&a.r)s.d=Math.round(a.d*min/a.r*10)/10}}return keep}
  let left=Math.max(1,Math.floor((min*60-60)/pace()));const got=new Map(),seen=new Set(lift.filter(dn).flatMap(e=>mus(e.n)?.[0]||[])),L=lift.filter(e=>dn(e)<e.sets.length),mins=e=>e.sets.filter(s=>!s.done).reduce((t,s)=>t+(s.r||aim(e,act.w?.id)?.sets[0]?.r||e.r||10),0),want=e=>e.sets.length-dn(e);
  for(const e of L.filter(e=>e.sk||dn(e))){const n=Math.min(want(e),left,e.sk?3:2);if(n>0){got.set(e,n);left-=n}}      // skill practice and anything already started
  const rest_=new Set(L.filter(e=>!got.has(e)));while(rest_.size&&left>0){let b=null,v=-1e9;rest_.forEach(e=>{const q=worth(e,ex.indexOf(e))-((mus(e.n)?.[0]||[]).some(k=>seen.has(k))?2.5:0);if(q>v){v=q;b=e}});rest_.delete(b);const n=Math.min(want(b),2,left);if(n<2&&want(b)>1&&got.size)break;got.set(b,n);left-=n;(mus(b.n)?.[0]||[]).forEach(k=>seen.add(k))}
  for(let go=true;left>0&&go;){go=false;for(const[e,n]of got)if(left>0&&n<want(e)){got.set(e,n+1);left--;go=true}}
  ex.filter(e=>c(e)&&dn(e)<e.sets.length).forEach(e=>{const m=mins(e)*60/pace();if(m<=left){got.set(e,want(e));left-=m}})      // cardio only if it still fits
  const out=ex.map((e,i)=>{const n=got.get(e)||0,k=clone(e);let q=0;k.sets=k.sets.filter(s=>s.done||q++<n);if(k.ss&&!(ex[i+1]&&(got.get(ex[i+1])||dn(ex[i+1]))))k.ss=false;return k}).filter(e=>e.sets.length);return out;
}
let shV='',shM=30;
function short(v,_i,_j,b){
  if(b?.dataset.k)shM=+b.dataset.k;else shV=v||'';const w=shV?null:act.w,rt=shV&&routines().find(q=>q.id===shV);if(!w&&!rt)return;
  const ex=w?w.ex:readyEx(rt),out=trim(ex,shM),n=e=>e.sets.filter(s=>!s.done).length,gone=ex.filter(e=>n(e)&&!out.some(x=>x.n===e.n&&n(x)));
  open(bar('Short on time')+`<p style="margin-block:8px 10px">How long ${w?'have you got left':'have you got'}?</p><div class="seg">${[20,30,45].map(m=>`<button class="sp" data-a="short" data-k="${m}" aria-pressed="${shM===m}">${m} min</button>`).join('')}</div>
  <section style="margin-block:16px"><h3>${w?'What is left':esc(rt.name)}</h3>${out.filter(n).map(e=>{const c=info(e.n).c,q=ex.find(x=>x.n===e.n);return`<div class="fd"><span><b>${esc(e.n)}</b></span><b>${c?(e.sets.find(s=>!s.done).r?e.sets.find(s=>!s.done).r+' min':'As planned'):dsN(n(e),'set')+(n(e)<n(q)?`<span class="dim"> of ${n(q)}</span>`:'')}</b></div>`}).join('')}</section>
  ${gone.length?`<p class="dim">Skipping ${esc(andL(gone.map(e=>e.n)))}.</p>`:out.every(e=>n(e)===n(ex.find(x=>x.n===e.n)))?'<p class="dim">Everything already fits.</p>':''}<p class="dim" style="margin-block:6px 14px">${pace()===prefs.rest+50?'Based on your rest time.':'Based on how fast you usually train.'} Your workout itself doesn't change.</p>
  <button class="go w" data-a="shortgo">${w?'Trim this workout':'Start the short version'}</button>`);
}
function shortgo(){
  if(!shV&&act.w){const u=undoable('Workout trimmed');act.w.ex=trim(act.w.ex,shM);optI=-1;rate='';dlg.close();saveAct();render();return u()}
  const q=routines().find(x=>x.id===shV);if(q)begin(q.name,q.id,trim(readyEx(q),shM),false,true);
}
/* quiet training: the game keeps counting, it just isn't shown until you finish */
function lite(){save('prefs',{...prefs,lite:prefs.lite?null:1});if(dlg.open)dlg.close();render();toast(prefs.lite?'Game hidden while you train. Everything still counts':'Game is back')}
function vAct(){
  const w=act.w;setTimeout(comboTxt);const q_=!!prefs.lite&&!w.edit;
  return(w.edit||q_?'':fightBar())+`<div class="row acr" style="margin-bottom:14px"><label class="row">Rest <select id="restsel">${[30,60,90,120,150,180,240,300].map(s=>`<option value="${s}" ${prefs.rest===s?'selected':''}>${clock(s)}</option>`).join('')}</select></label>${w.edit?`<input type="date" id="wdate" aria-label="Workout date" value="${ymd(w.start)}">`:`<span class="sp"></span><button data-a="lite" aria-pressed="${q_}">${q_?'Show game':'Hide game'}</button>`}</div>${w.dl&&!w.edit?'<p class="card" style="margin-bottom:14px;display:block"><b class="acc">Deload.</b> Half the sets, lighter weights. Stop every set with plenty left.</p>':''}
  <div class="grid" style="margin-bottom:16px;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr))">${w.ex.map((e,i)=>{const p=prev(e.n,w.id),f=info(e.n),am=w.edit?null:aim(e,w.id,w.dl),h=am?fit(am,e.sets.length):p,ho=handOn(e,p),dm=dropOn(e,p);return`<div class="card ${ssGroup(i)[0]!==ssGroup(i)[1]?'ssc':''}" data-card="${i}" style="gap:4px">${ssTag(i)}<div class="exh"><button class="fig play" data-a="show" data-v="${esc(e.n)}" aria-label="How to do ${esc(e.n)}">${inner(e.n,true)}</button><div class="sp"><h3>${esc(e.n)}</h3>${e.note?`<p class="dim">${esc(e.note)}</p>`:''}</div></div>
  ${w.edit?'':(e.was?`<p class="tagl">In for ${esc(e.was)}, for your ${areaN(e.by.filter(k=>HURT[k]))}. <button class="lnk" data-a="unswap" data-i="${i}">Use the original</button></p>`:'')+(e.sk?`<p class="tagl"><b class="acc">${e.sk.p} ${e.sk.t?'test':'practice'}</b></p>`:'')+pathTag(e.n)}${(a=>a?`<div class="aim"><span><b>Aim</b> ${fit(a,e.sets.length).map(s=>`<i>${setTxt(s,e.n)}</i>`).join(', ')}${a.why?`<span class="dim">${a.why}</span>`:''}</span></div>`:'')(am)}${f.b?`<div class="plates" data-p="${i}">${plates(e.sets.find(s=>!s.done&&s.w)?.w??h[0]?.w)}</div>`:''}
  <div class="set hd ${f.c?'cd':''}"><span></span><span>${f.c?'':'Last time'}</span><span>${f.c?dU():prefs.unit}</span><span>${f.c?'Min':f.s?'Seconds':'Reps'}</span>${f.c?'<span>Sec</span>':''}<span>Done</span><span></span></div>
  ${e.sets.map((s,j)=>`<div class="set ${f.c?'cd':''} ${s.done?'done':''}"><span>${j+1}</span>${lastCell(p[j],e.n,s,i,j)}<input inputmode="decimal" data-f="${f.c?'d':'w'}" data-i="${i}" data-j="${j}" aria-label="${esc(e.n)} set ${j+1} ${f.c?'distance':'weight'}" value="${(f.c?dOut(s.d):s.w)??''}" placeholder="${(f.c?dOut((h[j]||h.at(-1))?.d):(h[j]||h.at(-1))?.w)??''}"><input inputmode="numeric" data-f="r" data-i="${i}" data-j="${j}" aria-label="${esc(e.n)} set ${j+1} ${f.c?'minutes':f.s?'seconds':'reps'}" value="${(f.c?mmOf(s):s.r)??''}" placeholder="${f.c?mmOf(h[j]||h.at(-1))??(e.r||''):am?(h[j]||h.at(-1)).r:e.r||p[j]?.r||''}">${f.c?`<input inputmode="numeric" data-f="sx" data-i="${i}" data-j="${j}" aria-label="${esc(e.n)} set ${j+1} seconds" value="${ssOf(s)??''}" placeholder="${ssOf(h[j]||h.at(-1))??''}">`:''}<button class="tick" data-a="tick" data-i="${i}" data-j="${j}" aria-pressed="${!!s.done}" aria-label="Set ${j+1} done">✓</button><button class="x" data-a="delset" data-i="${i}" data-j="${j}" aria-label="Remove set ${j+1}">×</button></div>${s.done&&rate===i+','+j?effRow(i,j,s):''}${dm?dropRows(i,j,s,p[j],e.n):''}${ho?handRow(i,j,handOf(s,p[j])):''}`).join('')}
  ${f.c&&!w.edit?`<div class="cgoc" data-i="${i}"></div>`:''}<div class="row" style="margin-top:6px"><button data-a="addset" data-i="${i}">Add set</button>${f.b&&!w.edit?`<button data-a="warm" data-i="${i}">Warm-up</button>`:''}${f.s&&!f.c&&!w.edit?`<button data-a="timer" data-i="${i}">Timer</button>`:''}<button data-a="opts" data-i="${i}" aria-expanded="${optI===i}" style="margin-left:auto">${optI===i?'Close':'Options'}</button></div>${optI===i?`<div class="opts"><button data-a="show" data-v="${esc(e.n)}">How to</button>${w.edit?'':`<button data-a="swap" data-i="${i}">Swap</button>`}${f.b||f.c?'':`<button data-a="hands" data-i="${i}" aria-pressed="${ho}">Left / right</button>`}${f.s?'':`<button data-a="drops" data-i="${i}" aria-pressed="${dm}">Drop sets</button>`}${i<w.ex.length-1?`<button data-a="super" data-i="${i}" aria-pressed="${!!e.ss}">Superset</button>`:''}${i?`<button data-a="up" data-i="${i}" aria-label="Move ${esc(e.n)} up">Move up</button>`:''}${w.edit?'':'<button data-a="hurt">This hurts</button>'}<button data-a="delex" data-i="${i}">Remove</button></div>`:''}</div>`}).join('')}</div>
  ${w.out?.length&&!w.edit?`<section class="card"><h3>Left out today</h3>${w.out.map((e,i)=>`<div class="fd"><span><b>${esc(e.n)}</b><span class="dim">For your ${areaN(e.by)}</span></span><button data-a="putback" data-i="${i}">Add back</button></div>`).join('')}</section>`:''}
  <div class="row"><button data-a="pick">Add exercise</button>${!w.edit&&w.ex.some(e=>e.sets.some(s=>!s.done))?'<button data-a="short" data-v="">Short on time</button>':''}<span class="sp"></span><button class="x" data-a="discard">${w.edit?'Cancel edit':'Discard'}</button><button class="go" data-a="finish">${w.edit?'Save changes':'Finish workout'}</button></div>`;
}
/* rare titles (titles.js). What was earned once stays yours: prefs.tt = {id: when}. prefs.title holds 't-' and the id of the one you wear, or the id of a skill */
let ttC=null;
function ttAll(){
  const d=derive(),n=prefs.ds?.b||0,k=[d,n,prefs.gm,prefs.tt,prefs.bw,EV,CH].concat(Object.keys(EV).length,Object.keys(CH).length);if(ttC&&ttC.k.every((x,i)=>x===k[i]))return ttC.l;
  const l=hist(),hr=f=>l.filter(w=>f(new Date(w.start).getHours())).length,done=Object.keys(d.items);
  const v={dawn:hr(h=>h>=4&&h<7),owl:hr(h=>h>=21||h<4),will:n,beach:prefs.gm?.crab?.wins||0,moon:prefs.gm?.dash||0,
    beast:Math.max(0,...l.map(w=>{const m=blankM();add(m,w,0);return m.vol})),grav:Math.max(0,...PATHS.map(P=>P.s.filter((_,i)=>d.items['y'+P.id+i]).length/P.s.length*5)),raid:done.filter(k=>/^r\d/.test(k)).length,hands:Object.values(d.ms).filter(x=>x>=MS_AT[2]).length,
    drag:ART.PET.filter((x,i)=>x&&ownsKit('pet-'+(i+1))&&petStage(petN(i+1))>=3).length,veng:d.gr.won.length,pow:prefs.bw?d.all.bar/prefs.bw:0,unb:n,tower:d.tw.f,imm:d.all.w,flame:n,reb:d.st};
  ttC={k,l:TITLES.map(q=>({...q,v:v[q.id],p:prefs.tt?.[q.id]?1:Math.min(1,v[q.id]/q.g)}))};return ttC.l;
}
const ttId=v=>/^t-/.test(v||'')?TITLES.find(q=>'t-'+q.id===v):null,ttOn=()=>{const q=ttId(prefs.title);return q&&ttAll().find(x=>x.id===q.id).p>=1?q:null},ttNow=()=>ttOn()?.n||(derive().items['a'+prefs.title]?skOf(prefs.title).n:'');
function ttH(q,got=1){
  const c=q.c,lc=q.lc||c,a=q.d||100,g=q.t>3?`linear-gradient(90deg,${[...c,c[0]].join(',')})`:`linear-gradient(${a}deg,${c.join(',')})`,bs=q.t>3?(q.c.length>5?'120% 100%;--fs:120%;--fe:-600%':'200% 100%'):q.t===3?'45% 100%,100% 100%':'100% 100%';
  return`<span class="tt t${q.t} ${q.e||''} ${q.up?'up_':''} ${q.i?'it_':''} ${got?'':'no'}" style="--w:${q.w||600};--l:${[...lc,lc[0]].join()};--z:${q.z};--s:${q.s||0}px;--c:${c[0]};--bs:${bs};--g:${q.t===3?'linear-gradient(100deg,transparent,#fff 50%,transparent) no-repeat,':''}${g}"><b>${q.n}</b>${(q.l||'').split(' ').filter(Boolean).map(l=>`<u class="${l}"></u>`).join('')}${q.t>4?[...Array(7)].map((_,i)=>`<i style="--x:${[2,18,33,50,66,82,97][i]}%;--y:${[-.9,.35,-1,.45,-.95,.3,-.6][i]}em;--d:-${(i*.83%2.6).toFixed(2)}s;--q:${[c[1],'#fff',c[0]][i%3]}"></i>`).join(''):''}</span>`;
}
/* the same title on the player card: right edge x, baseline y */
function ttDraw(g,q,x,y){
  const z=q.z*2.1,s=q.up?q.n.toUpperCase():q.n,lin=(c,a,b,v)=>{const r=v?g.createLinearGradient(0,y-z*.72,0,y):g.createLinearGradient(a,0,b,0);c.forEach((k,i)=>r.addColorStop(i/(c.length-1),k));return r};
  g.save();g.textAlign='left';g.font=`${q.i?'italic ':''}${q.w||600} ${z}px Raleway`;const sp=(q.s||0)*2.1,w=g.measureText(s).width+sp*(s.length-1),a=x-w;
  g.fillStyle=lin(q.c,a,x,q.d);let at=a;if(sp)for(const k of s){g.fillText(k,at,y);at+=g.measureText(k).width+sp}else g.fillText(s,a,y);
  g.strokeStyle=g.fillStyle=lin(q.lc||q.c,a,x);g.lineWidth=z*.09;const ln=f=>{g.beginPath();f();g.stroke()},h=k=>ln(()=>{g.moveTo(a,k);g.lineTo(x,k)});
  for(const l of(q.l||'').split(' ')){
    if(l==='under')h(y+z*.17);if(l==='over')h(y-z*.9);if(l==='double'){h(y+z*.15);h(y+z*.29)}
    if(l==='dot')for(let k=a+z*.1;k<x;k+=z*.32){g.beginPath();g.arc(k,y+z*.2,z*.06,0,7);g.fill()}
    if(l==='wave')ln(()=>{for(let k=a;k<=x;k+=2)g.lineTo(k,y+z*.22+Math.sin((k-a)/z*11.2)*z*.07)});
    if(l==='bolt')ln(()=>{for(let k=a,i=0;k<=x;k+=z*(i%2?.12:.3),i++)g.lineTo(k,y+z*(i%2?.13:.28))});
    if(l==='thru'){const f=g.fillStyle,cut=(o,e)=>{g.beginPath();g.moveTo(a-z*e,y-z*.27);g.lineTo(a+w*.1,y-z*(.33+o));g.lineTo(x+z*e,y-z*.38);g.lineTo(x-w*.1,y-z*(.3-o));g.fill()};g.fillStyle='#140f12';cut(.065,.36);g.fillStyle=f;cut(.01,.3)}
  }
  g.restore();
}
const ttHow=q=>q.how.replace('{}',mass(q.g)),ttPc=q=>q.p>=1?100:Math.floor(q.p*100);
/* how far away a title is, in words */
function ttLeft(q){
  const d=derive(),left=Math.ceil(q.g-q.v),one=(n,u)=>`${fmt(n)} ${n===1?u.replace(/s$/,''):u}`;
  if(q.bw){if(!prefs.bw)return'Add your bodyweight on the Food page first, so the app knows what twice your bodyweight is.';const w=prefs.bw*2;return`You need ${mass(w)}. ${d.all.bar?`Your best so far is ${mass(d.all.bar)}, so ${mass(Math.max(1,w-d.all.bar))} more to go.`:'You have no barbell lift saved yet.'}`}
  if(q.kg)return`Your best workout is ${mass(q.v)}, so ${mass(q.g-q.v)} more to go.`;
  if(q.u==='days'){const n=prefs.ds?.n||0;return`Your streak is ${one(n,'days')} right now. Keep it going for ${one(Math.max(1,q.g-n),'more days')}.`}
  if(q.id==='grav'){const[P,n]=PATHS.map(P=>[P,P.s.filter((_,i)=>d.items['y'+P.id+i]).length]).sort((a,b)=>b[1]/b[0].s.length-a[1]/a[0].s.length)[0];return n?`Your closest is ${P.n}. You've done ${n} of its ${P.s.length} steps, so ${P.s.length-n} more to go.`:"You haven't finished a step yet. Your skill goals are on the Progress page."}
  if(q.id==='raid'){const r=raidNow();return`The raid boss has ${mass(r.left)} of health left. Every set you do hits it.`}
  if(q.id==='beach'){const b=prefs.gm?.crab?.best||0;return`The shark comes 9 minutes in. ${b?`Your longest run is ${Math.floor(b/60)}:${String(Math.floor(b%60)).padStart(2,'0')}.`:"You haven't played yet."}`}
  if(q.id==='reb')return d.rx<RANKS.at(-1).xp?`${fmt(RANKS.at(-1).xp-d.rx)} XP to go until the top rank.`:'You reached the top rank. Now you can start again with a star.';
  if(q.id==='moon')return q.v?`Your best run is ${one(q.v,'metres')}, so ${fmt(left)} more to go.`:`The moon is ${fmt(q.g)} metres away. You haven't played yet.`;
  return q.v>=1?`You've done ${fmt(Math.floor(q.v))} of ${one(q.g,q.u)}, so ${fmt(left)} more to go.`:`${one(q.g,q.u)} to go. You haven't got any yet.`;
}
function titles(){
  const l=ttAll(),d=derive(),on=ttOn(),sk=[...ACH,APEX].filter(q=>d.items['a'+q.id]),now=ttNow();
  open(bar('Titles')+`<div class="ttw">${on?ttH(on):now?`<b style="font-size:24px" class="${prefs.title===APEX.id?'gldt':''}">${now}</b>`:'<span>No title on</span>'}<span class="dim">${now?'Shows under your rank':'Tap one you have to wear it'}</span>${now?`<button data-a="wear" data-v="${prefs.title}">Take it off</button>`:''}</div>
  <p class="dim">${l.filter(q=>q.p>=1).length} of ${l.length} rare titles found. Tap one to see how far away you are.</p>${[2,3,4,5].map(t=>`<div class="ttg">${chip(t)}</div>${l.filter(q=>q.t===t).map(q=>{const ok=q.p>=1;return`<button class="ttl ${ok?'got':''} ${on?.id===q.id?'on':''}" style="--c:${ART.TCOL[t]}" data-a="ttl" data-v="${q.id}">${ttH(q,ok)}<span class="dim">${ttHow(q)}</span>${ok?`<span class="pct">${on?.id===q.id?'On':'Yours'}</span>`:''}</button>`}).join('')}`).join('')}
  <details class="fold in" style="margin-top:16px"><summary>From the skill tree: ${sk.length} of ${ACH.length+1}</summary>${sk.length?`<div class="ttc">${sk.map(q=>`<button data-a="wear" data-v="${q.id}" aria-pressed="${!on&&prefs.title===q.id}" class="${q.id===APEX.id?'gldt':''}">${q.n}</button>`).join('')}</div>`:'<p class="dim" style="padding-bottom:10px">Unlock a skill and its name becomes a title.</p>'}</details>`);
}
function ttl(id){
  const q=ttAll().find(x=>x.id===id);if(!q)return;const ok=q.p>=1,on=ttOn()?.id===id;
  open(bar('Title')+`<div class="ttw" style="padding-block:34px 26px">${ttH(q)}<span style="margin-top:12px">${chip(q.t)}</span></div><p style="margin-bottom:10px">${ttHow(q)}.</p><span class="bar"><i style="width:${!ok&&q.u==='days'?Math.min(100,(prefs.ds?.n||0)/q.g*100):ttPc(q)}%"></i></span><p class="dim" style="margin-block:8px 14px">${ok?'You have this title.':ttLeft(q)}</p>${ok?`<button class="go w" data-a="wear" data-v="t-${id}">${on?'Stop wearing this title':'Wear as my title'}</button>`:''}<button class="w" style="margin-top:8px" data-a="titles">Back to titles</button>`);
}
/* says so once when a rare title is won. Waits for a quiet moment */
let ttT=0;
function ttSee(){
  if(act.w||ttT)return;  const n=ttAll().filter(q=>q.p>=1&&!prefs.tt?.[q.id]);if(!n.length||ttT)return;
  const go=()=>{ttT=0;if(dlg.open||act.w||$('game')||!$('toast').hidden)return ttT=setTimeout(go,2500);const l=ttAll().filter(q=>q.p>=1&&!prefs.tt?.[q.id]);if(!l.length)return;save('prefs',{tt:{...prefs.tt,...Object.fromEntries(l.map(q=>[q.id,Date.now()]))}});toast(l.length>1?`You have ${l.length} new rare titles. See them in Hero.`:`New title: ${l[0].n}. See it in Hero.`)};ttT=setTimeout(go,2500);
}
/* skill tree */
let qv='quests',tree=0,optI=-1;
const hexP='M30 3L54 16.5V43.5L30 57L6 43.5V16.5Z';
const apexPic=()=>`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="${hexP}" class="h"/><g transform="translate(13.200 12.600) scale(1.4)" class="ic">${APEX.ic}</g></svg>`;
function vTree(){
  const d=derive(),T=TREES[tree],ns=ACH.filter(q=>q.tr===tree),rows=Math.max(...ns.map(q=>q.r))+1,C=T.cols.length,H_=106,x=q=>(q.r?q.c+.5:C/2)/C*100,got=q=>!!d.items['a'+q.id],n=ACH.filter(got).length;
  return`<div class="row" style="margin-bottom:6px"><h2 class="sp" style="margin:0">${n} of ${ACH.length} skills</h2><button data-a="titles">Titles</button></div><p class="dim" style="margin-bottom:14px">Each skill opens the next one on its branch. Tap one for details, or to wear it as a title.</p>
  <div class="seg" style="margin-bottom:12px">${TREES.map((t,i)=>`<button class="sp" data-a="tree" data-v="${i}" aria-pressed="${i===tree}">${t.n}</button>`).join('')}</div>
  <div class="tree" style="height:${rows*H_+176}px"><svg viewBox="0 0 100 ${rows*H_+176}" preserveAspectRatio="none" aria-hidden="true">${T.cols.map((_,c)=>{const l=ns.filter(q=>q.r&&q.c===c).sort((a,b)=>b.r-a.r)[0],y=l.r*H_+96,z=rows*H_-8;return`<path d="M${x(l)} ${y}V${z}C${x(l)} ${z+34} 50 ${z+10} 50 ${z+44}" class="${got(l)?'on':''}"/>`}).join('')}${ns.filter(q=>q.p).map(q=>{const p=ns.find(o=>o.id===q.p),y=p.r*H_+30,z=q.r*H_+30;return`<path d="M${x(p)} ${y}C${x(p)} ${z-30} ${x(q)} ${y+34} ${x(q)} ${z}" class="${got(q)?'on':got(p)?'next':''}"/>`}).join('')}</svg>
  ${ns.map(q=>{const ok=got(q),op=!q.p||got({id:q.p}),p=ok?100:op?pct(q.v(d.all),q.g):0;return`<button class="node ${ok?'on':op?'next':''}" style="left:${x(q)}%;top:${q.r*H_}px;width:${100/C}%" data-a="skill" data-v="${q.id}" aria-label="${q.n}, ${ok?'unlocked':op?Math.floor(p)+'% done':'locked'}"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="${hexP}" class="h"/>${!ok&&p?`<path d="${hexP}" class="pr" pathLength="100" stroke-dasharray="${p} 100"/>`:''}<g transform="translate(16.8 16.8) scale(1.1)" class="ic">${op||ok?ICON[q.r?T.cols[q.c][1]:T.icon]:ICON.lock}</g></svg><span>${q.n}</span></button>`}).join('')}<button class="apx ${apexOn()?'on':''}" style="top:${rows*H_+28}px" data-a="skill" data-v="${APEX.id}">${apexPic()}<b>${APEX.n}</b><span>${apexOn()?'Every skill unlocked':Math.floor(n/ACH.length*100)+'%, unlock every skill'}</span></button></div>`;
}
function skill(id){
  if(id===APEX.id){const d=derive(),n=ACH.filter(q=>d.items['a'+q.id]).length,ok=apexOn();return open(bar(APEX.n)+`<div class="win"><div class="apx ${ok?'on':''}">${apexPic()}</div></div><p style="margin-block:12px">Hercules was given twelve labours. This is the one after that, and it only opens when every other skill on the tree is yours.</p><span class="bar"><i style="width:${pct(n,ACH.length)}%"></i></span><p class="dim" style="margin-block:8px 14px">${ok?`Unlocked. It earned you ${fmt(d.items['a'+id].xp)} XP.`:`${n} of ${ACH.length} skills. Worth ${fmt(dbl(APEX.xp))} XP.`}</p><h3>What it gives you, for good</h3><div class="fxs" style="margin-block:10px 14px">${Object.entries(APEX.fx).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join('')}<span>A gold title</span></div>${ok?`<button class="go w" data-a="wear" data-v="${id}">${prefs.title===id?'Stop wearing this title':'Wear as my title'}</button>`:''}`)}
  const d=derive(),q=ACH.find(q=>q.id===id),ok=!!d.items['a'+id],p=ACH.find(o=>o.id===q.p),op=!p||!!d.items['a'+p.id],v=Math.min(q.g,q.v(d.all)),f=x=>q.kg?fmt(Math.floor(out(x))):fmt(x);
  open(bar(q.n)+`<p style="margin-block:14px 10px">${qt(q,q.g)}.</p><span class="bar"><i style="width:${ok?100:pct(v,q.g)}%"></i></span><p class="dim" style="margin-block:8px 14px">${ok?`Unlocked. It earned you ${d.items['a'+id].xp} XP.`:`${f(v)} of ${f(q.g)}${q.kg?' '+prefs.unit:''}. Worth ${dbl(q.xp)} XP.${op?'':` Unlock ${p.n} first.`}`}</p>${ok?`<button class="go w" data-a="wear" data-v="${id}">${prefs.title===id?'Stop wearing this title':'Wear as my title'}</button>`:''}`);
}
function raidCard(){
  const r=raidNow();return`<section><h2>Raid boss</h2><div class="card" style="--c:${ART2.RELIC[r.i][1]}">${ART2.raid(r.i,r.dead?0:r.left/r.hp)}<div><h3>${r.name}</h3><p class="dim">${ART2.RAID[r.i][3]}</p><p style="margin-block:6px">${r.dead?`Beaten. ${ART2.RELIC[r.i][0]} is yours. The next raid starts ${new Date(raidEnd(r.q)).toLocaleDateString('en-US',{month:'long',day:'numeric'})}.`:'A giant that takes about three months to bring down. Every set you do hits it and the monthly boss at the same time.'}</p><span class="bar rbar"><i style="width:${r.left/r.hp*100}%"></i></span><p class="dim" style="margin-top:6px">${r.dead?`${mass(r.dmg)} of damage.`:`${mass(r.left)} of ${mass(r.hp)} health left, ${r.days} day${r.days===1?'':'s'} to go.`}</p>${r.dead?'':`<div class="relrow no" style="--c:${ART2.RELIC[r.i][1]}">${ART2.relic(r.i)}<p class="dim">Beat it for ${fmt(RAID_XP)} XP, ${RAID_SH} shards and the ${ART2.RELIC[r.i][0]}. You can't get relics any other way.</p></div>`}</div></div></section>`;
}
/* ---- seasons, holidays, fusion, story, prestige ---- */
const south=(()=>{try{return/^(Australia|Antarctica)|Auckland|Johannesburg|Buenos_Aires|Sao_Paulo|Santiago|Montevideo|Harare|Maputo/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)}catch{return false}})();
const season=()=>['winter','spring','summer','autumn'][(Math.floor(((new Date().getMonth()+1)%12)/3)+(south?2:0))%4];
const HOLI=[['New Year','Midnight Titan','The last second of the year, and it refuses to end.'],['Valentine\'s','Heartbreaker','It says it is just not ready to be lifted.'],['Easter','Egg Goliath','Nobody knows what is inside. Nobody wants to.'],['Summer','Heatwave','It never skips a day at the beach.'],['Halloween','Pumpkin King','Carved out of every workout ever skipped in October.'],['Christmas','Coal Giant','Made of every lump of coal nobody deserved.']],HOL_XP=250,HOL_SH=60;
const easter=y=>{const a=y%19,b=Math.floor(y/100),c=y%100,d=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,e=(32+2*(b%4)+2*Math.floor(c/4)-d-c%4)%7,m=Math.floor((a+11*d+22*e)/451),n=d+e-7*m+114;return[Math.floor(n/31)-1,n%31+1]};
/* which holiday boss is out: key is year-number, days run from the first up to the day before the last */
function holAt(t){
  const y=new Date(t).getFullYear(),[em,ed]=easter(y),D=(...a)=>+new Date(...a),l=[[0,y,D(y-1,11,31),D(y,0,9)],[1,y,D(y,1,8),D(y,1,17)],[2,y,D(y,em,ed-8),D(y,em,ed+2)],[3,y,D(y,6,11),D(y,6,22)],[4,y,D(y,9,22),D(y,10,2)],[5,y,D(y,11,18),D(y,11,31)],[0,y+1,D(y,11,31),D(y+1,0,9)]].find(x=>t>=x[2]&&t<x[3]);
  return l?{i:l[0],key:l[1]+'-'+l[0],end:l[3]}:null;
}
const holHp=v=>Math.round(Math.min(90000,Math.max(6000,v*.8))/500)*500;
const holNow=()=>{const h=holAt(Date.now());if(!h)return null;const d=derive(),hp=d.hhp[h.key]??holHp(d.bestWk),dmg=d.hdm[h.key]||0,dead=!!d.items['j'+h.key];return{...h,hp,dmg,dead,left:dead?0:Math.max(0,hp-dmg),name:HOLI[h.i][1],days:Math.max(1,Math.ceil((h.end-Date.now())/864e5))}};
const themeHex=c=>blend(c,'#ffffff',.3);
function holCard(){
  const h=holNow();if(!h)return'';
  return`<section><h2>${HOLI[h.i][0]} boss</h2><div class="card" style="--c:${themeHex(ART2.HCOL[h.i])}"><div class="wx">${ART2.holiday(h.i,holGolem(h.i,h.left/h.hp))}</div><div><h3>${h.name}</h3><p class="dim">${HOLI[h.i][2]}</p><span class="bar rbar" style="margin-top:10px"><i style="width:${h.left/h.hp*100}%"></i></span><p class="dim" style="margin-top:6px">${h.dead?'Beaten. The '+ART2.HAT[h.i][0].toLowerCase()+' is yours.':`${mass(h.left)} of ${mass(h.hp)} health left. ${h.days===1?'Last day':h.days+' days left'}. Every set hits it, along with the other bosses.`}</p>${h.dead?(worn('hat')===h.i+1?'':`<button class="go" style="margin-top:10px" data-a="kit" data-v="hat-${h.i+1}">Wear it</button>`):`<div class="relrow ${ownsKit('hat-'+(h.i+1))?'':'no'}">${kitPic('hat-'+(h.i+1))}<p class="dim">Beat it for ${HOL_XP} XP, ${HOL_SH} shards and a holiday hat you can only win now.</p></div>`}</div></div></section>`;
}
function holKill(h){buzz([120,60,120,60,300]);setTimeout(()=>snd('boss'),300);fx(`<div class="kill evo"><div class="evw">${holGolem(h.i,0)}</div><h1>${h.name} defeated</h1><p>Finish your workout to collect the ${ART2.HAT[h.i][0].toLowerCase()}.</p></div>`,3600,el=>sparks(el.querySelector('.evw'),24))}
const topRank=()=>{const d=derive();return d.st?9:Math.max(rankOf(d.rx),(prefs.ork||1)-1)};
/* ranks took far less XP before version 84, and a little less in 84. The rank reached back then is kept once (as rank + 1), so what it unlocked stays unlocked */
const OLD_XP=[0,600,1800,4000,8000,14000,23000,35000,52000,75000],XP_84=[0,3500,9500,18000,29500,44500,62000,83500,114000,148000];
/* once, when outfits turned into auras: note the season and Tower outfits already won (prefs.ofs), and put on the aura that goes with the outfit in use */
function newGear(again){if(prefs.ofs&&!again)return;const l=ART.SKIN.map((x,i)=>x&&i>=ADV.BASE&&advGot('aura-'+(i+1))?i+1:0).filter(Boolean),a=prefs.skin;save('prefs',{...prefs,ofs:{l:[...new Set([...(prefs.ofs?.l||[]),...l])]}});save('prefs',{...prefs,skin:null,relic:null,aura:prefs.aura||(a&&ART.AURA[a-1]&&ownsKit('aura-'+a)?a:null)})}
function keepRank(again){const v=ls.get('rk',0),l=!prefs.ork||again?OLD_XP:v<85?XP_84:null;ls.set('rk',86);if(l)save('prefs',{...prefs,ork:Math.max(prefs.ork||1,l.findLastIndex(x=>derive().rx>=x)+1)});return v<86&&derive().rx>=600}
/* prestige: the climb starts again, lifetime XP keeps counting for the door */
const ARM=[['Royal gold','#e9b93a','#ffe08a'],['Crimson','#b92c3a','#ff6b76'],['Midnight','#33428f','#8fa4ff'],['Rose','#d9779a','#ffb3cb'],['Venom','#5f9e2f','#b6f05a'],['Violet','#7a3fb8','#c79aff'],['Frost','#cfe9f2','#ffffff'],['Black flame','#2a2430','#ff7a3a']];
const preCard=()=>{const d=derive(),k=Math.min(d.st,ARM.length-1),ok=rankOf(d.rx)===9;return ok||d.st?`<section><h2>Prestige</h2><div class="card pre" style="--c:#ffd34d"><div class="stars big">${'★'.repeat(d.st)}<span class="off">★</span></div><p>${ok?`You reached Bedrock. You can climb again from Copper for ${d.st?'another':'a'} gold star, ${d.st<ARM.length?ARM[k][0].toLowerCase()+' border':'and nothing but glory'} and a bonus that never goes away.`:`${d.st} star${d.st>1?'s':''}. Reach Bedrock again for the next one.`}</p>${ok?'<button class="go" data-a="prestige">See what happens</button>':''}</div></section>`:''};
function prestige(){
  const d=derive();if(rankOf(d.rx)!==9)return;const k=d.st,a=ARM[Math.min(k,ARM.length-1)];
  open(bar('Prestige')+`<div class="win"><div class="stars big">${'★'.repeat(k+1)}</div><h1>Climb again?</h1></div><ul class="plist"><li><b>You get</b> star ${k+1}${k<ARM.length?`, ${a[0].toLowerCase()} border colour`:''}${k<8?', and for good: +15 XP a workout, +5% boss damage and +2% quest XP':''}.</li><li><b>You keep</b> every workout, pet, item, shard, building and border colour.</li><li><b>Starts over:</b> your rank goes back to Copper, with the map and rank colours.</li><li><b>The sealed door</b> counts all the XP you ever earned, so it doesn't move away.</li></ul><button class="go w" data-a="presgo" style="margin-top:14px">Start again from Copper</button><button class="w" data-a="close" style="margin-top:8px">Not now</button>`);
}
function presgo(){
  const d=derive(),o=prefs.pres||null,oa=prefs.arm||null,om=ls.get('mapat',0);if(rankOf(d.rx)!==9)return;const k=d.st;save('prefs',{...prefs,pres:[...(o||[]),{x:d.xp,t:Date.now()}],arm:ARM[k]?k+1:oa});ls.set('mapat',0);dlg.close();render();scrollTo(0,0);buzz([200,80,200,80,500]);snd('raid');
  fx(`<div class="kill evo" style="--c:#ffd34d"><div class="evw">${fighter(0)}</div><h1>Prestige ${k+1}</h1><p>The climb begins again.</p></div>`,3800,el=>setTimeout(()=>el.isConnected&&sparks(el.querySelector('.evw'),30),700));
  toast('You are Copper again, with a star',()=>{save('prefs',{...prefs,pres:o,arm:oa});ls.set('mapat',om);render()});
}
/* day streak: opening the app counts the day. prefs.ds = {n now, b best, t days in all, d last day, z freezes, u day a freeze was last used, s shards it has paid} */
const DSM=[[3,5],[7,15],[14,25],[30,50],[60,75],[100,150],[200,200],[365,500]],dsPay=n=>DSM.find(x=>x[0]===n)?.[1]||(n>365&&n%100===0?150:n%7===0?10:0);
const dsGap=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
/* days missed in between. Days blocked out as time away are not counted, and with weekends off neither are Saturdays and Sundays */
function dsMiss(from,to){const g=dsGap(from,to)-1;if(g<1||g>800||!prefs.wo&&!prefs.aw)return g;let n=0;for(let d=shift(from,1);d<to;d=shift(d,1))if(!awayOn(d)&&!(prefs.wo&&weekend(noon(d))))n++;return n}
const dsAway=(from,to)=>{if(!prefs.aw||dsGap(from,to)>800)return 0;let n=0;for(let d=shift(from,1);d<to;d=shift(d,1))if(awayOn(d))n++;return n};
function dsCalc(o,t){
  const miss=dsMiss(o.d,t),z=o.z||0,kept=miss<=z,n=kept?o.n+1:1,pay=dsPay(n),fr=n%7===0&&(kept?z-miss:z)<2,{p,...was}=o;
  return{ds:{n,b:Math.max(o.b,n),t:o.t+1,d:t,z:(kept?z-miss:z)+(fr?1:0),u:kept&&miss?t:o.u||null,s:(o.s||0)+pay,...(dsGap(o.d,t)>1?{p:was}:{})},r:{n,pay,fr,used:kept?miss:0,lost:kept?0:o.n,aw:kept?dsAway(o.d,t):0}};
}
/* prefs.dh = {'2027-01': [days the app was opened, days a freeze covered]}, one bit a day. The first time, it is filled in from the streak still running */
const dhBit=k=>1<<+k.slice(8)-1,dhPut=(h,k,i,on)=>{const q=[...(h[k.slice(0,7)]||[0,0])];q[i]=on?q[i]|dhBit(k):q[i]&~dhBit(k);h[k.slice(0,7)]=q},dhHas=(k,i)=>!!((prefs.dh?.[k.slice(0,7)]?.[i]||0)&dhBit(k));
const dsOff=k=>!!awayOn(k)||!!prefs.wo&&weekend(noon(k));
function dhFill(s){const h={};let d=s.d,n=Math.min(s.n,1000);for(let k=0;n&&k<2500;k++,d=shift(d,-1))if(d===s.d||!dsOff(d)&&!(s.u&&d===shift(s.u,-1))){dhPut(h,d,0,1);n--}return h}
function dhAdd(from,t,used){const h={...prefs.dh};if(dsGap(from,t)<800)for(let d=shift(from,1);d<t;d=shift(d,1))dhPut(h,d,1,used&&!dsOff(d));dhPut(h,t,0,1);return Object.fromEntries(Object.entries(h).sort().slice(-60))}
function dsTouch(){
  if(prefs.ds&&!prefs.dh)save('prefs',{...prefs,dh:dhFill(prefs.ds)});
  const t=today(),o=prefs.ds;if(o?.d===t)return null;
  if(!o){ /* first time: days in a row that already have something logged count, up to yesterday */
    const on=new Set([...hist().map(w=>ymd(w.start)),...Object.keys(F),...Object.keys(H),...Object.keys(BL)]);let n=1,d=shift(t,-1);while(on.has(d)){n++;d=shift(d,-1)}
    const ds={n,b:n,t:n,d:t,z:0,s:0};save('prefs',{...prefs,ds,dh:dhFill(ds)});return{first:1,n}}
  const g=dsGap(o.d,t);if(g<1){if(g<-1)save('prefs',{...prefs,ds:{...o,d:t}});return null}   // the phone's clock went back
  const x=dsCalc(o,t);save('prefs',{...prefs,ds:x.ds,dh:dhAdd(o.d,t,x.r.used)});return x.r;
}
/* switching it on the day you come back also repairs a streak the weekend just broke (p is the streak before that) */
function weekendsOff(on){
  save('prefs',{...prefs,wo:on?1:null});const s=prefs.ds;let fixed=false;
  if(on&&s?.p&&s.d===today()){const c=dsCalc(s.p,s.d),x=c.ds;if(x.n>s.n||x.z>s.z){fixed=x.n>s.n;save('prefs',{...prefs,ds:x,dh:dhAdd(s.p.d,s.d,c.r.used)})}}
  render();toast(!on?'Weekends count again':fixed?`Weekends are off and your ${prefs.ds.n} day streak is back`:'Weekends are off. Your streak waits for Monday');
}
function dsDay(){
  const x=dsTouch();if(!x)return;if(!act.w&&tab==='train')render();if(x.first)return;
  const big=x.pay&&DSM.some(m=>m[0]===x.n)||x.n>365&&x.n%100===0;
  if(big&&!dlg.open&&!act.w){open(`<div class="win"><div class="dsf">${flame(x.n)}</div><h1>${x.n} days in a row</h1><p style="margin-block:10px 18px"><b class="acc">+${x.pay} shards</b>${x.fr?' and a streak freeze':''}.${x.used?` ${dsN(x.used,'freeze')} covered the time you missed.`:''}${x.aw?' Your streak waited while you were away.':''}</p><button class="go w" data-a="close">Keep going</button></div>`);snd('quest');return sparks(dlg.querySelector('.dsf'),20)}
  if(!(x.lost>1||x.pay||x.used||x.aw))return;
  toast(x.lost>1?`New streak started. Your best is ${dsN(prefs.ds.b,'day')}.`:`Day ${x.n} streak${x.pay?`: +${x.pay} shards`:''}${x.fr?' and a freeze':''}${x.used?`. ${dsN(x.used,'freeze')} used`:''}${x.aw?'. It waited while you were away':''}`);
}
const dsN=(n,w)=>`${n} ${w}${n===1?'':'s'}`,flame=n=>`<svg viewBox="0 0 64 74" aria-hidden="true"><path class="fire" style="transform-origin:32px 72px" d="M32 2C36 20 58 27 58 48A26 24 0 0 1 6 48C6 37 12 31 17 26C19 34 23 37 27 37C27 24 27 13 32 2Z"/><path d="M32 36C35 46 44 48 44 58A12 12 0 0 1 20 58C20 49 28 46 32 36Z" fill="#fff0b8"/><text x="32" y="65" text-anchor="middle">${n}</text></svg>`;
const dsNext=n=>{let k=n+1;while(!dsPay(k))k++;return[k-n,dsPay(k),k%7===0]};
const dsFold=(k,h,x)=>`<details class="fold" data-q="${k}" ${qOpen.has(k)?'open':''}><summary>${h}</summary>${x}</details>`;
/* top of the page: the streak and the shards you have to spend */
const shN=n=>n<1e4?fmt(n):(Math.floor(n/100)/10)+'k',SHARD='<svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1L22 11L12 29L2 11Z" fill="#54c7ec" stroke="#0b0e10" stroke-width="1.500" stroke-linejoin="round"/><path d="M12 1L7 11L12 29L2 11Z" fill="#a5e8fb"/><path d="M12 1L17 11L22 11Z" fill="#7dd8f4"/><path d="M12 29L17 11L22 11Z" fill="#2b93bd"/></svg>';
/* a little market stall, next to the shards on the Train page */
const shopBtn='<button class="fl stll" data-a="shop" aria-label="Chest shop"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 14H27V29H5Z" fill="#8a5a34" stroke="#0b0e10" stroke-width="1.500" stroke-linejoin="round"/><path d="M8 18H15V29H8Z" fill="#3a2415"/><path d="M18 18H24.500V24H18Z" fill="#ffd98a"/><path d="M6 3H26L30 12H2Z" fill="#f4ead2" stroke="#0b0e10" stroke-width="1.500" stroke-linejoin="round"/><path d="M6 3H11L9 12H2ZM16 3H21L23 12H16Z" fill="#e2574c"/><path d="M2 12H9A3.500 3.800 0 0 1 2 12ZM16 12H23A3.500 3.800 0 0 1 16 12Z" fill="#e2574c"/><path d="M9 12H16A3.500 3.800 0 0 1 9 12ZM23 12H30A3.500 3.800 0 0 1 23 12Z" fill="#f4ead2"/><path d="M2 12A3.500 3.800 0 0 0 9 12A3.500 3.800 0 0 0 16 12A3.500 3.800 0 0 0 23 12A3.500 3.800 0 0 0 30 12" fill="none" stroke="#0b0e10" stroke-width="1.300"/></svg></button>';
const shTag=()=>{const n=shards();return`<button class="fl shd" data-a="shop" aria-label="${fmt(n)} shards. Open the chest shop">${SHARD}<b>${shN(n)}</b></button>`};
/* spending happens in windows, so the number is set again when one closes */
const purse=()=>{const b=document.querySelector('#top .shd b');if(b){const n=shards();b.textContent=shN(n);b.parentNode.setAttribute('aria-label',fmt(n)+' shards')}};
const dsTag=()=>{const s=prefs.ds;return s?`<button class="fl ${awayOn(today())?'pz':''}" data-a="streak" aria-label="${dsN(s.n,'day')} streak${awayOn(today())?', paused':''}">${flame('')}<b>${s.n}</b></button>`:''};
const woRow=()=>`<label class="sw"><span><b>Weekends off</b><span class="dim">Saturday and Sunday never break your streak or use a freeze. Open the app on one anyway and it still counts.</span></span><input type="checkbox" class="wo" ${prefs.wo?'checked':''}></label>`;
let stM=0;
function dsCal(){
  const t=new Date(),f=new Date(t.getFullYear(),t.getMonth()+stM,1),y=f.getFullYear(),m=f.getMonth(),td=today(),ks=[...Array(new Date(y,m+1,0).getDate())].map((_,i)=>ymd(new Date(y,m,i+1,12))),first=Object.keys(prefs.dh||{}).sort()[0]||td.slice(0,7);
  const st=k=>k>td?'':dhHas(k,0)?'on':dhHas(k,1)?'fz':dsOff(k)?'aw':'',nm={on:'opened',fz:'freeze used',aw:'day off'};
  return`<div class="row" style="margin-block:18px 12px"><button data-a="stm" data-v="-1" aria-label="Month before" ${ks[0].slice(0,7)<=first?'disabled':''}>‹</button><h2 class="sp" style="margin:0;text-align:center">${f.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><button data-a="stm" data-v="1" aria-label="Month after" ${stM>=0?'disabled':''}>›</button></div>
  <div class="cal stc">${['S','M','T','W','T','F','S'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(f.getDay())}${ks.map((k,i)=>{const c=st(k);return`<span class="${c} ${k===td?'td':''}" ${c?`aria-label="${i+1}, ${nm[c]}"`:''}>${i+1}</span>`}).join('')}</div>
  <p class="dim calk stc"><span><i class="on"></i>Opened</span><span><i class="fz"></i>Freeze used</span><span><i class="aw"></i>Day off</span></p>`;
}
function streak(k){
  const s=prefs.ds;if(!s)return;if(k!==1)stM=0;const[n,p,f]=dsNext(s.n);
  open(bar('Day streak')+`<div class="sth">${flame('')}<div><b class="big">${dsN(s.n,'day')}</b><p class="dim">${awayOn(today())?'Paused while you are away':`${dsN(n,'more day')}: +${p} shards${f&&(s.z||0)<2?' and a freeze':''}`}</p></div></div>
  ${dsCal()}<section class="nums st3"><p><b>${s.b}</b>Best</p><p><b>${s.t}</b>Days in all</p><p><b>${s.z||0} of 2</b>Freezes</p></section>
  ${dsFold('st1','Weekends and time away',`<div class="card tdl">${woRow()}<button class="tdr" data-a="awopen"><span class="sp"><b>Going away?</b><span class="dim">Block out the days and your streak waits for you</span></span><i class="chev"></i></button></div>`)}
  ${dsFold('st2','How it works and rewards',`<p>Open the app once a day and your streak goes up. Rest days count too, you don't have to train.</p><p style="margin-block:8px">Every 7 days you get a freeze. If you miss a day, a freeze is used and your streak stays.</p>${DSM.map(([n,p])=>`<div class="fd"><span class="${s.b>=n?'acc':''}">${n} days</span><b>${s.b>=n?'Reached':`+${p} shards`}</b></div>`).join('')}<p class="dim" style="margin-top:8px">Each full week in between pays 10 shards. Spend them in the chest shop.</p>`)}`);
}
/* ---- friends and duels. Kept in gym.net on this phone: {uid, rt, code, fr:{uid:their last totals}, asks, du:{id:duel}, sent} ---- */
let net=ls.get('net',null),syncing=null,syncAt=0,netErr='',said=false;const told=m=>{said=true;toast(m)};
const keepNet=()=>ls.set('net',net),DAY_=864e5;
const DKIND={pts:['Points','10 a set, up to 25 sets a day. 50 for each day you train and 25 for a personal best, up to 3 a day. Fair at any strength.'],sets:['Most sets','Every 5 minutes of cardio counts as a set.'],vol:['Weight moved','Weight times reps, added up.'],days:['Days trained','Whoever trains on more days wins.'],min:['Cardio minutes','Walks, runs, bikes and sports.']},DLEN=[1,3,7,14,30];
const duelPay=d=>d<3?5:d<7?10:d<14?20:d<30?30:60,dEnd=x=>x.s+x.d*DAY_,dTxt=(k,v)=>k==='vol'?mass(v):`${fmt(v)} ${k==='pts'?'points':k==='min'?'min':k==='days'?(v===1?'day':'days'):v===1?'set':'sets'}`,dName=d=>d===1?'1 day':d+' days';
/* a score only counts workouts started inside the duel */
function dScore(k,from,to){
  const l=hist().filter(w=>w.start>=from&&w.start<to),pr=derive().prOf,by={};let vol=0,min=0;
  for(const w of l){const o=by[ymd(w.start)]??={s:0,p:0};o.p+=(pr[w.id]||[]).length;for(const e of w.ex){const i=info(e.n);for(const s of flat(e.sets)){o.s+=setN(e.n,s);if(i.c)min+=s.r;else if(!i.s)vol+=kg(s.w,w.unit)*s.r}}}
  const d=Object.values(by);return Math.round(k==='vol'?vol:k==='min'?min:k==='days'?d.length:k==='sets'?d.reduce((a,o)=>a+o.s,0):d.reduce((a,o)=>a+Math.min(25,o.s)*10+50+Math.min(3,o.p)*25,0));
}
const vsN=w=>Object.values(VS).filter(v=>v.w===w).length,myName=()=>prefs.nick||'Gym hero';
function myCard(){const d=derive(),m=d.wk[weekNo(Date.now())]||blankM(),l=hist()[0];return{n:myName(),f:[...Object.keys(net.fr),...(d.tw.f&&Object.keys(net.fr).length<50?['T:'+d.tw.f]:[]),...(prefs.tro&&Object.keys(net.fr).length<49?[troOut()]:[])],r:rankOf(d.rx),st:d.st,x:d.xp,ds:prefs.ds?.n||0,w:d.all.w,w7:m.w,s7:m.sets,v7:Math.round(m.vol),l:l?l.start:0,dw:vsN(1),dl:vsN(-1)}}
/* what comes from a friend's phone is checked before it is shown */
const seeCard=o=>{const i=(k,m=1e12)=>Math.min(m,Math.max(0,Math.round(+o[k]||0)));return{n:String(o.n||'Friend').slice(0,18),r:i('r',RANKS.length-1),st:i('st',99),x:i('x'),ds:i('ds',99999),w:i('w'),w7:i('w7',999),s7:i('s7',9999),v7:i('v7'),l:i('l',1e14),u:i('u',1e14),dw:i('dw',9999),dl:i('dl',9999),tw:Math.min(ADV.FL,+(Array.isArray(o.f)?o.f:[]).map(x=>/^T:(\d{1,3})$/.exec(x)?.[1]).find(Boolean)||0),tr:troIn((Array.isArray(o.f)?o.f:[]).find(x=>typeof x==='string'&&x.startsWith('R:'))),ok:1}};
const seeDuel=o=>DKIND[o.k]&&o.a&&o.b&&['open','on','no'].includes(o.st)?{id:String(o.id),a:String(o.a),b:String(o.b),na:String(o.na||'Friend').slice(0,18),nb:String(o.nb||'Friend').slice(0,18),k:o.k,d:Math.min(30,Math.max(1,+o.d||1)),st:o.st,...Object.fromEntries(['t','s','sa','sb','ua','ub','fa','fb'].map(k=>[k,Math.max(0,+o[k]||0)]))}:null;
const mineA=x=>x.a===net.uid,foe=x=>mineA(x)?{u:x.b,n:net.fr[x.b]?.n||x.nb,s:x.sb,at:x.ub}:{u:x.a,n:net.fr[x.a]?.n||x.na,s:x.sa,at:x.ua},meS=x=>x.st==='on'?dScore(x.k,x.s,dEnd(x)):0;
const duels_=()=>net?Object.values(net.du||{}).filter(x=>!VS[x.id]).sort((a,b)=>b.t-a.t):[],asked=()=>duels_().filter(x=>x.st==='open'&&!mineA(x)),liveD=()=>duels_().filter(x=>x.st==='on');
const netNew=()=>net&&NET.ready()&&xon('fr')?(net.asks||[]).length+asked().length:0;
/* at most one at a time, and not more often than every `gap` seconds */
function sync(gap=0,loud){
  if(!net||!NET.ready())return Promise.resolve();if(syncing)return syncing;if(Date.now()-syncAt<gap*1e3)return Promise.resolve();
  said=false;syncAt=Date.now();return syncing=syncNow().then(()=>{netErr='';if(loud&&!said)toast('Up to date')},e=>{if(!net)return;netErr=e.code===429?'Too busy right now. It tries again later.':e.code?'Something went wrong online. It tries again later.':'No connection. Showing the last scores.';if(loud)toast(netErr)}).finally(()=>{syncing=null;if(net)keepNet();if(!act.w&&!dlg.open&&!/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)&&(tab==='train'||tab==='quests'&&(qv==='friends'||qv==='quests')))keepAt(render);else badge()});
}
const keepAt=f=>{const y=scrollY;f();scrollTo(0,y)};
async function pushMe(force){const c=myCard(),j=JSON.stringify(c);if(!force&&j===net.sent&&Date.now()-(net.sentAt||0)<6*36e5)return;const was=net.sentN;await NET.write(net,[['users/'+net.uid,{...c,u:Date.now()}],...(was!==c.n?[['codes/'+net.code,{u:net.uid,n:c.n}]]:[])]);net.sent=j;net.sentAt=Date.now();net.sentN=c.n}
async function syncNow(){
  const N=net,own=()=>{if(net!==N)throw Object.assign(new Error('off'),{code:1})};
  await pushMe();own();const ids=Object.keys(net.fr),[asks,du,...cards]=await Promise.all([NET.find(net,'asks','to','EQUAL',net.uid),NET.find(net,'duels','p','ARRAY_CONTAINS',net.uid),...ids.map(u=>NET.get(net,'users/'+u))]);own();
  ids.forEach((u,i)=>{const o=net.fr[u];if(!o)return;if(cards[i]){if(o.ok===0)told(`${String(cards[i].n).slice(0,18)} is now your friend`);net.fr[u]=seeCard(cards[i])}else if(o.ok)net.fr[u]={...o,ok:2}});   // ok: 0 waiting, 1 sharing, 2 stopped sharing
  const known=asks.filter(a=>net.fr[a.from]);net.asks=asks.filter(a=>a.from&&!net.fr[a.from]).map(a=>({u:String(a.from),n:String(a.n||'Someone').slice(0,18)}));
  const now=Date.now(),w=known.map(a=>['asks/'+net.uid+'_'+a.from]),done=[],L={};
  for(const x of du.map(seeDuel).filter(Boolean)){
    const A=mineA(x),was=net.du?.[x.id];
    if(x.st==='no'){if(A){w.push(['duels/'+x.id]);if(was?.st==='open')told(`${foe(x).n} said no to the duel`)}continue}
    if(x.st==='open'){if(now-x.t>7*DAY_&&A)w.push(['duels/'+x.id]);else L[x.id]=x;continue}
    if(was?.st==='open'&&A)told(`${foe(x).n} accepted. The duel is on.`);
    const end=dEnd(x),mk=A?'sa':'sb',uk=A?'ua':'ub',fk=A?'fa':'fb',gone=x.fa&&x.fb;let mark={};
    if(now<end+2*DAY_&&x[uk]<end&&!VS[x.id]){const s=meS(x);if(s!==x[mk]||now>=end||!x[uk])mark={[mk]:s,[uk]:now};x[mk]=s;if(now>=end)x[uk]=now}
    const over=now>=end&&(foe(x).at>=end||now>=end+2*DAY_);
    if(over&&!VS[x.id]){const f=foe(x),me=x[mk];done.push([x.id,{n:f.n,k:x.k,d:x.d,t:end,w:Math.sign(me-f.s),m:me,y:f.s}])}
    if((over||VS[x.id])&&!x[fk]){mark[fk]=1;x[fk]=1}
    if(gone||now>end+15*DAY_)w.push(['duels/'+x.id]);else if(Object.keys(mark).length)w.push(['duels/'+x.id,mark,1]);   // both have the result: take it down
    L[x.id]=x;
  }
  net.du=L;keepNet();done.forEach(([id,v])=>save('v/'+id,v));
  /* one by one, so a refused write can't hold up the rest */
  const res=await Promise.allSettled(w.map(x=>NET.write(net,[x])));own();if(done.length){duelOver(done.map(x=>x[1]));await pushMe()}
  const bad=res.find(x=>x.status==='rejected'&&!x.reason.code);if(bad)throw bad.reason;
}
function badge(){const nq=unclaimed().length+chests().length+netNew(),b=document.querySelector('.tabs [data-v=quests]');if(nq)b.dataset.n=nq;else delete b.dataset.n}
function duelOver(l){
  if(!xon('fr'))return;said=true;
  const v=l[0],t=v.w>0?'You won':v.w<0?`${v.n} won`:'A draw';if(act.w||dlg.open)return toast(`Duel over. ${t}.`);
  open(`<div class="win"><h1>${esc(t)}</h1><p style="margin-top:8px">${DKIND[v.k][0]}, ${dName(v.d)} against ${esc(v.n)}</p><div class="dvs"><p><b>${dTxt(v.k,v.m)}</b>You</p><p><b>${dTxt(v.k,v.y)}</b>${esc(v.n)}</p></div>${v.w>0?`<p style="margin-bottom:16px"><b class="acc">+${duelPay(v.d)} shards</b></p>`:''}${l.length>1?`<p class="dim" style="margin-bottom:14px">${l.length-1} more finished. See them under Friends and duels.</p>`:''}<button class="go w" data-a="close">Continue</button></div>`);snd(v.w>0?'fan':'quest');if(v.w>0)sparks(dlg.querySelector('.dvs'),24);
}
const left_=x=>{const h=Math.max(0,dEnd(x)-Date.now())/36e5;return h<=0?'Finished. Waiting for the last score':h<1?'Under an hour left':h<48?`${Math.round(h)} hour${Math.round(h)===1?'':'s'} left`:`${Math.round(h/24)} days left`},ago=t=>{const h=(Date.now()-t)/36e5;return!t?'not yet':h<1?'just now':h<24?`${Math.floor(h)} h ago`:`${Math.floor(h/24)} day${h<48?'':'s'} ago`};
function duelRow(x){const f=foe(x),m=meS(x),t=Math.max(1,m,f.s),b=(n,v,me)=>`<div class="dl ${me?'me':''}"><span>${esc(n)}</span><b>${dTxt(x.k,v)}</b><span class="bar"><i style="width:${v/t*100}%"></i></span></div>`;return`<div class="duel"><div class="row"><h3 class="sp">${DKIND[x.k][0]}, ${dName(x.d)}</h3><b class="${m>f.s?'acc':'dim'}">${m>f.s?'Winning':m<f.s?'Behind':'Level'}</b></div>${b('You',m,1)}${b(f.n,f.s)}<p class="dim">${left_(x)}. ${f.at?`${esc(f.n)}'s score is from ${ago(f.at)}.`:`No score from ${esc(f.n)} yet.`}</p></div>`}
const askRow=x=>`<div class="duel"><h3>${esc(foe(x).n)} challenges you</h3><p>${DKIND[x.k][0]}, ${dName(x.d)}. ${DKIND[x.k][1]} It starts when you accept.</p><div class="row"><button class="go" data-a="dyes" data-v="${esc(x.id)}">Accept</button><button data-a="dno" data-v="${esc(x.id)}">No thanks</button></div></div>`;
const reqRow=r=>`<div class="duel"><h3>${esc(r.n)} wants to be friends</h3><p class="dim">You'll see each other's progress.</p><div class="row"><button class="go" data-a="fyes" data-v="${esc(r.u)}">Accept</button><button data-a="fno" data-v="${esc(r.u)}">No thanks</button></div></div>`;
function duelStrip(){if(!net||!NET.ready()||!xon('fr'))return'';const l=[...(net.asks||[]).map(reqRow),...asked().map(askRow),...liveD().map(duelRow)];return l.length?`<section><div class="row" style="margin-bottom:10px"><h2 class="sp" style="margin:0">Friends and duels</h2><button class="x" data-a="fgo">See all</button></div><div class="card">${l.join('')}</div></section>`:''}
const code_=c=>c.slice(0,4)+' '+c.slice(4);
function vFriends(){
  if(!net)return`<section class="card"><h2 style="margin:0">Train with friends</h2><p>See each other's rank, streak and week, and challenge each other to a duel for a day or up to 30 days.</p><label>Your name, as friends see it<input id="fname" class="w" maxlength="18" autocomplete="off" value="${esc(prefs.nick||'')}" placeholder="Nickname" style="margin-top:6px"></label><button class="go" data-a="fon">Turn on friends</button><p class="dim"><b>Goes online:</b> your nickname, rank, XP, streak, number of workouts, this week's sets and weight moved, when you last trained, and duel scores. Your trophy room too, but only if you open it to them. Only friends you accept can see any of it.</p><p class="dim"><b>Stays on this phone:</b> your exercises, plans, food, body weight, measurements and photos.</p></section>`;
  const me={...myCard(),me:1,ok:1},fr=Object.entries(net.fr).map(([u,o])=>({...o,id:u})),on=fr.filter(o=>o.ok===1),wk=o=>o.me||o.u>=sunday(Date.now()).getTime()?o:{...o,w7:0,s7:0,v7:0},tb=[me,...on].map(wk).sort((a,b)=>b.s7-a.s7||b.w7-a.w7||b.x-a.x),wait=duels_().filter(x=>x.st==='open'&&mineA(x)),past=Object.entries(VS).sort((a,b)=>b[1].t-a[1].t).slice(0,10),live=liveD(),need=[...(net.asks||[]).map(reqRow),...asked().map(askRow)];
  return`${netErr?`<p class="dim" style="margin-bottom:12px">${netErr}</p>`:''}${need.length?`<section><h2>Waiting for you</h2><div class="card">${need.join('')}</div></section>`:''}
  <section><h2>Duels</h2><div class="card">${live.map(duelRow).join('')}${wait.map(x=>`<div class="duel"><div class="row"><span class="sp"><b>${esc(foe(x).n)}</b><span class="dim" style="display:block">${DKIND[x.k][0]}, ${dName(x.d)}. Waiting for an answer.</span></span><button class="x" data-a="dstop" data-v="${esc(x.id)}">Cancel</button></div></div>`).join('')}${live.length||wait.length?'':`<p>${on.length?'No duel running. Challenge someone below.':'Add a friend first, then challenge them to a duel.'}</p>`}${on.length?'<button class="go" data-a="duel" data-v="">New duel</button>':''}</div></section>
  <section><h2>This week</h2><div class="card" style="gap:0">${tb.map((o,i)=>`<button class="fr ${o.me?'me':''}" ${o.me?'disabled':`data-a="friend" data-v="${esc(o.id)}"`}><b class="no_">${i+1}</b>${emblem(o.r)}<span class="sp"><b>${esc(o.n)}${o.me?' (you)':''}${o.st?` <span class="stars">${'★'.repeat(Math.min(5,o.st))}</span>`:''}</b><span class="dim">${RANKS[o.r].n}, ${o.ds} day streak</span></span><span class="num"><b>${fmt(o.s7)}</b><span class="dim">${o.s7===1?'set':'sets'}</span></span></button>`).join('')}${on.length?'':'<p class="dim" style="margin-top:12px">Friends show up here once you both agree.</p>'}</div>${fr.filter(o=>o.ok!==1).map(o=>`<div class="fd"><span>${esc(o.n)}<span class="dim" style="display:block">${o.ok?'Stopped sharing':'Waiting for them to accept'}</span></span><button class="x" data-a="fdrop" data-v="${esc(o.id)}">Remove</button></div>`).join('')}</section>
  <section><h2>Add a friend</h2><div class="card"><p>Your code. Send it to a friend, or type theirs in below.</p><p class="big" style="font-size:38px;letter-spacing:.06em" aria-label="Your friend code">${code_(net.code)}</p><div class="row"><button class="go" data-a="fshare">Send my code</button><button data-a="fcode">Copy</button></div><label>Friend's code<span class="row" style="margin-top:6px"><input id="fcodein" class="sp" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="ABCD 2345"><button data-a="fadd">Add</button></span></label></div></section>
  ${past.length?`<section><h2>Finished duels</h2><div class="card" style="gap:0"><p style="margin-bottom:6px"><b>${vsN(1)}</b> won, <b>${vsN(-1)}</b> lost${vsN(0)?`, <b>${vsN(0)}</b> drawn`:''}</p>${past.map(([,v])=>`<div class="fd"><span><b>${v.w>0?'Beat':v.w<0?'Lost to':'Drew with'} ${esc(v.n)}</b><span class="dim" style="display:block">${DKIND[v.k][0]}, ${dName(v.d)}, ${day(v.t)}</span></span><b>${v.k==='vol'?fmt(Math.round(out(v.m)))+' to '+mass(v.y):v.m+' to '+v.y}</b></div>`).join('')}</div></section>`:''}
  <section class="row"><button data-a="fsync">Refresh</button><button class="x" data-a="foff">Turn off friends</button></section><p class="dim">Last updated ${ago(net.sentAt?syncAt||net.sentAt:0)}. Scores go up when each of you opens the app or finishes a workout.</p>`;
}
const busy=b=>{if(b)b.disabled=true},netFail=(e,b)=>{if(b)b.disabled=false;toast(e?.code?'That could not be done online. Try again in a minute.':'No connection. Try again when you have signal.')};
async function fon(v,i,j,b){
  const n=$('fname').value.trim().slice(0,18);if(!n)return toast('Give yourself a nickname first');busy(b);
  try{const s=await NET.join(),L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';net={...s,code:[...crypto.getRandomValues(new Uint8Array(8))].map(x=>L[x%32]).join(''),fr:{},asks:[],du:{}};save('prefs',{...prefs,nick:n});try{await pushMe(true)}catch(e){NET.leave(s).catch(()=>{});net=null;throw e}keepNet();document.activeElement?.blur();render();toast('Friends are on')}catch(e){netFail(e,b)}
}
function foff(){open(bar('Turn off friends?')+`<p style="margin-block:12px 16px">Your name, totals, code and running duels are deleted online, and friends stop seeing you. Your workouts, XP and finished duels stay on this phone. If you turn it on again you get a new code.</p><div class="row"><button class="go" data-a="foffgo">Turn off and delete</button><button data-a="close">Keep it on</button></div>`)}
async function foffgo(v,i,j,b){
  busy(b);const s=net;try{await syncing;const[asks,du]=await Promise.all([NET.find(s,'asks','to','EQUAL',s.uid),NET.find(s,'duels','p','ARRAY_CONTAINS',s.uid)]);
    await Promise.allSettled([...asks.map(a=>['asks/'+a.id]),...Object.keys(s.fr).map(u=>['asks/'+u+'_'+s.uid]),...du.map(x=>x.st==='on'?['duels/'+x.id,x.a===s.uid?{fa:1}:{fb:1},1]:['duels/'+x.id])].map(x=>NET.write(s,[x])));
    await NET.write(s,[['codes/'+s.code],['users/'+s.uid]]);await NET.leave(s).catch(()=>{});net=null;ls.set('net',null);dlg.close();render();toast('Friends are off. Your data online is deleted.')}catch(e){netFail(e,b)}
}
const shareTxt=()=>`Train with me on MDS. Get the app: https://mdimaria778.github.io/Jimaxing/ Then open Quests, Friends and duels, and add my code: ${code_(net.code)}`;
function fcode(){navigator.clipboard?.writeText(net.code).then(()=>toast('Code copied'),()=>toast('Your code is '+code_(net.code)))}
function fshare(){if(navigator.share)navigator.share({text:shareTxt()}).catch(()=>{});else navigator.clipboard?.writeText(shareTxt()).then(()=>toast('Message copied. Paste it to a friend.'),()=>toast('Your code is '+code_(net.code)))}
async function fadd(v,i,j,b){
  const c=$('fcodein').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!/^[A-Z2-9]{8}$/.test(c))return toast('Check the code. It has 8 letters and numbers.');if(c===net.code)return toast('That is your own code');
  busy(b);try{const o=await NET.get(net,'codes/'+c);if(!o?.u){b.disabled=false;return toast('No one has that code. Check it with your friend.')}if(net.fr[o.u]?.ok===1){b.disabled=false;return toast('Already your friend')}if(Object.keys(net.fr).length>=50){b.disabled=false;return toast('That is the most friends you can have')}
    await befriend(o.u,o.n);const hadAsk=(net.asks||[]).some(a=>a.u===o.u);await NET.write(net,[['asks/'+o.u+'_'+net.uid,{to:o.u,from:net.uid,n:myName(),t:Date.now()}]]);document.activeElement?.blur();await syncing;await sync(0);render();if(!hadAsk&&net.fr[o.u]?.ok!==1)toast(`Request sent to ${String(o.n).slice(0,18)}`)}catch(e){netFail(e,b)}
}
async function befriend(u,n){const had=net.fr[u];net.fr[u]={n:String(n||'Friend').slice(0,18),r:0,ok:0};try{await pushMe(true)}catch(e){if(had)net.fr[u]=had;else delete net.fr[u];throw e}keepNet()}
async function fyes(u,i,j,b){busy(b);try{const a=net.asks.find(x=>x.u===u);await befriend(u,a?.n);net.fr[u].ok=3;await NET.write(net,[['asks/'+net.uid+'_'+u]]);net.asks=net.asks.filter(x=>x.u!==u);await syncing;await sync(0);render();toast(`You and ${net.fr[u]?.n} are friends`)}catch(e){netFail(e,b)}}
async function fno(u,i,j,b){busy(b);try{await NET.write(net,[['asks/'+net.uid+'_'+u]]);net.asks=net.asks.filter(x=>x.u!==u);keepNet();render()}catch(e){netFail(e,b)}}
async function fdrop(u,i,j,b){const was=net.fr[u];busy(b);delete net.fr[u];try{await pushMe(true);NET.write(net,[['asks/'+u+'_'+net.uid]]).catch(()=>{});keepNet();dlg.close();render();toast(`${was.n} removed. They can't see you any more.`)}catch(e){net.fr[u]=was;netFail(e,b)}}
function friend(u){
  const o=net.fr[u];if(!o)return;const m=myCard(),old=o.u<sunday(Date.now()).getTime(),R=(l,a,b,f=fmt)=>`<tr><th scope="row">${l}</th><td class="${a>b?'acc':''}">${f(a)}</td><td class="${b>a?'acc':''}">${f(b)}</td></tr>`,vs=Object.values(VS).filter(v=>v.n===o.n);
  open(bar(esc(o.n))+`<div class="win"><div style="max-width:110px;margin:8px auto">${emblem(o.r)}</div><p><b>${RANKS[o.r].n}</b>${o.st?` <span class="stars">${'★'.repeat(Math.min(5,o.st))}</span>`:''}</p><p class="dim">${o.l?'Last trained '+ago(o.l):'No workouts yet'}</p></div>
  <table class="cmp"><thead><tr><td></td><th scope="col">You</th><th scope="col">${esc(o.n)}</th></tr></thead><tbody>${R('XP',m.x,o.x)}${R('Day streak',m.ds,o.ds)}${R('Workouts',m.w,o.w)}${R('This week: workouts',m.w7,old?0:o.w7)}${R('This week: sets',m.s7,old?0:o.s7)}${R('This week: moved',m.v7,old?0:o.v7,mass)}${R('Tower floor',derive().tw.f,o.tw||0)}${R('Duels won',m.dw,o.dw)}</tbody></table>
  ${vs.length?`<p style="margin-top:12px">Against each other: you ${vs.filter(v=>v.w>0).length}, ${esc(o.n)} ${vs.filter(v=>v.w<0).length}.</p>`:''}${o.tr?`<button class="w" data-a="visit" data-v="${esc(u)}" style="margin-top:16px">Visit the trophy room</button>`:''}<div class="row" style="margin-top:16px"><button class="go sp" data-a="duel" data-v="${esc(u)}">Challenge to a duel</button><button class="x" data-a="fdrop" data-v="${esc(u)}">Remove friend</button></div>`);
}
let nd={u:'',k:'pts',d:7};
function duel(u){if(u)nd.u=u;const on=Object.entries(net.fr).filter(x=>x[1].ok===1);if(!on.some(x=>x[0]===nd.u))nd.u=on[0]?.[0];if(!nd.u)return;if(nd.k==='days'&&nd.d<3)nd.d=7;
  open(bar('New duel')+`${on.length>1?`<label style="display:block;margin-top:12px">Against<select id="dfoe" style="margin-top:6px;width:100%">${on.map(([k,o])=>`<option value="${esc(k)}" ${k===nd.u?'selected':''}>${esc(o.n)}</option>`).join('')}</select></label>`:`<p style="margin-top:12px">Against <b>${esc(on[0][1].n)}</b></p>`}
  <section><h2>How long</h2><div class="hand">${DLEN.map(n=>`<button data-a="dd" data-v="${n}" aria-pressed="${n===nd.d}" ${n<3&&nd.k==='days'?'disabled':''}>${dName(n)}</button>`).join('')}</div></section><section><h2>What counts</h2><div class="hand">${Object.entries(DKIND).map(([k,x])=>`<button data-a="dk" data-v="${k}" aria-pressed="${k===nd.k}">${x[0]}</button>`).join('')}</div><p class="dim">${DKIND[nd.k][1]}</p></section>
  <p style="margin-block:14px"><b class="acc">+${duelPay(nd.d)} shards</b> for the winner. The clock starts when they accept, and only workouts started after that count.</p><button class="go w" data-a="dsend">Send challenge</button>`)}
const dk=v=>{nd.k=v;duel()},dd=v=>{nd.d=+v;duel()};
async function dsend(v,i,j,b){
  const o=net.fr[nd.u];if(!o)return;if(duels_().some(x=>foe(x).u===nd.u&&x.k===nd.k))return toast('Already a duel like that with them. Pick something else that counts.');busy(b);
  const id=[...crypto.getRandomValues(new Uint8Array(10))].map(x=>x.toString(16).padStart(2,'0')).join(''),x={a:net.uid,b:nd.u,p:[net.uid,nd.u],na:myName(),nb:o.n,k:nd.k,d:nd.d,t:Date.now(),st:'open',s:0,sa:0,sb:0,ua:0,ub:0,fa:0,fb:0};
  try{await NET.write(net,[['duels/'+id,x]]);net.du[id]=seeDuel({...x,id});keepNet();dlg.close();render();toast(`Challenge sent to ${o.n}`)}catch(e){netFail(e,b)}
}
async function dyes(id,i,j,b){busy(b);const x=net.du[id],s=Date.now();try{await NET.write(net,[['duels/'+id,{st:'on',s},1]]);x.st='on';x.s=s;keepNet();render();snd('start');toast('The duel is on. Good luck.')}catch(e){netFail(e,b);if(e.code)sync(0)}}
async function dno(id,i,j,b){busy(b);try{await NET.write(net,[['duels/'+id,{st:'no',s:0},1]]);delete net.du[id];keepNet();render()}catch(e){netFail(e,b);if(e.code)sync(0)}}
async function dstop(id,i,j,b){busy(b);try{await NET.write(net,[['duels/'+id]]);delete net.du[id];keepNet();render()}catch(e){netFail(e,b);if(e.code)sync(0)}}
/* mystery events */
const EVN={shop:['A merchant is passing through','Every chest in the chest shop costs a quarter less.'],gold:['Golden quest','Do 12 sets in one day.'],star:['Shooting stars','Chests have triple the chance of epic or better.'],storm:['Shard storm','Every workout gives 15 shards instead of 5.']};
const evLeft=e=>e.left?`${e.left+1} days left`:'Last day';
const EVI={shop:'<path d="M20 74L36 40H84L100 74Z" fill="#8f3f38" stroke="#0b0e10" stroke-width="3"/><path d="M36 40H52L46 74H20ZM68 40H84L100 74H74Z" fill="#e8d3a0" stroke="#0b0e10" stroke-width="3"/><rect x="28" y="74" width="64" height="30" fill="#8a5a34" stroke="#0b0e10" stroke-width="3"/><circle cx="60" cy="88" r="8" fill="#ffd34d" stroke="#0b0e10" stroke-width="2"/>',gold:'<path d="M60 10L73 42L108 45L81 67L90 101L60 82L30 101L39 67L12 45L47 42Z" fill="#ffd34d" stroke="#0b0e10" stroke-width="3"/><path d="M60 10L73 42L60 60L47 42Z" fill="#fff3bf"/>',star:'<path d="M18 100L78 40" stroke="#9fd8ff" stroke-width="9" stroke-linecap="round" opacity=".6"/><path d="M34 106L82 58" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="M84 10L91 28L110 30L95 43L100 62L84 52L68 62L73 43L58 30L77 28Z" fill="#fff1b0" stroke="#0b0e10" stroke-width="3"/>',storm:'<path d="M24 58Q16 34 40 32Q50 12 72 24Q100 20 98 46Q110 60 92 64H32Q26 64 24 58Z" fill="#5a6b80" stroke="#0b0e10" stroke-width="3"/><path d="M36 74L44 86L36 98L28 86ZM62 78L70 92L62 106L54 92ZM88 74L96 86L88 98L80 86Z" fill="#8fd8ff" stroke="#0b0e10" stroke-width="2.500"/>'};
function evCard(){
  const e=evNow();if(!e)return'';const done=e.k==='gold'&&derive().items['e'+e.n],n=derive().dy[dayNo(Date.now())]?.sets||0;
  return`<section class="card evt"><svg viewBox="0 0 120 116" aria-hidden="true">${EVI[e.k]}</svg><div><b class="evl">${evLeft(e)}</b><h3>${EVN[e.k][0]}</h3><p class="dim">${EVN[e.k][1]}${e.k==='gold'?done?(done.un?` <b class="acc">Done. +${done.xp} XP waiting</b>`:' <b class="acc">Done</b>'):` Worth ${dbl(GOLD_XP)} XP and ${GOLD_SH} shards. ${Math.min(n,12)} of 12 today.`:''}</p>${e.k==='shop'?'<button class="go" data-a="shop">Open the chest shop</button>':e.k==='star'&&chests().length?'<button class="go" data-a="chest">Open your chest</button>':''}</div></section>`;
}
/* the chest shop: always open, for shards. Every chest holds one thing, and it can be one you already have: see copies and stars. While the merchant is in town everything costs a quarter less.
   What came out is saved like the merchant's things were: 'e/<time>-0' {i, c: price, t} */
const BOX={aura:{n:'Aura chest',p:150,d:'One random aura',c:['#5b3f96','#e2b03c'],b:'<path d="M80 97L83.500 107L94 110L83.500 113L80 124L76.500 113L66 110L76.500 107Z" fill="#ffe9a8" stroke="#0b0e10" stroke-width="1.500"/>'},
  gear:{n:'Gear chest',p:100,d:'One random cape or frame',c:['#2f5f8f','#c3ccd4'],b:'<path d="M69 99L80 96L91 99Q92 116 80 123Q68 116 69 99Z" fill="#dfe8ee" stroke="#0b0e10" stroke-width="1.500"/><path d="M80 96L91 99Q92 116 80 123Z" fill="#9fb0bd"/>'},
  pet:{n:'Egg chest',p:100,d:'One random pet egg',c:['#3f7f4a','#e8c56a'],b:'<path d="M80 96C88 96 91 107 91 113A11 10 0 0 1 69 113C69 107 72 96 80 96Z" fill="#fff3d6" stroke="#0b0e10" stroke-width="1.500"/><circle cx="76" cy="110" r="2.500" fill="#8fce7a"/><circle cx="84" cy="115" r="3" fill="#8fce7a"/><circle cx="82" cy="104" r="1.800" fill="#8fce7a"/>'}};
const boxPic=(k,open,g)=>ART.chest(open,...BOX[k].c,g||'#ffd34d',BOX[k].b),deal=()=>evNow()?.k==='shop',boxP=k=>deal()?Math.floor(BOX[k].p*.15)*5:BOX[k].p,boxCan=()=>{const n=shards(),k=Object.keys(BOX).find(k=>n>=boxP(k));return k?BOX[k].n:''};
const cost=k=>deal()?`<s>${BOX[k].p}</s> ${boxP(k)}`:boxP(k),gemRow=n=>`<div class="gemr">${SHARD}<b class="acc">${fmt(n)}</b><span>shards</span></div>`;
function shop(){
  const n=shards(),e=evNow();
  open(bar('Chest shop')+gemRow(n)+(deal()?`<p class="card" style="margin-bottom:12px"><span><b class="acc">The merchant is in town.</b> Every chest costs a quarter less. ${evLeft(e)}.</span></p>`:'')+Object.entries(BOX).map(([k,b])=>{const all=pool(k),c=boxP(k);return`<button class="card bx" data-a="box" data-v="${k}">${boxPic(k)}<span class="sp"><b>${b.n}</b><span class="dim">${b.d}. ${all.filter(ownsKit).length} of ${all.length} found.</span><span class="bxp ${n>=c?'ok':''}">${SHARD}<b>${cost(k)}</b><span class="dim">${n>=c?'Ready':`${fmt(c-n)} to go`}</span></span>${n<c?`<span class="bar"><i style="width:${pct(n,c)}%"></i></span>`:''}</span><i class="chev"></i></button>`}).join('')+
  `<details class="fold in"><summary>How to get shards</summary><p class="dim" style="padding-bottom:10px">You get 5 for a workout and usually 8 more for doing every exercise in it. Weekly chests give 20 to 40, a monthly boss ${BOSS_SH} and a raid boss ${RAID_SH}. Day streaks, the Tower and seasons give shards too. They only ever come from training and playing.</p></details>
  <button class="w" data-a="stack">Fuse your doubles</button>`);
}
/* games: for when you can't train. Each one is its own page (crab.html, play.html) shown over the app, so nothing here runs inside them. No XP or shards come out of them: those are for training. */
const GP=(c,b)=>`<svg viewBox="0 0 80 80" aria-hidden="true"><rect width="80" height="80" rx="12" fill="${c}"/>${b}</svg>`,GPL=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="11" rx="3" fill="${c}" stroke="#14181a" stroke-width="1.500"/>`;
const GAMES={
  crab:{n:'Crab season',d:'Hold the beach and beat the bosses',b:k=>k>=1?`Best ${Math.floor(k/60)}:${String(Math.floor(k%60)).padStart(2,'0')}`:'',p:GP('#f3c87f','<path d="M0 12A12 12 0 0 1 12 0H68A12 12 0 0 1 80 12V24Q60 32 40 25T0 27Z" fill="#17a2a8"/><g stroke="#b8232c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M24 50L12 46M24 56L11 57M26 61L15 68M56 50L68 46M56 56L69 57M54 61L65 68M27 46L20 36M53 46L60 36"/></g><circle cx="18" cy="31" r="7.500" fill="#f2412f"/><circle cx="62" cy="31" r="7.500" fill="#f2412f"/><path d="M18 31L15 21M62 31L65 21" stroke="#b8232c" stroke-width="3"/><ellipse cx="40" cy="54" rx="19" ry="13.500" fill="#f2412f"/><path d="M34 42V35M46 42V35" stroke="#b8232c" stroke-width="3"/><circle cx="34" cy="33" r="5" fill="#fff"/><circle cx="46" cy="33" r="5" fill="#fff"/><circle cx="34.500" cy="34" r="2.400" fill="#3a1430"/><circle cx="45.500" cy="34" r="2.400" fill="#3a1430"/><path d="M34 57Q40 62 46 57" stroke="#3a1430" stroke-width="2.500" fill="none" stroke-linecap="round"/>')},
  stack:{n:'Plate stack',d:'Build the tallest tower you can',b:k=>`Best ${fmt(k)} plates`,p:GP('#2c4657',GPL(14,64,52,'#3a4247')+GPL(16,52,48,'#d8433b')+GPL(18,40,44,'#2b62c9')+GPL(18,28,40,'#f0b429')+GPL(32,11,40,'#2f9e57'))},
  dash:{n:'Gym dash',d:'Run, jump and duck',b:k=>`Best ${fmt(k)} m`,p:GP('#54305c','<circle cx="60" cy="22" r="11" fill="#f0a05d"/><path d="M0 64H80V68A12 12 0 0 1 68 80H12A12 12 0 0 1 0 68Z" fill="#3d3a44"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M27 41L17 46L10 40" stroke="#a9623a" stroke-width="6"/><path d="M33 27L23 32L17 27" stroke="#a9623a" stroke-width="5"/><path d="M33 26L28 40" stroke="var(--a)" stroke-width="11"/><path d="M28 41L39 43L36 54" stroke="#c97b4a" stroke-width="6.500"/><path d="M34 27L41 34L49 28" stroke="#c97b4a" stroke-width="5"/></g><circle cx="37" cy="16" r="7" fill="#c97b4a"/><path d="M30 14A7 7 0 0 1 44 14Z" fill="#2a1710"/><path d="M56 55A5 5 0 0 1 66 55" fill="none" stroke="#14181a" stroke-width="4"/><circle cx="61" cy="62" r="8" fill="#d8433b" stroke="#14181a" stroke-width="1.500"/>')},
  load:{n:'Load the bar',d:'Make the weight before time runs out',b:k=>`Best ${fmt(k)} lifts`,p:GP('#3b5361','<path d="M5 40H75" stroke="#dfe5e7" stroke-width="5" stroke-linecap="round"/><g stroke="#14181a" stroke-width="1.500"><rect x="19" y="14" width="9" height="52" rx="3" fill="#d8433b"/><rect x="52" y="14" width="9" height="52" rx="3" fill="#d8433b"/><rect x="11" y="21" width="8" height="38" rx="3" fill="#2b62c9"/><rect x="61" y="21" width="8" height="38" rx="3" fill="#2b62c9"/></g>')}};
/* Crab season keeps its own save (crabSave). A copy goes into prefs when you leave it, so it is in your backup and comes back on a new phone */
const crabGet=()=>{try{return cleanCrab(JSON.parse(localStorage.getItem('crabSave')))}catch{return null}},gameB=k=>k==='crab'?(crabGet()||prefs.gm?.crab)?.best:prefs.gm?.[k];
const gameIc='<button class="fl stll" data-a="games" aria-label="Games"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 8H23C28 8 31 20 30 24.500C29 28 25.500 27.500 23 23H9C6.500 27.500 3 28 2 24.500C1 20 4 8 9 8Z" fill="#6f86ff" stroke="#0b0e10" stroke-width="1.500" stroke-linejoin="round"/><path d="M10.500 12V19M7 15.500H14" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/><circle cx="21" cy="17.500" r="2" fill="#ffd34d"/><circle cx="25" cy="13.500" r="2" fill="#ff7f8f"/></svg></button>';
function games(){open(bar('Games')+'<p class="dim" style="margin-bottom:12px">For when you can\'t train. They all work without wifi.</p>'+Object.entries(GAMES).map(([k,x])=>{const b=gameB(k);return`<button class="card bx gmc" data-a="game" data-v="${k}">${x.p}<span class="sp"><b>${x.n}</b><span class="dim">${x.d}</span>${b>0&&x.b(b)?`<span class="acc">${x.b(b)}</span>`:''}</span><i class="chev"></i></button>`}).join(''))}
let gmY=0;
function game(k){if(!GAMES[k]||$('game'))return;if(dlg.open)dlg.close();gmY=scrollY;
  if(k==='crab'&&!crabGet()&&prefs.gm?.crab)try{localStorage.setItem('crabSave',JSON.stringify(prefs.gm.crab))}catch{}
  const q=new URLSearchParams({g:k,a:getComputedStyle(document.documentElement).getPropertyValue('--a').trim().slice(1),u:prefs.unit||'kg',b:prefs.gm?.[k]||0});if(prefs.mute)q.set('m',1);if(still_()||prefs.lite)q.set('c',1);
  const d=document.createElement('div');d.id='game';d.innerHTML=`<iframe title="${GAMES[k].n}" src="${k==='crab'?'crab.html'+(prefs.mute?'#m':''):'play.html#'+q}"></iframe>`;d.dataset.k=k;document.body.append(d);document.body.classList.add('gaming');d.firstChild.onload=()=>d.firstChild.contentWindow?.focus()}
function gameEnd(){const d=$('game');if(!d)return;if(d.dataset.k==='crab'){const c=crabGet();if(c)save('prefs',{gm:{...prefs.gm,crab:c}})}d.remove();document.body.classList.remove('gaming');scrollTo(0,gmY);games()}
addEventListener('message',e=>{const d=e.data,f=$('game');if(!f||e.origin!==location.origin||e.source!==f.firstChild.contentWindow||!d?.mds)return;
  if(d.do==='exit')gameEnd();else if(d.do==='best'&&d.g===f.dataset.k&&d.g!=='crab'&&int_(d.v,1e6)>(prefs.gm?.[d.g]||0))save('prefs',{gm:{...prefs.gm,[d.g]:int_(d.v,1e6)}})});
/* one chest: what your chances are, then open it */
function box(k){
  const b=BOX[k];if(!b)return;const n=shards(),c=boxP(k),o=odds(k),luck=fxNow()?.l;
  open(bar(b.n)+`<div class="win bxw"><div class="chw">${boxPic(k)}</div><p style="margin-block:10px 14px">${b.d}. Get three the same and you can fuse them into a stronger one.</p><button class="go w" data-a="boxgo" data-v="${k}" ${n<c?'disabled':''}>Open for ${cost(k)} shards</button><p class="dim" style="margin-top:8px">${n<c?`You have ${fmt(n)}. ${fmt(c-n)} more to go.`:`You have ${fmt(n)}.`}</p><h3 style="margin-block:18px 8px">Your chances</h3><div class="odds">${o.map((x,t)=>x?`<span style="--c:${ART.TCOL[t]}">${TIER[t]}<b>${pc1(x)}</b></span>`:'').join('')}</div>${luck?`<p class="dim" style="margin-top:12px">Your ${luck}% luck is included.</p>`:''}</div><button class="w" style="margin-top:14px" data-a="shop">Back to the shop</button>`);
}
/* your picture with an aura on, without putting it on */
function tryOn(n){const was=prefs;prefs={...prefs,aura:n};try{return fighter(rankOf(derive().rx))}finally{prefs=was}}
function boxGo(k,_i,_j,b){
  const c=boxP(k),x=dlg.querySelector('.chw');if(!BOX[k]||!x||b.disabled||shards()<c)return;const id=roll(k),had=ownsKit(id);b.disabled=true;const t=tierOf(id),pet=k==='pet',now=Date.now(),y=pet&&rollY();
  save('e/'+now+'-0',{i:id,c,t:now,...(y?{y:1}:{})});const w=dlg.querySelector('.bxw');[...w.children].slice(1).concat(w.nextElementSibling).forEach(q=>q.style.visibility='hidden');x.classList.add('shk');snd('drum');buzz([30,60,30,60,30]);
  const gone=()=>{render();toast(`${kitName(id)}${pet?' egg':''} is yours`)};
  setTimeout(()=>{if(!dlg.open||!x.isConnected)return gone();const col=ART.TCOL[t],[kd,n]=id.split('-');x.classList.remove('shk');x.innerHTML=boxPic(k,1,col)+`<i class="bst" style="--c:${col}"></i>`;snd(t>2||y?'fan':'chest');buzz(t>2?[60,60,60,60,300]:[40,60,90]);sparks(x,18+t*5);if(y)toast('A shiny egg!');
    setTimeout(()=>{if(!dlg.open||!w.isConnected)return gone();const more=shards()>=boxP(k),on=worn(kd)===+n,fu=had&&fuseAt(id)>=0;
      w.nextElementSibling?.remove();w.innerHTML=`<div class="stage itm ${k==='aura'?'aup':''} prize">${pet?petArt(n,0):k==='aura'?tryOn(+n):kitPic(id)}</div><p style="margin-block:10px 4px">${chip(t)}${k==='aura'?` <span class="tier">${KITS.aura[n-1][4]}</span>`:''}${had?'':' <span class="tier new">New</span>'}</p><h2>${esc(kitName(id))}${pet?' egg':''}</h2>${had?againTxt(id):''}<div class="fxs" style="justify-content:center;margin-block:10px 16px">${had?'':pet?`<span>Hatches after ${GROW[0]} workouts</span>`:fxOf(id).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join('')}</div>${fu?`<button class="go w" data-a="merge" data-v="${id}" style="margin-bottom:8px">Fuse them now</button>`:''}${pet||on?'':`<button class="${fu?'':'go '}w" data-a="kit" data-v="${id}" style="margin-bottom:8px">Wear it</button>`}${more?`<button class="w" data-a="box" data-v="${k}" style="margin-bottom:8px">Open another</button>`:''}<button class="w" data-a="shop">Back to the shop</button>`;render()},still_()?500:1100)},950);
}
/* fusing three the same into one with a star. What you wear always uses the best one you have */
const needT=id=>{const c=cn(id);if(c[3])return'It has all three stars.';const f=fuseAt(id);if(f>=0)return`Three${f?` with ${dsN(f,'star')}`:''}, ready to fuse.`;const i=c.slice(0,3).findLastIndex(x=>x>0);return c[0]?`${c[0]} of 3 to fuse.`:i<0?'':`${c[i]} of 3 with ${dsN(i,'star')}.`};
const againTxt=id=>`<p class="agn"><b>You have this one already.</b> <span class="dim">${needT(id)}</span></p>`;
const mergeL=()=>REWARDS.filter(x=>ownsKit(x)),mergeN=()=>mergeL().filter(x=>fuseAt(x)>=0).length;
/* what you hold of one thing, a row for each number of stars */
const starBox=id=>{const c=cn(id);return spare(id)>1||starOf(id)?`<button class="w" style="margin-bottom:8px" data-a="merge" data-v="${id}">${fuseAt(id)>=0?'Fuse':`You have ${spare(id)}. See fusing`}</button>`:''};
function stack(){
  const l=mergeL().filter(x=>spare(x)>1||starOf(x)).sort((a,b)=>(fuseAt(b)>=0)-(fuseAt(a)>=0)||tierOf(b)-tierOf(a)||spare(b)-spare(a));
  open(bar('Fuse')+`<div class="fst">${[1,2,3].map(s=>`<p><span>3 ${s>1?STAR(s-1):'the same'}</span><i class="chev"></i>${STAR(s)}<b>+${Math.round(SMUL[s]*100-100)}%</b></p>`).join('')}</div>${l.length?`<div class="idx three">${l.map(x=>`<button class="ix tb t${tierOf(x)}" style="--c:${ART.TCOL[tierOf(x)]}" data-a="merge" data-v="${x}">${kitPic(x)}${cntB(x)}<b>${esc(kitName(x))}</b>${STAR(starOf(x))}<span class="pct">${cn(x)[3]?'Max':fuseAt(x)>=0?'Ready':(c=>{const i=c.findIndex(y=>y>0);return`${c[i]} of 3`})(cn(x))}</span></button>`).join('')}</div>`:'<p>You have no doubles yet. When a chest gives you something you already have, it shows up here.</p><button class="go w" style="margin-top:14px" data-a="shop">Open the chest shop</button>'}<p class="dim" style="margin-top:14px">Auras, capes, frames and pets from chests can be fused. What you wear always uses your best one.</p>`);
}
function merge(id,_i,_j,_b,hot){
  if(!canStar(id)||!ownsKit(id))return;const c=cn(id),f=fuseAt(id),st=starOf(id),lv=f>=0?f:c.slice(0,3).findIndex(x=>x>0),pet=id.startsWith('pet'),s=pet?Math.max(1,petStage(petN(+id.slice(4)))):1,now=fxOf(id,s),nx=fxOf(id,s,Math.max(st,lv+1));
  open(bar('Fuse')+`<div class="win mrg" style="--c:${ART.TCOL[tierOf(id)]}"><div class="stage itm ${hot?'prize':''}">${kitPic(id)}</div><h2 style="margin-block:10px 4px">${esc(kitName(id))}</h2><p class="stars big">${'★'.repeat(st)}<span class="stars off big">${'★'.repeat(3-st)}</span></p></div>
  ${c[3]?'':`<div class="mg3">${[0,1,2].map(i=>`<span class="${i<c[lv]?'':'mt'}">${i<c[lv]?kitPic(id)+STAR(lv):''}</span>`).join('')}</div><p style="text-align:center;margin-block:8px 14px">${f>=0?`Three${lv?` with ${dsN(lv,'star')}`:' the same'}. Ready to fuse.`:`${c[lv]} of 3${lv?` with ${dsN(lv,'star')}`:''}. ${3-c[lv]} more to go.`}</p>`}
  <div class="fup">${now.map(([x,v],i)=>`<p><span>${FXN[x](v)}</span>${nx[i][1]>v?`<b class="acc">${nx[i][1]}${/[qbla]/.test(x)?'%':''}</b>`:''}</p>`).join('')}</div>
  <p class="dim" style="text-align:center;margin-block:12px">You have ${c.map((x,i)=>x?`${x} ${i?'with '+dsN(i,'star'):'without a star'}`:'').filter(Boolean).join(', ')}.</p>
  ${c[3]?'<p style="text-align:center;margin-bottom:14px"><b class="acc">All three stars.</b> It can\'t get any more.</p>':f>=0?`<button class="go w" data-a="mergego" data-v="${id}" style="margin-bottom:8px">Fuse into ${'★'.repeat(f+1)}</button>`:''}<button class="w" data-a="stack">${f>=0?'Not now':'See everything you can fuse'}</button>`);
}
function mergeGo(id,_i,_j,b){
  const f=canStar(id)?fuseAt(id):-1,g=dlg.querySelector('.mg3');if(f<0||!g||b.disabled)return;dlg.querySelectorAll('button').forEach(x=>x.disabled=true);
  const s=[0,1,2].map(i=>UP[id]?.s?.[i]||0);s[f]++;save('u/'+id,{...UP[id],l:UP[id]?.l||0,s});g.classList.add('go3');snd('drum');buzz([30,60,30,60,30]);
  setTimeout(()=>{render();if(!dlg.open||!g.isConnected)return toast(`${kitName(id)} now has ${dsN(starOf(id),'star')}`);merge(id,0,0,null,true);snd(f>0?'fan':'chest');buzz(f>1?[60,60,60,60,300]:[40,60,90]);sparks(dlg.querySelector('.mrg .stage'),20+f*12)},still_()?60:900);
}
const nameOf=id=>id==='wpn-99'?prefs.fw.n:id.startsWith('wpn')?(scarred(id.slice(4)-1)?'Scarred ':'')+LOOT[id.slice(4)-1][0]:kitName(id),picOf=id=>id==='wpn-99'?REALM.wpic(prefs.fw.s,prefs.fw.c,fwLv()):id.startsWith('wpn')?gearPic(id.slice(4)-1):kitPic(id),ownsG=id=>id==='wpn-99'?!!prefs.fw:id.startsWith('wpn')?has(+id.slice(4)):ownsKit(id);
/* the ten buildings that come with each rank */
function building(v){
  const i=+v,x=ART2.BUILD[i],d=derive(),me=topRank(),ok=i<=me,go={3:['See your boss weapons','boss'],4:['See your gear','mine'],5:['See your pets','pets']}[i];
  open(bar(x[0])+`<div class="win ${ok?'':'no'}" style="--c:${RANKS[i].accent}"><div class="stage itm">${ART2.build(i)}</div><p style="margin-block:12px 16px">${ok?x[1]:`Gets built when you reach ${RANKS[i].n}, at ${fmt(RANKS[i].xp)} XP. ${fmt(RANKS[i].xp-d.xp)} to go.`}</p>${ok&&go?`<button class="go w" data-a="golo" data-v="${go[1]}">${go[0]}</button>`:''}</div>`);
}
/* a pet growing up gets its own moment */
function evolve(n){
  const s=petStage(petN(n));setTimeout(()=>snd('evolve'),200);
  fx(`<div class="kill evo" style="--c:${ART.TCOL[tierOf('pet-'+n)]}"><div class="evw"><span class="a no">${petArt(n,s-1,1)}</span><span class="b">${petArt(n,s)}</span></div><h1>${s===1?`Your ${esc(kitName('pet-'+n).toLowerCase())} hatched!`:`${esc(kitName('pet-'+n))} is ${s===2?'grown':'an elder'} now!`}</h1><p>${s===1?`It learned ${moveOf(n)[0]}.`:`${moveOf(n)[0]} hits harder.`}</p></div>`,3600,el=>setTimeout(()=>el.isConnected&&sparks(el.querySelector('.evw'),22),1500));
}
/* replays: a personal best acted out in slow motion */
const LK=[[/bench|push-up|chest press|dip|fly/i,'bench'],[/deadlift|hip thrust|good morning/i,'dead'],[/squat|leg press|lunge|leg extension|leg curl|step/i,'squat'],[/pull-up|chin-up|pulldown/i,'pull'],[/row|face pull/i,'row'],[/curl/i,'curl'],[/overhead|shoulder press|military|handstand push|pike|raise/i,'ohp']];
const liftK=n=>LK.find(x=>x[0].test(n))?.[1]||(info(n).g==='Legs'?'squat':info(n).g==='Chest'?'bench':info(n).g==='Back'?'row':info(n).g==='Arms'?'curl':'flex');
function replayHtml(n,s){return`<div class="rp"><svg viewBox="24 -16 160 182" aria-hidden="true"><g></g></svg><b class="slow">Slow motion</b>${s.w?`<b class="rw">${fmt(s.w)} ${prefs.unit}</b>`:''}</div>`}
function replayRun(el,n,s){
  const g=el.querySelector('.rp svg g');if(!g)return;const k=liftK(n),r=derive(),c=RANKS[rankOf(r.rx)].gem,v=kg(s.w,act.w?.unit||prefs.unit),o={w:!!s.w,big:Math.min(27,14+Math.sqrt(v||0)*1.15)},dr=t=>g.innerHTML=ART2.lift(k,t,c,o);
  if(still_())return dr(1);const t0=performance.now(),ease=x=>x<0?0:x>1?1:x*x*(3-2*x),down=k==='bench'||k==='squat';
  const f=now=>{if(!g.isConnected)return;const t=(now-t0)/1000;let p,sl=false;if(t<.7)p=down?1-ease(t/.7):0;else if(t<2.9){const x=(t-.7)/2.2;p=x<.28?.34*ease(x/.28):x<.78?.34+.2*(x-.28)/.5+Math.sin(t*40)*.004:.54+.46*ease((x-.78)/.22);sl=x>.28&&x<.78}else p=1;dr(p);el.querySelector('.rp').classList.toggle('sl',sl);el.querySelector('.rp').classList.toggle('done',t>=2.85);if(t<3.1)requestAnimationFrame(f)};requestAnimationFrame(f);
}
function replay(n){const b=top(n);if(!b)return;open(bar('Replay')+`<div class="win"><h2 style="margin-block:12px 4px">${esc(n)}</h2>${replayHtml(n,b)}<p class="big acc" style="font-size:34px;margin-block:8px 14px">${setTxt(b,n)}</p><button class="go w" data-a="replay" data-v="${esc(n)}">Watch again</button><button class="w" style="margin-top:8px" data-a="show" data-v="${esc(n)}">Back to the exercise</button></div>`);snd('open');replayRun(dlg,n,b);setTimeout(()=>{if(dlg.open&&dlg.querySelector('.rp.done'))snd('best')},2900)}
/* the player card: a picture made on the phone. It shows your profile picture if you added one, never bodyweight, food or progress photos */
async function drawCard(){
  const d=derive(),me=rankOf(d.rx),A_=accent(),R_=RANKS[me],pn=worn('pet'),pets=ART.PET.filter((x,i)=>x&&ownsKit('pet-'+(i+1))).length,lifts=names().filter(n=>!info(n).s&&!info(n).c&&top(n)?.w).map(n=>[n,top(n),d.xp&&project(n)?.cur||0]).sort((a,b)=>b[2]-a[2]).slice(0,3),c=document.createElement('canvas');c.width=1080;c.height=1512;const g=c.getContext('2d');
  await Promise.all(['700 80px "Barlow Condensed"','600 80px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f)));
  const im=await Promise.all([svgImg(fighter(me),600,708),svgImg(framed(me).match(/<svg[\s\S]*<\/svg>/)[0],240,240),pn?svgImg(petPic(pn),300,300):null]),big=n=>`700 ${n}px "Barlow Condensed"`,T=(t,x,y,f,col,al='left',mx)=>{g.font=f;g.fillStyle=col;g.textAlign=al;if(mx)while(g.measureText(t).width>mx&&t.length>4)t=t.slice(0,-2).trimEnd()+'…';g.fillText(t,x,y)},rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
  const holo=g.createLinearGradient(0,0,1080,1512);[A_,'#fff3cf',R_.gem,'#bfe9ff',A_,'#ffd0ea',R_.gem].forEach((x,i)=>holo.addColorStop(i/6,x));g.fillStyle='#0b0e10';g.fillRect(0,0,1080,1512);g.fillStyle=holo;rr(18,18,1044,1476,58);g.fill();g.fillStyle=blend('#12171b',A_,.1);rr(42,42,996,1428,40);g.fill();
  g.save();rr(78,190,924,690,26);g.clip();const bg=g.createRadialGradient(540,520,40,540,520,620);bg.addColorStop(0,blend('#1c242a',A_,.62));bg.addColorStop(1,blend('#0c1012',A_,.16));g.fillStyle=bg;g.fillRect(78,190,924,690);g.globalAlpha=.13;g.fillStyle='#fff';for(let k=0;k<18;k++){const a=k/18*Math.PI*2;g.beginPath();g.moveTo(540,540);g.lineTo(540+Math.cos(a)*900,540+Math.sin(a)*900);g.lineTo(540+Math.cos(a+.14)*900,540+Math.sin(a+.14)*900);g.fill()}g.globalAlpha=1;g.drawImage(im[0],262,212,556,656);if(im[2])g.drawImage(im[2],100,612,240,240);
  const shn=g.createLinearGradient(78,190,1002,880);shn.addColorStop(.3,'#ffffff00');shn.addColorStop(.42,'#ffffff30');shn.addColorStop(.46,'#ffffff08');shn.addColorStop(.52,'#ffffff24');shn.addColorStop(.62,'#ffffff00');g.fillStyle=shn;g.fillRect(78,190,924,690);g.restore();g.strokeStyle=holo;g.lineWidth=8;rr(78,190,924,690,26);g.stroke();
  T(prefs.nick||'Gym hero',84,150,big(92),'#f1f4f4','left',620);T(`${fmt(d.xp)} XP`,996,148,big(64),A_,'right');g.drawImage(im[1],800,650,210,210);
  T(`Level ${lvT(lvAt(d.rx))}: ${rankN(d.rx)}`,84,968,big(74),A_);const tt=ttOn(),ti=tt?tt.n:prefs.glow&&vault?vault.title:d.items['a'+prefs.title]?skOf(prefs.title).n:'';if(ti)await Promise.all(['600','800','italic 600','italic 800'].map(w=>document.fonts.load(w+' 40px Raleway',ti).catch(()=>{})));if(tt)ttDraw(g,tt,996,966);else if(ti)T(ti,996,966,'600 36px Raleway','#f1f4f4','right');
  const y=1010;[[d.all.w,'Workouts'],[Object.keys(d.items).filter(k=>/^[mr]\d/.test(k)).length,'Bosses beaten'],[pets,'Pets'],[d.all.prs,'Records']].forEach(([v,l],i)=>{g.fillStyle=blend('#1d252a',A_,.12);rr(84+i*230,y,218,136,20);g.fill();T(fmt(v),193+i*230,y+76,big(68),'#f1f4f4','center');T(l,193+i*230,y+114,'500 26px Barlow','#a9b5bb','center')});
  lifts.forEach(([n,b],i)=>{T(n,84,1222+i*76,'500 36px Barlow','#c7d0d4','left',560);T(`${fmt(b.w)} ${prefs.unit} × ${b.r}`,996,1224+i*76,big(56),'#f1f4f4','right')});if(!lifts.length)T('Best lifts show here after a workout',84,1222,'500 34px Barlow','#a9b5bb');
  T('MDS',540,1446,'600 26px Barlow','#a9b5bb','center');return new Promise(ok=>c.toBlob(ok,'image/png'));
}
async function pcard(){
  const me=rcp={};open(bar('Player card')+`<div class="row" style="margin-block:12px"><input id="nick" class="sp" maxlength="18" placeholder="Name on the card" aria-label="Name on the card" value="${esc(prefs.nick||'')}"><button data-a="nick">Save name</button></div><div class="rc shine"><p class="dim" id="rcw">Drawing your card…</p></div><p class="dim" style="margin-top:8px">It stays on your phone until you share it.</p><button class="go w" data-a="share" id="rcs" disabled style="margin-top:12px">Share or save</button>`);
  try{const b=await drawCard();if(rcp!==me||!dlg.open)return;me.file=new File([b],'player-card.png',{type:'image/png'});if(rurl)URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(b);const im=new Image();im.src=rurl;im.alt='Your player card';$('rcw')?.replaceWith(im);$('rcs').disabled=false}
  catch{if(rcp===me&&$('rcw'))$('rcw').textContent="The card couldn't be drawn on this phone."}
}
const XPHOW=()=>`<div style="margin-top:12px"><p style="margin-bottom:8px"><b>Everything counts double on Saturdays and Sundays.</b></p><p>Finish a workout: 50. Each set: 10, up to 40 sets a workout. For cardio, every 5 minutes counts as a set. Beat a personal best: 40. Reach a lift goal: ${GOAL_XP}. Beat the monthly boss: ${BOSS_XP}. Combos: up to 100 a workout. Reach a skill path step: ${PATH_XP}. Climb a Tower floor: 30, and 150 for every tenth. Beat a raid boss: ${fmt(RAID_XP)}. Beat a holiday boss: ${HOL_XP}. Settle a grudge: ${GRUDGE_XP}. A discovery: 100. Exercise mastery: ${MS_XP.join(', ').replace(/, (\d+)$/,' or $1')}. Hit your water target: 20 a day. Reach your steps goal: ${ST_XP} a day. Finish all your tasks for the day: ${TK_XP}. Quests and the skill tree add the rest. Tap Claim on a finished quest to collect its XP. It waits for you, even after the day or week ends. Rest days don't cost you anything.</p></div>`;
/* extras you can switch off in Settings: prefs.xt {key: 1 on, 2 off}. Off only hides them, nothing is deleted. Tan mode starts off */
const XT={tan:['Tan mode','Tells you when to put sunscreen on again. Under Tools on Train'],step:['Daily steps','The daily quest, the card in Food and the totals in Stats'],water:['Water','The daily quest and the card in Food'],verse:['Bible verse','At the top of Train'],adv:['Adventures','The Tower, season and events under Quests'],fr:['Friends','Only hides it. Friends still see your progress']};
const xon=k=>k==='tan'&&!!sun||(prefs.xt?.[k]||(k==='tan'?2:1))===1,cleanXt=o=>cleanMap(o,(k,v)=>XT[k]&&[1,2].includes(v)?v:null);
/* ---- the verse of the day, from verses.js: a new one each morning, none twice until all of them have been shown */
const quoOf=n=>{const q=VERSE[((n*71+19)%VERSE.length+VERSE.length)%VERSE.length];return{t:q[1],r:q[0].replace('-','–')}},quoNow=()=>quoOf(dayNo(Date.now())),quoSz=t=>t.length<60?'s1':t.length<115?'s2':t.length<190?'s3':'s3 s4';
const orn='<svg class="orn" viewBox="0 0 120 10" aria-hidden="true"><path d="M0 5H48M72 5H120" stroke="currentColor" stroke-width=".8"/><path d="M60 .5L64.500 5L60 9.500L55.500 5Z" fill="currentColor"/><circle cx="51.500" cy="5" r="1.100" fill="currentColor"/><circle cx="68.500" cy="5" r="1.100" fill="currentColor"/></svg>';
const quoteCard=()=>{if(!xon('verse'))return'';const q=quoNow();return`<button class="quo" data-a="quote" aria-label="Verse of the day">${orn}<q class="${quoSz(q.t)}">${q.t}</q><span>${q.r}</span></button>`};
const NKJV='Scripture taken from the New King James Version®. Copyright © 1982 by Thomas Nelson. Used by permission. All rights reserved.';
function quote(){const q=quoNow();open(bar('')+`<div class="quo big_">${orn}<q class="${quoSz(q.t)}">${q.t}</q><span>${q.r}</span><i>New King James Version</i>${orn}</div><button class="w" data-a="qshare">Share this verse</button><p class="dim nkj">${NKJV}</p>`)}
async function qshare(){const q=quoNow(),text=`${/[“”]/.test(q.t)?q.t:`“${q.t}”`}\n${q.r} (NKJV)`;if(navigator.share)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}navigator.clipboard?.writeText(text).then(()=>toast('Verse copied'),()=>toast('Copying was blocked'))}

const troM=()=>(1<<Math.min(8,derive().tm.n))-1;
const grNew=b=>derive().gr.won.filter(i=>!b.gr.won.includes(i)).map(i=>`<div class="card ch" style="margin-bottom:16px;text-align:left">${gearPic(i)}<div><h3>Grudge settled</h3><p class="dim">Your ${LOOT[i][0]} is now the ${nameOf('wpn-'+(i+1))}, 25% stronger. +${GRUDGE_SH} shards.</p></div></div>`).join('');
function grudge(){
  const d=derive(),g=d.gr.on;if(!g)return;
  open(bar(BOSS[g.i][0])+`<div class="win"><div class="stage grd">${grGolem(g)}</div></div><p style="margin-block:12px"><b>It remembers ${day(g.t)}.</b> You finished it off with ${esc(g.x.replace(' (seconds)','').toLowerCase())}. ${REALM.GRUDGE[g.i]}</p><span class="bar"><i style="width:${(1-g.d/g.hp)*100}%;background:#ff5a4a"></i></span><p class="dim" style="margin-top:6px">${mass(g.hp-g.d)} of ${mass(g.hp)} health left. A fifth stronger than your monthly boss.</p>
  <div class="card gwl"><span>${gearPic(g.i)}</span><span class="sp"><b>Scarred ${LOOT[g.i][0]}</b><span class="dim">Beat it again and the weapon you won cracks open and gets 25% stronger. Also ${GRUDGE_XP} XP and ${GRUDGE_SH} shards.</span></span></div><p class="dim" style="margin-top:12px">Every set you do hits it. It has no deadline, it will wait. ${d.gr.won.length?`Grudges settled: ${d.gr.won.length} of 12.`:''}</p>`);
}

/* ---- your own weapon */
let fwD=null;
const fwName=()=>{const e=$('fwn');if(e&&fwD)fwD.n=e.value.slice(0,20)};
function fwork(_v,_i,_j,_b,keep){
  const f=prefs.fw,y=keep?dlg.scrollTop:0;if(!keep){fwD=f?{s:f.s,c:f.c,n:f.n}:{s:0,c:0,n:''};}const l=f?fwLv():1,n=fwN(),nx=REALM.LV[l],pw=REALM.power(l),ch=f&&(f.s!==fwD.s||f.c!==fwD.c||f.n!==fwD.n);
  open(bar('Your own weapon')+`<div class="win"><div class="stage itm fwst" style="--c:${REALM.COL[fwD.c][1]}">${REALM.wpic(fwD.s,fwD.c,l)}</div>${f?`<h2 style="margin-block:8px 2px">Level ${l}${l>9?', the top':''}</h2>${nx?`<span class="bar"><i style="width:${pct(n-REALM.LV[l-1],nx-REALM.LV[l-1])}%"></i></span><p class="dim" style="margin-top:6px">${dsN(nx-n,'more workout')} to level ${l+1}</p>`:''}`:''}<div class="fxs" style="justify-content:center;margin-top:10px">${Object.entries(pw).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join('')}</div></div>
  <section><label>Name<input id="fwn" class="w" maxlength="20" autocomplete="off" value="${esc(fwD.n)}" placeholder="Such as Dawnbreaker" style="margin-top:6px"></label><div class="shp">${REALM.SHAPE.map((x,i)=>`<button data-a="fws" data-v="${i}" aria-pressed="${fwD.s===i}">${REALM.wpic(i,fwD.c,1)}<span>${x}</span></button>`).join('')}</div><div class="cols">${REALM.COL.map((x,i)=>`<button data-a="fwc" data-v="${i}" aria-pressed="${fwD.c===i}" aria-label="${x[0]}" style="--c:${x[1]}"></button>`).join('')}</div></section>
  ${f?`<div class="row">${mine_()?'<button class="sp" data-a="fwgo" data-v="off">Put it away</button>':'<button class="go sp" data-a="fwgo" data-v="on">Equip</button>'}<button class="sp ${mine_()?'go':''}" data-a="fwgo" data-v="save">Save the look</button></div>`:`<button class="go w" data-a="fwgo" data-v="new">Make it</button>`}`);if(keep)dlg.scrollTop=y;
}
const fwRe=()=>fwork(0,0,0,0,true),fws=v=>{fwName();fwD.s=+v;fwRe()},fwc=v=>{fwName();fwD.c=+v;fwRe()};
function fwgo(v){
  fwName();const f=prefs.fw,n=fwD.n.trim()||REALM.SHAPE[fwD.s];
  if(v==='new'){if(f)return;save('prefs',{...prefs,fw:{s:fwD.s,c:fwD.c,n,t:Date.now(),on:1},wpn:null});render();fwork();snd('forge');buzz([60,60,120]);sparks(dlg.querySelector('.stage'),30);return toast(n+' is yours')}
  if(!f)return;if(v==='save'){save('prefs',{...prefs,fw:{...f,s:fwD.s,c:fwD.c,n}});render();fwRe();return toast('Saved')}
  setOn({wpn:v==='on'?99:null});fwRe();toast(v==='on'?f.n+' is in your hands':'Put away');
}

const outPets=()=>ART.PET.map((x,i)=>x&&ownsKit('pet-'+(i+1))&&petStage(petN(i+1))?i+1:0).filter(Boolean);
/* ---- the kingdom: one wood for every set and ten stone for every workout you have ever done. prefs.kd: how many are built */
const kdN=()=>Math.min(REALM.BU.length,prefs.kd||0),kdS=()=>{const n=kdN(),c=REALM.BU.slice(0,n).reduce((a,x)=>a+x[1],0),l=derive().all;return{w:Math.max(0,l.sets-c),s:Math.max(0,l.w*10-c/2)}};
const heroSeg=()=>segR([['loot','Loot'],['map','Map'],['base','Kingdom'],['mast','Mastery']].map(([k,t])=>['qv',k,t,qv===k||k==='mast'&&MAST.includes(qv)]));
const mastSeg=()=>segR([['feats','Feats'],['tree','Skills'],['ranks','Ranks'],['tro','Trophies'],['cards','Cards']].map(([k,t])=>['qv',k,t,qv===k]));
/* one picture: the town built with wood and stone, and in front of it your yard, where each rank adds a building and the pets and trophies are */
const kdArt=n=>{
  const d=derive(),h=new Date().getHours(),night=h<6||h>19,sea=season(),pets=ART.PET.map((x,i)=>x&&ownsKit('pet-'+(i+1))&&petStage(petN(i+1))?i+1:0).filter(Boolean).sort((a,b)=>(worn('pet')===b)-(worn('pet')===a)||tierOf('pet-'+b)-tierOf('pet-'+a)),raids=[...new Set(Object.keys(d.items).filter(k=>/^r\d/.test(k)).map(k=>k.slice(1)%4))];
  return REALM.kingdom(n,{night,sea,c:RANKS[rankOf(d.rx)].accent,still:still_(),yard:ART2.yard({rank:topRank(),night,sea,hero:fighter(rankOf(d.rx)),pets:pets.map(petPic),bosses:[...d.loot].sort((a,b)=>a-b).map(i=>BOSS[i][1]),raids,hol:holAt(Date.now())?.i??-1,oct:new Date().getMonth()===9,stars:d.st})});
};
function vKing(){
  const n=kdN(),x=REALM.BU[n],h=kdS(),ok=x&&h.w>=x[1]&&h.s>=x[1]/2,up=REALM.SIZE.find(q=>q[0]>n),ln=(t,a,b)=>`<div class="h"><span>${t}</span><span class="bar"><i style="width:${pct(a,b)}%"></i></span><span>${fmt(Math.min(a,b))} of ${fmt(b)}</span></div>`;
  const me=topRank(),all=ART2.BUILD.length+REALM.BU.length,tile=(ok,c,act,v,pic,t,sub)=>`<button class="ix tb ${ok?'':'no'}" style="--c:${c}" data-a="${act}" data-v="${v}">${pic}<b>${t}</b><span class="pct">${sub}</span></button>`;
  const L=[...ART2.BUILD.map((b,i)=>[i<=me,tile(i<=me,RANKS[i].accent,'build',i,ART2.build(i),b[0],i<=me?'Built':RANKS[i].n)]),...REALM.BU.map((b,i)=>[i<n,tile(i<n,RANKS[me].accent,'town',i,REALM.bit(i),i<=n?b[0]:'? ? ?',i<n?'Built':i===n?'Next':fmt(b[1])+' wood')])];
  return`<section id="kgd"><div class="row hd2"><h2 class="sp">Your ${REALM.size(n).toLowerCase()}</h2><span class="dim">${me+1+n} of ${all} built</span></div><div class="wx">${kdArt(n)}</div></section>
  ${x?`<section class="card"><div><p class="dim">Next to build</p><h3>${x[0]}</h3><p class="dim">${x[2]}</p></div><div>${ln('Wood',h.w,x[1])}${ln('Stone',h.s,x[1]/2)}</div><button class="go w" data-a="kbuild" ${ok?'':'disabled'}>${ok?'Build it':'Keep training to build it'}</button><p class="dim">Every set you do is 1 wood. Every workout is 10 stone.${up?` ${dsN(up[0]-n,'more building')} and it becomes a ${up[1].toLowerCase()}.`:''}</p></section>`:'<section class="card"><h3>It is finished</h3><p>Everything you see was built by turning up.</p></section>'}
  <section class="card tdl"><button class="tdr" data-a="pcard"><span class="sp"><b>Your player card</b><span class="dim">Your rank and best lifts on one picture to send</span></span><i class="chev"></i></button></section>
  <details class="fold"><summary>All buildings</summary><p class="dim" style="margin-bottom:12px">Each rank adds one by itself. You build the rest with wood and stone.</p><div class="idx three">${L.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).join('')}</div></details>`;
}
/* one town building, tapped in the picture or the list */
function town(v){
  const i=+v,b=REALM.BU[i],n=kdN(),ok=i<n;if(!b)return;
  open(bar(ok||i===n?b[0]:'Not built yet')+`<div class="win ${ok?'':'no'}"><div class="stage itm">${REALM.bit(i)}</div><p style="margin-block:12px 16px">${ok?b[2]:`Takes ${fmt(b[1])} wood and ${fmt(b[1]/2)} stone.${i===n?' It is next.':` ${dsN(i-n,'more building')} to build first.`}`}</p></div>`);
}
function kbuild(){
  const n=kdN(),x=REALM.BU[n],h=kdS();if(!x||h.w<x[1]||h.s<x[1]/2)return;const a=REALM.size(n),b=REALM.size(n+1);save('prefs',{...prefs,kd:n+1});render();snd('forge');buzz([40,40,90]);const e=$('kgd');e?.scrollIntoView({block:'nearest'});if(e)sparks(e.querySelector('.wx'),26);toast(a!==b?`${x[0]} built. You have a ${b.toLowerCase()} now`:x[0]+' built');
}

/* ---- exercise mastery: sets done of each exercise, from the first workout on. Bronze, silver, gold */
const MSN=['Bronze','Silver','Gold'],MSC=['#c98a4b','#c9d4da','#ffd34d'],msL=n=>MS_AT.filter(x=>n>=x).length,exN=n=>n.replace(' (seconds)',''),msAll=()=>Object.entries(derive().ms).filter(x=>x[1]>0).sort((a,b)=>msL(b[1])-msL(a[1])||b[1]-a[1]);
const msB=(n,l)=>`<span class="msb ${l?'':'no_m'} m${l}" style="--m:${MSC[l-1]||'#8d989f'}" aria-hidden="true"><span class="fig">${inner(n)}</span></span>`;
const msBar=c=>{const l=msL(c),a=l?MS_AT[l-1]:0,b=MS_AT[l];return b?`<span class="bar"><i style="width:${pct(c-a,b-a)}%;background:${MSC[l]}"></i></span><span class="dim">${dsN(b-c,'more set')} to ${MSN[l].toLowerCase()}</span>`:`<span class="dim">${dsN(c,'set')} done</span>`};
const msRow=n=>{const c=derive().ms[n]||0;return c?`<button class="card msr" data-a="mastery">${msB(n,msL(c))}<span class="sp"><b>${msL(c)?MSN[msL(c)-1]+' mastery':'Not mastered yet'}</b>${msBar(c)}</span></button>`:''};
const msSum=()=>{const c=[0,0,0];for(const[,n]of msAll())if(msL(n))c[msL(n)-1]++;return c};
function mastery(){
  const l=msAll();open(bar('Exercise mastery')+`<p class="dim" style="margin-block:8px 14px">Every set you've ever done counts. ${MS_AT.map((x,i)=>`${MSN[i]} at ${x}`).join(', ')}. Gold ones go in your trophy room.</p>${l.length?`<div class="idx msg">${l.map(([n,c])=>{const k=msL(c);return`<button class="ix" data-a="show" data-v="${esc(n)}" style="--c:${MSC[k-1]||'#8d989f'}">${msB(n,k)}<b>${esc(exN(n))}</b><span class="pct">${k?MSN[k-1]:Math.floor(pct(c,MS_AT[0]))+'%'}</span><span class="mst">${msBar(c)}</span></button>`}).join('')}</div>`:'<p>Finish a workout and your exercises show up here.</p>'}`);
}
const msNew=b=>{const m=derive().ms;return Object.keys(m).filter(n=>msL(m[n])>msL(b.ms[n]||0)).map(n=>{const k=msL(m[n]);return`<div class="card ch mpn" style="margin-bottom:16px;text-align:left">${msB(n,k)}<div><h3>${k>2?'Exercise mastered':MSN[k-1]+' mastery'}</h3><p class="dim">${esc(exN(n))}, ${dsN(m[n],'set')}.${k>2?' Its badge is in your trophy room.':''}</p></div></div>`}).join('')};

/* ---- time capsules. prefs.cap = [{i, m message, t written, k kind, n exercise, u w weight or r reps, v target, o when it was opened}] */
const capL=()=>prefs.cap||[],capB=(c,all)=>{let b=0;for(const w of hist())if(all||w.end>c.t)for(const e of w.ex)if(e.n===c.n)for(const s of flat(e.sets))b=Math.max(b,c.u==='w'?s.r?kg(s.w,w.unit):0:s.r||0);return b};
const capUn=n=>{const i=info(n);return i.c?'min':i.s?'seconds':'reps'},capG=c=>c.k==='lift'?`${esc(exN(c.n))}, ${c.u==='w'?half(out(c.v))+' '+prefs.unit:fmt(c.v)+' '+capUn(c.n)}`:c.k==='work'?`${fmt(c.v)} workouts in total`:c.k==='lv'?`Reach ${RANKS[c.v].n}`:new Date(c.v).toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'});
const capMet=c=>c.k==='lift'?capB(c)>=c.v-.05:c.k==='work'?derive().all.w>=c.v:c.k==='lv'?topRank()>=c.v:Date.now()>=c.v,capReady=()=>capL().find(c=>!c.o&&capMet(c));
const capPic=o=>`<svg class="cps" viewBox="0 0 120 130" aria-hidden="true"><ellipse cx="60" cy="122" rx="36" ry="6" fill="#0006"/>${o?'<g transform="rotate(-24 78 26)"><path d="M34 26a26 9 0 0 1 52 0v12H34z" fill="#d9a441" stroke="#0b0e10" stroke-width="3" stroke-linejoin="round"/><path d="M34 32h52" stroke="#8a5f1d" stroke-width="3"/></g><path d="M46 28l5-20 26 6-5 30-26 4z" fill="#f4ead2" stroke="#0b0e10" stroke-width="3" stroke-linejoin="round"/><path d="M55 17l14 3M53 24l14 3M52 31l12 2" stroke="#a98750" stroke-width="2.500" stroke-linecap="round"/>':''}<path d="M34 44h52v66a26 9 0 0 1-52 0z" fill="#5f8ea3" stroke="#0b0e10" stroke-width="3" stroke-linejoin="round"/><path d="M41 48h9v62l-9-3z" fill="#a9d3e2"/><path d="M34 52h52M34 104q26 11 52 0" stroke="#d9a441" stroke-width="7" fill="none"/>${o?'':'<path d="M34 44V30a26 12 0 0 1 52 0v14z" fill="#d9a441" stroke="#0b0e10" stroke-width="3" stroke-linejoin="round"/><path d="M42 42V31q2-6 10-8v19z" fill="#f3cf7d"/><path d="M34 44h52" stroke="#8a5f1d" stroke-width="4"/>'}<circle cx="60" cy="78" r="13" fill="#b3301f" stroke="#0b0e10" stroke-width="3"/><path d="M60 70l2.500 5 5.500.700-4 3.800 1 5.500-5-2.700-5 2.700 1-5.500-4-3.800 5.500-.700z" fill="#ffd9a0"/></svg>`;
/* closed capsules and the lists only say when it was written. what it was for shows once it is opened */
const capSent=c=>new Date(c.t).toLocaleDateString('en-US',{day:'numeric',month:'long',year:'numeric'});
function caps(){
  const l=capL(),s=l.filter(c=>!c.o),o=l.filter(c=>c.o).sort((a,b)=>b.o-a.o);
  open(bar('Time capsules')+(l.length?'':`<div class="win"><div class="stage cpt">${capPic()}</div></div>`)+`<p class="dim" style="margin-block:8px 14px">Write to your future self and lock it behind a goal. Nobody can read it until you get there, not even you.</p>${s.map(c=>{const r=capMet(c);return`<div class="card cpr">${capPic()}<div class="sp"><b>${capSent(c)}</b>${r?'<span class="acc">Ready to open</span>':''}</div>${r?`<button class="go" data-a="capopen" data-v="${c.i}">Open</button>`:`<button class="x" data-a="capdel" data-v="${c.i}" aria-label="Throw away the capsule from ${capSent(c)}">×</button>`}</div>`}).join('')}
  ${s.length<10?`<button class="${s.length?'':'go '}w" data-a="capnew" style="margin-block:6px 18px">${l.length?'Write another':'Write one'}</button>`:''}${o.length?`<section><h2>Opened</h2><div class="card" style="gap:0">${o.map(c=>`<button class="fr" data-a="capopen" data-v="${c.i}"><span class="sp"><b>${capSent(c)}</b></span><span aria-hidden="true">›</span></button>`).join('')}</div></section>`:''}`);
}
let capD=null;
const capKeep=()=>{if(!capD)return;for(const[k,id]of[['m','capm'],['n','capn'],['v','capv']])if($(id))capD[k]=$(id).value},capEx=()=>Object.entries(derive().ms).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
function capnew(){const e=capEx();capD={k:e.length?'lift':'work',m:'',n:e[0]||'',v:''};capForm()}
function capForm(){
  const e=capEx(),D_=capD,k=D_.k,me=topRank(),up=RANKS.map((r,i)=>[i,r.n]).filter(x=>x[0]>me),ks=[...(e.length?[['lift','A lift']]:[]),['work','Workouts'],...(up.length?[['lv','A level']]:[]),['day','A date']],c={n:D_.n,u:'w'},w=k==='lift'&&capB(c,true)>0,b=k==='lift'?w?capB(c,true):capB({...c,u:'r'},true):0,tm=new Date();tm.setDate(tm.getDate()+1);
  open(bar('New time capsule')+`<label style="display:block;margin-top:12px">Your message<textarea id="capm" maxlength="600" rows="5" placeholder="Dear future me" style="margin-top:6px">${esc(D_.m)}</textarea></label><h3 style="margin-block:16px 8px">It opens when I reach</h3>${seg3('capk',ks,k)}
  ${k==='lift'?`<div class="form"><label>Exercise<select id="capn">${e.map(n=>`<option value="${esc(n)}" ${n===D_.n?'selected':''}>${esc(exN(n))}</option>`).join('')}</select></label><label>${w?`Weight (${prefs.unit})`:capUn(D_.n)[0].toUpperCase()+capUn(D_.n).slice(1)}<input id="capv" inputmode="decimal" value="${esc(D_.v)}"></label></div><p class="dim" style="margin-top:8px">Your best so far is ${w?half(out(b))+' '+prefs.unit:fmt(b)+' '+capUn(D_.n)}.</p>`:k==='work'?`<label>How many more workouts<input id="capv" class="w" inputmode="numeric" value="${esc(D_.v)}" placeholder="50" style="margin-top:6px"></label>`:k==='lv'?`<label>Level<select id="capv" class="w" style="margin-top:6px">${up.map(([i,n])=>`<option value="${i}" ${String(i)===D_.v?'selected':''}>${n}</option>`).join('')}</select></label>`:`<label>Opens on<input id="capv" class="w" type="date" min="${ymd(+tm)}" value="${esc(D_.v)}" style="margin-top:6px"></label>`}
  <button class="go w" data-a="capseal" style="margin-top:18px">Seal it</button><p class="dim" style="margin-top:10px">Once it's sealed you can't read or change it. It stays on your phone and in your backups.</p>`);
}
const capk=v=>{capKeep();capD.k=v;capD.v='';capForm()};
function capseal(){
  capKeep();const q=capD,m=q.m.trim(),d=derive();if(!m)return toast('Write your message first');let c={i:uid(),m:m.slice(0,600),t:Date.now(),k:q.k};
  if(q.k==='lift'){const w=capB({n:q.n,u:'w'},true)>0,x=num(q.v);if(!(x>0))return toast(w?'Add the weight to hit':'Add the number to hit');c={...c,n:q.n,u:w?'w':'r',v:w?Math.round(kg(x,prefs.unit)*100)/100:Math.round(x)};if(capB(c,true)>=c.v-.05)return toast('You can already do that. Aim higher')}
  else if(q.k==='work'){const x=Math.round(num(q.v||50)||0);if(x<1)return toast('Add how many workouts');c.v=d.all.w+Math.min(5000,x)}
  else if(q.k==='lv')c.v=+q.v;else{const[y,mo,da]=(q.v||'').split('-').map(Number);c.v=y?+new Date(y,mo-1,da):0;if(!(c.v>Date.now()))return toast('Pick a day after today')}
  save('prefs',{...prefs,cap:[...capL(),c]});capD=null;render();caps();snd('forge');buzz([40,40,90]);toast('Sealed. See you there');
}
function capdel(v){const was=prefs.cap,c=capL().find(x=>x.i===v);if(!c)return;const l=was.filter(x=>x!==c);save('prefs',{...prefs,cap:l.length?l:null});render();caps();toast('Capsule thrown away',()=>{save('prefs',{...prefs,cap:was});render();if(dlg.open)caps()})}
function capopen(v){
  const c=capL().find(x=>x.i===v);if(!c||!c.o&&!capMet(c))return;const first=!c.o;if(first){save('prefs',{...prefs,cap:capL().map(x=>x===c?{...c,o:Date.now()}:x)});render()}const o=c.o||Date.now(),n=dsGap(ymd(c.t),ymd(o));
  open(bar(first?'You made it':'Time capsule')+`<div class="win"><div class="stage cpt ${first?'dig':''}">${capPic(true)}</div><h2 style="margin-block:4px 14px">${capG(c)}</h2></div><div class="ltr"><p>${esc(c.m).replace(/\n/g,'<br>')}</p><span>You, ${capSent(c)}</span></div><p class="dim" style="text-align:center;margin-block:14px">${n?`It took you ${dsN(n,'day')}.`:'You did it the same day.'}</p>${first?'<button class="w" data-a="capnew">Write the next one</button>':'<button class="w" data-a="caps">Back</button>'}`);
  if(first){snd('chest');buzz([40,60,120]);sparks(dlg.querySelector('.stage'),30)}
}
const capNew=()=>{const c=capReady();return c?`<div class="card ch mpn" style="margin-bottom:16px;text-align:left">${capPic()}<div><h3>Your time capsule is ready</h3><p class="dim">You wrote yourself something on ${capSent(c)}.</p><button class="go" data-a="capopen" data-v="${c.i}" style="margin-top:10px">Open it</button></div></div>`:''};
/* the first page of Mastery: one card for each thing that grows as you train, with how far along it is */
function vFeats(){
  const m=msSum(),top=msAll()[0],s=capL().filter(c=>!c.o),o=capL().length-s.length,rdy=capReady(),v=derive().all.vol+pastW(),n=thN(),nx=WILD.THING[n],f=findN(),F=WILD.FIND.length,fi=WILD.FIND.findLastIndex((_,i)=>derive().items['O'+i]);
  const c=(a,pic,t,x,sub,p)=>`<button class="card msr ft" data-a="${a}"><span class="ftp">${pic}</span><span class="sp"><b>${t}</b><span class="ftx">${x}</span>${p==null?'':`<span class="bar"><i style="width:${p}%"></i></span>`}<span class="dim">${sub}</span></span><i class="chev"></i></button>`;
  return`<section>${c('things',WILD.pic(WILD.THING[Math.max(0,n-1)][3]).replace('<svg ',n?'<svg ':'<svg style="filter:brightness(0) drop-shadow(0 0 1px #fff)" '),'Lifted so far',mass(v),nx?`${n} of ${WILD.THING.length} things. Next at ${massB(nx[1])}`:'You have lifted every one',nx?pct(v,nx[1]):100)}
  ${c('mastery',top?msB(top[0],msL(top[1])):`<span class="msb no_m m0" style="--m:#8d989f"></span>`,'Exercise mastery',m.some(Boolean)?[2,1,0].filter(i=>m[i]).map(i=>m[i]+' '+MSN[i].toLowerCase()).join(', '):'No medals yet',top?`${esc(exN(top[0]))} is your most practised`:'Every set of an exercise counts')}
  ${c('finds',findPic(Math.max(0,fi),fi>=0),'Discoveries',`${f} of ${F} found`,'Hidden things you stumble on',pct(f,F))}
  ${c('caps',capPic(),'Time capsules',rdy?'One is ready to open':s.length||o?[s.length?s.length+' sealed':'',o?o+' opened':''].filter(Boolean).join(', '):'None yet','Letters to your future self')}</section>`;
}

/* ---- boss tricks. Each monthly boss from January 2027 has one, for workouts from g:9. st: what the month looks like so far {s sets of its group, wk week of the last workout, t when that was, heal} */
const trkOf=mn=>mn>=WILD.T0?WILD.TRB[mn%12]:null,grpSets=(w,g)=>w.ex.reduce((a,e)=>a+(info(e.n).g===g?flat(e.sets).length:0),0);
const trkMul=(mn,w,st)=>{const t=trkOf(mn);if(!t||!w.ex.length)return 1;return t[0]==='shield'?(st?.s||0)+grpSets(w,t[1])>=t[2]?1:.5:t[0]==='mix'?new Set(w.ex.map(e=>info(e.n).g)).size>2?1.3:1:t[0]==='first'?st?.wk===weekNo(w.start)?1:1.5:1};
/* weekdays with no training between two moments, for the bosses that heal */
const idleDays=(a,b)=>{const d=new Date(a);d.setHours(12,0,0,0);let n=0;for(let i=0;i<40;i++){d.setDate(d.getDate()+1);if(ymd(+d)>=ymd(b))break;if(!weekend(+d))n++}return n},healOf=(mn,st,t)=>trkOf(mn)?.[0]==='heal'&&st?.t?Math.min(5,Math.floor(idleDays(st.t,t)/2))*.03:0;
function trkTxt(){
  const mn=monthNo(Date.now()),t=trkOf(mn),s=derive().tk[mn];if(!t)return`<p style="margin-block:6px"><b class="acc">New in January:</b> every boss gets its own trick. First up is the ${BOSS[0][0]}, with a shield that only leg day can break.</p>`;const g=t[1]?.toLowerCase().replace('legs','leg'),n=Math.min(t[2],s?.s||0);
  return`<p style="margin-block:6px"><b class="acc">Its trick: ${WILD.TRN[t[0]].toLowerCase()}.</b> ${{shield:n>=t[2]?`You broke its shield. Everything hits in full.`:`Everything does half damage until you've done ${t[2]} ${g} sets this month. ${n} done.`,heal:'It heals 3% every time you miss two weekdays between workouts. Weekends are safe.',mix:'A workout with three or more muscle groups hits 30% harder.',first:'Your first workout each week catches it asleep and hits 50% harder.',pb:'Every personal best cracks off 2% of its health.'}[t[0]]}${s?.heal?` It has healed ${Math.round(s.heal*100)}% so far.`:''}</p>`;
}

/* ---- hidden discoveries. No clues anywhere in the app */
const findPic=(i,ok)=>`<svg viewBox="0 0 60 60" class="fnd ${ok?'on':''}" aria-hidden="true"><path d="${hexP}"/>${ok?`<g transform="translate(15.500 15.500) scale(1.200)"><path d="${WILD.FIND[i][2]}"/></g>`:''}</svg>`,findN=()=>WILD.FIND.filter((_,i)=>derive().items['O'+i]).length;
function finds(){
  const it=derive().items,l=WILD.FIND.map((f,i)=>[f,i,!!it['O'+i]]).sort((a,b)=>b[2]-a[2]);
  open(bar('Discoveries')+`<p class="dim" style="margin-block:8px 14px">${findN()} of ${l.length} found. There are no clues. You'll know when it happens.</p><div class="idx msg">${l.map(([f,i,ok])=>`<div class="ix fdx">${findPic(i,ok)}<b>${ok?f[0]:'? ? ?'}</b>${ok?`<span class="mst dim">${f[1]}</span>`:''}</div>`).join('')}</div>`);
}
const findNew=b=>{const it=derive().items;return WILD.FIND.map((f,i)=>it['O'+i]&&!b.items['O'+i]?`<div class="card ch mpn" style="margin-bottom:16px;text-align:left">${findPic(i,true)}<div><h3>Discovery: ${f[0]}</h3><p class="dim">${f[1]}</p></div></div>`:'').join('')};

/* ---- everything you have ever lifted, as real things */
/* a weight that can be anything from a book to the universe: huge ones get a word in place of all the noughts */
const BIGN='billion trillion quadrillion quintillion sextillion septillion octillion nonillion decillion undecillion duodecillion tredecillion quattuordecillion quindecillion sexdecillion septendecillion'.split(' '),massB=k=>{const x=out(k),i=Math.min(BIGN.length+2,Math.floor(Math.log10(x)/3+1e-9));return x<10?fmt(Math.round(x*10)/10)+' '+prefs.unit:x<1e9?mass(k):fmt(+(x/10**(i*3)).toPrecision(3))+' '+BIGN[i-3]+' '+prefs.unit};
const thN=()=>{const v=derive().all.vol+pastW();return WILD.THING.filter(t=>v>=t[1]).length};
function things(){
  const v=derive().all.vol+pastW(),n=thN(),x=WILD.THING[n],h=WILD.THING[n-1],k=h?v/h[1]:0;
  open(bar('Lifted so far')+`<div class="win"><p class="big acc" style="font-size:40px;margin-top:10px">${mass(v)}</p><p style="margin-block:4px 12px">${h?`That's ${k>=1.95?fmt(Math.floor(k+.05))+' times the weight of':'heavier than'} <b>${h[4]}</b>.`:'Every set adds to it.'}</p></div>${x?`<p class="dim" style="margin-bottom:6px">Next: something that weighs ${massB(x[1])}</p><span class="bar" style="margin-bottom:16px"><i style="width:${pct(v,x[1])}%"></i></span>`:''}<div class="idx msg">${WILD.THING.map((t,i)=>`<div class="ix fdx ${i<n?'':'no'}" style="--c:#8d989f">${WILD.pic(t[3])}<b>${i<n?t[0]:'? ? ?'}</b><span class="pct">${i<n?massB(t[1]):Math.floor(v/t[1]*100)+'%'}</span>${i<n?`<span class="mst dim">${t[2]}</span>`:''}</div>`).join('')}</div><p class="dim" style="margin-top:12px">Typical weights and best guesses. Nobody has put a mountain on a scale.</p>`);
}
const thNew=b=>{const l=WILD.THING.filter(t=>b.all.vol+pastW()<t[1]&&derive().all.vol+pastW()>=t[1]);return l.slice(-1).map(t=>`<div class="card ch mpn" style="margin-bottom:16px;text-align:left">${WILD.pic(t[3])}<div><h3>You've lifted: ${t[0]}</h3><p class="dim">${massB(t[1])} in total. ${t[2]}${l.length>1?` You passed ${l.length-1} other${l.length>2?'s':''} on the way.`:''}</p></div></div>`).join('')};

/* ---- pet trips. prefs.pv = {n pet, t when it left, w workouts done then}. prefs.tr = {c trips, s souvenirs found, h shards} */
const tripBack=()=>!!prefs.pv&&derive().all.w>prefs.pv.w,tripPets=()=>outPets(),trC=()=>prefs.tr||{c:0,s:0,h:0};
let trS=0;
function trip(){
  const v=prefs.pv,q=trC(),l=tripPets(),keep=WILD.KEEP.filter((_,i)=>q.s>>i&1).length;if(!l.includes(trS))trS=l.includes(worn('pet'))?worn('pet'):l[0]||0;const nm=v?kitName('pet-'+v.n):'';
  open(bar('Pet adventures')+(v?`<div class="win"><div class="stage">${tripBack()?petPic(v.n):`<span class="trw">${WILD.paw}${WILD.paw}${WILD.paw}</span>`}</div><h2 style="margin-block:8px 4px">${tripBack()?nm+' is back':nm+' is out exploring'}</h2><p class="dim" style="margin-bottom:14px">${tripBack()?'It has something to tell you.':'It comes home when you finish your next workout. You still get its bonuses.'}</p>${tripBack()?'<button class="go w" data-a="triphome">Hear about it</button>':''}</div>`:!l.length?`<div class="win"><div class="stage">${petPic(1)}</div><p style="margin-block:12px">Your egg has to hatch before it can explore. ${petLine(1)}.</p></div>`:`<p class="dim" style="margin-block:8px 14px">Send a pet off while you rest. It comes home after your next workout with shards, a story and sometimes a souvenir.</p><div class="idx four">${l.map(n=>`<button class="ix tb t${tierOf('pet-'+n)} ${n===trS?'won':''}" style="--c:${ART.TCOL[tierOf('pet-'+n)]}" data-a="trippick" data-v="${n}" aria-pressed="${n===trS}">${petPic(n)}<b>${kitName('pet-'+n)}</b></button>`).join('')}</div><button class="go w" data-a="tripgo" style="margin-top:14px">Send ${kitName('pet-'+trS)}</button>`)+`<section style="margin-top:20px"><h2>Souvenirs <span class="dim">${keep} of ${WILD.KEEP.length}</span></h2><div class="idx four">${WILD.KEEP.map((k,i)=>{const ok=q.s>>i&1;return`<div class="ix tb ${ok?'':'no'}" style="--c:${ok?'#ffd9a0':'#5d6a72'}">${WILD.pic(k[1])}<b>${ok?k[0]:'? ? ?'}</b></div>`}).join('')}</div></section>`);
}
const trippick=v=>{trS=+v;trip()};
function tripgo(){if(prefs.pv||!tripPets().includes(trS))return;save('prefs',{...prefs,pv:{n:trS,t:Date.now(),w:derive().all.w}});render();trip();snd('pet');toast(kitName('pet-'+trS)+' has set off')}
function triphome(){
  if(!tripBack())return;const v=prefs.pv,q=trC(),r=rnd(Math.floor(v.t/1000)%99991*17+q.c),pay=8+r%8,miss=WILD.KEEP.map((_,i)=>i).filter(i=>!(q.s>>i&1)),got=miss.length&&(!q.c||(r>>>6)%100<45)?miss[(r>>>12)%miss.length]:-1,nm=kitName('pet-'+v.n);
  save('prefs',{...prefs,pv:null,tr:{c:q.c+1,s:q.s|(got<0?0:1<<got),h:q.h+pay}});render();snd('chest');buzz([30,40,80]);
  open(bar(nm+' is back')+`<div class="win"><div class="stage">${petPic(v.n)}</div><p style="font-size:19px;margin-block:12px;text-wrap:balance">${WILD.TRIP[(q.c*5+Math.floor(v.t/864e5))%WILD.TRIP.length].replace('{p}',nm)}</p>${got<0?'':`<div class="card gwl" style="text-align:left"><span class="kp">${WILD.pic(WILD.KEEP[got][1])}</span><span class="sp"><b>${WILD.KEEP[got][0]}</b><span class="dim">It carried this all the way home for you.</span></span></div>`}<p class="big acc" style="font-size:28px;margin-block:14px">+${pay} shards</p><button class="go w" data-a="trip">Send another</button></div>`);sparks(dlg.querySelector('.stage'),20);
}
const tripNew=()=>tripBack()?`<div class="card ch" style="margin-bottom:16px;text-align:left">${petPic(prefs.pv.n)}<div><h3>${kitName('pet-'+prefs.pv.n)} is back</h3><p class="dim">It has been exploring while you were away.</p><button class="go" data-a="triphome" style="margin-top:10px">Hear about it</button></div></div>`:'';

/* ---- gear sets */
const pcOn=x=>{const[k,n]=x.split('-');return onIn(k)===+n},pcOwn=x=>ownsG(x),setNow=()=>WILD.SETS.find(s=>s.p.every(pcOn));
function sets(){
  const l=WILD.SETS.map((s,i)=>[s,i,s.p.filter(pcOwn).length]).sort((a,b)=>b[2]/b[0].p.length-a[2]/a[0].p.length),on=setNow();
  open(bar('Gear sets')+`<p class="dim" style="margin-block:8px 14px">Wear every piece of a set and it switches on a look of its own and an extra bonus.</p>${l.map(([s,i,n])=>{const all=n===s.p.length,q=s===on;return`<div class="card gst ${q?'gon':''}" style="--c:${s.c}"><div class="row"><b class="sp">${n?s.n:'? ? ?'}</b><span class="dim">${n} of ${s.p.length}</span></div><div class="gsp">${s.p.map(x=>{const ok=pcOwn(x);return`<span class="${ok?'':'no'}">${picOf(x)}<i>${ok?esc(nameOf(x)):SLOT[x.split('-')[0]]}</i></span>`}).join('')}</div><div class="fxs">${Object.entries(s.fx).map(([x,v])=>`<span>${FXN[x](v)}</span>`).join('')}</div>${q?'<b class="acc">Wearing it</b>':all?`<button class="go" data-a="setwear" data-v="${i}">Wear it</button>`:''}</div>`}).join('')}`);
}
function setwear(v){const s=WILD.SETS[v];if(!s||!s.p.every(pcOwn))return;const was=wearing();setOn(Object.fromEntries(s.p.map(x=>{const[k,n]=x.split('-');return[k,+n]})));dlg.close();toast(s.n+' is on',()=>setOn(was))}
const setRow=()=>{const s=setNow(),n=WILD.SETS.filter(s=>s.p.every(pcOwn)).length;return`<button class="tdr setr" data-a="sets"><span class="sp"><b>Gear sets</b><span class="dim">${s?`${s.n} is on`:n?dsN(n,'full set')+' ready to wear':'Matching pieces unlock a look and a bonus'}</span></span><i class="chev"></i></button>`};

/* ---- hard mode. prefs.hm = {k which, t first day}. Four blocks of a week, the last one runs to day 30. prefs.hw: fires won, prefs.hl: the one you wear */
const hmS=()=>{const h=prefs.hm;if(!h)return null;const N=WILD.HARD[h.k][1],at=n=>{const d=new Date(h.t);d.setDate(d.getDate()+n);return+d},E=[7,14,21,30],b=E.map((e,i)=>new Set(hist().filter(w=>w.start>=at(E[i-1]||0)&&w.start<at(e)).map(w=>ymd(w.start))).size),now=Date.now(),wk=E.findIndex(e=>now<at(e)),cur=wk<0?4:wk;return{N,b,cur,fail:b.slice(0,cur).some(x=>x<N),win:b.every(x=>x>=N),left:Math.max(0,Math.ceil(((wk<0?0:at(E[wk]))-now)/864e5)),day:Math.min(30,Math.floor((now-h.t)/864e5+.05)+1)}};
const hmState=()=>{const s=hmS();return s?s.fail?'fail':s.win?'win':'on':''};
function hard(){
  const h=prefs.hm,s=hmS(),w=prefs.hw||0,st=hmState(),H=h&&WILD.HARD[h.k];
  open(bar('Hard mode')+(!h?`<p style="margin-block:8px 6px">Make a promise for 30 days and keep it. The fire you win can't be earned any other way.</p><p class="dim" style="margin-bottom:14px">Miss it and you lose nothing. If you're ill or hurt, rest. You can always start again.</p>${WILD.HARD.map((x,i)=>{const ok=w>>i&1;return`<div class="card cpr hrd"><span class="hfi">${WILD.fireIcon(i,!ok)}</span><div class="sp"><b>${x[1]} workouts every week</b><span class="dim">${ok?x[0]+', yours':'Wins the '+x[0].toLowerCase()}</span></div>${ok?`<button data-a="hmwear" data-v="${i}">${prefs.hl===i+1?'Take off':'Wear'}</button>`:`<button class="go" data-a="hmgo" data-v="${i}">Start</button>`}</div>`}).join('')}`:`<div class="win"><div class="stage itm hfi">${WILD.fireIcon(h.k,st!=='win')}</div><h2 style="margin-block:8px 4px">${st==='win'?'You kept your promise':st==='fail'?'Not this time':`Day ${s.day} of 30`}</h2><p class="dim">${H[1]} workouts every week${st==='on'?`. ${s.b[s.cur]>=s.N?'This week is done.':`${dsN(s.N-s.b[s.cur],'more workout')} in the next ${dsN(s.left,'day')}.`}`:'.'}</p></div><div class="hmw">${s.b.map((n,i)=>`<div class="${n>=s.N?'ok':i<s.cur?'bad':i===s.cur?'at':''}"><b>${Math.min(n,s.N)}/${s.N}</b><span>Week ${i+1}</span></div>`).join('')}</div>${st==='win'?`<button class="go w" data-a="hmwin">Take the ${H[0].toLowerCase()}</button>`:st==='fail'?'<p style="margin-bottom:14px">You lost nothing, and every workout still counted.</p><button class="go w" data-a="hmend">Choose again</button>':'<button class="w" data-a="hmend">Stop the promise</button>'}`));
}
function hmgo(v){if(prefs.hm||!WILD.HARD[v])return;const d=new Date();d.setHours(0,0,0,0);save('prefs',{...prefs,hm:{k:+v,t:+d}});render();hard();snd('clink');buzz(60);toast('Promise made. Today is day 1')}
function hmend(){const o=prefs.hm,f=hmState()==='fail';save('prefs',{...prefs,hm:null});render();hard();if(!f)toast('Promise stopped',()=>{save('prefs',{...prefs,hm:o});render();if(dlg.open)hard()})}
function hmwin(){if(hmState()!=='win')return;const k=prefs.hm.k;save('prefs',{...prefs,hm:null,hw:(prefs.hw||0)|1<<k,hl:k+1});render();snd('chest');buzz([40,60,120]);open(bar(WILD.HARD[k][0])+`<div class="win"><div class="stage">${fighter(rankOf(derive().rx))}</div><h1>You did it</h1><p style="margin-block:8px 14px">30 days, and you kept every one of them. The ${WILD.HARD[k][0].toLowerCase()} is yours for good.</p><button class="w" data-a="hard">Back to hard mode</button></div>`);sparks(dlg.querySelector('.stage'),34)}
const hmwear=v=>{if(!((prefs.hw||0)>>v&1))return;save('prefs',{...prefs,hl:prefs.hl===+v+1?null:+v+1});render();hard()};
/* what hard mode and a full set add behind your fighter */
const wildLook=()=>{const s=setNow(),h=prefs.hl;return(h&&(prefs.hw||0)>>(h-1)&1?WILD.fire(h-1):'')+(s?WILD.look(s):'')};

const wildNew=b=>tripNew()+findNew(b)+thNew(b);
const bdRow=()=>{const[m,d]=(prefs.bd||'-').split('-');return`<section class="row"><span class="sp">Birthday (optional)</span><select id="bdd" aria-label="Day"><option value="">Day</option>${[...Array(31)].map((_,i)=>`<option ${+d===i+1?'selected':''}>${i+1}</option>`).join('')}</select><select id="bdm" aria-label="Month"><option value="">Month</option>${[...Array(12)].map((_,i)=>`<option value="${i+1}" ${+m===i+1?'selected':''}>${mName(i,'short')}</option>`).join('')}</select></section>`};

/* ---- daily tasks and the calendar. TK: tasks {id, t text, d first day, r: '' once, 'd' daily, 'k' Monday to Friday, 'w' weekly, e: day it stopped, x: days left out, m: made}.
   TD: by day {x: {task id: 1}, p: what finishing them all paid {x, s}}. It pays once a day, only on the day itself, and is never taken back */
const TK_XP=30,TK_SH=5,TKR=[['','Once'],['d','Daily'],['k','Weekdays'],['w','Weekly']];
let tday=null,tmon=ls.get('tmon',0),trep='',tId=null;
const tDay=()=>tday||today(),dow=k=>new Date(noon(k)).getDay(),tkEnd=()=>new Date().getFullYear()+1+'-12-31',tkMin=()=>{const a=[today(),...Object.values(TK).map(o=>o.d),...hist().slice(-1).map(w=>ymd(w.start))].sort()[0];return a.slice(0,8)+'01'};
/* time away: prefs.aw = [{i id, s first day, e last day, n name}]. Repeating tasks and planned workouts stop for those days. A task set just for one of them stays */
const aways=()=>(prefs.aw||[]).slice().sort((a,b)=>a.s<b.s?-1:1),awayOn=k=>aways().find(a=>k>=a.s&&k<=a.e),awDays=a=>dayNo(noon(a.e))-dayNo(noon(a.s))+1,awTx=a=>a.s===a.e?day(noon(a.s)):`${day(noon(a.s))} to ${day(noon(a.e))}`;
const tkOn=(o,k)=>k>=o.d&&!(o.r&&awayOn(k))&&(!o.e||k<o.e)&&!o.x?.includes(k)&&(o.r==='d'||(o.r==='k'?!weekend(noon(k)):o.r==='w'?dow(k)===dow(o.d):k===o.d));
const tkOf=k=>Object.values(TK).filter(o=>tkOn(o,k)).sort((a,b)=>a.m-b.m||(a.id<b.id?-1:1)),tkDone=(o,k)=>!!TD[k]?.x?.[o.id],tkLeft=k=>tkOf(k).filter(o=>!tkDone(o,k)).length;
const tkOld=()=>Object.values(TK).filter(o=>!o.r&&o.d<today()&&o.d>=shift(today(),-14)&&!tkDone(o,o.d)),tkSh=()=>Object.values(TD).reduce((a,d)=>a+(d.p?.s||0),0);
const tkRep=o=>({d:'Every day',k:'Monday to Friday',w:'Every '+dayName(dow(o.d))})[o.r]||'';
/* the workout for a day: the one you did, or the one your week has planned */
const tkGym=k=>{const w=hist().filter(w=>ymd(w.start)===k);if(w.length)return{w};if(k<today()||awayOn(k)||prefs.wo&&weekend(noon(k)))return{};return{r:routines().filter(r=>!r.off&&r.ex.length&&rday(r)===dow(k))}};
const tkTitle=k=>k===today()?'Today':k===shift(today(),1)?'Tomorrow':k===shift(today(),-1)?'Yesterday':day(noon(k));
const gymRows=k=>{const g=tkGym(k);return g.w?g.w.map(w=>`<button class="tdr" data-a="calday" data-v="${k}"><span class="sp"><b>${esc(w.name)}</b><span class="dim">Done, +${fmt(derive().xpOf[w.id]||0)} XP</span></span><i class="chev"></i></button>`).join(''):(g.r||[]).map(r=>`<button class="tdr" data-a="rview" data-v="${esc(r.id)}"><span class="sp"><b>${esc(r.name)}</b><span class="dim">${dsN(r.ex.length,'exercise')} planned</span></span><i class="chev"></i></button>`).join('')};
/* a skill goal as one row: the step you are on, what finishes it, and when to practise */
const skNext=p=>{const d=new Date().getDay(),i=[1,2,3,4,5,6,7].find(i=>prefs.sk[p.id].includes((d+i)%7));return i===1?'tomorrow':'on '+dayName((d+i)%7)};
const skList=()=>{const l=skGoals(),due=skDue();return l.map(p=>{const x=skPlan(p),by=badFor(x.q[1]),go=due.includes(p)&&!by.length;return`<div class="skq"><button class="tdr" data-a="pg" data-v="path"><span class="sp"><b>${p.n}: ${x.q[0].toLowerCase()}</b><span class="dim">To move on: ${pathDo(x.q)[0].toLowerCase()+pathDo(x.q).slice(1)}.</span><span class="dim ${go?'due':''}">${by.length?`Paused while your ${areaN(by)} recovers`:go?`Practise today: ${skT(x.q[1],x.l)}`:skWeek(p).has(today())?'Practised today':`Next practice ${skNext(p)}`}</span></span>${go?'':'<i class="chev"></i>'}</button>${go?`<button data-a="skgo" data-v="${p.id}">Practise</button>`:''}</div>`}).join('')||'<button class="tdr" data-a="pg" data-v="path"><span class="sp"><b>Pick a skill goal</b><span class="dim">Handstand, front lever, human flag and more</span></span><i class="chev"></i></button>'};
function vTasks(){
  const k=tDay(),T=today(),l=tkOf(k),n=l.filter(o=>tkDone(o,k)).length,paid=TD[k]?.p,old=k===T?tkOld():[],t=new Date(noon(k)),two=x=>dbl(x,noon(k)),aw=awayOn(k);
  const days=tmon?[...Array(new Date(t.getFullYear(),t.getMonth()+1,0).getDate())].map((_,i)=>ymd(new Date(t.getFullYear(),t.getMonth(),i+1,12))):[...Array(7)].map((_,i)=>shift(k,i-dow(k)));
  const cell=d=>{const L=tkOf(d),all=L.length&&L.every(o=>tkDone(o,d)),G=tkGym(d),W=awayOn(d),mark=d>T?L.some(o=>o.r==='w'||!o.r):L.length>0,gym=!!G.w,off=d<tkMin()||d>tkEnd();return`<button class="${all||TD[d]?.p?'on':''} ${d===T?'td':''} ${W?'aw':''}" data-a="tkday" data-v="${d}" aria-pressed="${d===k}" ${off?'disabled':''} aria-label="${day(noon(d))}${L.length?`, ${L.filter(o=>tkDone(o,d)).length} of ${dsN(L.length,'task')} done`:''}${gym?', trained':G.r?.length?', '+esc(G.r[0].name)+' planned':''}${W?', away':''}">${+d.slice(8)}<i>${mark?'<u></u>':''}${gym?'<u class="g"></u>':G.r?.length?'<u class="g p"></u>':''}</i></button>`};
  const lim=n=>{const q=tmon?new Date(t.getFullYear(),t.getMonth()+n,n<0?0+1:1,12):null;return tmon?n<0?ymd(q)<tkMin():ymd(q)>tkEnd():n<0?days[0]<=tkMin():days[6]>=tkEnd()};
  return`<section class="tkc"><div class="row"><button class="ar" data-a="tkmove" data-v="-1" aria-label="${tmon?'Month':'Week'} before" ${lim(-1)?'disabled':''}>‹</button><button class="sp ttl" data-a="tkpick" aria-label="${t.toLocaleDateString('en-US',{month:'long',year:'numeric'})}, pick a month">${t.toLocaleDateString('en-US',{month:'short',year:'numeric'})}<i class="chev"></i></button><button class="ar" data-a="tkmove" data-v="1" aria-label="${tmon?'Month':'Week'} after" ${lim(1)?'disabled':''}>›</button><button data-a="tkmon">${tmon?'Week':'Month'}</button></div>
  <div class="cal tcal">${['S','M','T','W','T','F','S'].map(x=>`<b>${x}</b>`).join('')}${tmon?'<span></span>'.repeat(dow(days[0])):''}${days.map(cell).join('')}</div>${tmon?'<p class="dim calk"><span><i class="on"></i>All done</span><span><i class="tk"></i>Tasks</span><span><i class="gy"></i>Trained</span><span><i class="gy p"></i>Workout planned</span>'+(aways().length?'<span><i class="aw"></i>Away</span>':'')+'</p>':''}</section>
  <section><div class="row hd2"><h2 class="sp">${k===T?'My tasks':tkTitle(k)}</h2>${k===T?'':`<button data-a="tkday" data-v="">Back to today</button>`}</div>
  ${aw?`<div class="card tgl awb"><span class="sp"><b>${aw.n?'Away: '+esc(aw.n):'You\'re away'}</b><span class="dim">${k===aw.e?'Last day.':'Until '+day(noon(aw.e))+'.'} Repeating tasks and your day streak are paused.</span></span><button data-a="awedit" data-v="${aw.i}">Edit</button></div>`:''}${l.length?`<div class="card tkl"><div class="tkp"><div class="row"><b class="sp">${n===l.length?'All done':k>T?dsN(l.length,'task'):`${n} of ${l.length} done`}</b><span class="${paid?'acc':'dim'}">${paid?`+${two(paid.x)} XP, +${paid.s} shards`:k===T?`+${two(TK_XP)} XP and ${TK_SH} shards for all`:''}</span></div><span class="bar"><i style="width:${n/l.length*100}%"></i></span></div>${l.map(o=>{const ok=tkDone(o,k);return`<div class="tsk ${ok?'ok':''}"><button class="tkb" data-a="tktick" data-v="${o.id}" data-i="${k}" role="checkbox" aria-checked="${ok}" aria-label="${esc(o.t)}" ${k>T?'disabled':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></button><button class="tkt" data-a="tkedit" data-v="${o.id}" data-i="${k}" aria-label="Change ${esc(o.t)}"><b>${esc(o.t)}</b>${o.r?`<span class="dim">${tkRep(o)}</span>`:''}</button></div>`}).join('')}</div>`:`<p class="dim" style="margin-bottom:14px">${k<T?'No tasks that day.':aw?'Nothing to do. Enjoy it.':k===T?`Nothing on your list yet. Finish every task in a day to earn ${two(TK_XP)} XP and ${TK_SH} shards.`:'Nothing planned yet.'}</p>`}
  ${old.length?`<div class="card tgl"><span class="sp"><b>${dsN(old.length,'task')} left over</b><span class="dim">${esc(old[0].t)}${old.length>1?` and ${old.length-1} more`:''}</span></span><button data-a="tkbring">Move to today</button></div>`:''}
  ${k<T?'':`<div class="tkn"><div class="row"><input id="tnew" class="sp" maxlength="80" placeholder="Add a task" aria-label="New task" autocomplete="off" enterkeyhint="done"><button class="go" data-a="tkadd">Add</button></div><div class="seg four">${TKR.map(([v,x])=>`<button class="sp" data-a="tkrep" data-v="${v}" aria-pressed="${trep===v}">${x}</button>`).join('')}</div></div>`}</section>
  ${k===T||!gymRows(k)?'':`<section><h2>Gym</h2><div class="card tdl">${gymRows(k)}</div></section>`}${k===T?'':awRow()}`;
}
const awBtn=()=>{const a=aways().find(a=>a.e>=today());return`<button class="tdr" data-a="awopen"><span class="sp"><b>Time away</b><span class="dim">${a?(a.n?esc(a.n)+', ':'')+awTx(a):'Going somewhere? Pause your tasks and streak'}</span></span><i class="chev"></i></button>`},awRow=()=>`<section class="card tdl">${awBtn()}</section>`;
/* awD: the one being changed, or null for a new one */
let awD=null;
function awPage(){
  const T=today(),l=aways().filter(a=>a.e>=T),d=awD&&(prefs.aw||[]).find(a=>a.i===awD),from=d?d.s:tday&&tday>T?tday:T;
  open(bar(d?'Change time away':'Time away')+`<p class="dim" style="margin-block:8px 14px">Your day streak, repeating tasks and planned workouts pause on these days. You can still add a task for just one of them.</p>${l.length&&!d?l.map(a=>`<div class="card cpr"><div class="sp"><b>${a.n?esc(a.n):'Away'}</b><span class="dim">${awTx(a)}, ${dsN(awDays(a),'day')}</span></div><button data-a="awedit" data-v="${a.i}">Edit</button></div>`).join('')+'<h3 style="margin-block:18px 10px">Add another</h3>':''}<div class="form awf"><label>First day away<input type="date" id="aws" value="${from}" min="${d&&d.s<T?d.s:T}" max="${tkEnd()}"></label><label>Last day away<input type="date" id="awe" value="${d?d.e:''}" min="${from}" max="${tkEnd()}"></label><label class="wide">Name (optional)<input id="awn" maxlength="40" placeholder="Holiday" autocomplete="off" value="${d?.n?esc(d.n):''}"></label></div><button class="go w" data-a="awsave" style="margin-top:16px">${d?'Save':'Block out these days'}</button>${d?'<button class="x w" data-a="awdel" style="margin-top:8px">Remove it</button>':''}`);
}
const awSet=(l,m)=>{const o=prefs.aw||null;save('prefs',{...prefs,aw:l.length?l:null});awD=null;dlg.close();render();toast(m,()=>{save('prefs',{...prefs,aw:o});render()})};
function awsave(){
  const T=today(),s=$('aws').value,e=$('awe').value,n=$('awn').value.trim().slice(0,40),l=prefs.aw||[],d=l.find(a=>a.i===awD);
  if(!isDay(s)||!isDay(e))return toast('Pick the first and last day');if(e<s)return toast('Check the dates. The last day is before the first');if(e>tkEnd())return toast('Pick days up to the end of next year');if(s<T&&s!==d?.s)return toast('Pick a first day from today on');
  const a={i:d?.i||Date.now().toString(36),s,e,n};awSet([...l.filter(x=>x!==d),a],d?'Saved':`${dsN(awDays(a),'day')} blocked out`);
}
/* taking one away while you're in it keeps the days already gone */
function awdel(){const T=today(),l=prefs.aw||[],d=l.find(a=>a.i===awD);if(d)awSet([...l.filter(x=>x!==d),...(d.s<T?[{...d,e:d.e<T?d.e:shift(T,-1)}]:[])],'Welcome back. Your tasks are on again')}
const cleanAw=l=>{const o=(Array.isArray(l)?l:[]).filter(a=>a&&/^[a-z0-9]{1,16}$/.test(a.i)&&isDay(a.s)&&isDay(a.e)&&a.s<=a.e).slice(-60).map(a=>({i:a.i,s:a.s,e:a.e,n:String(a.n||'').slice(0,40)}));return o.length?o:null};
/* one line on the Train page, once you use tasks */
const tkRow=()=>{const l=tkOf(today()),n=tkLeft(today());return l.length?`<button class="tdr" data-a="nav" data-v="quests"><span class="sp"><b>Today's tasks</b><span class="dim">${n?`${l.length-n} of ${l.length} done`:'All done'}</span></span><i class="chev"></i></button>`:''};
const tkday=v=>{tday=v&&v!==today()?v:null;render()},tkmove=v=>{const k=tDay(),d=new Date(noon(k));let q=tmon?ymd(new Date(d.getFullYear(),d.getMonth()+ +v,1,12)):shift(k,v*7);if(tmon&&q.slice(0,7)===today().slice(0,7))q=today();q=q<tkMin()?tkMin():q>tkEnd()?tkEnd():q;tkday(q)},tkmon=()=>{tmon=tmon?0:1;ls.set('tmon',tmon);render()};
const tkrep=v=>{const e=$('tnew'),t=e.value,f=document.activeElement===e;trep=v;render();$('tnew').value=t;if(f)$('tnew').focus()};
function tkpick(){
  const a=+tkMin().slice(0,4),b=+tkEnd().slice(0,4),c=tDay().slice(0,7),lo=tkMin().slice(0,7);
  open(bar('Pick a month')+[...Array(b-a+1)].map((_,i)=>b-i).reverse().map(y=>`<section><h2>${y}</h2><div class="tkm">${[...Array(12)].map((_,m)=>{const k=`${y}-${String(m+1).padStart(2,'0')}`;return`<button data-a="tkgo" data-v="${k}" aria-pressed="${k===c}" ${k<lo?'disabled':''}>${mName(m,'short')}</button>`}).join('')}</div></section>`).join(''));
}
const tkgo=v=>{tmon=1;ls.set('tmon',1);dlg.close();tkday(v===today().slice(0,7)?today():v+'-01')};
/* pays when the last task of today is ticked, or when the only ones left are taken off the list */
function tkPay(k){
  const l=tkOf(k);if(k!==today()||TD[k]?.p||!l.length||!l.every(o=>tkDone(o,k)))return false;
  const b=derive();save('i/'+k,{...TD[k],p:{x:TK_XP,s:TK_SH}});render();const n=derive(),el=main.querySelector('.tkp');snd('chest');buzz([30,40,80]);if(el)sparks(el,22);
  if(rankOf(n.rx)>rankOf(b.rx))reward(b,'All tasks done');else toast(`All tasks done. +${dbl(TK_XP)} XP and ${TK_SH} shards`);return true;
}
function tktick(v,_i,_j,b){
  const i=b.dataset.i;  const o=TK[v];if(!o||i>today()||!tkOn(o,i))return;const x={...TD[i]?.x},on=!x[v];if(on)x[v]=1;else delete x[v];save('i/'+i,Object.keys(x).length||TD[i]?.p?{...TD[i],x}:null);render();if(on&&!tkPay(i)){snd('tick');buzz(20)}
}
function tkadd(){
  const e=$('tnew'),t=e.value.trim(),k=tDay();if(!t){e.focus();return toast('Type your task first')}e.value='';
  const id=Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);save('o/'+id,{id,t:t.slice(0,80),d:k,r:trep,m:Date.now()});render();if(!tkOn(TK[id],k))toast('Added. It starts on Monday');$('tnew')?.focus({preventScroll:true});
}
function tkbring(){const l=tkOld(),was=l.map(o=>clone(o));l.forEach(o=>save('o/'+o.id,{...o,d:today()}));render();toast(dsN(l.length,'task')+' moved to today',()=>{was.forEach(o=>save('o/'+o.id,o));render()})}
function tkedit(v,_i,_j,b){
  const i=b.dataset.i;  const o=TK[v];if(!o)return;tId=[v,i,o.r];
  open(bar('Change task')+`<div class="form" style="margin-top:14px"><label class="wide">Task<input id="tke" maxlength="80" value="${esc(o.t)}" autocomplete="off"></label><label class="wide">How often<select id="tkr">${TKR.map(([x])=>`<option value="${x}" ${o.r===x?'selected':''}>${{'':'Just once',d:'Every day',k:'Monday to Friday',w:'Once a week'}[x]}</option>`).join('')}</select></label><label class="wide" id="tkdl">${o.r?'Starts on':'Day'}<input type="date" id="tkd" value="${o.d}" min="${o.d<today()?o.d:today()}" max="${tkEnd()}"></label></div><button class="go w" data-a="tksave" style="margin-top:16px">Save</button><div class="row" style="margin-top:10px">${o.r?`<button class="sp" data-a="tkskip">Skip ${i===today()?'today':'this day'}</button><button class="x sp" data-a="tkdel">Delete for good</button>`:'<button class="x sp" data-a="tkdel">Delete</button>'}</div>`);
}
const tkUndo=(o,m)=>{const T=today();dlg.close();render();if(!tkPay(T))toast(m,()=>{save('o/'+o.id,o);render()})};
function tksave(){
  const o=TK[tId[0]],t=$('tke').value.trim(),d=$('tkd').value,r=$('tkr').value;if(!t)return toast('Type your task first');if(!isDay(d)||d>tkEnd())return toast('Pick a day up to the end of next year');
  /* a new rhythm starts today, so the days already behind you stay as they were */
  const was=clone(o),T=today();if(r!==o.r&&o.r&&o.d<T){save('o/'+o.id,{...o,e:T});const id=Date.now().toString(36)+'z';save('o/'+id,{id,t,d:d<T?T:d,r,m:o.m});if(tkDone(o,T))save('i/'+T,{...TD[T],x:{...TD[T].x,[id]:1}});return tkUndo2(was,id)}
  save('o/'+o.id,{...o,t,d,r});tkUndo(was,'Saved');
}
const tkUndo2=(was,id)=>{dlg.close();render();if(!tkPay(today()))toast('Saved',()=>{save('o/'+id,null);save('o/'+was.id,was);render()})};
function tkskip(){const o=clone(TK[tId[0]]);save('o/'+o.id,{...o,x:[...(o.x||[]),tId[1]]});tkUndo(o,'Skipped')}
/* days already done stay in the calendar */
function tkdel(){const o=clone(TK[tId[0]]),T=today();save('o/'+o.id,o.r&&o.d<T?{...o,e:T}:null);tkUndo(o,'Task deleted')}
const cleanTk=o=>{if(!o||!/^[a-z0-9]{1,16}$/.test(o.id)||typeof o.t!=='string'||!o.t.trim()||!isDay(o.d))return null;return{id:o.id,t:o.t.trim().slice(0,80),d:o.d,r:['d','k','w'].includes(o.r)?o.r:'',m:num(o.m)||0,...(isDay(o.e)?{e:o.e}:{}),...(Array.isArray(o.x)&&o.x.some(isDay)?{x:o.x.filter(isDay).slice(-400)}:{})}};
const cleanTd=v=>{const x=Object.fromEntries(Object.keys(v?.x||{}).filter(k=>/^[a-z0-9]{1,16}$/.test(k)).slice(0,200).map(k=>[k,1])),p=v?.p&&num(v.p.x)>0?{x:Math.min(TK_XP,Math.round(num(v.p.x))),s:Math.min(TK_SH,Math.round(num(v.p.s)||0))}:null;return Object.keys(x).length||p?{x,...(p?{p}:{})}:null};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='tnew'){e.preventDefault();tkadd()}else if(e.key==='Enter'&&e.target.id==='stn'){e.preventDefault();dlg.querySelector('[data-a=stsave]').click()}else if(e.key==='Enter'&&e.target.id==='tke'){e.preventDefault();tksave()}});

/* ---- the trophy room. Your own is worked out here. A friend's comes as one short line of numbers, and is checked before it is shown */
const hvy=()=>{const o={};for(const w of hist())for(const e of w.ex)if(!info(e.n).s&&!info(e.n).c)for(const s of e.sets)if(s.w&&s.r){const k=kg(s.w,w.unit);if(!(o[e.n]>=k))o[e.n]=k}return Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([n,k])=>[n,Math.round(k*10)/10])};
const troMe=()=>{const d=derive(),c=r=>Object.keys(d.items).filter(k=>r.test(k)).length;return{ds:prefs.ds?.b||0,b:[...d.loot].reduce((m,i)=>m|1<<i,0),r:c(/^r\d/),tw:d.tw.f,t:troM(),g:d.gr.won.reduce((m,i)=>m|1<<i,0),kd:kdN(),ar:prefs.ar?.w||0,sk:PATHS.map(P=>pathGot(P)),l:hvy(),w:prefs.fw?[prefs.fw.s,prefs.fw.c,fwLv()]:null}};
const troOut=()=>{const o=troMe();return'R:1;'+[o.ds,o.b,o.r,o.tw,o.t,o.g,o.kd,o.ar,o.sk.join(','),o.l.map(([n,k])=>n.replace(/[;,~]/g,' ').slice(0,30)+'~'+k).join(','),o.w?o.w.join(','):'',msSum()[2]].join(';')};
function troIn(s){
  if(typeof s!=='string'||s.length>400||!s.startsWith('R:1;'))return null;const q=s.slice(4).split(';'),i=(k,m)=>Math.min(m,Math.max(0,Math.round(+q[k]||0))),w=(q[10]||'').split(',').map(Number);
  return{ds:i(0,99999),b:i(1,4095),r:i(2,9999),tw:i(3,ADV.FL),t:i(4,255),g:i(5,4095),kd:i(6,REALM.BU.length),ar:i(7,99999),ms:i(11,999),sk:PATHS.map((P,k)=>Math.min(P.s.length,Math.max(0,Math.round(+(q[8]||'').split(',')[k]||0)))),l:(q[9]||'').split(',').map(x=>x.split('~')).filter(x=>x[0]&&+x[1]>0&&+x[1]<1000).slice(0,3).map(x=>[String(x[0]).slice(0,30),+x[1]]),w:w.length===3&&REALM.SHAPE[w[0]]&&REALM.COL[w[1]]&&w[2]>0&&w[2]<11?w:null};
}
/* mine: false when it is a friend's room. What you have not found yourself stays dark there too */
function troRoom(o,mine){
  const b=BOSS.map((_,i)=>i).filter(i=>o.b>>i&1),me=derive(),mt=troM(),t=REALM.T.map((_,i)=>i).filter(i=>o.t>>i&1),shelf=(h,l,x='')=>l.length?`<section><h2>${h}</h2><div class="shf ${x}">${l.join('')}</div></section>`:'',ob=(p,n,s,c='')=>`<div class="obj ${c}"><span>${p}</span><b>${n}</b>${s?`<span class="dim">${s}</span>`:''}</div>`,num=(p,n,s)=>ob(p,n,s),sk=PATHS.map((P,k)=>[P,o.sk[k]]).filter(x=>x[1]>0);
  const top_=[o.ds?num(flame(o.ds),dsN(o.ds,'day'),'Best streak'):'',o.tw?num(ADV.tower(o.tw),'Floor '+o.tw,'The Tower'):'',o.w?num(REALM.wpic(...o.w),'Level '+o.w[2],REALM.SHAPE[o.w[0]]):'',!mine&&o.ms?num(`<span class="msb m3" style="--m:#ffd34d"><svg viewBox="-6 -6 36 36" fill="none" stroke="#ffd34d" stroke-width="2">${ICON.star}</svg></span>`,dsN(o.ms,'exercise'),'Mastered'):''].filter(Boolean);
  const h=(o.kd?`<div class="wx" style="margin-bottom:20px">${mine?'':REALM.kingdom(o.kd,{sea:season(),still:true})}</div>`:'').replace('<div class="wx" style="margin-bottom:20px"></div>','');
  const r=h+shelf('Heaviest lifts',o.l.map(([n,k],i)=>`<div class="obj plq p${i}"><span>${SHINE.bar(k)}</span><b>${fmt(half(out(k)))} ${prefs.unit}</b><span class="dim">${esc(n)}</span></div>`),'one')+shelf('Greatest moments',top_)+(mine?shelf('Mastered exercises',msAll().filter(x=>msL(x[1])>2).map(([n])=>ob(msB(n,3),esc(exN(n)),'','gld')),'thr'):'')+shelf('Skill goals',sk.map(([P,n])=>ob(fig(P.s[n-1][1]),P.n,n>=P.s.length?'Mastered':`${n} of ${P.s.length} steps`,n>=P.s.length?'gld':'')))+shelf('Bosses beaten',b.map(i=>{const g=o.g>>i&1,k=mine||me.loot.has(i);return ob(`<span class="${k?'':'no'}">${golem(i,.3).replace('</svg>',(g?REALM.scar:'')+'</svg>')}</span>`,k?BOSS[i][0]:'? ? ?',g?'Beaten twice':'','')}),'thr')+shelf('Treasures',t.map(i=>{const k=mine||mt>>i&1;return ob(`<span class="${k?'':'no'}">${REALM.relicT(i)}</span>`,k?REALM.T[i][0]:'? ? ?','')}),'thr');
  return r||'<section class="card"><p>Nothing on the shelves yet. The first good workout fixes that.</p></section>';
}
const vTro=()=>troRoom(troMe(),true)+(NET.ready()&&xon('fr')?`<section class="card"><label class="sw"><span><b>Friends can visit</b><span class="dim">${net?'They see these shelves, with your three heaviest lifts. Off unless you turn it on.':'Turn on friends under Quests first.'}</span></span><input type="checkbox" id="trox" ${prefs.tro?'checked':''} ${net?'':'disabled'}></label></section>`:'');
function visit(u){const o=net?.fr[u];if(!o?.tr)return;open(bar(esc(o.n)+"'s trophy room")+`<div style="margin-top:14px">${troRoom(o.tr,false)}</div>`)}

/* the three bosses in one place. Tap one for the full story */
/* the boss with a grudge, in the list of bosses */
const grGolem=g=>golem(g.i,Math.max(.5,1-g.d/g.hp)).replace('</svg>',REALM.scar+'</svg>'),d_gr=line=>{const g=derive().gr.on;return g?line('grudge',grGolem(g),'Back with a grudge',BOSS[g.i][0],{left:g.hp-g.d,hp:g.hp},'#ff5a4a'):''};
function bosses(){
  const b=bossNow(),r=raidNow(),h=holNow(),line=(a,pic,t,n,x,c)=>`<button class="bl" data-a="${a}"><span class="blp">${pic}</span><span class="sp"><span class="dim">${t}</span><b>${n}</b><span class="bar"><i style="width:${x.dead?0:x.left/x.hp*100}%;background:${c}"></i></span><span class="dim">${x.dead?'Beaten':mass(x.left)+' of health left'}</span></span></button>`;
  return`<section><h2>Bosses</h2><div class="card bls">${line('bossgo',golem(b.i,b.dead?0:b.left/b.hp),'Monthly boss',b.name,b,'var(--a)')}${line('raidgo',ART2.raid(r.i,r.dead?0:r.left/r.hp),'Raid boss, '+dsN(r.days,'day')+' left',r.name,r,ART2.RELIC[r.i][1])}${d_gr(line)}${h?line('holgo',holGolem(h.i,h.dead?0:h.left/h.hp),HOLI[h.i][0]+' boss, '+(h.days===1?'last day':dsN(h.days,'day')+' left'),h.name,h,'#e2503f'):''}<p class="dim">Every set you do hits all of them.</p></div></section>`;
}
/* the folds on Quests that are open. They stay open while the app is */
const qOpen=new Set();document.addEventListener('toggle',e=>{const w=e.target.dataset?.pw;if(w!=null&&e.target.isConnected){if(e.target.open)planO=+w;else if(planO===+w)planO=-1}const k=e.target.dataset?.q;if(k)qOpen[e.target.open?'add':'delete'](k)},true);
/* ---- tan mode: when to put sunscreen on again. Kept on this phone only: {t0 started, at last put on, due, uv, tc degrees C, wet 0 or the minutes on the bottle, r reminded}.
   FDA: at least every 2 hours, and every 40 or 80 minutes (what the label says) when swimming or sweating. Strong UV and heat only ever make the wait shorter */
let sun=(s=>s&&s.t0>0&&s.due>0?s:null)(ls.get('sun',null)),sunEd=false;
const sunMin=(uv,tc,wet)=>Math.min(120,uv>=11?60:uv>=8?90:120,tc>=30?80:120,wet||120);
const sunWhy=s=>{const m=sunMin(s.uv,s.tc,s.wet);return s.wet===m?"you're swimming or sweating":s.uv>=8&&(s.uv>=11?60:90)===m?'the UV is '+uvN(s.uv).toLowerCase():m<120?"it's hot enough to sweat it off":'sunscreen wears off by then'};
const uvN=u=>u<3?'Low':u<6?'Moderate':u<8?'High':u<11?'Very high':'Extreme',sunSet=v=>{sun=v;ls.set('sun',v)},degT=c=>prefs.unit==='kg'?Math.round(c)+'°C':Math.round(c*1.8+32)+'°F';
const sunDur=ms=>{const m=Math.max(0,Math.ceil(ms/6e4));return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')},sunAt=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const sunTx=()=>!sun?'Sunscreen reminders':Date.now()>=sun.due?'Put sunscreen on now':'Reapply in '+sunDur(sun.due-Date.now());
const sunBar=()=>sun&&pgNow()!=='sun'?`<button class="sunb ${Date.now()>=sun.due?'due':''}" data-a="pg" data-v="sun"><b>Tan mode</b><span id="sunb">${sunTx()}</span></button>`:'';
function sunTick(){
  if(!sun)return;const n=Date.now();if(n-sun.t0>12*36e5||ymd(sun.t0)!==ymd(n)){sunSet(null);sunEd=false;head();if(pgNow()==='sun')render();return}
  const b=$('sunb'),o=$('sunl');if(b&&b.textContent!==sunTx())b.textContent=sunTx();if(o&&n<sun.due&&o.textContent!==sunDur(sun.due-n))o.textContent=sunDur(sun.due-n);
  if(n>=sun.due&&!sun.r){sunSet({...sun,r:1});beep();buzz([200,100,200]);toast('Time to put sunscreen on again');head();if(pgNow()==='sun'&&!sunEd)render()}
}
function vSun(){
  if(!sun||sunEd){const s=sun,w=s?.wet||0;return`<section class="card"><p>Tell it the weather and it works out when to put sunscreen on again.</p><div class="form"><label>Temperature (${prefs.unit==='kg'?'°C':'°F'})<input id="suntc" inputmode="decimal" autocomplete="off" value="${s?parseInt(degT(s.tc)):''}" placeholder="${prefs.unit==='kg'?28:82}"></label><label>UV index<input id="sunuv" inputmode="decimal" autocomplete="off" value="${s?s.uv:''}" placeholder="7"></label></div>
  <label>What are you doing?<select id="sunwet" class="w" style="margin-top:6px"><option value="0" ${w?'':'selected'}>Lying or walking, staying dry</option><option value="80" ${w===80?'selected':''}>Swimming or sweating, bottle says 80 minutes</option><option value="40" ${w===40?'selected':''}>Swimming or sweating, 40 minutes or not sure</option></select></label>
  <button class="go w" data-a="sungo">${s?'Save':"Sunscreen's on, start"}</button>${s?'<button class="w" data-a="suned">Cancel</button>':''}<p class="dim">Your weather app shows the temperature and the UV index.</p></section>${sunTip()}`}
  const n=Date.now(),due=n>=sun.due,m=sunMin(sun.uv,sun.tc,sun.wet);
  return`<section class="card fuel"><p>${due?'Time to reapply':'Reapply in'}</p><p class="big" ${due?'':'id="sunl"'}>${due?'Now':sunDur(sun.due-n)}</p><p>${due?'Put sunscreen on again, or go inside.':`At <b>${sunAt(sun.due)}</b>. ${sun.sw?'':`Every ${sunDur(m*6e4)}, because ${sunWhy(sun)}.`}`}</p><button class="go w" data-a="sunon">I've put more on</button>${due?'':'<button class="w" data-a="sunwash">I just swam or used a towel</button>'}</section>
  <section class="card tdl"><button class="tdr" data-a="suned"><span class="sp"><b>${degT(sun.tc)}, UV ${sun.uv}</b><span class="dim">${uvN(sun.uv)} UV. ${sun.wet?'Swimming or sweating':'Staying dry'}. Tap to change</span></span><i class="chev"></i></button><button class="tdr" data-a="sunoff"><span class="sp"><b>Turn off tan mode</b><span class="dim">Out in the sun since ${sunAt(sun.t0)}</span></span></button></section>
  ${due?'':`<p class="dim" style="margin-bottom:14px">Keep the app open to hear the reminder. If you lock your phone, set an alarm for ${sunAt(sun.due)}.</p>`}${sunTip()}`;
}
const sunTip=()=>`<p class="dim">${sun&&sun.uv>=8?'The sun is very strong right now, so take breaks in the shade. ':''}Sunscreen slows burning but doesn't stop it, and any tan means some skin damage. If your skin goes pink, sore or tight, get out of the sun.</p>`;
function sunGo(){
  const c=num($('suntc').value),uv=num($('sunuv').value),tc=c==null?null:prefs.unit==='kg'?c:(c-32)/1.8,wet=+$('sunwet').value;
  if(tc==null||tc<0||tc>55)return toast(prefs.unit==='kg'?'Enter a temperature from 0 to 55':'Enter a temperature from 32 to 131');if(uv==null||uv>20)return toast('Enter the UV index, from 0 to 20');
  const n=Date.now(),was=sun,o={uv:Math.round(uv*10)/10,tc,wet};if(!ac)audio();sunEd=false;
  const at=was?.at||n,due=Math.min(was?.sw?was.due:Infinity,at+sunMin(o.uv,tc,wet)*6e4);sunSet({t0:was?.t0||n,at,due,...o,...(was?.sw?{sw:1}:{}),...(was?.r&&due<=n?{r:1}:{})});render();scrollTo(0,0);toast(due<=n?'Time to put sunscreen on again':`Reapply at ${sunAt(due)}`);
}
function vQuests(){
  if(HERO.includes(qv))return heroSeg()+{loot:vLoot,map:vMapJ,base:vKing}[qv]();
  if(MAST.includes(qv))return heroSeg()+mastSeg().replace('class="seg segr"','class="seg segr sub_"')+{feats:vFeats,tree:vTree,ranks:vRanks,tro:vTro,cards:vCards}[qv]();
  if(qv==='friends'&&NET.ready())return pgBar()+vFriends();
  const d=derive(),t=Date.now(),n=weekNo(t),left=7-new Date().getDay(),m=d.wk[n]||blankM(),q=[0,1,2,3].filter(i=>d.items['q'+n+'-'+i]).length,gl=Object.entries(G).filter(([k])=>!d.items['g'+k]).sort((a,b)=>b[1].made-a[1].made);
  const s=seaNow(),T=tdWeek(),can=q>3&&!CH[n],go=(t,x,b)=>`<div class="chl"><span class="sp"><b>${t}</b><span class="dim">${x}</span></span>${b}</div>`,wk=weekly(t).map((q,i)=>d.items['q'+n+'-'+i]?'':quest(q,m,q.g(d.wk[n-1]),'q'+n+'-'+i)).join(''),old=Object.entries(G).filter(([k])=>d.items['g'+k]);
  const now=(capReady()?go('Time capsule','You wrote yourself something','<button class="go" data-a="caps">Open</button>'):'')+(hmState()==='win'?go('30-day promise','You kept it','<button class="go" data-a="hard">Prize</button>'):'')+(tripBack()?go(esc(kitName('pet-'+prefs.pv.n)),'Back from its adventure','<button class="go" data-a="trip">Open</button>'):'')+(can?go('Weekly chest','All 4 weekly quests done','<button class="go" data-a="chest">Open</button>'):'')+(T&&tdLifts().length&&!tdDone(T)?go('Test day','Go for new bests this week','<button class="go" data-a="testday">Go</button>'):'');
  const pg={sun:vSun,adv:()=>evCard()+(s?advs().replace('<h2>Adventures</h2>',''):''),boss:()=>bosses().replace('<h2>Bosses</h2>',''),
    goal:()=>`<section>${gl.length?`<div class="card">${gl.map(g=>goalRow(g,true)).join('')}</div>`:old.length?'':'<p>Pick a lift, choose a weight and the app helps you get there.</p>'}${old.length?`<h3 style="margin-block:14px 8px">Reached</h3><div class="card">${old.map(g=>goalRow(g,true)).join('')}</div>`:''}<button class="go w" data-a="pg" data-v="lifts" style="margin-top:14px">Set a lift goal</button></section>`}[qv];
  if(pg)return pgBar()+(qv==='goal'?claimCard():'')+pg();
  if(tDay()!==today())return vTasks();const sec=(h,x,b,c='')=>`<section><div class="row hd2"><h2 class="sp">${h}</h2>${x?`<span class="dim">${x}</span>`:''}</div><div class="card ${c}">${b}</div></section>`;
  return claimCard()+vTasks()+sec('Daily quests','',dailyQ()+now,'wkq')+sec('Gym and skill goals','',gymRows(today())+skList(),'tdl')
    +sec('This week',`${q} of 4 done, ${left===1?'last day':left+' days left'}`,(wk||'<p>Every weekly quest is done.</p>')+(CH[n]||can?'':`<div class="chl"><span class="sp"><b>Weekly chest</b><span class="dim">Finish all four to earn it</span></span><span class="pips" aria-hidden="true">${[0,1,2,3].map(i=>`<i class="${i<q?'on':''}"></i>`).join('')}</span></div>`),'wkq')
    +duelStrip()+sec('More','',pgRows('adv boss goal friends')+awBtn()+pgRows('xphow'),'tdl');
}
const liftBtn=n=>{const has=names().includes(n);return`<button class="lift" data-a="show" data-v="${esc(n)}">${fig(n)}<span><b>${esc(n)}</b><span class="dim">${has?'Best '+setTxt(top(n),n):info(n).g}</span></span></button>`};
const PIC={list:'<path d="M9 6h11M9 12h11M9 18h11M4.500 6v.1M4.500 12v.1M4.500 18v.1"/>',tools:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/>'};
/* every page behind a tile: [name, colour, how to get there]. pgNow() says which one is open, '' on a tab's own first page */
const PAGES={lifts:['My lifts','',()=>{tab='lifts';lv='str'}],path:['Skill goals','',()=>{tab='lifts';lv='path'}],
  adv:['Adventures','#c98a1b',()=>{tab='quests';qv='adv'}],boss:['Bosses','#d9534a',()=>{tab='quests';qv='boss'}],goal:['Lift goals','#7d62d6',()=>{tab='quests';qv='goal'}],friends:['Friends','#2f86c4',()=>{tab='quests';qv='friends'}],xphow:['How XP works','#c2578f'],sun:['Tan mode','',()=>{if(act.w){tab='quests';qv='sun'}else{tab='train';tv='sun'}sunEd=false}],
  list:['My workouts','#2f86c4',()=>{tab='train';tv='list'}],tools:['Tools','#7d62d6',()=>{tab='train';tv='tools'}]};
const pgNow=()=>tab==='train'?act.w?'':tv:tab==='quests'&&qv!=='quests'&&!HERO.includes(qv)&&!MAST.includes(qv)?qv:'';
const pgBar=()=>{const k=pgNow();return`<div class="pgb"><button data-a="back" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><h1>${PAGES[k]?.[0]||''}</h1></div>`};
/* the one line under a tile's name */
const pgSub=k=>{const d=derive(),ev=evNow();return{sun:sunTx,
  adv:()=>ev?EVN[ev.k][0]:`Tower floor ${Math.min(100,d.tw.f+1)}`,boss:()=>(b=>b?`${b} to beat`:'All beaten')([bossNow(),raidNow(),holNow(),d.gr.on].filter(b=>b&&!b.dead).length),goal:()=>(g=>g?`${g} to reach`:'Set one')(Object.keys(G).filter(k=>!d.items['g'+k]).length),friends:()=>net?dsN(Object.values(net.fr).filter(o=>o.ok===1).length,'friend'):'Train together',xphow:()=>'And how to get it',
  list:()=>dsN(routines().length,'workout'),tools:()=>'Plan, rest, skills'}[k]()};
const pgDot=k=>k==='friends'&&net?netNew():0;
const pgRows=s=>s.split(' ').filter(k=>k==='friends'?NET.ready()&&xon('fr'):k!=='adv'||xon('adv')).map(k=>{const n=pgDot(k);return`<button class="tdr" data-a="${k==='xphow'?k:'pg'}" data-v="${k}"><span class="sp"><b>${PAGES[k][0]}</b><span class="dim">${pgSub(k)}</span></span>${n?`<b class="cnt">${n}</b>`:''}<i class="chev"></i></button>`}).join('');
const tiles=s=>`<section class="tiles">${s.split(' ').map(k=>`<button class="tile" data-a="pg" data-v="${k}" style="--c:${PAGES[k][1]}"><span class="tpic"><svg viewBox="0 0 24 24" aria-hidden="true">${PIC[k]}</svg></span><b>${PAGES[k][0]}</b><span class="dim">${pgSub(k)}</span></button>`).join('')}</section>`;
const segR=l=>`<div class="seg segr">${l.map(([a,k,t,on])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${!!on}">${t}</button>`).join('')}</div>`;
const seg3=(a,l,on)=>`<div class="seg" style="margin-bottom:20px">${l.map(([k,t])=>`<button class="sp" data-a="${a}" data-v="${k}" aria-pressed="${on===k}">${t}</button>`).join('')}</div>`;
const progSeg=()=>segR([['sv','over','Stats',tab==='stats'&&sv==='over'],['sv','coach','Coach',tab==='stats'&&sv==='coach'],['tab','lifts','Lifts',tab==='lifts'],['tab','log','History',tab==='log'],['sv','body','Body',tab==='stats'&&sv==='body']]);
let lv='str',sv='over',gv='list';
/* skill paths */
const goalTxt=q=>`${info(q[1]).s?`hold ${q[2]} seconds`:`${q[2]} rep${q[2]>1?'s':''}`}${q[3]>1?` in ${q[3]} sets`:''}`;
const pathDo=q=>{const n=q[2],s=q[3];return info(q[1]).s?`Hold ${n} seconds${s>1?`, ${s} times in the same workout`:', once'}`:`Do ${n} rep${n>1?'s':''}${s>1?` in one set, ${s} times in the same workout`:', once'}`};
const pathGot=P=>{const d=derive(),k=P.s.findIndex((q,i)=>!d.items['y'+P.id+i]);return k<0?P.s.length:k};
/* prefs.skd = {path id: steps you said you can already do}. It moves the goal on but pays nothing: the XP comes when the step, or a later one, is logged. The last step always has to be logged */
const pathAt=P=>Math.max(pathGot(P),Math.min(P.s.length-1,prefs.skd?.[P.id]||0));
function skskip(v){
  const P=skP(v),k=pathAt(P),o=prefs.skd||null;if(k>=P.s.length-1)return;
  save('prefs',{...prefs,skd:{...(o||{}),[v]:k+1}});render();toast('Next step: '+P.s[k+1][0],()=>{save('prefs',{...prefs,skd:o});render()});
}
/* how close your best workout came: the share of the step's time or reps done, and how many sets were long enough */
const pathNear=q=>hist().reduce((a,w)=>{const l=pathSets(q,w).sort((x,y)=>y-x);return l.length?{b:Math.max(a.b,l[0]),n:Math.max(a.n,l.filter(r=>r>=q[2]).length),p:Math.max(a.p,l.slice(0,q[3]).reduce((s,r)=>s+Math.min(r,q[2]),0)/(q[2]*q[3])*100)}:a},{b:0,n:0,p:0});
function vPaths(){
  const on=p=>!!prefs.sk?.[p.id]&&pathAt(p)<p.s.length;
  return`<section><h2>Skill goals</h2><p class="dim" style="margin-bottom:14px">Pick one or two. The app puts a short practice in your week and sizes it from your best. Each step earns ${PATH_XP} XP. Stop if your wrists, elbows or shoulders hurt.</p>${PATHS.slice().sort((x,y)=>on(y)-on(x)).map(P=>{const k=pathAt(P),q=P.s[k],z=q&&pathNear(q),b=z?.b;return`<div class="card path ${on(P)?'gon':''}"><div class="row"><h3 class="sp">${P.n}</h3><b class="acc">${k} of ${P.s.length} steps</b></div>${q?`<div class="pnow"><span class="fig play">${inner(q[1],true)}</span><div><span class="dim">Your next step</span><b>${q[0]}</b><span class="bar" style="margin-top:8px"><i style="width:${z.p}%"></i></span><p class="dim">${b?`${q[3]>1?`Your best workout: ${z.n} of ${q[3]} sets. `:''}Best so far: ${b}${info(q[1]).s?' s':' rep'+(b>1?'s':'')}`:'Not tried yet'}</p></div></div><p class="pto"><b>To move on</b>${pathDo(q)}.</p>${on(P)?skCard(P):''}<div class="row">${on(P)?`<button class="go" data-a="skgo" data-v="${P.id}">Practise now</button>`:`<button class="go" data-a="skgoal" data-v="${P.id}">Make it my goal</button>`}<button data-a="show" data-v="${esc(q[1])}">How to</button>${on(P)?`<button class="x" data-a="skgoal" data-v="${P.id}">Stop</button>`:`<button class="x" data-a="addto" data-v="${esc(q[1])}">Add to a workout</button>`}</div>${k<P.s.length-1?`<button class="lnk" data-a="skskip" data-v="${P.id}">I can already do this, move me on</button>`:''}`:'<p>Path complete. Very few people ever get here.</p>'}<details class="fold in"><summary>All ${P.s.length} steps</summary><ol class="steps">${P.s.map((s,i)=>`<li class="${i<k?'ok':i===k?'now':''}"><i>${i<k?'✓':i+1}</i><span><b>${s[0]}</b><span class="dim">${goalTxt(s)[0].toUpperCase()+goalTxt(s).slice(1)}</span></span></li>`).join('')}</ol></details></div>`}).join('')}<p class="dim">Based on how coaches plan these: holds of 50 to 80% of your best, adding up to about a minute, two to four days a week (<a href="https://antranik.org/?p=6206">Antranik</a>, <a href="https://experiencelife.lifetime.life/article/nail-the-handstand-pushup-with-this-4-phase-program/">Experience Life</a>, <a href="https://calisthenics-family.com/articles/human-flag-progression-exercises/">Calisthenics Family</a>).</p></section>`;
}
/* put an exercise in a routine, in place of an earlier step of the same path if there is one */
function addTo(n){
  if(act.w&&!act.w.edit){if(act.w.ex.some(e=>e.n===n))return toast('Already in your workout');act.w.ex.push({n,r:null,sets:blank(3)});saveAct();if(dlg.open)dlg.close();render();return toast(n+' added to your workout')}
  open(bar('Add to a workout')+`<p style="margin-block:12px">${esc(n)}</p>${routines().map(q=>{const o=stepIn(q,n);return`<button class="pick" data-a="addto2" data-v="${esc(q.id)}" data-n="${esc(n)}"><span class="sp">${esc(q.name)}</span><span class="dim">${q.ex.some(e=>e.n===n)?'Already in it':o?'Replaces '+esc(o.n):q.ex.length+' exercises'}</span></button>`}).join('')}`);
}
const stepIn=(q,n)=>{const P=PATHS.find(P=>P.s.some(s=>s[1]===n)),k=P?P.s.findLastIndex(s=>s[1]===n):-1;return P&&q.ex.find(e=>e.n!==n&&!info(e.n).s===!info(n).s&&P.s.slice(0,k).some(s=>pathNs(s).includes(e.n)))};
function addTo2(v,_i,_j,b){
  const n=b.dataset.n,q=clone(routines().find(r=>r.id===v)),was=RT[v]||null;if(q.ex.some(e=>e.n===n))return toast('Already in '+q.name);
  const o=stepIn(q,n);if(o){o.n=n;o.r=0;o.note=''}else q.ex.push({n,s:3,r:info(n).s?0:10,note:''});save('r/'+v,cleanR(q));dlg.close();render();toast(`Added to ${q.name}`,()=>{save('r/'+v,was);render()});
}
function vLifts(){
  const sg=progSeg()+seg3('lv',[['str','Strength'],['path','Skill goals']],lv);if(lv==='path')return sg+vPaths();
  const ns=names(),S_=6;
  return sg+`<button class="w" style="margin-bottom:20px" data-a="browse">Search all ${(EX.length+LX.length).toLocaleString()} exercises</button><section><h2>Your lifts</h2>${ns.length?`<div class="grid">${ns.slice(0,S_).map(liftBtn).join('')}</div>${ns.length>S_?`<details class="fold"><summary>Show all ${ns.length}</summary><div class="grid">${ns.slice(S_).map(liftBtn).join('')}</div></details>`:''}`:'<p>Finish a workout and your lifts appear here with projected maxes.</p>'}</section>`+levels();
}
/* training from before the app: what you type in, turned into workouts, sets, reps and weight, and added to the same stats. prefs.past = {mo months, a and b days a week, w, sets, reps, vol}. It never gives XP */
const PDAY=[[1,1],[1,2],[2,2],[2,3],[3,3],[3,4],[3,5],[4,4],[4,5],[5,5],[5,6],[6,6],[6,7],[7,7]],dayTx=([a,b])=>(a===b?dsN(a,'day'):`${a} to ${b} days`)+' a week';
const pastW=()=>prefs.past?.vol||0,pastOf=(mo,[a,b],s,q,k)=>{const w=Math.round(mo*52.18/12*(a+b)/2);return{mo,a,b,w,sets:Math.round(w*s),reps:Math.round(w*s*q),vol:Math.round(w*s*q*k)}};
/* days a week for an estimate made the old way */
const pastD=p=>p.a?[p.a,p.b]:(v=>PDAY.reduce((x,y)=>Math.abs((y[0]+y[1])/2-v)<Math.abs((x[0]+x[1])/2-v)?y:x))(p.w/(p.mo*52.18/12));
const pastTx=p=>{const y=Math.floor(p.mo/12),m=p.mo%12;return[y?dsN(y,'year'):'',m?dsN(m,'month'):''].filter(Boolean).join(' and ')};
function pastForm(){
  const p=prefs.past,m=derive().all,rs=m.rr.reduce((x,y)=>x+y,0),d=pastD(p||{a:3,b:5}),r1=x=>Math.round(x*10)/10,s=p?p.sets/p.w:m.w?m.sets/m.w:15,q=p?p.reps/p.sets:rs?m.reps/rs:10,k=p?p.vol/p.reps:m.lifted?m.vol/m.lifted:0;
  open(bar('Past training')+`<p class="dim" style="margin-block:8px 14px">Say roughly how you trained and it's added to your stats.</p><div class="form pstf"><label>Years<input id="e-y" inputmode="numeric" value="${p?Math.floor(p.mo/12):1}"></label><label>Months<input id="e-m" inputmode="numeric" value="${p?p.mo%12:0}"></label><label class="wide">How often<select id="e-d">${PDAY.map((x,i)=>`<option value="${i}" ${x[0]===d[0]&&x[1]===d[1]?'selected':''}>${dayTx(x)}</option>`).join('')}</select></label><label class="wide">Average sets in a workout<input id="e-s" inputmode="decimal" value="${Math.round(s)||15}"></label><label>Average reps a set<input id="e-r" inputmode="decimal" value="${r1(q)}"></label><label>Average weight (${prefs.unit})<input id="e-w" inputmode="decimal" value="${k?r1(out(k)):''}"></label></div><p id="e-sum" style="margin-block:14px"></p><button class="go w" data-a="past">${p?'Save':'Add to my stats'}</button>${p?'<button class="x w" data-a="nopast" style="margin-top:8px">Remove it</button>':''}<p class="dim" style="margin-top:12px">It doesn't add XP.</p>`);pastSum();
}
const pastIn=()=>{const v=i=>num($(i).value),mo=(v('e-y')||0)*12+(v('e-m')||0),s=v('e-s'),q=v('e-r'),k=v('e-w')||0;return!(mo>=1&&mo<=960)?'Enter how long you trained':!(s>=1&&s<=60)?'Check the sets, 1 to 60':!(q>=1&&q<=200)?'Check the reps, 1 to 200':!(k>=0&&kg(k,prefs.unit)<=500)?'Check the weight':pastOf(Math.round(mo),PDAY[$('e-d').value]||[3,5],s,q,kg(k,prefs.unit))};
const pastSum=()=>{const x=pastIn(),e=$('e-sum');if(e)e.innerHTML=typeof x==='string'?`<span class="dim">${x}</span>`:`<b class="acc">+${fmt(x.w)} workout${x.w===1?'':'s'}, ${fmt(x.reps)} reps, ${mass(x.vol)}</b>`};
const cleanPast=p=>{const n=k=>num(p?.[k]);if(!p||!(n('mo')>0&&n('mo')<=960)||!['w','sets','reps','vol'].every(k=>n(k)>=0)||!n('w')||!n('sets')||!n('reps'))return null;const d=PDAY.find(x=>x[0]===p.a&&x[1]===p.b);return{mo:Math.round(n('mo')),...(d?{a:d[0],b:d[1]}:{}),w:n('w'),sets:n('sets'),reps:n('reps'),vol:n('vol')}};
document.addEventListener('input',e=>{if(/^e-[ymdsrw]$/.test(e.target.id))pastSum()});
/* monthly recap: a picture to share, drawn on the phone. It never includes bodyweight or anything from Food */
const recapMonths=()=>[...new Set(hist().map(w=>monthNo(w.start)))].sort((a,b)=>b-a);
function recapData(n){
  const s=new Date(Math.floor(n/12),n%12,1),e=new Date(Math.floor(n/12),n%12+1,1),live=n===monthNo(Date.now()),d=live?derive():derive(+e),m=blankM(),ws=hist().filter(w=>monthNo(w.start)===n),tops={},pr=new Set();
  ws.forEach(w=>{add(m,w,d.prOf[w.id].length);d.prOf[w.id].forEach(x=>pr.add(x));w.ex.forEach(x=>{if(info(x.n).s)return;const b=best(x,prefs.unit);if(!tops[x.n]||b.v>tops[x.n].v)tops[x.n]=b})});
  const was=d.mo[n-1]||0,g=Object.entries(m.groups).filter(x=>x[0]!=='Other').sort((a,b)=>b[1]-a[1])[0]?.[0];
  return{n,m,live,title:s.toLocaleDateString('en-US',{month:'long'}),year:s.getFullYear(),rank:rankOf(d.rx),lv:lvAt(d.rx),dead:!!d.items['m'+n],hp:bossHp(d.mo,n),dmg:d.dm[n]||0,g,
    change:!live&&was?Math.round((d.mo[n]/was-1)*100):null,lifts:Object.entries(tops).filter(x=>x[1].v>0).sort((a,b)=>pr.has(b[0])-pr.has(a[0])||b[1].v-a[1].v).slice(0,3).map(([k,b])=>({n:k,t:`${fmt(b.w)} ${prefs.unit} × ${b.r}`,pr:pr.has(k)}))};
}
const svgImg=(s,w,h)=>new Promise((ok,no)=>{s=s.replace(/<animate [^>]*>/g,'');const ph=myPic&&s.includes('class="avi"');if(ph)s=s.replace(/<image class="avi"[^>]*>/,'').replace(/<path class="avd"[^>]*>/,'');if(!s.includes('id="sh-s"'))s=s.replace(/^(<svg[^>]*>)/,'$1'+SHINE.defs);const url=x=>'data:image/svg+xml,'+encodeURIComponent(x.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `)),i=new Image(),fr=new Image();i.onerror=fr.onerror=no;i.onload=()=>{if(!ph)return ok(i);fr.src=url(s.replace(/<!--b-->[\s\S]*?<!--\/b-->/,''))};fr.onload=()=>{const c=document.createElement('canvas'),g=c.getContext('2d'),k=w/200;c.width=w;c.height=h;g.drawImage(i,0,0,w,h);g.save();g.scale(k,k);g.translate(100,118);g.clip(new Path2D(ART.hex(72)));g.drawImage(myPic.b,-72,-72,144,144);g.restore();g.drawImage(fr,0,0,w,h);ok(c)};i.src=url(s)});
const pen=g=>{const T=(t,X,Y,f,col,al='left',max)=>{g.font=f;g.fillStyle=col;g.textAlign=al;if(max)while(g.measureText(t).width>max&&t.length>4)t=t.slice(0,-2).trimEnd()+'…';g.fillText(t,X,Y)},big=n=>`700 ${n}px "Barlow Condensed"`,sm=(n,w=500)=>`${w} ${n}px Barlow`,ink='#f1f4f4',dim='#a3afb5',box=(X,Y,W,H)=>{g.fillStyle='#1a2024';g.beginPath();g.roundRect(X,Y,W,H,22);g.fill()};return{T,box,big,sm,ink,dim}};
async function drawRecap(x){
  const c=document.createElement('canvas'),A=accent(),L=70,R=1010;c.width=1080;c.height=1350;const g=c.getContext('2d');
  await Promise.all(['700 80px "Barlow Condensed"','600 80px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f)));
  const [F_,E_,B_]=await Promise.all([svgImg(fighter(x.rank),600,708),svgImg(emblem(x.rank),240,240),svgImg(golem(x.n%12,x.dead?0:Math.max(0,1-x.dmg/x.hp)),400,344)]);
  const{T,box,big,sm,ink,dim}=pen(g);
  g.fillStyle='#0f1315';g.fillRect(0,0,1080,1350);g.fillStyle=A;g.fillRect(0,0,1080,14);
  g.drawImage(F_,640,48,400,472);
  T(x.title,L,170,big(x.title.length>8?118:138),ink);T(x.live?x.year+' so far':String(x.year),L,232,big(56),A);
  g.drawImage(E_,L-14,270,140,140);T('Level '+lvT(x.lv),L+142,330,sm(30),dim);T(lvN(x.lv),L+142,382,big(54),ink);
  let v=mass(x.m.vol),z=172;g.font=big(z);while(g.measureText(v).width>R-L)g.font=big(z-=6);T(v,L,588,big(z),A);
  T('total weight moved'+(x.change!=null?`, ${x.change>=0?'up':'down'} ${Math.abs(x.change)}% on the month before`:''),L,666,sm(32),dim);
  [[x.m.w,'workout'],[x.m.sets,'set'],[x.m.reps,'rep'],[x.m.prs,'personal best']].forEach(([a,l],i)=>{if(a!==1)l+='s';const X=L+i*239;box(X,704,223,150);T(fmt(a),X+111,786,big(72),ink,'center');T(l,X+111,828,sm(27),dim,'center')});
  box(L,880,580,400);T('Best lifts',L+34,942,big(46),ink);
  x.lifts.forEach((l,i)=>{const Y=1000+i*96;T(l.n,L+34,Y,sm(29),dim,'left',l.pr?380:510);if(l.pr)T('New best',L+546,Y,sm(25,600),A,'right');T(l.t,L+34,Y+46,big(46),ink)});if(!x.lifts.length)T('No weighted sets this month',L+34,1004,sm(29),dim);
  box(674,880,336,400);g.drawImage(B_,722,900,240,206);T(BOSS[x.n%12][0],842,1156,big(42),ink,'center');T(x.dead?'Defeated':x.live?Math.min(99,Math.floor(x.dmg/x.hp*100))+'% beaten':'Got away',842,1198,sm(29,600),x.dead?A:dim,'center');if(x.g)T('Top muscle: '+x.g,842,1248,sm(27),dim,'center');
  T('MDS',R,1326,sm(24),dim,'right');
  return new Promise(ok=>c.toBlob(ok,'image/png'));
}
/* the year in one picture. Training from before the app only shows as one line marked as an estimate */
const years=()=>[...new Set(hist().map(w=>new Date(w.start).getFullYear()))].sort((a,b)=>b-a);
function yearData(y){
  const s=+new Date(y,0,1),e=+new Date(y+1,0,1),live=y===new Date().getFullYear(),d=live?derive():derive(e),m=blankM(),ws=hist().filter(w=>w.start>=s&&w.start<e),tops={},pr={},mon=Array(12).fill(0),cnt={},wks=[...new Set(ws.map(w=>weekNo(w.start)))].sort((a,b)=>a-b);
  ws.forEach(w=>{const v0=m.vol;add(m,w,d.prOf[w.id].length);mon[new Date(w.start).getMonth()]+=m.vol-v0;d.prOf[w.id].forEach(x=>pr[x]=(pr[x]||0)+1);w.ex.forEach(x=>{cnt[x.n]=(cnt[x.n]||0)+x.sets.length;if(info(x.n).s)return;const b=best(x,prefs.unit);if(!tops[x.n]||b.v>tops[x.n].v)tops[x.n]=b})});
  let run=0,wk=0;wks.forEach((n,i)=>{run=i&&n===wks[i-1]+1?run+1:1;wk=Math.max(wk,run)});
  const p=prefs.past,first=hist().at(-1).start,share=p&&new Date(first).getFullYear()===y?Math.min(1,(first-s)/(p.mo*30.44*864e5)):0;
  return{y,live,m,mon,wk,days:m.days.size,rank:rankOf(d.rx),lv:lvAt(d.rx),from:first>s+7*864e5&&new Date(first).getFullYear()===y?first:null,est:share>.02?m.vol+p.vol*share:0,fav:Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0]?.[0],g:Object.entries(m.groups).filter(x=>x[0]!=='Other').sort((a,b)=>b[1]-a[1])[0]?.[0],
    boss:Object.keys(d.items).filter(k=>/^m\d/.test(k)&&Math.floor(k.slice(1)/12)===y).length,lifts:Object.entries(tops).filter(x=>x[1].v>0).sort((a,b)=>(pr[b[0]]||0)-(pr[a[0]]||0)||b[1].v-a[1].v).slice(0,4).map(([n,b])=>({n,t:`${fmt(b.w)} ${prefs.unit} × ${b.r}`}))};
}
const round2=n=>{const k=10**Math.max(0,Math.floor(Math.log10(n))-1);return Math.round(n/k)*k},shortN=n=>n.replace(' (seconds)','');
async function drawYear(x){
  const c=document.createElement('canvas'),A=accent(),L=70,R=1010;c.width=1080;c.height=1350;const g=c.getContext('2d'),{T,box,big,sm,ink,dim}=pen(g);
  await Promise.all(['700 80px "Barlow Condensed"','600 80px "Barlow Condensed"','500 30px Barlow','600 30px Barlow'].map(f=>document.fonts.load(f)));
  const[F_,E_]=await Promise.all([svgImg(fighter(x.rank),600,708),svgImg(emblem(x.rank),240,240)]);
  g.fillStyle='#0f1315';g.fillRect(0,0,1080,1350);const gr=g.createLinearGradient(0,0,1080,620);gr.addColorStop(0,'#0f1315');gr.addColorStop(1,A+'55');g.fillStyle=gr;g.fillRect(0,0,1080,470);g.fillStyle=A;g.fillRect(0,0,1080,14);
  g.drawImage(F_,650,40,372,439);T(String(x.y),L,212,big(210),ink);T('My year in the gym'+(x.live?' so far':''),L,274,big(50),A);if(x.from)T('Logged since '+new Date(x.from).toLocaleDateString('en-US',{month:'long',day:'numeric'}),L,312,sm(26),dim);
  g.drawImage(E_,L-12,326,116,116);T('Level '+lvT(x.lv),L+118,374,sm(28),dim);T(lvN(x.lv),L+118,424,big(50),ink);
  let v=mass(x.m.vol),z=168;g.font=big(z);while(g.measureText(v).width>R-L)g.font=big(z-=6);T(v,L,608,big(z),A);const cars=Math.round(x.m.vol/1200);
  T('moved'+(cars>1?`, about the weight of ${fmt(cars)} small cars`:' in total'),L,682,sm(31),dim);
  [[x.m.w,'workout'],[x.days,x.days===1?'day trained':'days trained'],[x.m.sets,'set'],[x.m.prs,'personal best']].forEach(([a,l],i)=>{if(a!==1&&i!==1)l+='s';const X=L+i*239;box(X,706,223,138);T(fmt(a),X+111,784,big(68),ink,'center');T(l,X+111,822,sm(26),dim,'center')});
  box(L,866,460,404);T('Best lifts',L+30,922,big(42),ink);x.lifts.forEach((l,i)=>{const Y=968+i*76;T(shortN(l.n),L+30,Y,sm(25),dim,'left',400);T(l.t,L+30,Y+36,big(36),ink)});if(!x.lifts.length)T('No weighted sets yet',L+30,976,sm(26),dim);
  box(550,866,460,212);T('Month by month',580,914,big(34),ink);const mx=Math.max(1,...x.mon);x.mon.forEach((q,i)=>{const X=580+i*34,h=q?Math.max(6,q/mx*92):3;g.fillStyle=q?A:'#343e44';g.beginPath();g.roundRect(X,1030-h,24,h,4);g.fill();T('JFMAMJJASOND'[i],X+12,1060,sm(19),dim,'center')});
  box(550,1094,460,176);[['Favourite',x.fav&&shortN(x.fav)],['Top muscle',x.g],['Weeks in a row',x.wk],['Bosses beaten',x.boss]].forEach(([l,q],i)=>{const Y=1134+i*37;T(l,580,Y,sm(25),dim);T(String(q??'None yet'),980,Y,sm(25,600),ink,'right',235)});
  if(x.est)T(`About ${fmt(round2(out(x.est)))} ${prefs.unit} counting training before the app (estimate)`,L,1318,sm(25),dim);T('MDS',R,1318,sm(24),dim,'right');
  return new Promise(ok=>c.toBlob(ok,'image/png'));
}
async function year(v){
  const ys=years();if(!ys.length)return toast('Log a workout first');const y=ys.includes(+v)?+v:ys[0],x=yearData(y),i=ys.indexOf(y),me=rcp={y};ls.set('yr',Math.max(ls.get('yr',0),x.live?y:y+.5));if(tab==='train')render();
  const alt=`${y}: ${mass(x.m.vol)} moved, ${dsN(x.m.w,'workout')}, ${dsN(x.days,'day')} trained, ${dsN(x.m.sets,'set')}, ${dsN(x.m.prs,'personal best')}. ${RANKS[x.rank].n} rank. ${x.lifts.map(l=>l.n+' '+l.t).join(', ')}`;
  open(bar('Year in review')+(ys.length>1?`<div class="row" style="margin-block:12px"><button data-a="year" data-v="${ys[i+1]??''}" ${ys[i+1]==null?'disabled':''} aria-label="Year before">←</button><b class="sp" style="text-align:center">${y}</b><button data-a="year" data-v="${ys[i-1]??''}" ${i?'':'disabled'} aria-label="Year after">→</button></div>`:'')+`<div class="rc" style="margin-top:12px"><p class="dim" id="rcw">Drawing your year…</p></div><button class="go w" data-a="share" id="rcs" disabled style="margin-top:12px">Share or save</button><p class="dim" style="margin-top:10px">Your weight, food and measurements are never in it.</p>`);
  try{const b=await drawYear(x);if(rcp!==me||!dlg.open)return;me.file=new File([b],`gym-year-${y}.png`,{type:'image/png'});if(rurl)URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(b);const im=new Image();im.src=rurl;im.alt=alt;$('rcw')?.replaceWith(im);$('rcs').disabled=false}
  catch{if(rcp===me&&$('rcw'))$('rcw').textContent="The picture couldn't be drawn on this phone. "+alt}
}

let rcp=null,rurl;
async function recap(v){
  const ms=recapMonths(),n=ms.includes(+v)?+v:ms[0];if(n==null)return toast('Log a workout first');const x=recapData(n),i=ms.indexOf(n),me=rcp={n};ls.set('recap',Math.max(n,ls.get('recap',0)));
  const alt=`${x.title} ${x.year}: ${mass(x.m.vol)} moved, workouts ${x.m.w}, sets ${x.m.sets}, reps ${fmt(x.m.reps)}, personal bests ${x.m.prs}. ${RANKS[x.rank].n} rank. ${BOSS[n%12][0]} ${x.dead?'defeated':'not defeated'}. ${x.lifts.map(l=>l.n+' '+l.t).join(', ')}`;
  open(bar('Monthly recap')+`<div class="row" style="margin-block:12px"><button data-a="recap" data-v="${ms[i+1]??''}" ${ms[i+1]==null?'disabled':''} aria-label="Earlier month">←</button><b class="sp" style="text-align:center">${x.title} ${x.year}</b><button data-a="recap" data-v="${ms[i-1]??''}" ${i?'':'disabled'} aria-label="Later month">→</button></div><div class="rc"><p class="dim" id="rcw">Drawing your recap…</p></div><button class="go w" data-a="share" id="rcs" disabled style="margin-top:12px">Share or save</button>`);
  try{const b=await drawRecap(x);if(rcp!==me||!dlg.open)return;me.file=new File([b],`gym-${x.title.toLowerCase()}-${x.year}.png`,{type:'image/png'});if(rurl)URL.revokeObjectURL(rurl);rurl=URL.createObjectURL(b);const im=new Image();im.src=rurl;im.alt=alt;$('rcw')?.replaceWith(im);$('rcs').disabled=false}
  catch{if(rcp===me&&$('rcw'))$('rcw').textContent="The picture couldn't be drawn on this phone. "+alt}
}
async function shareRecap(){
  const f=rcp?.file;if(!f)return;
  if(navigator.canShare?.({files:[f]}))try{await navigator.share({files:[f]});return}catch(e){if(e.name==='AbortError')return}
  const a=document.createElement('a');a.href=rurl;a.download=f.name;a.click();toast('Picture saved to your downloads');
}

const recapCard=()=>hist().length?`<section><h2>Pictures to share</h2><div class="card"><p>Your month or your whole year in one picture: weight moved, best lifts and rank.</p><div class="row"><button class="go sp" data-a="recap" data-v="">See ${mName(recapMonths()[0]%12)}</button><button class="go sp" data-a="year" data-v="">See ${years()[0]}</button></div></div></section>`:'';

/* muscle map: sets in the last 7 days. A set counts 1 for the main muscle and half for helpers */
function muscles(){
  const o={},from=Date.now()-7*864e5;for(const k in MNAME)o[k]={v:0,ex:{},last:0};
  for(const w of hist())for(const e of w.ex){const m=mus(e.n);if(!m)continue;m.forEach((l,h)=>l.forEach(k=>{const c=o[k];c.last=Math.max(c.last,w.start);if(w.start>=from){const n=e.sets.length*(h?.5:1);c.v+=n;c.ex[e.n]=(c.ex[e.n]||0)+n}}))}
  return o;
}
const mlev=v=>v<=0?0:v<5?1:v<10?2:3;
function bodyMap(o){
  const side=(x,l)=>`<g transform="translate(${x} 0)">${['','translate(100 0) scale(-1 1)'].map(t=>`<g transform="${t}"><path d="${BODY.base}" class="sil"/>${l.map(([k,p])=>`<path d="${p}" class="m${mlev(o[k].v)}" data-a="muscle" data-v="${k}"/>`).join('')}</g>`).join('')}<text x="50" y="216">${x?'Back':'Front'}</text></g>`;
  return`<svg class="body" viewBox="0 0 210 220" role="img" aria-label="Muscles trained in the last 7 days. The list below has the same information.">${side(0,BODY.front)}${side(110,BODY.back)}</svg>`;
}
function vMap(){
  const o=muscles(),ks=Object.keys(MNAME).sort((a,b)=>o[b].v-o[a].v),miss=ks.filter(k=>!o[k].v),any=miss.length<ks.length,custom=hist().some(w=>w.start>=Date.now()-7*864e5&&w.ex.some(e=>!mus(e.n)));
  return`<section><h2>Muscle map</h2><div class="card"><p>${!any?'Nothing trained in the last 7 days.':miss.length?`Not trained in the last 7 days: <b>${miss.map(k=>MNAME[k].toLowerCase()).join(', ')}</b>.`:'You trained every muscle in the last 7 days.'}</p>${bodyMap(o)}
  <div class="key">${['None','Under 5','5 to 9','10+ sets'].map((l,i)=>`<span><i class="m${i}"></i>${l}</span>`).join('')}</div>
  <details class="fold in"><summary>Sets for each muscle</summary><div class="mus">${ks.map(k=>`<button data-a="muscle" data-v="${k}"><i class="m${mlev(o[k].v)}"></i><span class="sp">${MNAME[k]}</span><b>${fmt(o[k].v)}</b></button>`).join('')}</div></details>
  <p class="dim">Sets in the last 7 days. Helper muscles count as half a set. Around 10 a week is a common target for growth, but less still works.${custom?' Exercises you typed in yourself aren\'t included.':''}</p></div></section>`;
}
function muscle(k){
  const c=muscles()[k],l=Object.entries(c.ex).sort((a,b)=>b[1]-a[1]),mine=new Set(names()),go=EX.filter(e=>MUS[e.n]?.[0].includes(k)).sort((a,b)=>mine.has(b.n)-mine.has(a.n)).slice(0,6);
  open(bar(MNAME[k])+`<p style="margin-block:12px 16px"><b class="big" style="font-size:40px">${fmt(c.v)}</b> sets in the last 7 days. ${c.last?'Last trained '+day(c.last)+'.':'Not trained yet.'}</p>${l.length?`<section><h2>What worked it</h2>${l.map(([n,v])=>`<div class="fd"><span>${esc(n)}</span><b>${fmt(v)}</b></div>`).join('')}</section>`:''}<section style="margin-bottom:0"><h2>Exercises for it</h2>${go.map(e=>`<button class="pick" data-a="show" data-v="${esc(e.n)}">${fig(e.n)}<span class="sp">${esc(e.n)}</span></button>`).join('')||'<p>It works as a helper in other lifts.</p>'}</section>`);
}
/* sets per muscle between two moments */
function musIn(a,b){const o={};for(const k in MNAME)o[k]=0;for(const w of hist())if(w.start>=a&&w.start<b)for(const e of w.ex)mus(e.n)?.forEach((l,h)=>l.forEach(k=>o[k]+=e.sets.length*(h?.5:1)));return o}
const wkStart=n=>{const d=sunday(Date.now());d.setDate(d.getDate()+(n-weekNo(Date.now()))*7);return+d};
/* the coach: what a week's log says, in plain rules */
let cw=null;
const coachWeek=()=>{const n=weekNo(Date.now());return cw??(sat()||weekDone()||derive().wk[n]?.days.size>1||!derive().wk[n-1]?n:n-1)};
function coach(n){
  const a=wkStart(n),b=wkStart(n+1),ws=hist().filter(w=>w.start>=a&&w.start<b),now=n===weekNo(Date.now()),d=derive(),m=d.wk[n]||blankM(),pl=planned(),miss=pl.filter(r=>!ws.some(w=>w.rid===r.id)),ns=[...new Set(ws.flatMap(w=>w.ex.map(e=>e.n)))];
  const bestIn=(k,f)=>{const l=hist().filter(w=>f(w)&&w.ex.some(e=>e.n===k)).flatMap(w=>w.ex.filter(e=>e.n===k).map(e=>best({sets:e.sets.map(s=>convS(s,w.unit))},prefs.unit)));return l.length?l.reduce((x,y)=>beats(y,x)?y:x):null};
  const cmp=ns.map(k=>({n:k,o:bestIn(k,w=>w.start<a),c:bestIn(k,w=>w.start>=a&&w.start<b)})),ups=cmp.filter(x=>x.o&&beats(x.c,x.o)),fresh=cmp.filter(x=>!x.o).length,stuck=ns.filter(k=>stalled(k)),mu=musIn(a,b),BIG=['ch','la','sh','rd','qu','gl','ha','ca','bi','tr','ab'].filter(k=>k in mu),low=BIG.filter(k=>mu[k]<5).sort((x,y)=>mu[x]-mu[y]),ef=m.eff,et=ef[0]+ef[1]+ef[2];
  const over=now&&!sat()&&miss.length,tips=[],mine=new Set(names()),cd=wkDl(false)||wkDl(true);
  if(miss.length&&ws.length)tips.push([over?`Still to do: ${miss.map(r=>r.name).join(', ')}.`:`You missed ${miss.map(r=>r.name).join(', ')}. ${miss.length===1?'Start there if it was a one-off.':`If ${pl.length} days is too many right now, a steady ${Math.max(2,pl.length-miss.length)} beats an on-and-off ${pl.length}.`}`]);
  if(dlDue())tips.push([dlDue()+' A deload week would help you come back stronger.','deload','','Plan a deload']);
  stuck.slice(0,2).forEach(k=>tips.push([`${k} has stalled. Next week's plan drops it about 10% so you can build back up.`,'plan','1','See the plan']));
  if(!over&&ws.length)low.slice(0,2).forEach(k=>{const e=EX.filter(e=>MUS[e.n]?.[0].includes(k)&&!e.c).sort((x,y)=>mine.has(y.n)-mine.has(x.n))[0];if(e)tips.push([`${MNAME[k]} got ${mu[k]?fmt(mu[k])+' sets':'no sets'}. Try 2 or 3 more a week, such as ${e.n.replace(' (seconds)','').toLowerCase()}.`,'addto',e.n,'Add it'])});
  if(et>=8&&ef[2]/et>.6&&!cd)tips.push(['Most of your rated sets were all-out. Leave 1 or 2 reps in the tank on most sets and you will recover better.']);
  if(et>=8&&ef[0]/et>.6&&!cd)tips.push(['Most of your rated sets felt easy. Go heavier or add reps.']);
  const wd=[0,1,2,3,4,5,6].filter(k=>d.items['h'+ymd(a+k*864e5+432e5)]).length;if(xon('water')&&full_()&&!over&&wd<4)tips.push([`You hit your water target on ${wd} of 7 days. Aim for one more.`,'tab','food','Open water']);
  const P=PATHS.find(P=>{const q=P.s[pathAt(P)];return q&&hist().some(w=>w.start>=b-28*864e5&&w.ex.some(e=>P.s.some(s=>s[1]===e.n)))&&!mine.has(q[1])});if(P){const q=P.s[pathAt(P)];tips.push([`You're ready for the next ${P.n.toLowerCase()} step: ${q[0].toLowerCase()}.`,'addto',q[1],'Add it'])}
  return{n,a,b,ws,now,over,m,pl,miss,ups,fresh,stuck,mu,low,BIG,tips:tips.slice(0,5)};
}
function vCoach(){
  const c=coach(coachWeek()),cur=weekNo(Date.now()),first=hist().at(-1),D_=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'}),u=prefs.unit,pv=derive().wk[c.n-1]?.vol,ch=pv?Math.round((c.m.vol/pv-1)*100):null;
  const nav=`<div class="row" style="margin-bottom:14px"><button data-a="cw" data-v="-1" aria-label="Week before" ${!first||weekNo(first.start)>=c.n?'disabled':''}>‹</button><h2 class="sp" style="margin:0;text-align:center">${c.n===cur?'This week':c.n===cur-1?'Last week':D_(c.a)+' to '+D_(c.b-432e5)}</h2><button data-a="cw" data-v="1" aria-label="Week after" ${c.n>=cur?'disabled':''}>›</button></div>`;
  if(!c.ws.length)return nav+'<section class="card"><p>No workouts logged in this week.</p></section>';
  const head=c.over?`${c.ws.length} down, ${c.miss.length} to go`:c.ups.length>2?'Strong week':c.pl.length&&!c.miss.length?'Full week done':c.ups.length?'Moving up':'Work banked';
  return nav+`<section class="card"><h3 class="big acc" style="font-size:34px">${head}</h3><div class="nums"><p><b>${c.ws.length}</b>Workouts${c.pl.length?`, ${c.pl.length-c.miss.length} of ${c.pl.length} planned`:''}</p><p><b>${c.m.sets}</b>Sets</p><p><b>${mass(c.m.vol)}</b>Moved${ch==null||c.over?'':`, ${ch>0?'up':ch<0?'down':'level'}${ch?` ${Math.abs(ch)}%`:''}`}</p><p><b>${c.m.prs}</b>Personal bests</p></div></section>
  <section><h2>What went up</h2>${c.ups.length?c.ups.map(x=>`<div class="fd"><span><b>${esc(x.n)}</b><span class="dim">Was ${setTxt(x.o,x.n)}</span></span><b class="acc">${setTxt(x.c,x.n)}</b></div>`).join(''):`<p>${c.fresh?`${c.fresh} exercise${c.fresh>1?'s':''} logged for the first time. Next week the coach can compare.`:'No new bests. That is normal, most weeks are about building.'}</p>`}</section>
  ${c.stuck.length?`<section><h2>What's stuck</h2>${c.stuck.map(k=>`<div class="fd"><span><b>${esc(k)}</b><span class="dim">${fixOn(k)?`On a plan, ${fixAt(k)} of ${FIXN} days done`:'No progress in the last few sessions'}</span></span><button data-a="fixit" data-v="${esc(k)}">${fixOn(k)?'Your plan':'Get a plan'}</button></div>`).join('')}</section>`:''}
  <section><h2>${c.over?'What to do next':c.n===cur?'What to change next week':'What to change'}</h2>${c.tips.length?`<ol class="tips">${c.tips.map(([t,a,v,l])=>`<li><p>${esc(t)}</p>${a?`<button data-a="${a}" data-v="${esc(v)}">${l}</button>`:''}</li>`).join('')}</ol>`:'<p>Nothing. Keep doing what you are doing.</p>'}</section>
  <section><h2>Sets per muscle</h2>${c.BIG.slice().sort((x,y)=>c.mu[y]-c.mu[x]).map(k=>`<div class="h"><span>${MNAME[k]}</span><span class="bar"><i style="width:${pct(c.mu[k],20)}%;${c.mu[k]<5?'background:var(--dim)':''}"></i></span><span>${fmt(c.mu[k])}</span></div>`).join('')}<p class="dim" style="margin-top:8px">Helper muscles count as half a set. About 10 a week suits most people for growth. Grey bars got under 5.</p></section>`;
}


/* measurements (kept in cm) and progress photos (kept in this phone's photo store, never in backups) */
const MEAS=[['chest','Chest','Around the fullest part, arms down'],['waist','Waist','At your belly button, relaxed'],['arm','Upper arm','Flexed, around the biggest part'],['thigh','Thigh','Around the biggest part, standing']];
const mU=()=>prefs.unit==='kg'?'cm':'in',mO=c=>Math.round((prefs.unit==='kg'?c:c/2.54)*10)/10,mI=v=>Math.round((prefs.unit==='kg'?v:v*2.54)*10)/10;
const mPts=k=>k==='bw'?Object.keys(BL).sort().map(d=>({t:noon(d),y:Math.round(out(BL[d].kg)*10)/10})):Object.keys(MZ).sort().filter(d=>MZ[d][k]).map(d=>({t:noon(d),y:mO(MZ[d][k])}));
let shots=[],cmpA=null,cmpB=null;
function vBody(){
  const last=k=>mPts(k).at(-1)?.y,G_=[...MEAS.map(m=>[m[0],m[1],mU()]),['bw','Bodyweight',prefs.unit]].map(g=>[...g,mPts(g[0])]).filter(g=>g[3].length),s=shots;if(s.length>1){if(!s.some(x=>x.k===cmpA))cmpA=s[0].k;if(!s.some(x=>x.k===cmpB)||cmpB===cmpA)cmpB=s.filter(x=>x.k!==cmpA).at(-1).k}
  const A_=s.find(x=>x.k===cmpA),B_=s.find(x=>x.k===cmpB),sel=(id,v)=>`<select id="${id}" aria-label="${id==='cmpa'?'Before':'After'} photo">${s.map(x=>`<option value="${x.k}" ${x.k===v?'selected':''}>${day(x.t)}</option>`).join('')}</select>`;
  return`<section><h2>Progress photos</h2>${s.length>1?`<div class="cmp" id="cmp" style="--c:50%"><img src="${B_.u}" alt="After, ${day(B_.t)}"><img src="${A_.u}" class="bf" alt="Before, ${day(A_.t)}"><i></i><input type="range" min="0" max="100" value="50" id="cmpr" aria-label="Slide between before and after"></div><div class="row" style="margin-block:10px 16px;justify-content:space-between">${sel('cmpa',cmpA)}${sel('cmpb',cmpB)}</div>`:`<p style="margin-bottom:12px">${s.length?'Add one more and you can slide between before and after.':'Take one every 2 to 4 weeks. Same spot, same light and same time of day makes changes easier to see.'}</p>`}
  ${s.length?`<div class="shots">${s.slice().reverse().map(x=>`<button data-a="shot" data-v="${x.k}" aria-label="Photo from ${day(x.t)}"><img src="${x.u}" alt="" loading="lazy"><span>${day(x.t)}</span></button>`).join('')}</div>`:''}<div class="row" style="margin-top:12px"><button class="go" data-a="addshot">Add a photo</button><label class="row">Date <input type="date" id="shotd" max="${ymd(Date.now())}" value="${ymd(Date.now())}"></label></div><p class="dim" style="margin-top:10px">Photos are kept only on this phone. Backup files don't include them, so save copies of the ones you care about.</p></section>
  <section><h2>Measurements</h2><div class="card"><div class="form">${MEAS.map(([k,l,h])=>`<label>${l} (${mU()})<input id="z-${k}" inputmode="decimal" placeholder="${last(k)??''}"><span class="dim" style="font-size:13px;font-weight:400">${h}</span></label>`).join('')}</div><button class="go" data-a="zsave">Save today's measurements</button></div></section>
  ${G_.length?`<section><h2>Changes over time</h2>${G_.map(([k,l,u,p])=>{const c=Math.round((p.at(-1).y-p[0].y)*10)/10;return`<div class="card" style="margin-bottom:12px"><div class="row"><b class="sp">${l}</b><b>${fmt(p.at(-1).y)} ${u}</b></div><p class="dim">${p.length>1?`${c>0?'Up':c<0?'Down':'No change'}${c?` ${fmt(Math.abs(c))} ${u}`:''} since ${day(p[0].t)}`:'Log it again to start your line'}</p><div class="sgw"><svg class="sg mg" data-k="${k}" data-l="${l}" data-u="${u}" tabindex="0" role="img"></svg><div class="sgt" hidden></div></div></div>`}).join('')}</section>`:''}`;
}
function drawM(){
  document.querySelectorAll('svg.mg').forEach(c=>{
    const p=mPts(c.dataset.k).slice(-60),w=c.clientWidth;if(!w||!p.length)return;const ys=p.map(q=>q.y),mn=Math.min(...ys),mx=Math.max(...ys),pad=Math.max((mx-mn)*.25,1),lo=mn-pad,hi=mx+pad,B=104,R=w-52,t0=p[0].t,t1=p.at(-1).t,X=t=>t1===t0?R/2:8+(t-t0)/(t1-t0)*(R-16),Y=v=>B-(v-lo)/(hi-lo)*(B-8),now=p.at(-1),u=c.dataset.u;
    c.innerHTML=[...new Set([mn,mx])].map((v,i)=>i&&Y(mn)-Y(mx)<16?'':`<line x1="0" x2="${R}" y1="${Y(v)}" y2="${Y(v)}" class="ref"/><text x="${R+6}" y="${Y(v)+4}"><tspan class="v">${fmt(v)}</tspan></text>`).join('')+`<line x1="0" x2="${R}" y1="${B}" y2="${B}" stroke="var(--line)"/>`+(p.length>1?`<polyline points="${p.map(q=>X(q.t).toFixed(1)+','+Y(q.y).toFixed(1)).join(' ')}" class="you"/>`:'')+(p.length<13?p:[now]).map(q=>`<circle cx="${X(q.t)}" cy="${Y(q.y)}" r="${q===now?5.5:4}" class="dot"/>`).join('')+'<g class="cur"></g>'+(p.length>1?`<text x="0" y="124">${sgDay(t0)}</text><text x="${R}" y="124" text-anchor="end">${sgDay(t1)}</text>`:`<text x="${R/2}" y="124" text-anchor="middle">${sgDay(t0)}</text>`);
    c.setAttribute('aria-label',`${c.dataset.l}: ${p[0].y} ${u} on ${sgDay(t0)}, ${now.y} ${u} on ${sgDay(t1)}. Use the arrow keys to read each point.`);c.B=B;c.pts=p.map(q=>({x:X(q.t),yy:Y(q.y),v:fmt(q.y)+' '+u,s:sgDay(q.t)}));c.at=null;
  });
}
addEventListener('resize',drawM);
const shotDay=()=>{const v=$('shotd')?.value;return isDay(v)&&v<=ymd(Date.now())?v:ymd(Date.now())};
async function addShot(f){
  const d=shotDay();try{const b=await createImageBitmap(f),k=Math.min(1,1400/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.85)),key='@'+d+'-'+Date.now().toString(36);const buf=await bl.arrayBuffer();await done((await store('readwrite')).put(buf,key));
    shots=[...shots,{k:key,t:noon(d),u:URL.createObjectURL(bl),b:bl}].sort((a,b)=>a.t-b.t);if(shots.length>1&&shots.at(-1).k===key)cmpB=key;render();toast('Photo saved on this phone')}catch{toast('That photo could not be saved')}
}
function shot(k){const x=shots.find(s=>s.k===k);open(bar(day(x.t))+`<img src="${x.u}" alt="Progress photo from ${day(x.t)}" style="width:100%;max-height:62dvh;object-fit:contain;margin-block:12px;border-radius:8px;display:block"><div class="row"><button class="go sp" data-a="shotsave" data-v="${k}">Save a copy</button><button data-a="shotdel" data-v="${k}">Delete</button></div>`)}
async function shotSave(k){const x=shots.find(s=>s.k===k),f=new File([x.b],`progress-${ymd(x.t)}.jpg`,{type:'image/jpeg'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}const a=document.createElement('a');a.href=x.u;a.download=f.name;a.click()}
async function shotDel(k){const x=shots.find(s=>s.k===k);try{await done((await store('readwrite')).delete(k))}catch{return toast('That photo could not be deleted')}shots=shots.filter(s=>s.k!==k);dlg.close();render();toast('Photo deleted',async()=>{const buf=await x.b.arrayBuffer();await done((await store('readwrite')).put(buf,k));shots=[...shots,x].sort((a,b)=>a.t-b.t);render()})}
function zSave(){
  const v={};for(const[k,l]of MEAS){const t=$('z-'+k).value.trim();if(!t)continue;const n=num(t),c=n&&mI(n);if(!(c>=15&&c<=250))return toast(`Check your ${l.toLowerCase()} number`);v[k]=c}
  if(!Object.keys(v).length)return toast('Enter at least one measurement');const d=ymd(Date.now()),o=MZ[d]||null;save('z/'+d,{...o,...v});render();toast('Measurements saved',()=>{save('z/'+d,o);render()});
}
function vStats(){
  const sg=progSeg();if(sv==='coach')return sg+vCoach();if(sv==='body')return sg+vBody();
  const d=derive(),from=period==='all'?0:Date.now()-period*864e5,m=blankM();hist().filter(w=>w.start>=from).forEach(w=>add(m,w,d.prOf[w.id].length));
  const pp=period==='all'?prefs.past:null,rs=m.rr.reduce((a,b)=>a+b,0),lab=['Strength, 1–5','Muscle, 6–12','Endurance, 13+'],top3=Math.max(...m.rr),gs=Object.entries(m.groups).sort((a,b)=>b[1]-a[1]),gm=gs[0]?.[1]||1,cur=sunday(Date.now());
  const wk=[...Array(8)].map((_,i)=>{const a=new Date(cur);a.setDate(a.getDate()-7*(7-i));return{a,v:d.wk[weekNo(a)]?.vol||0}}),mx=Math.max(1,...wk.map(w=>w.v));
  /* one set of numbers: what you logged plus the training you told it about */
  const t={vol:m.vol,reps:m.reps,sets:m.sets,w:m.w,rs,li:m.lifted,time:m.time};if(pp){t.vol+=pp.vol;t.reps+=pp.reps;t.sets+=pp.sets;t.w+=pp.w;t.rs+=pp.a||!rs?pp.sets:pp.reps/(m.reps/rs);t.li+=pp.a||!m.reps?pp.reps:pp.reps*m.lifted/m.reps;if(m.w)t.time+=pp.w*m.time/m.w}
  const sd=xon('step')?Object.keys(ST).filter(k=>noon(k)>=from):[],sn=sd.reduce((a,k)=>a+ST[k].n,0),sk=sd.reduce((a,k)=>a+burnt(k),0);
  const N=(v,l,c='')=>`<p class="${c}"><b>${v}</b>${l}</p>`;
  return sg+`<div class="row" style="margin-bottom:20px"><h2 class="sp" style="margin:0">Your stats</h2><div class="seg">${[['all','All'],[30,'30 days'],[7,'7 days']].map(([v,l])=>`<button data-a="period" data-v="${v}" aria-pressed="${period==v}">${l}</button>`).join('')}</div></div>
  <section class="nums">${N(mass(t.vol),'Total weight moved (weight × reps)','lead')}${N(fmt(t.reps),'Reps')}${N(fmt(t.sets),'Sets')}${N(fmt(t.w),'Workouts')}${N(t.rs?fmt(Math.round(t.reps/t.rs*10)/10):'–','Average reps per set')}${N(t.li?half(out(t.vol/t.li))+' '+prefs.unit:'–','Average weight per rep')}${N(m.prs,'Personal bests beaten')}${N(m.hold>=60?Math.floor(m.hold/60)+'m '+m.hold%60+'s':m.hold+'s','Time in holds')}${m.mins?N(m.mins>=60?Math.floor(m.mins/60)+'h '+m.mins%60+'m':m.mins+' min','Cardio time'):''}${m.km?N(fmt(Math.round(dOut(m.km)*10)/10)+' '+dU(),'Cardio distance'):''}${t.time?N(t.time>=36e5?fmt(Math.round(t.time/36e4)/10)+' h':Math.round(t.time/6e4)+' min','Time training'):''}${N(d.now+(d.now===1?' week':' weeks'),'Weeks in a row')}${sn?N(fmt(sn),'Steps')+N(fmt(Math.round(sn/sd.length)),'Average steps a day')+(sk?N(fmt(sk)+' kcal','Burned walking'):''):''}</section>${period==='all'?pp?`<div class="row pst"><p class="dim sp">Includes ${pastTx(pp)} of training before the app, ${dayTx(pastD(pp))}.</p><button data-a="pastform">Edit</button></div>`:'<button class="w pstb" data-a="pastform">Add training from before the app</button>':''}
  <section><h2>Weight moved each week</h2><div class="weeks">${wk.map(w=>`<div>${w.v?(out(w.v)>=1000?fmt(Math.round(out(w.v)/100)/10)+'k':Math.round(out(w.v))):0}<i style="height:${w.v/mx*105+2}px"></i>${w.a.getMonth()+1}/${w.a.getDate()}</div>`).join('')}</div></section>
  ${vMap()}${recapCard()}<details class="fold"><summary>Reps, effort and sets by muscle</summary><section><h2>${rs?'You mostly train for '+lab[m.rr.indexOf(top3)].split(',')[0].toLowerCase():'Rep ranges'}</h2>${lab.map((l,i)=>`<div class="h"><span>${l.replace(', ','<br>')}</span><span class="bar"><i style="width:${rs?m.rr[i]/rs*100:0}%"></i></span><span>${rs?Math.round(m.rr[i]/rs*100):0}%</span></div>`).join('')}</section>
  <section><h2>Sets by muscle</h2>${gs.length?gs.map(([g,n])=>`<div class="h"><span>${g}</span><span class="bar"><i style="width:${n/gm*100}%"></i></span><span>${n}</span></div>`).join(''):'<p class="dim">Nothing logged in this period.</p>'}</section>
  ${(t=>t?`<section><h2>How hard your sets feel</h2>${EFF.map((l,k)=>`<div class="h"><span>${l}</span><span class="bar"><i style="width:${m.eff[k]/t*100}%"></i></span><span>${Math.round(m.eff[k]/t*100)}%</span></div>`).join('')}</section>`:'')(m.eff.reduce((a,b)=>a+b))}</details>`;
}

/* you: strength level and nutrition */
const full_=()=>prefs.bw&&prefs.sex&&prefs.age&&prefs.ht;
const profile=()=>`<div class="form"><label>Sex<select id="p-sex"><option value="">Choose</option><option value="m" ${prefs.sex==='m'?'selected':''}>Male</option><option value="f" ${prefs.sex==='f'?'selected':''}>Female</option></select></label><label>Age<input id="p-age" inputmode="numeric" value="${prefs.age||''}"></label><label>Height (cm)<input id="p-ht" inputmode="decimal" value="${prefs.ht||''}"></label><label>Weight (${prefs.unit})<input id="p-bw" inputmode="decimal" value="${prefs.bw?conv(prefs.bw,'kg'):''}"></label><label class="wide">Activity<select id="p-act">${ACTIVITY.map(([v,l])=>`<option value="${v}" ${(prefs.act||1.55)==v?'selected':''}>${l}</option>`).join('')}</select></label></div><p class="dim" style="margin-block:8px 12px">The formulas need sex and age. ${safe?'Nobody else can read this.':'This stays on your phone.'}</p><button class="go" data-a="savep">Save</button>`;
function std(n){                                            // five levels for this bodyweight, in kg
  const t=STD[n]?.[prefs.sex];if(!t||!prefs.bw)return null;const k=Object.keys(t).map(Number),b=Math.min(k.at(-1),Math.max(k[0],prefs.bw)),i=Math.min(k.length-2,k.findLastIndex(x=>x<=b)),q=(b-k[i])/(k[i+1]-k[i]);
  return t[k[i]].map((v,j)=>v+(t[k[i+1]][j]-v)*q);
}
/* strength graph: your estimated max after each session (the same number as the heading), against the level lines */
function strPts(n){
  const P=project(n);if(!P)return null;const W12=12*6048e5;
  const pts=P.raw.map((p,i)=>({t:p.t,y:Math.max(...P.raw.slice(Math.max(0,i-5),i+1).filter(q=>q.t>p.t-W12).map(q=>q.y))-P.bw})).slice(-40);
  return{P,pts,f:P.ok&&P.slope>0?[0,3,6,9,12].map(k=>({t:Date.now()+k*6048e5,y:P.at(k)-P.bw})):[]};
}
const sgDay=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric'});
function drawStr(){
  document.querySelectorAll('svg.sg:not(.mg)').forEach(c=>{
    const n=c.dataset.n,d=strPts(n),w=c.clientWidth;if(!d||!w)return;
    const lv=std(n).map(out),H=236,B=210,R=w-(w<250?88:104),{pts,f}=d,ys=[...pts,...f].map(p=>p.y),mn=Math.min(...ys),mx=Math.max(...ys);
    let lo=Math.min(lv[0],mn),hi=Math.max(lv[4],mx);const pad=(hi-lo)*.05;   // all five levels, always
    lo-=pad;hi+=pad;
    const t0=pts[0].t,t1=(f.at(-1)||pts.at(-1)).t,X=t=>t1===t0?R/2:8+(t-t0)/(t1-t0)*(R-16),Y=v=>B-(v-lo)/(hi-lo)*(B-8),L=a=>a.map(p=>X(p.t).toFixed(1)+','+Y(p.y).toFixed(1)).join(' '),now=pts.at(-1),k=lv.findLastIndex(v=>now.y>=v),plus=info(n).w;
    let ly=1e9;const lines=lv.map((v,i)=>{const y=Y(v),lab=ly-y>=15;if(lab)ly=y;return`<line x1="0" x2="${R}" y1="${y}" y2="${y}" class="ref"/>${lab?`<text x="${R+6}" y="${y+4}" class="${i===k?'at':''}"><tspan class="v">${plus&&v>=0?'+':''}${Math.round(v)}</tspan> ${TIERS[i][0]}</text>`:''}`}).join('');
    const top_=k>=4?8:Math.max(8,Y(lv[k+1])),bot=k<0?B:Math.min(B,Y(lv[k]));
    c.innerHTML=`<rect x="0" y="${top_}" width="${R}" height="${Math.max(0,bot-top_)}" class="band"/>${lines}<line x1="0" x2="${R}" y1="${B}" y2="${B}" stroke="var(--line)"/>`
      +(f.length?`<polyline points="${L([now,...f.slice(1)])}" class="fut"/><circle cx="${X(f.at(-1).t)}" cy="${Y(f.at(-1).y)}" r="4" class="futd"/>`:'')
      +(pts.length>1?`<polyline points="${L(pts)}" class="you"/>`:'')+(pts.length<2||(X(now.t)-X(t0))/(pts.length-1)>=18?pts:[now]).map(p=>`<circle cx="${X(p.t)}" cy="${Y(p.y)}" r="${p===now?5.5:4}" class="dot"/>`).join('')
      +`<g class="cur"></g>`+(pts.length>1||f.length?`<text x="0" y="${H-6}">${sgDay(t0)}</text>${f.length?`<text x="${R}" y="${H-6}" text-anchor="end">In 12 weeks</text>`:`<text x="${R}" y="${H-6}" text-anchor="end">${sgDay(t1)}</text>`}`:`<text x="${R/2}" y="${H-6}" text-anchor="middle">${sgDay(t0)}. Log it again to start your line</text>`);
    const say=v=>(plus&&v>=0?'+':'')+half(v)+' '+prefs.unit;
    c.setAttribute('aria-label',`${n}: estimated max ${say(pts[0].y)} on ${sgDay(t0)}${pts.length>1?`, ${say(now.y)} on ${sgDay(now.t)}`:''}${f.length?`, projected ${say(f.at(-1).y)} in 12 weeks`:''}. Use the arrow keys to read each point.`);
    c.pts=[...pts.map(p=>({...p,l:sgDay(p.t)})),...f.slice(1).map((p,i)=>({...p,l:`In ${(i+1)*3} weeks (projected)`}))].map(p=>({...p,x:X(p.t),yy:Y(p.y),v:say(p.y),k:lv.findLastIndex(v=>p.y>=v)}));c.at=null;
  });
}
function sgTip(c,i){
  const t=c.nextElementSibling,g=c.querySelector('.cur');c.at=i;if(i==null||!c.pts){t.hidden=true;if(g)g.innerHTML='';return}
  const p=c.pts[i];g.innerHTML=`<line x1="${p.x}" x2="${p.x}" y1="8" y2="${c.B||210}" stroke="var(--dim)"/><circle cx="${p.x}" cy="${p.yy}" r="6.5" class="dot"/>`;
  t.replaceChildren(Object.assign(document.createElement('b'),{textContent:p.v}),Object.assign(document.createElement('span'),{textContent:p.s||`${p.k<0?'Below beginner':TIERS[p.k][0]}. ${p.l}`}));
  t.hidden=false;t.style.left=Math.min(Math.max(0,p.x-t.offsetWidth/2),c.clientWidth-t.offsetWidth)+'px';t.style.top=(p.yy>78?Math.max(-6,p.yy-t.offsetHeight-14):p.yy+14)+'px';
}
for(const e of['pointerdown','pointermove'])document.addEventListener(e,x=>{
  const c=x.target.closest?.('svg.sg');document.querySelectorAll('svg.sg').forEach(o=>{if(o!==c&&o.at!=null)sgTip(o,null)});if(!c?.pts)return;
  const q=x.clientX-c.getBoundingClientRect().left;sgTip(c,c.pts.reduce((b,p,i)=>Math.abs(p.x-q)<Math.abs(c.pts[b].x-q)?i:b,0));
});
document.addEventListener('keydown',x=>{const c=x.target;if(!c.matches?.('svg.sg')||!c.pts)return;const m={ArrowLeft:-1,ArrowRight:1}[x.key];if(m){x.preventDefault();sgTip(c,Math.min(c.pts.length-1,Math.max(0,(c.at??(m>0?-1:c.pts.length))+m)))}else if(x.key==='Escape'&&c.at!=null){x.preventDefault();sgTip(c,null)}});
document.addEventListener('focusout',x=>{if(x.target.matches?.('svg.sg'))sgTip(x.target,null)});
addEventListener('resize',drawStr);
function level(n){
  const s=std(n);if(!s)return'';const P=names().includes(n)?project(n):null,me=P?kg(P.cur-P.bw,prefs.unit):null,i=me==null?-1:s.findLastIndex(v=>me>=v);
  const plus=info(n).w;
  return`<div class="lv"><div class="row"><b class="sp">${esc(n)}</b><b class="acc">${me==null?'':i<0?'Below beginner':TIERS[i][0]}</b></div>${me==null?'':`<p class="dim">Your estimated max: ${plus?'+':''}${half(out(me))} ${prefs.unit}${i<4?`. ${half(out(s[i+1]-me))} ${prefs.unit} to ${TIERS[i+1][0].toLowerCase()}`:''}</p>`}${me==null?`<div class="scale">${'<i></i>'.repeat(5)}</div>`:`<div class="sgw"><svg class="sg" data-n="${esc(n)}" tabindex="0" role="img"></svg><div class="sgt" hidden></div></div>`}${me!=null?'':`<div class="ticks">${s.map((v,k)=>`<span><b>${plus&&v>=0?'+':''}${Math.round(out(v))}</b>${TIERS[k][0]}</span>`).join('')}</div>`}</div>`;
}
const levels=()=>{
  if(!prefs.bw||!prefs.sex)return`<section><h2>How strong are you?</h2><div class="card"><p>Add your details to see weak to strong weights for your size on ${Object.keys(STD).length} lifts.</p>${profile()}</div></section>`;
  const mineF=Object.keys(STD).filter(n=>names().includes(n)),o=Object.keys(STD).filter(n=>!mineF.includes(n));
  return`<section><h2>How strong you are at ${fmt(conv(prefs.bw,'kg'))} ${prefs.unit}</h2><p class="dim" style="margin-bottom:12px">One-rep max for each level. Beginner beats 5% of lifters, novice 20%, intermediate 50%, advanced 80%, elite 95%. Dips and pull-ups show added weight, dumbbells are for one. Machines differ between gyms, so treat those as rough.</p><p class="sgk"><span><i></i>You</span><span><i class="p"></i>Projected</span><span><i class="r"></i>Strength levels</span></p><div class="grid">${mineF.map(n=>`<div class="card">${level(n)}</div>`).join('')}</div><details style="margin-top:14px"><summary>Lifts you haven't logged (${o.length})</summary><div class="grid" style="margin-top:12px">${o.map(n=>`<div class="card">${level(n)}</div>`).join('')}</div></details><p class="dim" style="margin-top:10px">Published tables go by bodyweight and sex. They don't use height. Levels from <a href="https://strengthlevel.com/strength-standards">Strength Level</a>.</p></section>`};

let fday=ymd(Date.now()),pickF=null;
const okCut=()=>prefs.age>=18&&prefs.bw/(prefs.ht/100)**2>=18.5;
function targets(g){
  const G=GOALS[g],rmr=10*prefs.bw+6.25*prefs.ht-5*prefs.age+(prefs.sex==='m'?5:-161),tdee=rmr*(prefs.act||1.55);
  let k=G.rate?tdee-prefs.bw*G.rate/100*7700/7:tdee*(1+(G.up||0));const floor=G.rate&&k<rmr;if(floor)k=rmr;k=Math.round(k/10)*10;
  const p=Math.round(prefs.bw*G.p),f=Math.round(G.rate?k*.25/9:Math.min(prefs.bw,k*.3/9)),c=Math.max(0,Math.round((k-p*4-f*9)/4));
  return{k,p,c,f,rmr:Math.round(rmr),tdee:Math.round(tdee/10)*10,floor,wk:G.rate?-(tdee-k)*7/7700:(k-tdee)*7/7700};
}
const goalOf=()=>{const g=GOALS[prefs.goal]?prefs.goal:'keep';return GOALS[g].rate&&!okCut()?'keep':g};
const sumF=d=>(F[d]?.items||[]).reduce((a,i)=>({k:a.k+i.k,p:a.p+i.p,c:a.c+i.c,f:a.f+i.f}),{k:0,p:0,c:0,f:0});
const shift=(d,n)=>{const[y,m,x]=d.split('-').map(Number);return ymd(new Date(y,m-1,x+n))};
const noon=d=>{const[y,m,x]=d.split('-').map(Number);return new Date(y,m-1,x,12).getTime()};
/* water from drinks: EFSA 2010, 2.0 L for men and 1.6 L for women, plus 0.5 L on days you train */
const trained=d=>hist().some(w=>ymd(w.start)===d)||!!(act.w&&!act.w.edit&&ymd(act.w.start)===d);
const waterGoal=d=>(prefs.water||(prefs.sex==='m'?2000:1600))+(trained(d)?500:0);
/* walking: a step is about 0.414 of your height, and a km costs about 0.5 kcal per kg on top of what resting burns (ACSM walking equation) */
const stepKm=n=>prefs.ht?n*prefs.ht*.414/1e5:null,stepK=n=>prefs.ht&&prefs.bw?Math.round(stepKm(n)*prefs.bw*.5):null,burnt=d=>ST[d]?ST[d].k??stepK(ST[d].n)??0:0;
function stepCard(){
  const n=ST[fday]?.n||0,g=ST[fday]?.g||stGoal(),km=stepKm(n),it=derive().items['S'+fday];
  return`<section id="steps"><h2>Steps</h2><div class="card"><p class="big" style="font-size:44px">${fmt(n)} <span class="dim">of ${fmt(g)}</span></p><span class="bar"><i style="width:${pct(n,g)}%"></i></span><p class="dim">${n?`About ${fmt(burnt(fday))} kcal burned walking ${fmt(Math.round(dOut(km)*10)/10)} ${dU()}.`:'Your phone counts them. Copy the number in here.'}</p><button class="go" data-a="stadd" data-v="${fday}">${n?'Add or change steps':'Add steps'}</button>${it?.un?`<div class="q ready" style="padding-block:12px 0"><b>Steps quest complete</b><b>+${it.xp} XP</b><span></span>${claimBtn(it.key)}</div>`:''}
  <label class="sw" style="border-top:1.5px solid var(--line);padding-top:12px"><span><b>Take steps off my calories</b><span class="dim">What you burn walking comes off what you've eaten, so you can eat that much more.</span></span><input type="checkbox" id="stk" ${prefs.stk?'checked':''}></label>${prefs.stk?`<p class="dim">Your ${fmt(targets(goalOf()).k)} kcal already allows for a normal day of moving. If your weight isn't going the way you want, turn this off.</p>`:''}
  <details><summary>Change my goal</summary><div class="row"><input id="stgoal" inputmode="numeric" style="width:110px" aria-label="Daily steps goal" value="${stGoal()}"><span>steps a day</span><button data-a="stgoal">Save</button></div></details></div></section>`;
}
function stepAsk(d){
  const n=ST[d]?.n||0;open(bar('Steps')+`<p style="margin-block:10px 12px">${n?`<b>${fmt(n)}</b> so far ${d===today()?'today':'on '+day(noon(d))}.`:d===today()?'How many steps have you done today?':`How many steps did you do on ${day(noon(d))}?`}</p><input id="stn" class="w" inputmode="numeric" autocomplete="off" aria-label="Steps" placeholder="Such as 6500" style="font-size:22px"><div class="row" style="margin-top:12px">${n?`<button class="go sp" data-a="stsave" data-v="${d}" data-i="1">Add to ${fmt(n)}</button><button class="sp" data-a="stsave" data-v="${d}" data-i="0">Set as total</button>`:`<button class="go sp" data-a="stsave" data-v="${d}" data-i="0">Save</button>`}</div>${n?'<p class="dim" style="margin-top:12px">If you copied the total from your phone, use Set as total.</p>':''}`);$('stn').focus();
}
function stepSave(d,more){
  const raw=$('stn').value.replace(/[\s,.]/g,''),v=/^\d+$/.test(raw)?+raw:null;if(v==null)return toast('Type your steps as a number');
  const before=derive(),was=!!before.items['S'+d],o=ST[d],n=(more?o?.n||0:0)+v;if(n>ST_MAX)return toast(`That is over ${fmt(ST_MAX)} steps. Check the number`);
  save('s/'+d,n?{n,k:stepK(n),g:was&&n>=o.g?o.g:stGoal()}:null);dlg.close();render();
  const now=derive();if(!was&&now.items['S'+d]){if(rankOf(now.rx)>rankOf(before.rx)||Object.keys(now.items).length-Object.keys(before.items).length>1)reward(before,'Steps goal reached');else toast(`Steps quest complete. Claim your ${now.items['S'+d].xp} XP.`)}else toast(n?`${fmt(n)} steps saved`:'Steps removed');
}
const litres=ml=>fmt(ml/1000)+' L';
function water(){
  const ml=H[fday]?.ml||0,g=waterGoal(fday),t=trained(fday),left=g-ml;
  return`<section><h2>Water</h2><div class="card"><p class="big" style="font-size:44px">${litres(ml)} <span class="dim">of ${litres(g)}</span></p><span class="bar"><i style="width:${pct(ml,g)}%"></i></span><p class="dim">${left>0?litres(left)+' to go.':'Target reached. From here, just drink when you are thirsty.'}${t?' Includes 0.5 L extra for training.':''}</p><div class="row"><button class="go" data-a="water" data-v="250">+250 ml</button><button class="go" data-a="water" data-v="500">+500 ml</button><button data-a="water" data-v="-250" ${ml?'':'disabled'}>−250</button></div>${(it=>it?.un?`<div class="q ready" style="padding-block:12px 0"><b>Water quest complete</b><b>+${it.xp} XP</b><span></span>${claimBtn(it.key)}</div>`:'')(derive().items['h'+fday])}
  <details><summary>Change my target</summary><div class="row"><input id="wgoal" inputmode="decimal" style="width:100px" aria-label="Daily water target in litres" value="${(prefs.water||(prefs.sex==='m'?2000:1600))/1000}"><span>litres on rest days</span><button data-a="wset">Save</button>${prefs.water?'<button class="x" data-a="wreset">Use default</button>':''}</div></details></div></section>`;
}
function vFood(){
  if(!full_())return`<section><h2>Set up your calories</h2><div class="card">${profile()}</div></section>`;
  const g=goalOf(),T=targets(g),s=sumF(fday),off=prefs.stk&&xon('step')?burnt(fday):0,left=T.k+off-Math.round(s.k),its=F[fday]?.items||[],td=ymd(Date.now()),wk=[...Array(7)].map((_,i)=>shift(td,i-6)),mx=Math.max(T.k,...wk.map(d=>sumF(d).k)),lg=wk.filter(d=>F[d]?.items?.length),av=k=>Math.round(lg.reduce((a,d)=>a+sumF(d)[k],0)/lg.length);
  const M=(l,k)=>`<div class="mac"><span>${l}</span><b>${Math.round(s[k])} <span class="dim">of ${T[k]+(k==='c'?Math.round(off/4):0)} g</span></b><span class="bar"><i style="width:${pct(s[k],T[k]+(k==='c'?off/4:0))}%"></i></span></div>`;
  const bl=Object.keys(BL).sort(),now=bl.at(-1),old=bl.filter(d=>noon(d)<=noon(now)-6*864e5).at(-1),first=bl.filter(d=>noon(d)>=noon(now)-28*864e5&&d<=old)[0]||old;
  return`<div class="row" style="margin-bottom:14px"><button data-a="fday" data-v="-1" aria-label="Day before">‹</button><h2 class="sp" style="margin:0;text-align:center">${fday===td?'Today':day(noon(fday))}</h2><button data-a="fday" data-v="1" aria-label="Day after" ${fday>=td?'disabled':''}>›</button></div>
  <section class="card fuel"><p class="big">${fmt(Math.abs(left))}</p><p>${left>=0?'kcal left':'kcal over'} <span class="dim">(${fmt(Math.round(s.k))} eaten${off?`, ${fmt(off)} walked off,`:''} of ${fmt(T.k)})</span></p><span class="bar"><i style="width:${pct(s.k-off,T.k)}%"></i></span><div class="macs">${M('Protein','p')}${M('Carbs','c')}${M('Fat','f')}</div><div class="row"><button class="go sp" data-a="addf">Add food</button>${!its.length&&F[shift(fday,-1)]?.items?.length?'<button data-a="copyday">Copy day before</button>':''}</div></section>
  ${its.length?`<section><h2>Eaten</h2>${its.map((x,i)=>`<div class="fd"><span><b>${esc(x.n)}</b><span class="dim">${x.g?fmt(x.g)+' g, ':''}P ${Math.round(x.p)} C ${Math.round(x.c)} F ${Math.round(x.f)}</span></span><b>${Math.round(x.k)}</b><button class="x" data-a="delf" data-i="${i}" aria-label="Remove ${esc(x.n)}">×</button></div>`).join('')}<button data-a="mkmeal" style="margin-top:12px">Save as a meal</button></section>`:''}
  ${xon('step')?stepCard():''}
  ${xon('water')?water():''}
  <section><h2>Your goal</h2><div class="goals">${Object.entries(GOALS).map(([k,G])=>{const off=G.rate&&!okCut(),t=off?null:targets(k);return `<button data-a="goal" data-v="${k}" aria-pressed="${k===g}" ${off?'disabled':''}><b>${G.n}</b><span>${off?'Not available':fmt(t.k)+' kcal'}</span></button>`}).join('')}</div>
  <div class="card" style="margin-top:12px"><p>${GOALS[g].t}</p><div class="nums">${[[fmt(T.k),'kcal a day'],[T.p+' g','Protein'],[T.c+' g','Carbs'],[T.f+' g','Fat']].map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join('')}</div><p class="dim">You burn about ${fmt(T.tdee)} kcal a day (${fmt(T.rmr)} at rest). ${g==='keep'?'This keeps your weight steady.':`This should ${T.wk<0?'lose':'gain'} about ${fmt(Math.abs(Math.round(out(T.wk)*100)/100))} ${prefs.unit} a week.`}${T.floor?' It is capped so you never eat below your resting needs.':''}</p>${okCut()?'':'<p class="dim">Cut and shred are off because '+(prefs.age<18?'the formula is for adults. Under 18, ask a doctor or dietitian before trying to lose weight.':'your weight is already low for your height. Please speak to a doctor or dietitian before trying to lose more.')+'</p>'}</div></section>
  <section><h2>Bodyweight</h2><div class="row"><input id="bwlog" inputmode="decimal" style="width:110px" placeholder="${conv(prefs.bw,'kg')}" aria-label="Today's weight in ${prefs.unit}"><span>${prefs.unit}</span><button data-a="logbw">Log today's weight</button></div><p class="dim" style="margin-top:8px">${old?`${fmt(conv(BL[now].kg,'kg'))} ${prefs.unit} now, ${(d=>(d>0?'up ':d<0?'down ':'no change, ')+fmt(Math.abs(Math.round(d*10)/10))+' '+prefs.unit)(out(BL[now].kg-BL[first].kg))} since ${day(noon(first))}. `:'Log it once or twice a week, in the morning. '}If your weight isn't moving as planned after 2 to 3 weeks, change your calories by about 100 to 150 a day.</p></section>
  <section><h2>Last 7 days</h2>${lg.length?`<p style="margin-bottom:10px">On days you logged, you averaged ${fmt(av('k'))} kcal and ${av('p')} g protein.</p>`:''}<div class="weeks">${wk.map(d=>{const k=sumF(d).k;return `<div>${k?fmt(Math.round(k)):'–'}<i style="height:${k/mx*105+2}px"></i>${new Date(noon(d)).toLocaleDateString(undefined,{weekday:'short'})}</div>`}).join('')}</div></section>
  <section><h2>Where the numbers come from</h2><p class="dim">Resting calories use the <a href="https://calculate.qxmd.com/storage/calculators/846/Mifflin-StJeorEquation.html">Mifflin-St Jeor formula</a> times your activity. Cutting follows a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4033492/">2014 review</a> (lose 0.5 to 1% of bodyweight a week) and bulking a <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6680710/">2019 review</a> (10 to 20% extra calories). Water follows <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4473081/table/Tab1">European guidance</a> for drinks: 2 L for men, 1.6 L for women. The extra 0.5 L on training days is a rough allowance for sweat, so drink more in heat or long sessions, but don't force it. Walking calories use your height, your weight and the usual cost of walking, on top of what you burn at rest. These are estimates for healthy adults, not medical advice. If a doctor has told you to limit fluids, follow that.</p></section>`;
}
const mk=(b,g)=>({n:b.n.replace(/ \(.*\)$/,''),g,k:b.k*g/100,p:b.p*g/100,c:b.c*g/100,f:b.f*g/100});
function addFood(){
  pickF=null;const seen={},rec=[];Object.keys(F).sort().reverse().slice(0,30).forEach(d=>[...F[d].items].reverse().forEach(i=>{const k=i.n+i.g+Math.round(i.k);if(!seen[k]&&rec.length<6){seen[k]=1;rec.push(i)}}));recent=rec;
  const ms=Object.entries(ML);
  open(bar('Add food')+`${ms.length?`<section style="margin-top:12px"><p class="dim">Your meals</p>${ms.map(([id,m])=>`<div class="fd"><button class="pick sp" style="border:0" data-a="eatmeal" data-v="${esc(id)}"><span class="sp">${esc(m.n)}</span><span>${Math.round(m.items.reduce((a,x)=>a+x.k,0))} kcal</span></button><button class="x" data-a="delmeal" data-v="${esc(id)}" aria-label="Delete ${esc(m.n)}">×</button></div>`).join('')}</section>`:''}${rec.length?`<section style="margin-top:12px"><p class="dim">Recent</p>${rec.map((x,i)=>`<button class="pick" data-a="again_f" data-i="${i}"><span class="sp">${esc(x.n)}${x.g?` <span class="dim">${fmt(x.g)} g</span>`:''}</span><span>${Math.round(x.k)} kcal</span></button>`).join('')}</section>`:''}
  <section><h2>From the list</h2><input id="fq" class="w" placeholder="Search foods" aria-label="Search foods" autocomplete="off"><div id="flist"></div></section>
  <section><h2>Type it in</h2><p class="dim" style="margin-bottom:8px">Use the numbers on the packet for what you ate.</p><div class="form"><label class="wide">Name<input id="c-n"></label><label>Calories<input id="c-k" inputmode="decimal"></label><label>Protein (g)<input id="c-p" inputmode="decimal"></label><label>Carbs (g)<input id="c-c" inputmode="decimal"></label><label>Fat (g)<input id="c-f" inputmode="decimal"></label></div><button class="go" data-a="cust" style="margin-top:12px">Add</button></section>`);flist();
}
let recent=[];
function flist(){const l=$('fq').value.trim().toLowerCase(),a=FOODS.map((f,i)=>({f,i})).filter(x=>x.f.n.toLowerCase().includes(l)).slice(0,l?12:6);$('flist').innerHTML=a.map(({f,i})=>`<button class="pick" data-a="pf" data-i="${i}"><span class="sp">${f.n}</span><span class="dim">${f.k} kcal per 100 g</span></button>`).join('')||'<p class="dim" style="margin-top:8px">Not in the list. Type it in below.</p>'}
function eat(x){const it=[...(F[fday]?.items||[]),x];save('f/'+fday,{items:it});dlg.close();render();toast(x.n+' added')}
let more=30;
const logRow=(w,d,nb)=>{const vol=w.ex.reduce((a,e)=>a+(info(e.n).s?0:flat(e.sets).reduce((b,s)=>b+kg(s.w,w.unit)*s.r,0)),0);
  const top_=`<div class="row"><h3 class="sp">${esc(w.name)}${w.dl?' <span class="dim">Deload</span>':''}</h3><b class="acc">+${fmt(d.xpOf[w.id]||0)} XP</b></div><p class="dim">${day(w.start)}${w.end-w.start>60000?`, ${Math.round((w.end-w.start)/60000)} min`:''}${vol?`, ${mass(vol)} moved`:''}</p>`,body=`<ul>${w.ex.map(e=>`<li><b>${esc(e.n)}</b> ${e.sets.map(s=>setTxt(convS(s,w.unit),e.n)).join(', ')}${d.prOf[w.id].includes(e.n)?' <b class="acc">New best</b>':''}</li>`).join('')}</ul>${nb?'':`<div class="row"><button data-a="again" data-v="${esc(w.id)}">Do it again</button><button data-a="edit" data-v="${esc(w.id)}">Edit</button><button class="x" data-a="delw" data-v="${esc(w.id)}">Delete</button></div>`}`;return nb?`<div class="hist">${top_}${body}</div>`:`<details class="hist fold"><summary><div class="sp">${top_}</div></summary>${body}</details>`};
let calM=0;
function vCal(){
  const d=derive(),t=new Date(),f=new Date(t.getFullYear(),t.getMonth()+calM,1),y=f.getFullYear(),m=f.getMonth(),n=new Date(y,m+1,0).getDate(),pad=f.getDay(),by={};hist().forEach(w=>{const k=ymd(w.start);(by[k]??=[]).push(w)});const keys=[...Array(n)].map((_,i)=>ymd(new Date(y,m,i+1,12))),on=keys.filter(k=>by[k]),pb=on.reduce((a,k)=>a+by[k].reduce((b,w)=>b+d.prOf[w.id].length,0),0),h=hist(),first=h.length?new Date(h.at(-1).start):t;
  return`<div class="row" style="margin-bottom:12px"><button data-a="cal" data-v="-1" aria-label="Month before" ${new Date(y,m,1)<=new Date(first.getFullYear(),first.getMonth(),1)?'disabled':''}>‹</button><h2 class="sp" style="margin:0;text-align:center">${f.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><button data-a="cal" data-v="1" aria-label="Month after" ${calM>=0?'disabled':''}>›</button></div>
  <div class="cal">${['S','M','T','W','T','F','S'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(pad)}${keys.map((k,i)=>{const ws=by[k],p=ws?.some(w=>d.prOf[w.id].length),td=k===ymd(Date.now());return ws?`<button class="on ${ws.every(w=>w.dl)?'dl':''} ${td?'td':''}" data-a="calday" data-v="${k}" aria-label="${day(noon(k))}: ${esc(ws.map(w=>w.name).join(', '))}${p?', new best':''}">${i+1}${p?'<i>★</i>':''}</button>`:`<span class="${td?'td':''}">${i+1}</span>`}).join('')}</div>
  <p class="dim calk"><span><i class="on"></i>Trained</span><span><i class="dl"></i>Deload</span><span>★ New best</span></p>
  <section class="nums" style="margin-top:20px"><p><b>${on.length}</b>Days trained</p><p><b>${pb}</b>Personal bests</p><p><b>${prefs.ds?.n||0}</b>Day streak now</p><p><b>${prefs.ds?.b||0}</b>Longest day streak</p><p><b>${d.now}</b>Week streak now</p><p><b>${d.all.streak}</b>Longest week streak</p></section>`;
}
function calDay(k){const d=derive();open(bar(day(noon(k)))+hist().filter(w=>ymd(w.start)===k).map(w=>logRow(w,d,true)).join(''))}
function vLog(){
  const h=hist(),d=derive();if(!h.length)return progSeg()+'<section><h2>No workouts yet</h2><p style="margin-bottom:12px">Finish one and it shows up here with every set.</p><button class="go" data-a="tab" data-v="train">Pick a workout</button></section>';
  const sg=progSeg()+seg3('gv',[['list','List'],['cal','Calendar']],gv);if(gv==='cal')return sg+vCal();
  return sg+`<h2>${h.length} workout${h.length>1?'s':''}</h2>`+h.slice(0,more).map(w=>logRow(w,d)).join('')+(h.length>more?'<button data-a="more">Show more</button>':'');
}

/* dialogs */
const open=h=>{document.body.append($('toast'));dlg.innerHTML=h;const n=!dlg.open;if(n)dlg.showModal();dlg.scrollTop=0;if(n)growIn()};
const bar=t=>`<div class="row close"><h2 class="sp" style="margin:0">${t}</h2><button data-a="close">Close</button></div>`;
let onPick,shown;
function show(n){
  shown=n;const own=!!prefs.kinds?.[n]||names().includes(n),e=!own&&LB[n]||info(n),has=names().includes(n),P=has&&!e.s?project(n):null,b=has&&top(n),bw=P?.bw||0,u=prefs.unit;
  let pr='';
  if(P){const W1=[4,8,12];
    pr=`<section><h2>Projected max</h2>${e.w&&!prefs.bw?'<p class="dim" style="margin-bottom:10px">Add your weight in Settings for a better estimate. Without it, this only counts the weight you add.</p>':''}<div class="nums" style="grid-template-columns:repeat(${P.ok?4:1},minmax(0,1fr))">${[[0,'Now'],...(P.ok?W1.map(w=>[w,w+' weeks']):[])].map(([w,l])=>`<p><b style="font-size:30px">${half(P.at(w)-bw)}</b>${l}</p>`).join('')}</div>
    <p class="dim" style="margin-top:8px">${P.ok?(P.slope>0?`Estimated one-rep max in ${u}${bw?', on top of your bodyweight':''}, if you keep improving at your recent pace.`:'Your recent sessions are level, so the projection is flat for now.'):`Estimated one-rep max in ${u}${bw?', on top of your bodyweight':''}. The 4, 8 and 12 week projection unlocks after 3 sessions spread over 2 weeks. You have ${P.n}${P.n===1?' session':' sessions'}.`}</p>
    ${P.raw.length>1?'<svg class="chart" id="chart" role="img" aria-label="Estimated max over time"></svg>':''}</section>
    <section><h2>What you could lift today</h2><div class="rm">${[1,3,5,8,10].map(r=>`<div><b>${half((r===1?P.cur:P.cur/(1+r/30))-bw)}</b>${r} rep${r>1?'s':''}</div>`).join('')}</div><p class="dim" style="margin-top:8px">Estimates from your best recent set. Work up in steps and use a spotter or safety bars for a heavy single.</p></section>`}
  if(P){const g=goalFor(n),h=Math.max(0,...hist().flatMap(w=>w.ex.filter(x=>x.n===n).flatMap(x=>x.sets.map(s=>conv(s.w,w.unit)||0))));
    pr=`<section><h2>Your goal</h2>${g?`<div class="card">${goalRow(g)}<div class="row"><button class="x" style="padding-left:0" data-a="gdel" data-v="${g[0]}">Remove goal</button></div></div>`:`<div class="form"><label>Weight to hit (${u})<input id="g-w" inputmode="decimal" placeholder="${half(Math.ceil(Math.max(P.cur-bw,h)*1.1/2.5)*2.5)}"></label><label>By (optional)<input id="g-by" type="date" min="${ymd(Date.now())}"></label></div><button class="go" data-a="gset" style="margin-top:12px">Set goal</button>`}</section>`+pr}
  open(bar(esc(n))+`<div class="pair" ${e.lib&&!mine[n]?'hidden':''} style="margin-top:12px;${mine[n]||e.one||!e.pic?'grid-template-columns:minmax(0,300px)':''}">${mine[n]||!e.pic?`<span class="fig">${inner(n)}</span>`:(e.one?['a']:['a','b']).map(s=>`<span class="fig">${layer(e.pic+'-'+s)}</span>`).join('')}</div>${msRow(n)}${e.sim&&!mine[n]?'<p class="dim" style="margin-top:6px">The picture shows a very similar movement.</p>':''}
  ${e.how.length?`<section><h2>How to do it</h2><ol>${e.how.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>`:''}
  ${e.lib?`<p style="margin-top:12px">${e.m[0].length?`Works <b>${e.m[0].map(k=>MNAME[k].toLowerCase()).join(', ')}</b>${e.m[1].length?`, helped by ${e.m[1].map(k=>MNAME[k].toLowerCase()).join(', ')}`:''}.`:e.g+'.'}</p><div id="how"></div><p><a class="ext" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n+' exercise how to')}">Find a video of it</a></p>`:''}
  ${has&&(fixOn(n)||(!e.c&&stalled(n)))?`<section class="card"><h3>${fixOn(n)?`Day ${fixAt(n)+1} of ${FIXN}: ${FIX[prefs.fix[n].k][0].toLowerCase()}`:'This one is stuck'}</h3><button class="${fixOn(n)?'':'go'}" data-a="fixit" data-v="${esc(n)}">${fixOn(n)?'See your plan':'Get it moving'}</button></section>`:''}
  ${STD[n]&&std(n)?`<section><h2>How strong is that?</h2>${level(n)}</section>`:''}${b?`<section><h2>Your best</h2><p class="big" style="font-size:40px">${setTxt(b,n)}</p>${e.s||e.c?'':`<button data-a="replay" data-v="${esc(n)}">Watch the replay</button>`}</section>`:''}${pr}
  ${BY[n]||e.lib&&!own?'':`<section><h2>Counted in</h2><div class="hand">${KINDS.map(([k,t])=>`<button data-a="kind" data-v="${k}" aria-pressed="${k===(e.c?'c':e.s?'s':'')}">${t}</button>`).join('')}</div></section>`}
  <section class="row"><button data-a="photo">${mine[n]?'Change photo':'Use my own photo'}</button>${mine[n]?'<button class="x" data-a="unphoto">Remove photo</button>':''}</section>`);
  chart(P);drawStr();
  if(e.lib)steps().then(h=>{const o=$('how');if(shown===n&&o&&h[n])o.innerHTML=`<section style="margin-top:16px"><h2>How to do it</h2><ol>${h[n].map(s=>`<li>${esc(s)}</li>`).join('')}</ol></section>`});
}
/* the steps are a bigger file, read only when an exercise from the library is opened */
let stepP;const steps=()=>stepP||(stepP=fetch('how.json').then(r=>r.json()).catch(()=>{stepP=null;return{}}));
function chart(P){
  const c=$('chart');if(!c||!P)return;const d=P.raw.slice(-24).map(p=>({t:p.t,y:p.y-P.bw})),w=c.clientWidth,f=P.ok&&P.slope>0?[0,4,8,12].map(k=>({t:Date.now()+k*6048e5,y:P.at(k)-P.bw})):[],all=[...d,...f];
  let lo=Math.min(...all.map(p=>p.y)),hi=Math.max(...all.map(p=>p.y));if(hi-lo<4){lo-=2;hi+=2}const t0=d[0].t,t1=all.at(-1).t,X=t=>46+(t-t0)/(t1-t0||1)*(w-60),Y=v=>200-(v-lo)/(hi-lo)*170,L=a=>a.map(p=>X(p.t)+','+Y(p.y)).join(' ');
  c.innerHTML=[lo,(lo+hi)/2,hi].map(v=>`<line x1="42" x2="${w}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="36" y="${Y(v)+4}" text-anchor="end">${Math.round(v)}</text>`).join('')+`<polyline fill="none" stroke="var(--ink)" stroke-width="3" points="${L(d)}"/>${f.length?`<polyline fill="none" stroke="var(--a)" stroke-width="3" stroke-dasharray="7 6" points="${L(f)}"/>`:''}`+d.map(p=>`<circle cx="${X(p.t)}" cy="${Y(p.y)}" r="5" fill="var(--ink)"/>`).join('')+f.slice(1).map(p=>`<circle cx="${X(p.t)}" cy="${Y(p.y)}" r="5" fill="var(--a)"/>`).join('')+`<text x="42" y="232">${day(t0)}</text><text x="${w-2}" y="232" text-anchor="end">${f.length?'In 12 weeks':day(t1)}</text>`;
}
let looking=false,pg='',pm=40;const PG=['Chest','Back','Legs','Shoulders','Arms','Core','Cardio','Mobility'];
function picker(cb,look,title){
  onPick=cb;looking=!!look;pg='';pm=40;open((draft&&dsub?x=>bar(x).replace('>Close<','>Back<'):bar)(look?'Find an exercise':title?esc(title):'Add exercise')+`<input id="q" placeholder="Search ${(EX.length+LX.length).toLocaleString()} exercises" aria-label="Search exercises" style="margin-block:12px" autocomplete="off"><div class="chips" id="chips"></div><div id="list"></div>`);list();$('q').focus()}
const ALSO={'Overhead press':'military press shoulder press',Squat:'back squat','Barbell curl':'biceps curl','Dumbbell curl':'biceps curl',Walk:'walking steps stroll hike',Run:'running jog jogging sprint','Treadmill walk':'incline walking running',Cycling:'bike cycle spin exercise bike','Rowing machine':'rower erg','Stair climber':'stairmaster stairs steps','Cross trainer':'elliptical','Jump rope':'skipping',"Farmer's hold (seconds)":'farmers carry',"Farmer's walk":'farmers carry','Hollow hold (seconds)':'hollow body'};
/* search: every word has to be in the name, the muscle group or the other names. Nothing found: try the closest spelling */
const flatS=s=>s.toLowerCase().replace(/['’]/g,''),SHORT={db:'dumbbell',bb:'barbell',kb:'kettlebell',ohp:'overhead press',rdl:'romanian deadlift',bw:'bodyweight',bss:'bulgarian split squat',cgbp:'close grip bench press',sldl:'stiff leg deadlift',ghr:'glute ham raise',tricep:'triceps',bicep:'biceps',ab:'ab',abs:'core',delts:'shoulders',pecs:'chest',tyre:'tyre',tire:'tyre',stretching:'stretch',one:'one',lats:'back',jogging:'run',jog:'run',calisthenics:'planche'};
const idx=e=>e.ix||(e.ix=(t=>' '+t.replace(/[^a-z0-9]+/g,' ')+' '+t.replace(/-/g,'').replace(/[^a-z0-9]+/g,' ')+' ')(flatS([e.n,e.g,ALSO[e.n]||'',LIBALSO[e.n]||'',e.x||''].join(' '))));
const stem=w=>w.length>2?w.replace(/s$/,''):w;
let vocab;const near=w=>{
  if(w.length<4)return w;vocab=vocab||[...new Set([...EX,...LX].flatMap(e=>idx(e).trim().split(' ')))].filter(x=>x.length>3);
  const d=(a,b,m)=>{let p=[...Array(b.length+1).keys()],q=[];for(let i=1;i<=a.length;i++){const c=[i];let lo=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],q[j-2]+1);if(c[j]<lo)lo=c[j]}if(lo>m)return 9;q=p;p=c}return p[b.length]};
  let best=w,s=w.length>6?2.5:1.5;for(const x of vocab){if(Math.abs(x.length-w.length)>2)continue;const v=d(w,stem(x),2)+(x[0]===w[0]?0:.4);if(v<s){s=v;best=stem(x)}}return best};
function find(q,g){
  const mineN=names(),mn=new Set(mineN),all=[...EX,...mineN.filter(n=>!BY[n]).map(info),...LX.filter(e=>!mn.has(e.n))].filter(e=>!g||e.g===g);
  const words=t=>flatS(t).split(/[^a-z0-9]+/).filter(Boolean),raw=words(q.replace(/\bpress[- ]?up/gi,'push up')),ws=raw.map(stem),has=l=>all.filter(e=>l.every(w=>idx(e).includes(w)));
  let f=has(ws),u=ws;if(!raw.length)return{f:all.sort((a,b)=>mn.has(b.n)-mn.has(a.n)),mn};
  const alt=raw.flatMap(w=>SHORT[w]?words(SHORT[w]):[w]).map(stem);if(alt.join()!==ws.join()){const x=has(alt);if(x.length>f.length||raw.some(w=>w.length<4&&SHORT[w])){f=[...new Set([...x,...f])];u=alt}}
  let guess=false;if(!f.length){u=u.map(w=>all.some(e=>idx(e).includes(w))?w:near(w));f=has(u);guess=f.length>0}
  /* order: the exact name, then whole words in the name, then parts of words, then other names. Yours and the ones with drawings go first */
  const sq=t=>words(t.replace(/\(.*?\)/g,'')).map(stem).join(''),j=u.join(''),sc=e=>{const nt=idx({n:e.n+' '+(ALSO[e.n]||''),g:''}).trim().split(' ').map(stem),nm=words(e.n).map(stem),v=sq(e.n)===j?-60:u.every(w=>nt.includes(w))?(nm[0]===u[0]?0:5):u.every(w=>nt.some(x=>x.startsWith(w)))?25:45;return v+nm.length*.6-(mn.has(e.n)?12:0)-(BY[e.n]?10:0)};
  return{f:f.map(e=>[sc(e),e]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),mn,guess};
}
function list(){
  const q=$('q').value.trim(),l=q.toLowerCase(),{f,mn,guess}=find(q,pg),same=[...EX,...LX].some(e=>e.n.toLowerCase()===l)||[...mn].some(n=>n.toLowerCase()===l);
  const c=$('chips'),x=c.scrollLeft;c.innerHTML=['',...PG].map(g=>`<button data-a="pgrp" data-v="${g}" aria-pressed="${g===pg}">${g||'All'}</button>`).join('');c.scrollLeft=x;
  $('list').innerHTML=(guess?'<p class="dim" style="margin-block:4px 8px">Nothing spelled like that. Closest matches:</p>':'')+f.slice(0,pm).map(e=>`<button class="pick" data-a="picked" data-v="${esc(e.n)}">${fig(e.n)}<span class="sp">${esc(e.n)}</span><span class="dim">${mn.has(e.n)?'Yours':e.g}</span></button>`).join('')+(f.length>pm?`<button class="w" style="margin-top:12px" data-a="pmore">Show more (${(f.length-pm).toLocaleString()} left)</button>`:'')+(q&&!looking&&!same?`<div class="newx"><b>${f.length?'Not listed? ':''}Add “${esc(q)}” and count it in:</b><div class="hand">${(RUNS(q)?[KINDS[2],KINDS[1],KINDS[0]]:KINDS).map(([k,t])=>`<button data-a="newx" ${k==='c'&&RUNS(q)?'class="go"':''} data-v="${esc(q)}" data-k="${k}">${t}</button>`).join('')}</div></div>`:!f.length?'<p>Nothing found. Try another word or tap All.</p>':'');
}
const KINDS=[['','Reps'],['s','Seconds'],['c','Time and distance']];
/* names that are plainly a run, ride or swim. Those start on time and distance */
const RUNS=n=>/\b(runs?|running|jogs?|jogging|sprints?|sprinting|treadmill|parkrun|marathon|cycling|swim|swims|swimming)\b/i.test(n)&&!/lunge|release|push|knee|carry|crunch|stretch|cool ?down|bench|sled|prowler|smith|side hop|superman|prone/i.test(n)||/^((long|easy|dog|morning|evening|incline|power|brisk) )?walk(ing)?$/i.test(n.trim());
const setKind=(n,k)=>{if(prefs.kinds?.[n]?.[0]==='l')k='l'+(k||'r');save('prefs',{...prefs,kinds:{...prefs.kinds,[n]:k||null}})};
const unitOf=n=>{const i=info(n);return i.c?'minutes':i.s?'seconds':'reps'};
/* the editor for a workout or routine. One exercise is open at a time (rx). draftP: the ready plan it belongs to. dsub: a list is open on top, so Close goes back here */
let rx=-1,draftP=null,dsub=false,draft0='';
const dKey=()=>draft?JSON.stringify([draft.name.trim(),draft.d??null,draft.ex.map(e=>[e.n,+e.s||0,+e.r||0,!!e.ss,e.note||''])]):'';
function edit(q,plan){draft=q;draftP=plan||null;rx=-1;dsub=false;draft0=dKey();redit()}
const reTxt=e=>`${dsN(Math.max(1,Math.round(num(e.s)||3)),'set')}${+e.r?` of ${e.r} ${{minutes:'min',seconds:'sec',reps:'reps'}[unitOf(e.n)]}`:''}`;
function redit(keep){
  const y=keep?dlg.scrollTop:0,last=draft.ex.length-1,st=(i,k,l,v,n)=>`<div class="rst"><span class="dim">${l}</span><div><button data-a="rstep" data-v="${k}-" data-i="${i}" aria-label="Fewer ${l.toLowerCase()}">−</button><input inputmode="numeric" data-r="${k}" data-i="${i}" aria-label="${esc(n)} ${l.toLowerCase()}" value="${esc(v)}" placeholder="–"><button data-a="rstep" data-v="${k}+" data-i="${i}" aria-label="More ${l.toLowerCase()}">+</button></div></div>`;
  open(bar(draft.isNew?'New workout':'Edit workout')+`<div class="rtop"><label>Name<input id="rname" placeholder="Such as Upper body" value="${esc(draft.name)}"></label><label>Day<select id="rday"><option value="">Any day</option>${WD.map((_,i)=>`<option value="${i}" ${rday(draft)===i?'selected':''}>${dayName(i)}</option>`).join('')}</select></label></div>
  <div class="rel">${draft.ex.map((e,i)=>`<div class="re ${rx===i?'on':''} ${e.ss&&i<last?'lk':''}"><button class="reh" data-a="ropen" data-i="${i}" aria-expanded="${rx===i}">${fig(e.n)}<span class="sp"><b class="ren">${esc(e.n)}</b><span class="dim" id="rs${i}">${reTxt(e)}</span>${e.note&&rx!==i?`<span class="dim">${esc(e.note)}</span>`:''}</span></button>${rx===i?`<div class="reb"><div class="rsts">${st(i,'s','Sets',e.s,e.n)}${st(i,'r',{minutes:'Minutes',seconds:'Seconds',reps:'Reps'}[unitOf(e.n)],e.r||'',e.n)}</div><button class="go w" data-a="rrep" data-i="${i}">Replace exercise</button><div class="rbs3"><button data-a="rup" data-i="${i}" ${i?'':'disabled'} aria-label="Move up">↑ Up</button><button data-a="rdown" data-i="${i}" ${i<last?'':'disabled'} aria-label="Move down">↓ Down</button><button data-a="rdel" data-i="${i}">Remove</button></div>${i<last?`<label class="sw"><span><b>Superset with the next one</b><span class="dim">No rest between the two</span></span><input type="checkbox" data-rss="${i}" ${e.ss?'checked':''}></label>`:''}<input class="note" data-r="note" data-i="${i}" placeholder="Note (optional)" aria-label="${esc(e.n)} note" value="${esc(e.note)}"></div>`:''}</div>${e.ss&&i<last?'<p class="rlk">Superset</p>':''}`).join('')||'<p class="dim" style="margin-block:14px">No exercises yet. Add your first one.</p>'}</div>
  ${draft.isNew||draftP?'':'<button class="x" data-a="rkill" style="margin-top:6px">Delete this workout</button>'}<div class="rft"><button data-a="radd">Add exercise</button><button class="go" data-a="rsave">Save</button></div>`);if(keep)dlg.scrollTop=y;
}
function rstep(v,i){const e=draft.ex[i],k=v[0],u=unitOf(e.n),d=(v[1]==='+'?1:-1)*(k==='r'&&u!=='reps'?5:1),n=Math.round(num(e[k])||0);e[k]=k==='s'?Math.min(20,Math.max(1,n+d)):Math.max(d>0?1:0,n%5&&Math.abs(d)>1?(d>0?Math.ceil(n/5):Math.floor(n/5))*5:n+d);redit(true)}
function rmove(i,j){const x=draft.ex;[x[i-1],x[i],x[j-1],x[j]].forEach(e=>e&&(e.ss=false));[x[i],x[j]]=[x[j],x[i]];rx=j;redit(true)}
/* back from a list to the editor */
function rback(){dsub=false;redit();dlg.querySelectorAll('.re')[Math.max(0,rx)]?.scrollIntoView({block:'center'})}
function rrep(_,i){
  rx=i;dsub=true;const e=draft.ex[i],l=swaps(e.n,new Set(draft.ex.map(x=>x.n)),x=>!badFor(x.n).length);
  open(bar('Replace '+esc(e.n)).replace('>Close<','>Back<')+`${l.length?'<p class="dim" style="margin-block:8px">These work the same muscles.</p>':'<p style="margin-block:12px">No close match for this one. Search for any exercise instead.</p>'}<button class="w" data-a="rany">Search all exercises</button><div style="margin-top:8px">${l.map(x=>simRow(x,'rto')).join('')}</div>`);
}
function rto(n){
  const e=draft.ex[rx];if(draft.ex.some((x,k)=>k!==rx&&x.n===n))return toast('Already in this workout');if(n===e.n)return rback();
  const same=unitOf(n)===unitOf(e.n),old=clone(e),at=rx;draft.ex[rx]={...e,n,note:'',s:info(n).c&&!same?1:e.s,r:same?e.r:info(n).c?20:info(n).s?30:10};rback();
  toast(`${old.n} replaced`,()=>{if(!draft)return;draft.ex[at]=old;redit(true)});
}
function rsave(){
  if(!draft.name.trim()){$('rname').scrollIntoView({block:'center'});$('rname').focus();return toast('Give it a name first')}if(!draft.ex.length)return A.radd();
  const q=cleanR({...draft,name:draft.name.trim()}),P_=draftP;draft=null;draftP=null;
  if(P_&&!P_.on){planTmp[q.id]=q;planv(P_.v);return toast('Saved. Tap Use this plan when you are ready')}
  save('r/'+q.id,q);if(P_){render();planv(P_.v)}else{dlg.close();render()}toast('Saved');
}
/* online safe copy: see safe.js for how it is locked. gym.safe = {code, uid, rt, t: when the copy online was made, h: what was in it, at, no: why it stopped} */
let safe=ls.get('safe',null),safing=null,safeAt=0;const keepSafe=()=>ls.set('safe',safe);
function payload(){return JSON.stringify({app:'gym-log',v:1,prefs,workouts:Object.values(W),routines:Object.values(RT),food:F,weights:BL,water:H,goals:G,meals:ML,claimed:Object.keys(CL),chests:CH,measures:MZ,levels:UP,bought:EV,fused:FU,duels:VS,tasks:Object.values(TK),taskDays:TD,steps:ST})}
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a,33)^c;b=Math.imul(b,31)+c|0}return s.length+'-'+(a>>>0)+'-'+(b>>>0)};
function safePush(force){
  if(!safe||!NET.ready()||(safe.no==='new'&&!force))return Promise.resolve();if(safing)return safing;
  const me=safe,j=payload(),h=hash(j);if(!force&&h===me.h)return Promise.resolve();
  return safing=(async()=>{try{
    const{id,d}=await SAFE.lock(me.code,j),far=await NET.get(me,`safe/${id}?mask.fieldPaths=t`);if(safe!==me)return;
    if(far&&far.t!==me.t){me.no='new';keepSafe();return}
    const t=Date.now();await NET.write(me,[['safe/'+id,{d,t}]]);if(safe!==me)return;me.t=t;me.at=t;me.h=h;me.no=null;keepSafe();
  }catch(e){if(safe===me){me.no=e.big?'big':'net';keepSafe()}safeAt=Date.now()+5*6e4;if(force)throw e}finally{safing=null;const b=$('safeb');if(b&&!b.querySelector('input'))b.innerHTML=safeBox()}})();
}
const safeAgo=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<2?'just now':m<60?m+' minutes ago':m<1440?`${Math.floor(m/60)} hour${m<120?'':'s'} ago`:new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'long'})};
const safeBox=()=>!safe?`<h2>Online safe copy</h2><p class="dim">Keeps a locked copy of your workouts online, so a lost phone doesn't lose your progress. Only your code opens it. It includes your weight and body measurements, locked like the rest. Your own photos stay on the phone.</p><div class="row"><button class="go" data-a="safeon">Turn it on</button><button data-a="safeget">I have a code</button></div>`
  :`<h2>Online safe copy</h2><p>${safe.no==='new'?'<b>Paused.</b> Another phone saved a newer copy with your code. Load it here to carry on. Nothing on this phone is removed.':safe.no==='big'?'<b>Not saved.</b> Your data is too big for the online copy. Please use Back up instead.':safe.at?`<b class="acc">On.</b> Last saved ${safeAgo(safe.at)}.${safe.no?' The last try didn\'t go through. It will try again by itself.':''}`:'<b>Not saved yet.</b> It will try again by itself.'}</p><p class="dim">Your own photos are not included.</p><div class="row">${safe.no==='new'?'<button class="go" data-a="safepull">Load it</button>':'<button data-a="safenow">Save now</button>'}<button data-a="safecode">Show my code</button><button class="x" data-a="safeoff">Turn off</button></div>`;
const safeErr=(e,b)=>{if(b)b.disabled=false;toast(e?.big?'That could not be saved, your data is too big':e?.code===403?'That could not be turned on yet. The online database needs its new rules first.':e?.code?'That could not be done online. Try again in a minute.':'No connection. Try again when you have signal.')};
async function safeon(_,i,j,b){
  busy(b);let s;try{s=await NET.join();safe={...s,code:SAFE.code()};await safePush(true);if(safe.no)throw Object.assign(new Error(safe.no),{code:409});render();safecode(true)}catch(e){safe=null;ls.set('safe',null);if(s)NET.leave(s).catch(()=>{});safeErr(e,b)}
}
function safecode(first){
  open(bar(first===true?'Your copy is saved':'Your code')+`<p style="margin-block:12px">${first===true?'This code is the only way to open it on a new phone. <b>Save it somewhere that isn\'t this app</b>, like your notes or a message to yourself.':'Type this on a new phone to load your copy.'}</p><p class="scode">${SAFE.show(safe.code)}</p><button class="go w" data-a="safeshare">Save or send the code</button><p class="dim" style="margin-top:12px">Anyone with the code can open your copy, so keep it to yourself. If you lose it, nobody can get it back for you.</p>`);
}
async function safeshare(){const text='MDS safe copy code: '+SAFE.show(safe.code);if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}}try{await navigator.clipboard.writeText(text);toast('Code copied. Paste it somewhere safe.')}catch{toast('That could not be copied. Write the code down.')}}
async function safenow(_,i,j,b){busy(b);try{await safePush(true);const x=$('safeb');if(x)x.innerHTML=safeBox();if(!safe?.no)toast('Safe copy saved')}catch(e){safeErr(e,b)}}
function safeget(){if(act.w)return toast('Finish your current workout first');open(bar('Load a safe copy')+`<p style="margin-block:12px">Type the 16-letter code from your old phone. Anything already on this phone stays.</p><input id="scode" class="scin" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="24" placeholder="XXXX-XXXX-XXXX-XXXX" aria-label="Safe copy code"><button class="go w" data-a="safepull" style="margin-top:12px">Load my copy</button>`)}
async function safepull(_,i,j,b){
  if(act.w)return toast('Finish your current workout first');const c=$('scode')?SAFE.tidy($('scode').value):safe?.code;if(!SAFE.good(c||''))return toast('Check the code. It has 16 letters and numbers.');
  busy(b);let s=null;const had=safe;try{s=had?.code===c?had:await NET.join();const{id}=await SAFE.keys(c),far=await NET.get(s,'safe/'+id);if(!far?.d){if(s!==had)NET.leave(s).catch(()=>{});b.disabled=false;return toast('No copy found for that code. Check it and try again.')}
    const n=loadData(JSON.parse(await SAFE.unlock(c,far.d)));safe={uid:s.uid,rt:s.rt,code:c,t:far.t,at:far.t,h:null,no:null};keepSafe();ls.set('intro',1);dlg.close();render();toast(`Your copy is loaded, with ${n} workout${n===1?'':'s'}`);safePush()
  }catch(e){if(s&&s!==had&&safe===had)NET.leave(s).catch(()=>{});if(e?.name==='OperationError'||e instanceof SyntaxError){b.disabled=false;return toast('That copy could not be opened')}safeErr(e,b)}
}
function safeoff(){open(bar('Turn off the safe copy?')+'<p style="margin-block:12px">This deletes the online copy. Your code will stop working. Everything on this phone stays.</p><div class="row"><button class="go" data-a="safeoffgo">Delete the online copy</button><button data-a="close">Keep it</button></div>')}
async function safeoffgo(_,i,j,b){busy(b);const s=safe;try{await safing;const{id}=await SAFE.keys(s.code);await NET.write(s,[['safe/'+id]]);NET.leave(s).catch(()=>{});safe=null;ls.set('safe',null);dlg.close();render();toast('Safe copy is off. The online copy is deleted.')}catch(e){safeErr(e,b)}}
function settings(){
  const sw=(id,t,x,on)=>`<label class="sw"><span><b>${t}</b>${x?`<span class="dim">${x}</span>`:''}</span><input type="checkbox" id="${id}" ${on?'checked':''}></label>`;
  open(bar('Settings')+`<section class="card tdl sws"><label class="sw"><span><b>Units</b></span><select id="unit"><option ${prefs.unit==='lb'?'selected':''}>lb</option><option ${prefs.unit==='kg'?'selected':''}>kg</option></select></label>${LOOT.some((_,i)=>has(i+1))?`<label class="sw"><span><b>App colours</b></span><select id="thm"><option value="">My rank</option>${LOOT.map((x,i)=>has(i+1)?`<option value="${i+1}" ${prefs.theme===i+1?'selected':''}>${x[1]}</option>`:'').join('')}</select></label>`:''}${sw('sfx','Sound effects','',!prefs.mute)}${sw('mov','Animations','',!prefs.still)}${sw('dunx','Boss moves and powers','',!prefs.nod)}${sw('litex','Hide the game while I train','',prefs.lite)}${woRow()}</section>
  ${dsFold('se0','Extras',`<p class="dim">Switch off what you don't use. Nothing is deleted.</p><section class="card tdl sws">${Object.entries(XT).filter(([k])=>k!=='fr'||NET.ready()).map(([k,[n,x]])=>sw('xt-'+k,n,x,xon(k))).join('')}</section>`)}${dsFold('se1','About you',profile()+bdRow())}${dsFold('se2','Backup and safe copy',`<div class="card" id="safeb" style="margin-bottom:16px">${safeBox()}</div><p class="dim" style="margin-bottom:10px">${safe?'Your workouts are on this phone, with a locked copy online.':'Your workouts are saved on this phone only, so back them up now and then.'} ${safe&&!net?'Nothing else goes online unless you turn on friends.':net?'Friends is on, so your totals and duel scores are online too.':'Nothing goes online unless you turn on friends.'} Food, meals, goals, water and weight are included. Your own photos are not.</p><div class="row"><button data-a="backup">Back up</button><button data-a="restore">Load backup</button><button data-a="paste">Import from CSV</button><button data-a="copy">Copy as CSV</button></div>`)}${dsFold('se3','Credits',`<p class="dim">Daily verses: ${NKJV}</p><p class="dim" style="margin-top:8px">Exercise drawings by <a style="color:inherit" href="https://github.com/everkinetic/data">Everkinetic</a>, <a style="color:inherit" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, recoloured and resized. Drawings for handstands, front lever, human flag, side plank, L-sit, hanging raises, face pull, chest-supported row, hollow hold and cardio were made for this app.</p><p class="dim" style="margin-top:8px">Verses are set in Cormorant Garamond, SIL Open Font License.</p><p class="dim" style="margin-top:8px">Exercise library: <a style="color:inherit" href="https://github.com/yuhonas/free-exercise-db">Free Exercise DB</a> (public domain), <a style="color:inherit" href="https://github.com/hasaneyldrm/exercises-dataset">exercises-dataset</a> by Hasan Emir Yıldırım (text only, MIT), exercise data by <a style="color:inherit" href="https://movekit.com">MoveKit</a>, <a style="color:inherit" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, and a list made for this app. Names were tidied, merged and sorted into muscle groups.</p>`)}`);
}
/* the screen after a workout: only what this workout added */
let lastR=null;
function reward(before,title,ready,extra='',quiet){
  lastR=[before,title,ready,extra];
  const d=derive(),a=rankOf(before.rx),b=rankOf(d.rx),r=RANKS[b],l0=lvAt(before.rx),s1=lvAt(d.rx),tu=b===a&&pieceNo(s1)>pieceNo(l0),ns=nextStar(s1);if(b>a&&!quiet)setTimeout(()=>rankUp(a,b,d.st),still_()?0:260);const new_=Object.values(d.items).filter(i=>!before.items[i.key]);
  const un=unclaimed(),nk=k=>new_.filter(i=>k.test(i.key)),pb=new_.filter(i=>/^New best/.test(i.label)).length,kos=nk(/^[mrjB]\d/).length,lt=[...d.loot].filter(i=>!before.loot.has(i)).length+nk(/^[rj]\d/).length,box=document.createElement('template');box.innerHTML=extra;
  const parts=[...box.content.children],now_=parts.filter(e=>e.querySelector('.go')).map(e=>e.outerHTML),later=parts.filter(e=>!e.querySelector('.go')).map(e=>e.outerHTML);
  const top=[[new_.find(i=>/^\d+ sets?$/.test(i.label))?.label,pb?dsN(pb,'new best'):'',weekend(Date.now())&&nk(/^w/).length?'double XP':''].filter(Boolean).join(', '),kos?dsN(kos,'boss').replace('bosss','bosses')+' beaten':'',lt?dsN(lt,'new item')+' in your inventory':'',...new_.filter(i=>/^(Goal reached|Discovery|Gold mastery)|step: /.test(i.label)).slice(0,2).map(i=>esc(i.label))].filter(Boolean);
  open(`<div class="win">${b>a||tu?`<div class="stage">${fighter(b)}</div>`:framed(b)}<h1>${b>a?lvN(s1):title}</h1>${tu?`<p class="tup"><b class="acc">Level ${lvT(s1)}</b>${starsOf(s1)>starsOf(l0)?'You earned a star. Your border starts growing again.':'Your border has a new piece.'}</p>`:''}${b>a?`<p>You're level ${lvT(s1)}. Your new border starts here.</p><p>You reached ${ART.LAND[b][0]}. The app now wears your ${r.n.toLowerCase()} colours.</p>${d.st?'':`<p>New in your kingdom: <b>${ART2.BUILD[b][0].toLowerCase()}</b></p>`}`:(c=>c?`<p>Camp reached on your map: <b>${c.n}</b></p>`:'')(campNew(before.rx,d.rx))}${lit(d.xp)>lit(before.xp)?`<p>${lit(d.xp)>4?'Far away, a door unlocks.':'A rune lights up on the sealed door.'}</p>`:''}<p class="big" style="font-size:34px;margin-top:8px">+${fmt(Math.max(0,d.xp-before.xp))} XP</p>${top.length?`<p class="wsum">${top.join('<br>')}</p>`:''}<span class="bar xpbar"><i style="width:${xpPct(d.rx)}%"></i></span><p class="dim" style="margin-block:8px 16px">${ns?`${fmt(lvXp(ns)-d.rx)} XP to ${starN(ns)}`:'You reached the top rank'}</p>${un.length?`<div class="card rewd clm" style="margin-bottom:16px;text-align:left"><span class="sp"><b>${dsN(un.length,'reward')} ready</b><span class="acc">+${fmt(un.reduce((s,i)=>s+i.xp,0))} XP</span></span><button class="go" data-a="claim" data-v="*">Claim${un.length>1?' all':''}</button></div>`:''}${now_.join('')}<details class="fold" style="text-align:left;margin-bottom:16px"><summary>See everything</summary><ul class="tally">${new_.filter(i=>!i.un).map(i=>`<li><span>${esc(i.label)}</span><b>+${i.xp}</b></li>`).join('')}</ul>${later.join('')}${new_.some(i=>/^w/.test(i.key))?(x=>`<div class="card" style="margin-bottom:16px;text-align:left">${arena(x.dead?0:x.left/x.hp,x.i,(m=>(d.dm[m]||0)-(before.dm[m]||0))(monthNo(Date.now())))}<div><b>${x.dead?x.name+' is beaten':x.name}</b><span class="bar" style="margin-block:6px"><i style="width:${x.dead?0:x.left/x.hp*100}%"></i></span><span class="dim">${x.dead?'A new boss arrives next month':mass(x.left)+' of health left'}</span></div></div>`)(bossNow()):''}${(k=>k?`<div class="kits" style="margin-bottom:16px">${kitRow('relic-'+(k.slice(1)%4+1))}</div>`:'')(new_.map(i=>i.key).find(k=>/^r\d/.test(k)))}${(k=>k?`<div class="kits" style="margin-bottom:16px">${kitRow('hat-'+(+k.split('-')[1]+1))}</div>`:'')(new_.map(i=>i.key).find(k=>/^j\d/.test(k)))}${new_.some(i=>/^w/.test(i.key))?(x=>x.dead?'':`<div class="q" style="text-align:left;margin-bottom:16px"><b>Raid: ${x.name}</b><b>${Math.floor(pct(x.dmg,x.hp))}%</b><span class="bar"><i style="width:${x.left/x.hp*100}%"></i></span><span class="dim">${mass(x.left)} of health left</span></div>`)(raidNow()):''}${(l=>l.length?`<div style="text-align:left;margin-bottom:16px"><h2>Loot dropped</h2>${l.map(lootRow).join('')}</div>`:'')([...d.loot].filter(i=>!before.loot.has(i)))}</details>${ready?'<p style="margin-bottom:10px"><b>Week done.</b> Next week is set.</p><button class="w" style="margin-bottom:8px" data-a="plan" data-v="1">See next week\'s plan</button>':''}<button class="go w" data-a="close">Continue</button></div>`);
}
/* claiming: the XP flies from the button into the rank bar, which then fills. If the bar is off screen, a small one drops in at the top */
const xpPct=x=>{const l=lvAt(x),e=l<lvTop?Math.floor(l/10)*10:0;return l<lvTop?pct(x-lvXp(e),lvXp(e+10)-lvXp(e)):100};
let flying=0,from0=null;
/* a claimed quest pops, flies off and its row closes up */
function vanish(btns){
  const calm=still_(),rows=[...new Set(btns.map(b=>b.closest('.q')).filter(Boolean))],boxes=new Set(rows.map(q=>q.parentNode));
  const shut=(e,k,pop)=>{const h=e.offsetHeight;e.inert=true;if(calm||!h)return e.remove();e.style.overflow='hidden';e.style.animation='none';const f=x=>({height:h+'px',opacity:1,transform:'none',...x});
    e.animate([f({}),...(pop?[f({transform:'scale(1.05)',filter:'brightness(1.7)',offset:.2}),f({transform:'translateX(34%) scale(.86) rotate(2deg)',opacity:0,offset:.58})]:[f({opacity:0,offset:.5})]),{height:0,paddingTop:0,paddingBottom:0,marginTop:0,marginBottom:0,borderTopWidth:0,opacity:0,transform:pop?'translateX(34%) scale(.86)':'none'}],{duration:pop?560:380,delay:k*90,easing:'cubic-bezier(.3,.7,.3,1)',fill:'both'}).onfinish=()=>e.remove()};
  rows.forEach((q,k)=>shut(q,k,true));if(!document.querySelector('.q[data-k]:not([inert])'))document.querySelectorAll('.clm').forEach(q=>shut(q,rows.length));
  boxes.forEach(c=>{const left=[...c.querySelectorAll('.q[data-k],.q [data-a=claim]')].filter(b=>!btns.includes(b)).length,all=c.querySelector(':scope>[data-a=claim]'),sec=c.closest('section'),box=/^Ready/.test(sec?.querySelector('h2')?.textContent)?sec:c.closest('.win')?c:null;if(!left&&box)shut(box,rows.length);else if(all&&left<2)shut(all,0)});
}
function claim(v,_i,_j,b){
  const d0=derive(),l=unclaimed().filter(i=>v==='*'||i.key===v);if(!l.length)return;
  const xp=l.reduce((a,i)=>a+i.xp,0),s=b.getBoundingClientRect(),host=dlg.open?dlg:document.body,calm=still_();
  claimed(l.map(i=>i.key));from0??=d0;flying++;const d1=derive(),up=Math.floor(lvAt(d1.rx)/10)>Math.floor(lvAt(d0.rx)/10);
  buzz([25,40,25]);snd('claim',l.length);
  const seen=()=>[...(dlg.open?dlg:$('top')).querySelectorAll('.xpbar')].find(x=>{const q=x.getBoundingClientRect();return q.width&&q.top>=0&&q.bottom<=innerHeight});
  let strip=null,box=seen();
  if(!box){const i=rankOf(d0.rx);strip=document.createElement('div');strip.className='xps';strip.innerHTML=`${emblem(i)}<div><b>${rankN(d0.rx)}</b> <span class="xpn">${fmt(d0.rx)}</span> XP<span class="bar xpbar"><i style="width:${xpPct(d0.rx)}%"></i></span></div>`;host.append(strip);box=strip.querySelector('.xpbar')}
  vanish([...document.querySelectorAll('.q[data-k],.q [data-a=claim]')].filter(x=>v==='*'||(x.dataset.k||x.dataset.v)===v));
  const t=box.getBoundingClientRect(),x0=s.left+s.width/2,y0=s.top+s.height/2,x1=t.left+t.width*xpPct(d0.rx)/100,y1=t.top+t.height/2,n=calm?0:Math.min(16,7+Math.round(xp/25)),bits=[];
  const fly=(cls,txt,k,dx,dy,big)=>{const e=document.createElement('i');e.className=cls;e.textContent=txt;e.setAttribute('aria-hidden','true');host.append(e);bits.push(e);const p=(x,y,z)=>`translate(${x}px,${y}px) translate(-50%,-50%) scale(${z})`;
    e.animate([{transform:p(x0,y0,.2),opacity:0},{transform:p(x0+dx,y0+dy,big?1.15:1),opacity:1,offset:.32,easing:'cubic-bezier(.6,0,.8,.4)'},{transform:p(x1,y1,.45),opacity:1,offset:.97},{transform:p(x1,y1,.2),opacity:0}],{duration:950,delay:k*40,easing:'cubic-bezier(.1,.8,.3,1)',fill:'both'})};
  for(let k=0;k<n;k++){const a=k/n*Math.PI*2+Math.random();fly('orb','',k,Math.cos(a)*(34+Math.random()*34),Math.sin(a)*(26+Math.random()*30))}
  for(let k=0;k<n;k++)setTimeout(()=>snd('tink',k),900+k*40);
  if(n)fly('orbt',`+${xp} XP`,2,0,-34,true);
  const land=n?950:0,full_=land+n*40+850;setTimeout(()=>snd('bank'),land+n*40+40);
  setTimeout(()=>{const q=strip?box:seen();if(!q)return;q.classList.add('gain');q.querySelector('i').style.width=(up?100:xpPct(d1.rx))+'%';
    const N=(strip||$('top')).querySelector('.xpn'),t0=performance.now();if(N&&!dlg.open||strip&&N)requestAnimationFrame(function step(now){const k=Math.min(1,Math.max(0,(now-t0)/700));const v=Math.round(d0.rx+(d1.rx-d0.rx)*k);N.textContent=N.dataset.lv?lvT(lvAt(v)):fmt(v);if(k<1&&N.isConnected)requestAnimationFrame(step)})},land);
  setTimeout(()=>{bits.forEach(e=>e.remove());strip?.remove();if(--flying)return;const was=from0;from0=null;
    const win=dlg.open&&dlg.querySelector('.win .tally'),typing=main.contains(document.activeElement)&&document.activeElement.matches('input,textarea,select');
    if(typing||(tab==='train'&&act.w))head();else render();
    if(win)reward(...lastR,rankOf(derive().rx)===rankOf(was.rx));else if(!dlg.open&&rankOf(derive().rx)>rankOf(was.rx))reward(was,'Rank up');else{const c=campNew(was.rx,derive().rx);if(lit(derive().xp)>lit(was.xp)){snd('knock');toast(lit(derive().xp)>4?'Far away, a door unlocks':'A rune lights up on the sealed door')}else if(pieceNo(lvAt(derive().rx))>pieceNo(lvAt(was.rx))){const l=lvAt(derive().rx);snd('camp');toast(`Level ${lvT(l)}: ${starsOf(l)>starsOf(lvAt(was.rx))?'a new star':'your border has a new piece'}${c?`. Camp reached: ${c.n}`:''}`)}}},full_);
}
let tt,undoFn;function toast(m,undo){if(!undo&&/^(Enter|Check|Pick|Tick|No |Nothing|Finish your|Already|Give|That |Stopped|All sets|.*could not|.*blocked)/.test(m))snd('no');undoFn=undo;const e=$('toast');(dlg.open?dlg:document.body).append(e);e.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-a="undo">Undo</button>':''}`;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,undo?7000:3500)}
function undoable(m){const old=clone(act);return()=>toast(m,()=>{act=old;saveAct();render()})}

/* sound: made in the app, no files. 'ambient' lets your own music keep playing */
let lim=null;function audio(){try{if(!ac){try{navigator.audioSession.type='ambient'}catch{}ac=new AudioContext();lim=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=6;lim.connect(ac.destination)}ac.resume()}catch{}}
const buzz=p=>{try{navigator.vibrate?.(p)}catch{}};
function tone(f,at,len,type='sine',vol=.2,to){const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(lim);o.start(t);o.stop(t+len+.02)}
let hiss=null;function noise(at,len,f,to,vol){const t=ac.currentTime+at;if(!hiss){hiss=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=hiss;b.type='bandpass';b.Q.value=1.1;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(to,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(.02,len/3));g.gain.exponentialRampToValueAtTime(.0001,t+len);s.connect(b).connect(g).connect(lim);s.start(t,Math.random()*.4);s.stop(t+len+.02)}
const SND={
  clink(){tone(1850,0,.28,'triangle',.16);tone(2790,0,.2,'sine',.09);tone(4160,.004,.12,'sine',.05)},
  /* the thump is the same, the voice on top belongs to the weapon in your hand */
  hit(w=-1){
    tone(150,.09,.28,'sine',.5,40);noise(.09,.1,900,170,.3);const v={0:'cut',3:'axe',6:'axe',9:'axe',1:'mace',4:'mace',5:'bone'}[w]||(w<0?'mace':'star'),p=1+((w+12)%5)*.05;
    if(v==='cut'){noise(0,.13,5200,1700,.2);tone(2350,.09,.26,'triangle',.08,1850)}
    else if(v==='axe'){noise(.08,.08,2600*p,480,.34);tone(250*p,.09,.18,'triangle',.26,88);tone(1320*p,.1,.12,'triangle',.05)}
    else if(v==='mace'){tone(610*p,.09,.42,'triangle',.13,590*p);tone(1490*p,.09,.3,'sine',.06);tone(2230*p,.09,.18,'sine',.035)}
    else if(v==='bone'){[0,.035,.075].forEach((d,i)=>{noise(.08+d,.035,1900-i*350,900,.24);tone(820-i*130,.08+d,.06,'square',.04)})}
    else{tone(523*p,.07,.36,'sine',.13,1046*p);tone(1568*p,.13,.34,'sine',.06);tone(2093*p,.17,.3,'sine',.04)}
  },
  crit(){noise(0,.72,260,2600,.12);tone(70,0,.7,'sine',.16,150);tone(120,.74,1,'sine',.6,28);noise(.74,.3,1500,110,.42);tone(1245,.76,.7,'triangle',.1,1200);tone(2489,.76,.5,'sine',.05)},
  rank(){noise(0,.5,400,3600,.1);noise(.6,.4,3600,300,.3);tone(75,.6,1.1,'sine',.55,30);[[392,.95],[523,.95],[659,.95],[523,1.2],[659,1.2],[784,1.2],[659,1.45],[784,1.45],[1047,1.45]].forEach(([f,d])=>{tone(f,d,d>1.4?1.4:.24,'triangle',.1);tone(f/2,d,d>1.4?1.4:.24,'sawtooth',.03)})},
  coin(){[0,.06,.12,.18].forEach((d,i)=>{tone(988+i*110,d,.09,'square',.045);tone(1319+i*130,d+.05,.2,'square',.045)})},
  best(){tone(98,0,1.1,'sine',.5,36);noise(0,.18,700,120,.24);[165,247].forEach(f=>tone(f,.02,.9,'triangle',.13));[659,784,988,1319].forEach((f,i)=>tone(f,i*.09,.32,'triangle',.18))},
  fan(){[[523,0],[523,.14],[523,.28],[698,.42],[880,.62],[1047,.82]].forEach(([f,d],i)=>{tone(f,d,i>4?.8:.2,'sawtooth',.07);tone(f/2,d,i>4?.8:.2,'triangle',.14)})},
  boss(){tone(190,0,.5,'sawtooth',.16,38);tone(90,.35,.9,'triangle',.4,28);[523,659,784,1047].forEach((f,i)=>tone(f,1+i*.11,.4,'triangle',.16))},
  drum(){for(let i=0;i<9;i++)tone(120,i*.1,.09,'triangle',.12+i*.025,70)},
  chest(){[784,988,1175,1568,1976].forEach((f,i)=>tone(f,i*.07,.45,'triangle',.13))},
  claim(n){noise(0,.09,2400,900,.3);tone(420,0,.12,'sine',.28,980);noise(.07,.42,700,5200,.16);[784,988,1175,1568].forEach((f,i)=>tone(f,.1+i*.055,.3,'triangle',.13));if(n>1)[1760,2093].forEach((f,i)=>tone(f,.34+i*.06,.3,'triangle',.1))},
  tink(k){const f=1047*2**([0,2,4,7,9][k%5]/12+Math.floor(k/5)*.5);tone(f,0,.16,'sine',.1);tone(f*2.01,0,.08,'sine',.035)},
  bank(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.012,.75,'triangle',.085));tone(131,0,.35,'sine',.28,98);[2093,2637,3136].forEach((f,i)=>tone(f,.09+i*.07,.3,'sine',.045))},
  tap(){tone(520,0,.045,'sine',.09,380)},tab(){tone(330,0,.06,'triangle',.11,440);tone(660,.03,.06,'sine',.06)},sel(){tone(700,0,.05,'triangle',.08);tone(1050,.035,.06,'sine',.06)},
  open(){noise(0,.16,500,2200,.07);tone(392,0,.12,'sine',.08,587)},close(){noise(0,.13,1900,450,.06);tone(523,0,.1,'sine',.07,349)},
  add(){tone(587,0,.07,'triangle',.12);tone(880,.06,.1,'triangle',.11)},del(){tone(330,0,.15,'triangle',.14,140);noise(0,.1,900,300,.08)},undo(){tone(440,0,.08,'sine',.12,660);tone(330,.08,.1,'sine',.1,523)},
  start(){tone(98,0,.3,'sine',.38,60);noise(0,.22,300,1800,.13);[392,523,659,784].forEach((f,i)=>tone(f,.1+i*.08,i>2?.5:.16,'sawtooth',.05));[196,262,330,392].forEach((f,i)=>tone(f,.1+i*.08,i>2?.5:.16,'triangle',.12))},
  finish(){[523,659,784].forEach(f=>tone(f,0,.18,'triangle',.1));[587,740,880].forEach(f=>tone(f,.2,.18,'triangle',.1));[659,831,988,1319].forEach(f=>tone(f,.4,.8,'triangle',.095));tone(82,.4,.5,'sine',.32,55)},
  drip(){tone(500,0,.09,'sine',.2,1150);tone(620,.12,.09,'sine',.17,1400);tone(430,.23,.11,'sine',.15,980)},save(){tone(784,0,.08,'triangle',.11);tone(1175,.075,.18,'triangle',.11)},
  equip(){noise(0,.05,3200,1800,.2);tone(1480,.02,.35,'triangle',.1);tone(2217,.03,.28,'sine',.06);tone(180,0,.12,'triangle',.22,90)},shutter(){noise(0,.035,4000,2500,.26);noise(.08,.05,2600,1500,.22)},
  quest(){[880,1109,1319].forEach((f,i)=>tone(f,i*.085,.24,'triangle',.12));tone(1760,.27,.4,'sine',.08)},camp(){noise(0,.5,300,1300,.09);[440,554,659,880].forEach((f,i)=>tone(f,.06+i*.09,.4,'triangle',.1))},step(k){noise(0,.06,k%2?420:560,200,.2);tone(k%2?95:110,0,.07,'sine',.2,60)},
  pet(){tone(740,0,.08,'triangle',.13,1180);noise(.05,.09,2600,900,.12)},special(){tone(330,0,.28,'sawtooth',.05,1320);tone(330,0,.28,'triangle',.13,1320);noise(.22,.3,3200,300,.26);tone(110,.25,.4,'sine',.34,48);[988,1319,1568].forEach((f,i)=>tone(f,.3+i*.05,.35,'triangle',.07))},
  forge(){[0,.33,.66].forEach((d,i)=>{tone(1240+i*190,d,.32,'triangle',.13);tone(2510+i*380,d,.2,'sine',.05);noise(d,.05,4200,1500,.22);tone(150,d,.12,'sine',.24,80)});tone(1568,1.05,.6,'triangle',.1)},coin(){[1319,1760,2093].forEach((f,i)=>tone(f,i*.07,.25,'triangle',.11))},
  evolve(){[262,330,392,523,659,784].forEach((f,i)=>tone(f,i*.2,.3,'triangle',.1));noise(0,1.2,300,3500,.06);[784,988,1175,1568].forEach(f=>tone(f,1.3,.9,'triangle',.075));tone(98,1.3,.5,'sine',.28,60)},
  raid(){tone(70,0,1,'sine',.42,32);noise(0,.9,900,90,.3);[262,330,392,523].forEach((f,i)=>tone(f,.8+i*.14,.7,'triangle',.11));[523,659,784].forEach(f=>tone(f,1.45,1,'triangle',.08))},
  knock(){[0,.32].forEach(d=>{tone(95,d,.22,'sine',.5,48);noise(d,.07,500,160,.3)});tone(62,.75,1.1,'sine',.18,44)},
  combo(n){for(let i=0;i<Math.min(6,n+1);i++)tone(587*2**([0,4,7,12,16,19][i]/12),i*.05,.14,'square',.065)},no(){tone(196,0,.12,'square',.075);tone(156,.12,.18,'square',.075)},untick(){tone(700,0,.09,'triangle',.1,350)},
  pip(){tone(660,0,.12,'sine',.22)},go(){tone(1320,0,.35,'sine',.26)},end(){tone(880,0,.14,'sine',.2);tone(587,.14,.25,'sine',.2)}};
let heard=0;function snd(k,v){heard++;if(prefs.mute||!ac)return;try{SND[k](v)}catch{}}
/* which sound a button makes. Ones that already make their own stay silent here, opening a window has its own, and the rest get a soft tap */
const TAPS={};for(const[s,l]of Object.entries({tab:'tab pets nav',sel:'pg back stm tkday tkmove tkmon tkgo tkrep opts hset skday skskip dk dd arm door build golo lo qv lv sv gv cal cw period seg tree lift land jump plan ranks calday week fday goal rate eff hand hands kind drops super rss',close:'close',add:'tkadd tkbring addset adddrop addx radd rup up eatg again_f eatmeal copyday warm swapto addto2 picked newx',del:'tkdel tkskip delset deldrop delex discard rdel delw delf delmeal gdel shotdel dlend',undo:'undo',open:'awopen awedit pastform tkpick tkedit card hurt year plans planv rview raidgo holgo xphow streak friend duel foff browse shop pcard replay story fuse prestige',start:'start again skgo',drip:'drink water',save:'awsave tksave skgoal planadd woff rsave zsave  savep logbw savemeal gset wset past backup copy csvgo shotsave psave dlstart',equip:'wield theme wear kit nick eq eqbest eqnone',shutter:'addshot'}))l.split(' ').forEach(a=>TAPS[a]=s);
function tapSnd(a,n0,was,q0,b){
  if(a==='tick'&&heard===n0)snd(act.w?.ex[b.dataset.i]?.sets[b.dataset.j]?.done?'clink':'untick');
  if(heard===n0&&!['tick','claim','finish','chestgo','tgo','boxgo','mergego','buy','fusego','presgo'].includes(a))snd(!was&&dlg.open&&a!=='start'?'open':was&&!dlg.open&&!TAPS[a]?'close':TAPS[a]||'tap');
  if(a!=='claim'&&a!=='undo'&&unclaimed().length>q0)setTimeout(()=>snd('quest'),a==='finish'?1300:420);
}
function sparks(el,n){
  if(still_())return;const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,host=dlg.open?dlg:document.body;
  for(let k=0;k<n;k++){const e=document.createElement('i'),a=k/n*Math.PI*2,r=90+Math.random()*90,p=(x,y,z)=>`translate(${x}px,${y}px) translate(-50%,-50%) scale(${z})`;e.className='orb';host.append(e);e.animate([{transform:p(x,y,.3),opacity:1},{transform:p(x+Math.cos(a)*r,y+Math.sin(a)*r,1.1),opacity:1,offset:.5,easing:'ease-in'},{transform:p(x+Math.cos(a)*r*1.15,y+Math.sin(a)*r+90,.2),opacity:0}],{duration:1100+Math.random()*400,easing:'cubic-bezier(.1,.8,.3,1)',fill:'both'}).onfinish=()=>e.remove()}
}
/* full-screen moments, one after another. Taps go straight through them */
const fxq=[];let fxOn=false;
function fx(html,ms,run){fxq.push([html,ms,run]);if(!fxOn)fxNext()}
function fxNext(){
  const f=fxq.shift();if(!f){fxOn=false;return}fxOn=true;const e=document.createElement('div'),full=/class="kill/.test(f[0]);let done=false;e.className='moment'+(full?' full':'');e.setAttribute('role','status');e.innerHTML=(full?'<i class="rays"></i>':'')+f[0]+(full?'<span class="skp">Tap to skip</span>':'');const kc=full&&e.querySelector('.kill').style.getPropertyValue('--c');if(kc)e.style.setProperty('--c',kc);(dlg.open?dlg:document.body).append(e);f[2]?.(e);
  const end=()=>{if(done)return;done=true;e.classList.add('out');setTimeout(()=>{e.remove();fxNext()},250)};setTimeout(end,f[1]-250);if(full)e.onclick=x=>{x.stopPropagation();end()};
}
/* ranking up: the old badge breaks and the new one lands */
function rankUp(a,b,st){
  const r=RANKS[b],calm=still_();fxq.length=0;buzz([80,60,80,60,260]);setTimeout(()=>snd('rank'),calm?0:250);
  fx(`<div class="kill rkup" style="--c:${r.accent}"><div class="rkw"><span class="ro">${emblem(a)}</span><span class="rn">${emblem(b)}</span></div><p class="rl">Level ${fmt(lvIn(b))}</p><h1>${r.n}</h1><div class="stage">${fighter(b,{l:lvIn(b)})}</div><p>Your new border starts here</p></div>`,calm?2200:4300,el=>{if(calm)return;
    el.querySelectorAll('.ro svg>*').forEach(p=>{p.style.transformBox='fill-box';p.style.transformOrigin='center';p.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*150}px,${(Math.random()-.5)*130}px) rotate(${(Math.random()-.5)*300}deg) scale(.4)`,opacity:0}],{duration:800,delay:620+Math.random()*120,easing:'cubic-bezier(.1,.8,.4,1)',fill:'both'})});
    setTimeout(()=>el.isConnected&&!el.classList.contains('out')&&sparks(el.querySelector('.rn'),26),1150)});
}

/* the monthly boss makes a move now and then, and you bring three powers.
   act.w.mv is the move showing now, act.w.pw the powers played ({u: used, on: waiting for its set, left}). A set keeps its extra damage in s.m */
const dunOn=()=>!!act.w&&!act.w.edit&&!prefs.nod,roomDone=e=>e.sets.length>0&&e.sets.every(s=>s.done);
const dunBig=w=>w.ex.length>2&&w.ex.reduce((a,e)=>a+e.sets.length,0)>5,dunWon=w=>!prefs.nod&&dunBig(w)&&w.ex.every(roomDone)?w.pw?.u?.includes(7)?2:1:0;
/* boss moves */
const MVW={shield:'Shield broken!',charge:'Attack stopped!',slam:'Dodged!'};
const mvTxt=m=>m.k==='shield'?`<b>${LOOT[monthNo(Date.now())%12][1]} shield.</b> Break it with a ${m.g.toLowerCase()} set`:m.k==='charge'?'<b>Big attack.</b> Stop it by hitting your aim':'<b>Ground slam.</b> Dodge it by resting the full timer';
const powHand=()=>{const n=derive().all.w,ok=i=>DUN.POW[i-1]&&n>=DUN.POW[i-1].u,l=(prefs.pow||[]).filter(ok);for(let i=1;l.length<3&&i<=DUN.POW.length;i++)if(ok(i)&&!l.includes(i))l.push(i);return l};
function mvRow(){
  if(!dunOn())return'';const w=act.w,m=w.mv,n=doneN(),left=powHand().filter(i=>!w.pw?.u.includes(i)).length,p=w.pw?.on?DUN.POW[w.pw.on-1]:null,wait=n<DUN.OPEN?DUN.OPEN-n:DUN.GAP-(n-DUN.OPEN)%DUN.GAP;
  return`<div class="mvr ${m?'go_':''}" id="mv"><span>${m?mvTxt(m):p?'':`<span class="dim">Next boss move in ${wait} set${wait===1?'':'s'}</span>`}${p?`${m?'<br>':''}<b class="acc">${p.n} ready</b>`:''}</span><button data-a="powers">Powers<b>${left}</b></button></div>`;
}
/* the reps and weight that stop a big attack: today's aim, or last time without one. Nothing to go on means any set does */
function hitAim(e,s,j){const a=aim(e,act.w.id,act.w.dl),l=a?fit(a,e.sets.length):prev(e.n,act.w.id),t=l[j]||l.at(-1);return!t||(s.r>=(t.r||0)&&(!t.w||(s.w||0)>=t.w-.01))}
function mvNew(){
  const w=act.w,n=doneN(),todo=w.ex.filter(e=>!roomDone(e));if(w.mv&&(n>=w.mv.n+DUN.LAST||n<w.mv.n))w.mv=null;
  if(w.mv||n<DUN.OPEN||(n-DUN.OPEN)%DUN.GAP||!todo.length||w.mvs===n)return;w.mvs=n;
  const h=rnd(Math.floor(w.start/1000)%99991*31+n),gs=[...new Set(todo.map(e=>info(e.n).g))].filter(g=>WEAK.includes(g)),weak=WEAK[monthNo(Date.now())%12],ks=[...(gs.length?['shield']:[]),'charge',...(w.ex.some(e=>e.ss)||todo.every(e=>info(e.n).c)?[]:['slam'])],k=ks[h%ks.length];
  w.mv={k,n,...(k==='shield'?{g:gs.includes(weak)?weak:gs[(h>>>6)%gs.length]}:{})};
}
/* a set was just done: what does it get on top? */
function dunSet(e,s,j){
  s.m=s.v=s.pw=s.cl=null;const ca=prefs.cls&&clsOf(e.n,s)===prefs.cls?ADV.power(clsLv(prefs.cls)):0;if(ca){s.cl=1;s.m=ca}if(!dunOn())return;const w=act.w,i=info(e.n),pw=w.pw||{u:[],on:0,left:0},m=w.mv;let add=0;
  const p=pw.on?DUN.POW[pw.on-1]:null,use=p&&p.ok(s,i,roomDone(e),m),last=Math.max(0,...w.ex.flatMap(x=>x.sets.filter(q=>q.done&&q!==s).map(q=>q.t||0)));
  if(m&&((use&&pw.on===6)||(m.k==='shield'?i.g===m.g:m.k==='charge'?hitAim(e,s,j):s.t-last>=prefs.rest*950))){add+=DUN.MOVE;s.v=m;w.mv=null}
  if(use){add+=p.b;s.pw=pw.on;if(--pw.left<1)pw.on=0;w.pw=pw}
  s.m=add+ca||null;mvNew();
}
/* unticked: the power and the move come back */
function dunBack(s){
  const w=act.w,pw=w.pw;if(s.pw&&pw){if(pw.on===s.pw)pw.left++;else if(DUN.POW[s.pw-1].l>1&&!pw.on){pw.on=s.pw;pw.left=1}else if(DUN.POW[s.pw-1].l===1)pw.u=pw.u.filter(x=>x!==s.pw)}
  if(s.v)w.mv=s.v;s.m=s.v=s.pw=s.cl=null;w.mvs=null;if(!s.v&&w.mv&&doneN()<w.mv.n)w.mv=null;
}
function dunStep(){
  if(!dunOn())return;const w=act.w,calm=still_();
  const row=$('mv'),t=document.createElement('div');t.innerHTML=mvRow();if(row&&t.firstChild){if(t.firstChild.innerHTML!==row.innerHTML){const nw=!row.classList.contains('go_')&&w.mv;row.replaceWith(t.firstChild);if(nw&&!calm)$('mv').animate([{transform:'scale(.94)',filter:'brightness(1.8)'},{transform:'none',filter:'none'}],{duration:420,easing:'ease-out'})}}
}
/* the end of the workout: the bonus for doing every exercise, and the boss moves you beat */
function dunEnd(w){
  if(w.edit||prefs.nod)return'';const s=W[w.id],n=dunPay(s||{})*(s?.my?2:1),v=w.ex.reduce((a,e)=>a+e.sets.filter(x=>x.done&&x.v).length,0),mvs=v?`You beat ${v} boss move${v===1?'':'s'}`:'';
  return n||v?`<div class="card ch" id="tre" style="margin-bottom:16px;text-align:left">${ART.chest()}<div><h3>${n?`Every exercise done: +${n} shards`:mvs}</h3>${n&&v?`<p class="dim">${mvs}.</p>`:''}</div></div>`:'';
}
/* the powers window: play one of your three, or change which three you bring until the first is played */
function powers(){
  if(!dunOn())return;const w=act.w,pw=w.pw||{u:[],on:0},hand=powHand(),n=derive().all.w,free=!pw.u.length;
  open(bar('Powers')+`<p class="dim" style="margin-block:8px 12px">Each one works once a workout, and only adds damage.</p><div class="pws">${hand.map(i=>{const p=DUN.POW[i-1],on=pw.on===i,u=pw.u.includes(i);return`<div class="pw ${on?'on':u?'used':''}">${DUN.icon(p)}<div><b>${p.n}</b><p class="dim">${p.t}</p></div>${on?p.l===pw.left?`<button data-a="play" data-v="${i}">Take back</button>`:`<span class="acc">${pw.left} left</span>`:u?`<span class="dim">Played</span>`:`<button class="go" data-a="play" data-v="${i}" ${pw.on?'disabled':''}>Play</button>`}</div>`}).join('')}</div>
  <section><h3>${free?'Choose your three':'All powers'}</h3><p class="dim" style="margin-bottom:10px">${free?'Tap one to bring it. It takes the place of the one you chose first.':'You can change them again next workout.'}</p><div class="pwg">${DUN.POW.map((p,i)=>{const ok=n>=p.u,on=hand.includes(i+1);return`<button data-a="powset" data-v="${i+1}" aria-pressed="${on}" class="${ok?'':'no'}" ${free&&ok&&!on?'':'disabled'}>${DUN.icon(p)}<b>${p.n}</b><span class="dim">${ok?on?'With you':'':`${Math.floor(pct(n,p.u))}%<br>${p.u} workouts`}</span></button>`}).join('')}</div></section>`);
}
function play(v){
  const w=act.w,pw=w.pw||={u:[],on:0,left:0},i=+v,p=DUN.POW[i-1];
  if(pw.on===i&&pw.left===p.l){pw.on=0;pw.u=pw.u.filter(x=>x!==i)}else if(pw.on||pw.u.includes(i))return;else{pw.u.push(i);if(p.l){pw.on=i;pw.left=p.l}}
  const on=pw.u.includes(i);saveAct();dlg.close();dunStep();if(on){snd('special');buzz([30,40,60])}toast(!on?`${p.n} is back in your hand`:p.l?`${p.n} is ready`:`${p.n} played. Finish every exercise for 5 extra shards.`);
}
function powset(v){const i=+v,l=powHand();if(act.w?.pw?.u.length||l.includes(i))return;save('prefs',{...prefs,pow:[...l.slice(l.length>2?1:0),i]});powers();$('mv')&&dunStep()}

/* the boss on the workout screen: every ticked set is a hit */
function fightNow(){
  const X=fxNow()||{},d=derive(),n=monthNo(Date.now()),w=act.w,live=w.ex.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.done?hitOf(e.n,s,w.unit,3,n)*boost(X,held(),s):0),0),0),hp=bossHp(d.mo,n),sum=(d.dm[n]||0)+live*trkMul(n,{start:w.start,ex:w.ex.map(e=>({n:e.n,sets:e.sets.filter(s=>s.done)})).filter(e=>e.sets.length)},d.tk[n]);
  return{i:n%12,name:BOSS[n%12][0],hp,sum,mn:n,left:Math.max(0,hp-sum),old:!!d.items['m'+n],raid:(q=>({...q,left:q.dead?0:Math.max(0,q.left-live)}))(raidNow()),hol:(h=>h&&{...h,left:h.dead?0:Math.max(0,h.left-live)})(holNow()),X};
}
const fightTxt=f=>f.left?`${mass(f.left)} of health left`:f.old?`Beaten. ${mass(f.sum-f.hp)} extra damage`:'Beaten! Finish your workout for the loot';
const doneN=()=>act.w.ex.reduce((a,e)=>a+e.sets.filter(s=>s.done).length,0);
const chargeTxt=()=>{const n=worn('pet');if(!n||!petA(n))return'';const k=doneN()%4;return`<span class="chg" aria-label="${4-k} sets to ${moveOf(n)[0]}">${[0,1,2,3].map(i=>`<i class="${i<k?'on':''}"></i>`).join('')}<span>${moveOf(n)[0]}</span></span>`};
const raidTxt=f=>f.raid.left?`${mass(f.raid.left)} left`:'Beaten!';
let rbO=false;document.addEventListener('toggle',e=>{if(e.target.id==='rbs')rbO=e.target.open},true);
const rbTxt=f=>`Also hitting: raid ${Math.round((1-f.raid.left/f.raid.hp)*100)}%${f.hol&&!f.hol.dead?`, holiday ${Math.round((1-f.hol.left/f.hol.hp)*100)}%`:''}`;
const flRow=()=>{const d=derive();if(d.tw.f>=ADV.FL)return'';const F=ADV.floor(d.tw.f+1),v=flV(F,{ex:act.w.ex.map(e=>({n:e.n,sets:e.sets.filter(s=>s.done)}))});return`<div class="rb" id="flr" style="--c:#ffd34d"><span>Tower floor ${F.n}</span><span class="bar"><i style="width:${pct(v,F.v)}%"></i></span><span class="dim">${v>=F.v?'Cleared!':F.t}</span></div>`};
function fightBar(){const f=fightNow();const n=worn('pet');return`<div class="fight ${f.left?'':'dead'}" id="fight"><span class="me">${fighter(rankOf(derive().rx),{w:1})}${n?petPic(n):''}</span><div><b>${f.name}</b><span class="dim">Weak to ${WEAK[f.i].toLowerCase()}</span><span class="bar"><i style="width:${f.left/f.hp*100}%"></i></span><span class="dim" id="fhp">${fightTxt(f)}</span><span id="cbo"></span><span id="chg">${chargeTxt()}</span></div><span class="gm">${golem(f.i,f.left/f.hp)}</span>${mvRow()}</div><details class="rbs" id="rbs" ${rbO?'open':''}><summary id="rbh">${rbTxt(f)}</summary><div class="rb" style="--c:${ART2.RELIC[f.raid.i][1]}"><span>Raid: ${f.raid.name}</span><span class="bar"><i id="rbi" style="width:${f.raid.left/f.raid.hp*100}%"></i></span><span class="dim" id="rbt">${raidTxt(f)}</span></div>${f.hol&&!f.hol.dead?`<div class="rb hb" style="--c:${themeHex(ART2.HCOL[f.hol.i])}"><span>${f.hol.name}</span><span class="bar"><i id="hbi" style="width:${f.hol.left/f.hol.hp*100}%"></i></span><span class="dim" id="hbt">${f.hol.left?mass(f.hol.left)+' left':'Beaten!'}</span></div>`:''}${flRow()}</details>`}
function petHit(box,g,f,s,e){
  const n=worn('pet'),a=f.X.a||0;if(!n||!a)return;const d=hitOf(e.n,s,act.w.unit,3,f.mn)*a*(s.z?ZX:1)/100,[mv,el]=moveOf(n),still=still_();if(!d)return;
  setTimeout(()=>{if(!box.isConnected)return;snd(s.z?'special':'pet');if(s.z)buzz([30,40,90]);
    const c=ART2.ELEM[el][0],b=document.createElement('b');b.className='dmg2 pd';b.style.color=c;b.textContent='−'+mass(d);g.append(b);setTimeout(()=>b.remove(),1300);
    if(s.z){const m=document.createElement('b');m.className='mv';m.style.setProperty('--c',c);m.textContent=mv+'!';box.append(m);setTimeout(()=>m.remove(),1500)}
    if(still)return;const p=box.querySelector('.me .pet'),R=box.getBoundingClientRect(),A_=(p||box).getBoundingClientRect(),B_=g.getBoundingClientRect(),x=A_.left+A_.width/2-R.left,y=A_.top+A_.height/2-R.top,X=B_.left+B_.width/2-R.left,Y=B_.top+B_.height/2-R.top;p?.animate([{transform:'none'},{transform:`translate(${s.z?26:14}px,-8px) scale(${s.z?1.5:1.15})`,offset:.35},{transform:'none'}],{duration:s.z?800:450,easing:'ease-out'});
    for(let k=0;k<(s.z?7:1);k++){const o=document.createElement('span');o.className='shot';o.innerHTML=ART2.elem(el);box.append(o);const z=s.z?1+Math.random()*1.1:.9,dy=s.z?(Math.random()-.5)*50:0;o.animate([{transform:`translate(${x}px,${y}px) translate(-50%,-50%) scale(.3)`,opacity:0},{opacity:1,offset:.15},{transform:`translate(${(x+X)/2}px,${Math.min(y,Y)-26+dy}px) translate(-50%,-50%) scale(${z}) rotate(180deg)`,offset:.55},{transform:`translate(${X}px,${Y+dy*.6}px) translate(-50%,-50%) scale(${z*1.2}) rotate(360deg)`,opacity:1,offset:.92},{transform:`translate(${X}px,${Y+dy*.6}px) translate(-50%,-50%) scale(${z*2})`,opacity:0}],{duration:s.z?620:430,delay:k*55,fill:'both',easing:'ease-in'}).onfinish=()=>o.remove()}
  },620+(box.classList.contains('crit')?560:0));
}
function raidKill(r){buzz([200,80,200,80,500]);setTimeout(()=>snd('raid'),300);fx(`<div class="kill raidk"><div>${ART2.raid(r.i,0)}</div><h1>${r.name} has fallen</h1><p>Finish your workout to claim the ${ART2.RELIC[r.i][0]}.</p></div>`,4200,el=>{if(!still_())el.querySelectorAll('.loom,.raid>g>*').forEach((p,k)=>{p.style.transformBox='fill-box';p.style.transformOrigin='center';p.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.5)*160}px,${-30-Math.random()*70}px) rotate(${(Math.random()-.5)*200}deg)`,opacity:1,offset:.4},{transform:`translate(${(Math.random()-.5)*220}px,170px) rotate(${(Math.random()-.5)*500}deg)`,opacity:0}],{duration:1900,delay:1000+k*14,easing:'cubic-bezier(.2,.7,.5,1)',fill:'forwards'})})})}
/* a personal best lands in slow motion. It looks bigger, the damage is the same */
function crit(box){
  box.classList.add('crit');document.documentElement.classList.add('slowmo');buzz([20,500,180]);snd('crit');setTimeout(()=>document.documentElement.classList.remove('slowmo'),1450);setTimeout(()=>box.isConnected&&box.classList.remove('crit'),1700);
}
/* the boss is knocked back, flashes and loses a few chips of stone */
function flinch(g,f,big,at){
  const T={duration:big?900:420,delay:at,easing:'ease-out'};g.animate([{transform:'none'},{transform:`translateX(${big?13:7}px) rotate(${big?9:4}deg)`,offset:.18},{transform:'translateX(-3px) rotate(-1deg)',offset:.6},{transform:'none'}],T);g.querySelector('svg')?.animate([{filter:'none'},{filter:'brightness(2.4) saturate(.4)',offset:.18},{filter:'none',offset:.6},{filter:'none'}],T);
  for(let k=0;k<(big?14:6);k++){const c=document.createElement('i'),a=-Math.PI*(.15+Math.random()*.8),d=(big?46:28)*(.5+Math.random()*.7),z=4+Math.random()*(big?8:5);c.className='chip';c.style.cssText=`width:${z}px;height:${z}px;background:${mix(BOSS[f.i][1],Math.random()<.5?255:0,.25)}`;g.append(c);
    const X=Math.cos(a)*d,Y=Math.sin(a)*d;c.animate([{transform:'none',opacity:0},{opacity:1,offset:.05},{transform:`translate(${X}px,${Y}px) rotate(200deg)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${X*1.4}px,${Y+80}px) rotate(500deg)`,opacity:0}],{duration:big?1300:760,delay:at,easing:'cubic-bezier(.2,.8,.4,1)',fill:'both'}).onfinish=()=>c.remove()}
}
function strike(f0,s,e,pb){
  const f=fightNow(),box=$('fight'),dmg=f.sum-f0.sum,kill=f0.left>0&&!f.left,g=box.querySelector('.gm'),big=!!pb&&!still_(),slow=big?680:0;if(!big)snd(dmg?'hit':'clink',has(prefs.wpn)?prefs.wpn-1:-1);
  box.classList.remove('swing','sw2','crit');void box.offsetWidth;if(doneN()%2===0)box.classList.add('sw2');box.classList.add('swing');if(big)crit(box);if(!still_())flinch(g,f,big,big?760:260);box.querySelector('.bar i').style.width=f.left/f.hp*100+'%';$('fhp').textContent=fightTxt(f);$('rbi').style.width=f.raid.left/f.raid.hp*100+'%';$('rbt').textContent=raidTxt(f);$('rbh').textContent=rbTxt(f);if($('flr'))$('flr').outerHTML=flRow();$('chg').innerHTML=chargeTxt();petHit(box,g,f,s,e);
  if(f0.raid.left>0&&!f.raid.left){raidKill(f.raid)}
  if(f.hol&&$('hbi')){$('hbi').style.width=f.hol.left/f.hol.hp*100+'%';$('hbt').textContent=f.hol.left?mass(f.hol.left)+' left':'Beaten!';if(f0.hol?.left>0&&!f.hol.left)holKill(f.hol)}
  
  if(dmg>0){const b=document.createElement('b');b.className='dmg2';b.textContent='−'+mass(dmg);if(big){b.className+=' cr';b.append(Object.assign(document.createElement('i'),{textContent:'Critical hit!'}))}else if(s.v||s.pw||s.cl||multOf(e.n,s,f.mn)>1){b.className+=' weak';b.append(Object.assign(document.createElement('i'),{textContent:s.v?MVW[s.v.k]:s.pw?DUN.POW[s.pw-1].n+'!':multOf(e.n,s,f.mn)>1?'Weak spot!':ADV.C[prefs.cls-1].p+'!'}))}g.append(b);setTimeout(()=>b.remove(),1200+slow*1.2)}
  setTimeout(()=>{const o=g.querySelector('svg');if(o&&g.isConnected){o.outerHTML=golem(f.i,f.left/f.hp);box.classList.toggle('dead',!f.left)}},520+slow);
  if(kill){buzz([120,60,120,60,300]);snd('boss');fx(`<div class="kill"><div class="kw">${fighter(rankOf(derive().rx),{w:1})}<span>${golem(f.i,.2)}</span></div><h1>${f.name} defeated</h1><p>${has(f.i+1)?'Finish your workout to bank the win.':`Finish your workout to collect the ${LOOT[f.i][0]}.`}</p></div>`,3600,el=>{
    if(!still_())el.querySelectorAll('.kw span svg>*:not(ellipse)').forEach((p,k)=>{p.style.transformBox='fill-box';p.style.transformOrigin='center';p.animate([{transform:'none',opacity:1},{transform:`translate(${(Math.random()-.35)*190}px,${-60-Math.random()*70}px) rotate(${(Math.random()-.5)*360}deg)`,opacity:1,offset:.45},{transform:`translate(${(Math.random()-.3)*240}px,150px) rotate(${(Math.random()-.5)*720}deg)`,opacity:0}],{duration:1500,delay:850+k*6,easing:'cubic-bezier(.2,.7,.5,1)',fill:'forwards'})})})}
}
/* a personal best the moment it happens: better than every saved workout and than the sets already done today */
function isBest(e,s){
  const u=act.w.unit,old=hist().flatMap(w=>w.ex.filter(x=>x.n===e.n)).length?hist().flatMap(w=>w.ex.filter(x=>x.n===e.n).map(x=>best({sets:x.sets.map(q=>({...q,w:conv(q.w,w.unit)}))},u))).reduce((a,b)=>beats(b,a)?b:a):null;if(!old)return;
  const now=best({sets:[s]},u),rest_=best({sets:act.w.ex.filter(x=>x.n===e.n).flatMap(x=>x.sets.filter(q=>q.done&&q!==s))},u);if(!beats(now,old)||!beats(now,rest_))return;return{old,now}
}
function newBest(e,s,{old,now}){
  buzz([60,40,60,40,160]);setTimeout(()=>snd('best'),fxOn?3650:250);
  fx(`<div class="best"><p>New best</p><h1>${esc(e.n)}</h1>${info(e.n).s||info(e.n).c?'':replayHtml(e.n,s)}<div><span>${setTxt(old,e.n)}</span><i>→</i><b>${setTxt(now,e.n)}</b></div></div>`,info(e.n).s||info(e.n).c?2500:3900,el=>{sparks(el.querySelector('.best'),20);replayRun(el,e.n,s)});
}
/* combo: tick the next set within 2:30 of your rest ending. Going early never adds to it, so there is no reason to cut a rest short */
const CB_WIN=150e3;
function combo(s,cardio,norest){let c=act.w.cb||{n:0,due:0};if(c.run&&!cardio)c=c.run;const t=Date.now(),late=c.due&&t>c.due+CB_WIN,up=c.due&&t>=c.due-1500&&!late,n=late?0:up?c.n+1:c.n;act.w.cb={n,due:cardio||norest?0:t+prefs.rest*1000};s.c=up&&!cardio&&!act.w.dl?Math.min(5,n):null;if(up&&n)setTimeout(()=>snd('combo',Math.min(5,n)),170);return up}
/* a run or walk is only ticked when it ends, long after the window. Saying you have started, in time, keeps the combo until it is ticked. c.run is the combo as it was, for when a lift gets ticked instead */
const cgoLeft=()=>{const c=act.w?.cb;return c?.n&&c.due&&!act.w.edit?Math.max(0,c.due+CB_WIN-Date.now()):0};
const cgoBtn=()=>`<button class="w cgo" data-a="cgo">I've started, keep my combo<span class="cgot"></span></button>`;
function cgo(){
  if(!cgoLeft())return cgoSee();const c=act.w.cb,up=Date.now()>=c.due-1500;act.w.cb={n:up?c.n+1:c.n,due:0,run:{n:c.n,due:c.due}};if(rest){rest=null;ls.set('rest',null)}
  saveAct();snd('combo',Math.min(5,act.w.cb.n));tick();toast('Combo saved. Tick it off when you finish')
}
function cgoSee(){
  const k=cgoLeft();document.querySelectorAll('.cgoc').forEach(o=>{const i=+o.dataset.i,on=k&&act.w.ex[i]?.sets.some(s=>!s.done);if(!!o.firstChild!==!!on)o.innerHTML=on?cgoBtn():''});
  document.querySelectorAll('.cgot').forEach(o=>{const t=clock(k/1000)+' left';if(o.textContent!==t)o.textContent=t})
}
function comboTxt(){const el=$('cbo'),c=act.w?.cb;if(!el)return;if(!c){el.textContent='';return}const l=c.due-Date.now(),k=c.due?l+CB_WIN:1;if(k<=0){el.textContent=c.n?'Combo over. Your next set starts a new one':'';el.className='';return}el.className=c.n?'on':'';el.textContent=(c.n?`Combo ×${c.n}`:'')+(c.run?'. Saved until you finish':'')+(c.due?l>0?(c.n?'. Rest up':''):`${c.n?'. ':''}${clock(k/1000)} to ${c.n?'keep it going':'start a combo'}`:'')}

/* hold timer */
let tmr=null,wake=null;
const tgtOf=(i,j)=>num(main.querySelector(`[data-f=r][data-i="${i}"][data-j="${j}"]`)?.placeholder);
function timer(_,i){
  const e=act.w.ex[i],j=e.sets.findIndex(s=>!s.done);if(j<0)return toast('All sets are done. Tap Add set first.');const p=prev(e.n,act.w.id),h=handOn(e,p)&&handOf(e.sets[j],p[j]),t=tgtOf(i,j),sec=ls.get('ready',3);tmr={i,j,t,run:false};
  open(bar('Hold timer')+`<div class="tm"><p><b>${esc(e.n.replace(' (seconds)',''))}</b>, set ${j+1}${h==='l'?', left hand':h==='r'?', right hand':''}</p><b id="tmn">0</b><p class="dim" id="tms">${t?`Aim for ${t} seconds`:'Hold as long as you can'}</p><div id="tmr"><p class="dim">Time to get ready</p><div class="hand">${[3,5,10].map(k=>`<button data-a="tgo" data-v="${k}" aria-pressed="${k===sec}">${k} seconds</button>`).join('')}</div><button class="go w" data-a="tgo">Start</button></div></div>`);
}
function tgo(v,_i,_j,b){
  if(!tmr)return;if(v){ls.set('ready',+v);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(rest){rest=null;ls.set('rest',null)}const sec=ls.get('ready',3);tmr={...tmr,run:true,t0:Date.now()+sec*1000,last:sec+1};$('tmr').innerHTML='<button class="go w stop" data-a="tstop">Stop</button>';$('tms').textContent='Get ready';navigator.wakeLock?.request('screen').then(x=>{if(tmr)wake=x;else x.release()}).catch(()=>{});tstep();
}
function tstep(){
  if(!tmr?.run||!$('tmn'))return;const x=(Date.now()-tmr.t0)/1000,el=$('tmn');
  if(x<0){const n=Math.ceil(-x);if(n!==tmr.last){tmr.last=n;if(n<4)snd('pip')}el.textContent=n;el.className='rdy'}
  else{if(tmr.last!=='go'){tmr.last='go';snd('go');buzz(80);$('tms').textContent=tmr.t?`Aim for ${tmr.t} seconds`:'Hold'}el.className=tmr.t&&x>=tmr.t?'hit':'';el.textContent=Math.floor(x);if(tmr.t&&x>=tmr.t&&!tmr.beep){tmr.beep=true;snd('best');buzz([80,50,80]);$('tms').textContent='Target reached. Keep going!'}}
  setTimeout(tstep,100);
}
function tstop(){
  if(!tmr?.run)return;const t=tmr,r=Math.floor((Date.now()-t.t0)/1000);dlg.close();if(r<1)return toast('Stopped before it started');snd('end');
  const s=act.w?.ex[t.i]?.sets[t.j];if(!s||s.done)return;s.r=r;saveAct();render();main.querySelector(`[data-a=tick][data-i="${t.i}"][data-j="${t.j}"]`)?.click();toast(`${r} seconds logged`);
}

/* rest timer */
function tick(){
  if(!document.hidden&&prefs.ds&&prefs.ds.d!==today()){dsDay();head()}
  if(!document.hidden&&net)sync(tab==='quests'&&qv==='friends'?60:600);
  if(!document.hidden&&safe&&!act.w&&Date.now()-safeAt>6e4){safeAt=Date.now();safePush()}
  comboTxt();sunTick();
  if(tab==='train'&&act.w)sub();
  const el=$('rest');if(!rest){el.hidden=true;return}const s=(rest.end-Date.now())/1000;
  if(s<=0){if(s>-5){beep();toast('Rest over. Next set.')}rest=null;ls.set('rest',null);el.hidden=true;return}
  el.hidden=false;$('restt').textContent=clock(Math.ceil(s));$('restp').style.width=Math.min(100,s/rest.len*100)+'%';
}
function beep(){try{navigator.vibrate?.([200,100,200]);if(ac)[0,.25,.5].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.25;o.connect(g).connect(lim);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.15)})}catch{}}

const readyEx=r=>r.ex.map((e,q)=>{const x=hist().find(w=>w.rid===r.id)?.ex,k=x?x.findIndex(y=>y.n===e.n):-1;return{n:e.n,r:e.r,note:e.note||'',ss:!!e.ss||(k>=0&&!!x[k].ss&&x[k+1]?.n===r.ex[q+1]?.n),sets:blank(e.s+(fixOn(e.n)?.k===3&&fixAt(e.n)<3?1:0))}});
function begin(name,rid,ex,only,short_){
  if(dlg.open)dlg.close();optI=-1;if(act.w){tab='train';render();toast('Finish your current workout first');return}
  let out=[];if(ex.length&&!only){({ex,out}=fitHurt(ex));const sk=skDue().flatMap(skEx),ns=new Set(sk.filter(e=>!ex.some(x=>x.n===e.n)||sk.find(y=>y.sk.p===e.sk.p)===e).map(e=>e.n));ex=[...sk.filter(e=>ns.has(e.n)),...ex.filter(e=>!ns.has(e.n))]}
  const dl=!!dlNow();if(dl)ex.forEach(e=>e.sets.length=short_?Math.min(2,e.sets.length):Math.ceil(e.sets.length/2));else ex.forEach(e=>{const p=prev(e.n);e.sets.forEach((s,j)=>{if(p[j]?.dr?.length)s.dr=p[j].dr.map(()=>({w:null,r:null}))})});
  act.w={id:uid(),name,rid,start:Date.now(),unit:prefs.unit,dl,ex,...(out.length?{out}:{})};tab='train';saveAct();render();scrollTo(0,0);
}
const blank=n=>Array.from({length:Math.min(20,Math.max(1,n))},()=>({w:null,r:null}));
function finish(){
  const w=clone(act.w),ex=w.ex.map((e,q)=>{const p=prev(e.n,w.id),ho=handOn(e,p);return{n:e.n,ss:!!e.ss&&!!w.ex[q+1]?.sets.some(s=>s.done),sets:e.sets.flatMap((s,j)=>{const h=ho&&handOf(s,p[j]);return s.done?[{w:s.w,r:s.r,t:s.t||null,e:s.e||null,c:s.c||null,dr:s.dr?.some(x=>x.r)?s.dr.filter(x=>x.r):null,d:s.d||null,...(s.sx?{sx:s.sx}:{}),z:s.z?1:null,...(s.m?{m:s.m}:{}),h:h==='l'||h==='r'?h:null}]:[]})}}).filter(e=>e.sets.length);
  if(!ex.length)return toast('Tick at least one set first');
  const skipped=w.ex.reduce((a,e)=>a+e.sets.filter(s=>!s.done&&s.r).length,0),end=w.edit?w.end:Math.max(w.start+60000,...ex.flatMap(e=>e.sets.map(s=>s.t||0)));
  const old=clone(act),was=W[w.id]?clone(W[w.id]):null,before=derive(),pn=worn('pet'),pets0=ART.PET.map((x,i)=>x&&ownsKit('pet-'+(i+1))?[i+1,petStage(petN(i+1))]:0).filter(Boolean),c0=chests();
  save('w/'+w.id,{id:w.id,name:w.name,rid:w.rid||null,start:w.start,end,unit:w.unit,wpn:w.edit?w.wpn||null:has(prefs.wpn)?prefs.wpn:null,fx:w.edit?w.fx||null:fxNow(),dl:!!w.dl,g:w.edit?w.g||null:11,...(w.my?{my:1}:{}),...(w.td?{td:1}:{}),gh:w.edit?w.gh||null:null,...((n=>n?{dn:n}:{})(w.edit?w.dn:dunWon(w))),ex});
  act.w=null;saveAct();rest=null;ls.set('rest',null);tab=w.edit?'log':'train';ls.set('tab',tab);render();scrollTo(0,0);
  if(!w.edit){
    const petD=(f=>f.a?w.ex.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.done?hitOf(e.n,s,w.unit,4,monthNo(w.start))*f.a*(s.z?ZX:1)/100:0),0),0):0)(W[w.id]?.fx||{});
    const grew=pets0.filter(([n,s])=>petStage(petN(n))>s).map(x=>x[0]),up=grew.length>0,ch=chests().some(n=>!c0.includes(n));if(!(rankOf(derive().rx)>rankOf(before.rx)))snd(up?'chest':'finish');
    reward(before,'Workout complete',weekDone()&&!weekend(w.start),dunEnd(w)+(ch?`<div class="card ch" style="margin-bottom:16px;text-align:left">${ART.chest()}<div><h3>Weekly chest earned</h3><button class="go" data-a="chest" style="margin-top:10px">Open it</button></div></div>`:'')+advNew(before)+[...new Set([...(pn?[pn]:[]),...grew])].map(n=>`<div class="card ch" style="margin-bottom:16px;text-align:left">${petPic(n)}<div><h3>${grew.includes(n)?petStage(petN(n))===1?'Your '+kitName('pet-'+n).toLowerCase()+' hatched!':kitName('pet-'+n)+' grew!':kitName('pet-'+n)}</h3><p class="dim">${petLine(n)}.${grew.includes(n)?' Its bonuses are now stronger.':''}${n===pn&&petD?` It dealt ${mass(petD)} of damage today.`:''}</p></div></div>`).join(''));if(up)grew.forEach(evolve)}
  setTimeout(()=>sync(0),7500);
  toast((w.edit?'Changes saved':'Workout saved')+(skipped?`. ${skipped} unticked set${skipped>1?'s':''} left out`:''),()=>{act=old;save('w/'+w.id,was);tab='train';saveAct();dlg.close();render()});
}

/* ---- the Tower, seasons, mystery workout, test day and classes ---- */
const clsLv=c=>ADV.level(derive().cs[c-1]),sunT=wn=>{const d=sunday(Date.now());d.setDate(d.getDate()+(wn-weekNo(Date.now()))*7);return+d};
const seaNow=()=>{const n=seaNo(weekNo(Date.now()));return n<0?null:{n,s:ADV.S[n%ADV.S.length],k:n%ADV.S.length,stars:derive().sz[n]||0,lv:lvS(derive().sz[n]),wk:(weekNo(Date.now())-SEA0)%8,end:sunT(SEA0+(n+1)*8)}};
const myDone=()=>hist().some(w=>w.my&&w.start>=sunT(weekNo(Date.now())));
const mystPic=()=>`<svg viewBox="0 0 100 96" aria-hidden="true"><ellipse cx="50" cy="90" rx="34" ry="5" fill="#0b0e10"/><path d="M18 30L50 14L82 30V74L50 90L18 74Z" fill="#4b3a86" stroke="#0b0e10" stroke-width="2.500" stroke-linejoin="round"/><path d="M50 46L82 30V74L50 90Z" fill="#35286a"/><path d="M18 30L50 46L82 30L50 14Z" fill="#6f58bd" stroke="#0b0e10" stroke-width="2" stroke-linejoin="round"/><path d="M26 50Q27 43 34 47Q42 52 40 60Q38 64 34 63V69M34 75V79" fill="none" stroke="#ffd34d" stroke-width="5" stroke-linecap="round"/><path d="M60 57L66 48L72 44L74 51L68 60V65M68 71V75" fill="none" stroke="#c9a43c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const tdWeek=()=>{const s=seaNow();return s&&s.wk===7?s:null},tdDone=s=>!!derive().items['n'+s.n];
function advs(){
  const d=derive(),s=seaNow();if(!s)return'';const F=d.tw.f<ADV.FL?ADV.floor(d.tw.f+1):null,T=tdWeek(),left=Math.ceil((s.end-Date.now())/6048e5);
  const row=(a,pic,t,n,x)=>`<button class="bl" data-a="${a}"><span class="blp">${pic}</span><span class="sp"><span class="dim">${t}</span><b>${n}</b>${typeof x==='number'?`<span class="bar"><i style="width:${x}%"></i></span>`:`<span class="dim">${x}</span>`}</span></button>`;
  return`<section><h2>Adventures</h2><div class="card bls">${T&&tdLifts().length?row('testday',ART2.build(4),'This week only','Test day',tdDone(T)?'Done. See how you grew':'Go for new bests in your main lifts'):''}${row('trip',petPic(prefs.pv?.n||worn('pet')||1),prefs.pv?'Out exploring':'While you rest','Pet adventures',tripBack()?'Back home, with a story':prefs.pv?'Home after your next workout':'Send a pet exploring')}${row('hard',`<span class="hfi">${WILD.fireIcon(prefs.hm?.k||0)}</span>`,'A 30-day promise','Hard mode',({on:()=>{const s=hmS();return`Day ${s.day}, ${Math.min(s.N,s.b[s.cur])} of ${s.N} this week`},win:()=>'You did it. Take your prize',fail:()=>'Ended. Nothing lost'}[hmState()]||(()=>'Win a fire nobody else has'))())}${row('tower',ADV.tower(d.tw.f),F?`The Tower, floor ${F.n} of ${ADV.FL}`:'The Tower',F?F.t[0].toUpperCase()+F.t.slice(1):'You reached the top',d.tw.f)}${row('seasn',`<span class="sbd" style="--c:${s.s[1]}">${s.lv}</span>`,`Season ${s.n+1}, ${left===1?'last week':left+' weeks left'}${left<3?`. Next: ${ADV.S[(s.k+1)%ADV.S.length][0]}`:''}`,s.s[0],s.lv/ADV.LV*100)}${row('mystery',mystPic(),'Once a week','Mystery workout',myDone()?'Done. A new one on Sunday':'A surprise session with double loot')}</div></section>`;
}
/* gear won from the Tower or the season, shown when a workout ends */
const advNew=b=>capNew()+wildNew(b)+msNew(b)+grNew(b)+advNew_(b);
const advNew_=b=>{const d=derive(),s=seaNow(),had=id=>{const[k,n]=id.split('-');return ADV.isT(id)?b.tw.f>=ADV.TWR[k]:Math.max(0,...Object.entries(b.sz).filter(([q])=>q%ADV.S.length===n-ADV.BASE-1).map(x=>x[1]))>={cape:10,aura:20,hat:30}[k]*ADV.STEP};
  return ADV.ids.filter(id=>advGot(id)&&!had(id)).map(id=>`<div class="card ch" style="margin-bottom:16px;text-align:left">${kitPic(id)}<div><h3>${kitName(id)} is yours</h3><p class="dim">${ADV.isT(id)?`For reaching floor ${ADV.TWR[id.split('-')[0]]} of the Tower.`:'From this season.'}</p><button data-a="kit" data-v="${id}" style="margin-top:10px">Wear it</button></div></div>`).join('')+(s&&s.lv>lvS(b.sz[s.n])&&ADV.prize(s.lv).s?`<p class="dim" style="margin-bottom:14px">${s.s[0]} level ${s.lv}: +10 shards.</p>`:'')};
const prizeRow=(l,note)=>`<div class="idx ${l.length<4?'three':''}" style="margin-top:12px">${l.map(id=>{const g=ownsKit(id);return`<button class="ix tb t${tierOf(id)} ${g?'':'no'}" data-a="item" data-v="${id}">${kitPic(id)}<b>${kitName(id)}</b><span class="pct">${g?'Yours':note(id)+', '+nowOf(id)}</span></button>`}).join('')}</div>`;
function tower(){
  const f=derive().tw.f,a=Math.min(90,Math.floor(f/10)*10),n=derive().tw.n;
  open(bar('The Tower')+`<div class="twr">${ADV.tower(f,1)}<div><p class="big acc" style="font-size:44px">${f}</p><p>of ${ADV.FL} floors climbed</p></div></div>${f>=ADV.FL?'<p><b>You reached the top.</b> Nobody can take that away.</p>':`<p>Do what the lit floor asks for in one workout. You can climb up to 3 floors at a time.</p><p class="dim" style="margin-top:6px">Can't do one? ${n>1?'Its door opens after your next workout, whatever you do.':'Any door opens by itself after three workouts.'}</p>`}
  <div class="flrs">${[...Array(10)].map((_,i)=>ADV.floor(a+10-i)).map(F=>`<div class="${F.n<=f?'on':F.n===f+1?'at':''} ${F.king?'king':''}"><b>${F.n}</b><span>${F.king?`<b>${F.king}</b> `:''}${F.t[0].toUpperCase()+F.t.slice(1)}</span><span class="dim">${F.n<=f?'Cleared':F.king?'150 XP':'30 XP'}</span></div>`).join('')}</div>
  <section><h2>Tower gear</h2><p class="dim">Every tenth floor also gives 30 shards.</p>${prizeRow(Object.keys(ADV.TWR).map(k=>k+'-'+(ADV.BASE+7)),id=>'Floor '+ADV.TWR[id.split('-')[0]])}</section>`);
}
/* a look at the season to come. Its gear stays black until it is won, like everything else */
function nextSea(s){
  const k=(s.k+1)%ADV.S.length,x=ADV.S[k],id=['cape','aura','hat'].map(g=>g+'-'+(ADV.BASE+1+k)),w=Math.ceil((s.end-Date.now())/6048e5);
  return`<section style="--c:${x[1]}"><h2>Next season</h2><div class="nxs"><span class="nxb">${ADV.scene(k)}</span><div><h3>${x[0]}</h3><p>${x[5]}</p><p><b>Starts ${new Date(s.end).toLocaleDateString('en-US',{month:'long',day:'numeric'})}</b>, ${w===1?'in less than a week':`in ${w} weeks`}</p></div></div>${prizeRow(id,g=>'Level '+{cape:10,aura:20,hat:30}[g.split('-')[0]])}</section>`;
}
function seasn(){
  const s=seaNow(),nx=s.lv<ADV.LV?ADV.prize(s.lv+1):null,at=s.stars-s.lv*ADV.STEP,pt=p=>p.s?p.s+' shards':p.x?p.x+' XP':'Gear',id=k=>k+'-'+(ADV.BASE+1+s.k);
  open(bar(s.s[0])+`<div style="--c:${s.s[1]}"><div class="twr"><span class="sbd big_">${s.lv}</span><div><p>Season ${s.n+1}, level ${s.lv} of ${ADV.LV}</p>${nx?`<span class="bar" style="margin-block:8px"><i style="width:${at/ADV.STEP*100}%"></i></span><p class="dim">${ADV.STEP-at} stars to level ${s.lv+1}: ${nx.k?kitName(id(nx.k)).toLowerCase():pt(nx)}</p>`:'<p class="acc"><b>Every reward earned</b></p>'}</div></div>
  <p>A workout gives 10 stars and each set 1 more, up to 20 sets. It ends ${new Date(s.end-864e5).toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}.</p>${prizeRow(['cape','aura','hat'].map(id),x=>'Level '+{cape:10,aura:20,hat:30}[x.split('-')[0]])}
  ${nextSea(s)}<section><h2>All rewards</h2><div class="szl">${[...Array(ADV.LV)].map((_,i)=>{const p=ADV.prize(i+1);return`<span class="${i<s.lv?'on':''} ${p.k?'k':''}"><b>${i+1}</b>${pt(p)}</span>`}).join('')}</div><p class="dim" style="margin-top:10px">They arrive by themselves when you finish a workout. What you earn is yours for good, and every theme comes round again.</p></section></div>`);
}
/* the mystery workout: five exercises for the muscles you trained longest ago. The same all week, so it can't be rolled again */
const HARD_=/lever|planche|handstand|muscle-?up|flag|ring|one-arm|single-arm|pistol|dragon|l-sit|behind|snatch|clean|jerk|sissy|nordic|deficit|zercher|weighted|assisted/i;
function mystList(){
  const n=weekNo(Date.now()),h=hist(),kn=new Set(names()),last=g=>h.find(w=>w.ex.some(e=>info(e.n).g===g))?.start||0,gs=['Chest','Back','Legs','Shoulders','Arms','Core'].map((g,i)=>[g,last(g)+rnd(n*31+i)%72e5]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(x=>x[0]);
  const l=[];gs.forEach((g,q)=>{const all=EX.filter(e=>e.g===g&&!e.c&&(kn.has(e.n)||!HARD_.test(e.n)&&!e.s)&&!badFor(e.n).length).map((e,i)=>[e.n,rnd(n*911+i*37+q)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]),mine=all.filter(x=>kn.has(x)),new_=all.filter(x=>!kn.has(x));l.push(...[mine[0],new_[0],mine[1],new_[1]].filter(Boolean).slice(0,q<2?2:1))});
  return l;
}
function mystery(){
  const dn=myDone(),l=mystList();
  open(bar('Mystery workout')+`<div class="win"><div class="mys">${mystPic()}</div>${dn?'<p style="margin-block:12px">You did this week\'s. A new one arrives on Sunday.</p>':`<p style="margin-block:12px">${l.length} exercises for the muscles you trained longest ago. You see them once you start.</p><button class="go w" data-a="mygo" ${l.length?'':'disabled'}>Open it</button>`}<p class="dim" style="margin-top:12px">The bonus for doing every exercise is worth double, plus ${MY_SH} extra shards. Swap anything you don't have the equipment for.</p></div>`);
}
function mygo(){if(myDone()&&!act.w)return;if(act.w)return begin('',null,[]);begin('Mystery workout',null,mystList().map(n=>({n,r:info(n).s?30:10,note:'',sets:blank(3)})),true);act.w.my=1;saveAct();snd('chest')}
/* test day: your main lifts in the last week of a season */
function tdLifts(){const from=Date.now()-8*6048e5,c={};for(const w of hist())if(w.start>from)for(const e of w.ex)if(!info(e.n).s&&!info(e.n).c&&e.sets.some(s=>s.w))c[e.n]=(c[e.n]||0)+1;return Object.entries(c).filter(([n,k])=>k>1&&!badFor(n).length).sort((a,b)=>b[1]-a[1]||(info(b[0]).b?1:0)-(info(a[0]).b?1:0)).slice(0,3).map(x=>x[0])}
function testday(){
  const s=tdWeek();if(!s)return;const l=tdLifts(),dn=tdDone(s),st=sunT(SEA0+s.n*8),mxs=a=>a.length?Math.max(...a.map(x=>x.y)):0,rows=l.map(n=>{const P=project(n),r=P?.raw||[],a=mxs(r.filter(x=>x.t<st)),b=mxs(r.filter(x=>x.t>=st)),v=x=>x?half(x-P.bw)+' '+prefs.unit:'–';return`<div class="fd"><span><b>${esc(n)}</b><span class="dim" style="display:block">Before the season ${v(a)}, now ${v(b)}</span></span>${a&&b>a?`<b class="acc">+${fmt(Math.round((b-a)*2)/2)}</b>`:''}</div>`}).join('');
  open(bar('Test day')+`<p style="margin-block:10px">${dn?'Done. This is how your main lifts moved this season.':'Three sets of up to 5 on your main lifts. Add a little weight each set and stop as soon as your form slips.'}</p>${rows}<p class="dim" style="margin-top:8px">Best estimated one rep max.</p>${dn?'':`<button class="go w" data-a="tdgo" style="margin-block:14px 8px">Start test day</button><p class="dim">200 XP for doing it, and 50 more for each new best. Come in rested, warm up well, and use safeties or a spotter.${dlNow()?' You are on a deload, so wait until it ends if you can.':''}</p>`}`);
}
function tdgo(){const s=tdWeek();if(!s)return;if(act.w)return begin('',null,[]);begin('Test day',null,tdLifts().map(n=>({n,r:5,note:'Warm up first. Up to 5 clean reps.',sets:blank(3)})),true);act.w.td=1;saveAct()}
function classes(){
  const cs=derive().cs,me=rankOf(derive().rx);
  open(bar('Class')+`<p class="dim" style="margin-block:8px 14px">All three grow from every set you've ever logged, so you can switch whenever you like.</p>${ADV.C.map((c,i)=>{const n=cs[i],l=ADV.level(n),a=ADV.need(l),b=ADV.need(l+1),on=prefs.cls===i+1;return`<div class="card cl_ ${on?'on':''}" style="--c:${c.c}"><div>${fighter(me,{skin:0,cape:0,cls:i+1,cl:l})}</div><div><h3>${c.n} <span class="dim">level ${l}</span></h3><p>${c.how}</p><p class="dim"><b>${c.p}:</b> those sets hit ${ADV.power(l)}% harder.</p><span class="bar" style="margin-block:8px"><i style="width:${l<ADV.TOP?(n-a)/(b-a)*100:100}%"></i></span><p class="dim">${l<ADV.TOP?`${fmt(b-n)} sets to level ${l+1}.`:'Top level.'}${l<5?' New headpiece at level 5.':l<10?' New back piece at level 10.':''}</p>${on?'<b class="acc">Your class</b>':`<button class="go" data-a="cls" data-v="${i+1}">Choose</button>`}</div></div>`}).join('')}`);
}

/* backup and import: everything read from outside is checked before it is kept */
const cleanX=x=>{if(!x||typeof x!=='object')return null;const o={};for(const k of'qbfpwa')if(num(x[k])>0)o[k]=Math.min(500,num(x[k]));return Object.keys(o).length?o:null};
const cleanW=w=>{const start=+w.start,ex=(Array.isArray(w.ex)?w.ex:[]).map(e=>({n:String(e.n).slice(0,80),ss:!!e.ss,sets:(Array.isArray(e.sets)?e.sets:[]).map(s=>({w:num(s.w),r:Math.round(num(s.r)||0),t:+s.t||null,e:[1,2,3].includes(s.e)?s.e:null,d:num(s.d)||null,...(num(s.sx)>0?{sx:Math.min(86400,Math.round(num(s.sx)))}:{}),h:s.h==='l'||s.h==='r'?s.h:null,c:[1,2,3,4,5].includes(s.c)?s.c:null,z:s.z?1:null,...(num(s.m)>0?{m:Math.min(300,Math.round(num(s.m)))}:{}),dr:(l=>l.length?l:null)((Array.isArray(s.dr)?s.dr:[]).slice(0,6).map(x=>({w:num(x.w),r:Math.round(num(x.r)||0),c:[1,2,3,4,5].includes(x.c)?x.c:null})).filter(x=>x.r))})).filter(s=>s.r)})).filter(e=>e.sets.length);
  return start&&ex.length&&w.id?{id:String(w.id),name:String(w.name||'Workout').slice(0,80),rid:w.rid?String(w.rid):null,start,end:Math.max(start+60000,+w.end||0),unit:w.unit==='kg'?'kg':'lb',wpn:LOOT[w.wpn-1]?w.wpn:null,fx:cleanX(w.fx),dl:!!w.dl,g:[2,3,4,5,6,7,8,9,10,11].includes(w.g)?w.g:null,...(w.my?{my:1}:{}),...(w.td?{td:1}:{}),gh:w.gh?1:null,...([1,2].includes(w.dn)?{dn:w.dn}:{}),ex}:null};
const cleanR=r=>!r.id?null:r.deleted?{id:String(r.id),deleted:true}:{id:String(r.id),name:String(r.name||'Routine').slice(0,80),...([0,1,2,3,4,5,6].includes(r.d)?{d:r.d}:{}),...(r.off?{off:1}:{}),ex:(Array.isArray(r.ex)?r.ex:[]).map(e=>({n:String(e.n).slice(0,80),s:Math.min(20,Math.max(1,Math.round(num(e.s)||3))),r:Math.round(num(e.r)||0),ss:!!e.ss,note:String(e.note||'').slice(0,200)}))};
const cleanF=l=>(Array.isArray(l)?l:[]).map(i=>({n:String(i.n).slice(0,80),g:num(i.g),k:num(i.k)||0,p:num(i.p)||0,c:num(i.c)||0,f:num(i.f)||0}));
const isDay=k=>/^\d{4}-\d\d-\d\d$/.test(k);
const cleanVs=v=>v&&DKIND[v.k]&&num(v.t)&&[1,0,-1].includes(v.w)?{n:String(v.n||'').slice(0,18),k:v.k,d:Math.min(30,Math.max(1,Math.round(num(v.d)||1))),t:num(v.t),w:v.w,m:Math.round(num(v.m)||0),y:Math.round(num(v.y)||0)}:null;
const cleanDs=s=>{if(!s||!isDay(s.d)||!(num(s.n)>0))return null;const i=(v,m)=>Math.min(m,Math.round(num(v)||0)),n=i(s.n,2e4);return{n,b:Math.max(n,i(s.b,2e4)),t:Math.max(n,i(s.t,2e4)),d:s.d,z:i(s.z,2),u:isDay(s.u)?s.u:null,s:i(s.s,1e5)}};
/* loading a backup: keep the longer streak still running, and never fewer shards */
const cleanDh=h=>cleanMap(h,(k,v)=>/^\d{4}-(0[1-9]|1[0-2])$/.test(k)&&Array.isArray(v)&&[0,1].map(i=>Number.isInteger(v[i])?v[i]&0x7fffffff:0)),joinDh=(a,b)=>{if(!a||!b)return a||b||null;const h={...a};for(const[k,v]of Object.entries(b)){const o=(h[k]?.[0]||0)|v[0];h[k]=[o,((h[k]?.[1]||0)|v[1])&~o]}return h};
const joinDs=(a,b)=>{if(!a||!b)return a||b||null;const g=x=>dsMiss(x.d,today())<=(x.z||0),k=g(b)&&(!g(a)||b.n>a.n)?b:a;return{...k,b:Math.max(a.b,b.b),t:Math.max(a.t,b.t),s:Math.max(a.s||0,b.s||0)}};
const cleanMap=(o,f)=>{const l=Object.entries(o&&typeof o==='object'?o:{}).map(([k,v])=>[k,f(k,v)]).filter(x=>x[1]).slice(0,10);return l.length?Object.fromEntries(l):null};
const cleanRv=o=>{const l=Object.entries(o&&typeof o==='object'?o:{}).filter(([k,v])=>/^\d{1,6}$/.test(k)&&v&&num(v.m)>0&&num(v.h)>=0&&num(v.t)).slice(-300).map(([k,v])=>[k,{m:Math.round(num(v.m)),h:Math.round(num(v.h)),t:num(v.t)}]);return l.length?Object.fromEntries(l):null};
const cleanFix=o=>cleanMap(o,(k,v)=>k.length<81&&FIX[v?.k]&&num(v.t)>0&&num(v.r)>0&&{k:v.k,t:num(v.t),w:num(v.w)||null,r:Math.round(num(v.r)),s:Math.min(12,Math.max(1,num(v.s)||3)),v:num(v.v)||0,u:v.u==='lb'?'lb':'kg'});
const cleanCap=l=>{const o=(Array.isArray(l)?l:[]).filter(c=>c&&typeof c==='object'&&typeof c.m==='string'&&c.m&&num(c.t)>0&&num(c.v)>0&&(['work','day'].includes(c.k)||c.k==='lift'&&typeof c.n==='string'||c.k==='lv'&&RANKS[c.v])).slice(-200).map(c=>({i:String(c.i).replace(/[^\w]/g,'').slice(0,24)||uid(),m:c.m.slice(0,600),t:num(c.t),k:c.k,...(c.k==='lift'?{n:c.n.slice(0,80),u:c.u==='r'?'r':'w'}:{}),v:num(c.v),...(num(c.o)>0?{o:num(c.o)}:{})}));return o.length?o:null};
const cleanFw=f=>f&&REALM.SHAPE[f.s]&&REALM.COL[f.c]&&num(f.t)>0?{s:+f.s,c:+f.c,n:String(f.n||REALM.SHAPE[f.s]).slice(0,20),t:num(f.t),on:f.on?1:null}:null,int_=(v,m)=>num(v)>0?Math.min(m,Math.round(num(v))):null;
const cleanSt=v=>{const n=Math.round(num(v?.n)||0);return n>0?{n:Math.min(ST_MAX,n),k:num(v.k)==null?null:Math.min(9999,Math.round(num(v.k))),g:num(v.g)>=1000?Math.min(ST_MAX,Math.round(num(v.g))):ST_GOAL}:null};
const cleanCrab=c=>{if(!c||typeof c!=='object')return null;const n=(v,m)=>Math.max(0,Math.min(m,num(v)||0)),O=['guard','surf','gramps'],M={str:6,hp:6,spd:4,luck:5,roll:4,life:1},own={guard:1};for(const k of O)if(c.own?.[k])own[k]=1;const perk={};for(const k in M)if(n(c.perk?.[k],M[k]))perk[k]=Math.floor(n(c.perk[k],M[k]));const mh=Math.floor(n(c.maxHeat,5));return{coins:Math.floor(n(c.coins,1e7)),best:n(c.best,1e5),kills:Math.floor(n(c.kills,1e8)),wins:Math.floor(n(c.wins,1e6)),heat:Math.min(mh,Math.floor(n(c.heat,5))),maxHeat:mh,char:own[c.char]?c.char:'guard',own,perk}};
const cleanGm=g=>{if(!g||typeof g!=='object')return null;const o={};for(const k of['stack','dash','load'])if(int_(g[k],1e6))o[k]=int_(g[k],1e6);const c=cleanCrab(g.crab);if(c)o.crab=c;return Object.keys(o).length?o:null};
const cleanP=p=>Object.fromEntries(Object.entries({ofs:p.ofs&&Array.isArray(p.ofs.l)?{l:p.ofs.l.filter(n=>n>ADV.BASE&&ART.SKIN[n-1])}:null,ork:int_(p.ork,10),xt:cleanXt(p.xt),stg:num(p.stg)>=1000&&num(p.stg)<=50000?Math.round(num(p.stg)):null,stk:p.stk?1:null,gm:cleanGm(p.gm),skd:cleanMap(p.skd,(k,v)=>{const P=PATHS.find(x=>x.id===k);return P&&int_(v,P.s.length-1)}),cap:cleanCap(p.cap),aw:cleanAw(p.aw),bd:/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(p.bd)?p.bd:null,pv:p.pv&&KITS.pet[p.pv.n-1]&&num(p.pv.t)>0?{n:+p.pv.n,t:num(p.pv.t),w:int_(p.pv.w,1e6)||0}:null,tr:p.tr&&typeof p.tr==='object'?{c:int_(p.tr.c,1e5)||0,s:(int_(p.tr.s,4095)||0),h:int_(p.tr.h,1e6)||0}:null,hm:p.hm&&WILD.HARD[p.hm.k]&&num(p.hm.t)>0?{k:+p.hm.k,t:num(p.hm.t)}:null,hw:int_(p.hw,7),hl:int_(p.hl,3),fw:cleanFw(p.fw),mt:int_(p.mt,9999),kd:int_(p.kd,REALM.BU.length),tmo:int_(p.tmo,9999),tro:p.tro?1:null,ar:p.ar&&typeof p.ar==='object'?{w:int_(p.ar.w,1e5)||0,l:int_(p.ar.l,1e5)||0,u:int_(p.ar.u,1e6)||0}:null,cls:ADV.C[p.cls-1]?p.cls:null,rv:cleanRv(p.rv),rn:p.rn?1:null,nod:p.nod?1:null,lite:p.lite?1:null,fix:cleanFix(p.fix),pow:(l=>l.length?l:null)([...new Set(Array.isArray(p.pow)?p.pow:[])].filter(x=>DUN.POW[x-1]).slice(0,3)),still:p.still?1:null,mute:p.mute?1:null,wo:p.wo?1:null,hurt:cleanMap(p.hurt,(k,v)=>HURT[k]&&[1,2].includes(v?.l)&&isDay(v.d)&&{l:v.l,d:v.d}),sk:cleanMap(p.sk,(k,v)=>PATHS.some(q=>q.id===k)&&Array.isArray(v)&&(l=>l.length&&l)([...new Set(v)].filter(x=>[0,1,2,3,4,5,6].includes(x)).slice(0,4).sort())),nob:p.nob?1:null,ds:cleanDs(p.ds),dh:cleanDh(p.dh),arm:ARM[p.arm-1]?p.arm:null,pres:(l=>l.length?l:null)((Array.isArray(p.pres)?p.pres:[]).filter(x=>x&&num(x.x)>=75e3&&num(x.t)).slice(0,50).map(x=>({x:Math.round(num(x.x)),t:num(x.t)}))),nick:String(p.nick||'').slice(0,18)||null,vault:num(p.vault)>0?num(p.vault):null,glow:p.glow&&p.vault?1:null,keep:num(p.keep)>0?Math.round(num(p.keep)):null,egg:num(p.egg),...Object.fromEntries(Object.keys(KITS).map(k=>[k,KITS[k][p[k]-1]||(k==='pet'&&p[k]===9)?p[k]:null])),kinds:p.kinds&&typeof p.kinds==='object'?Object.fromEntries(Object.entries(p.kinds).filter(k=>['s','c','l','lr','ls','lc'].includes(k[1])).map(k=>[k[0].slice(0,80),k[1]])):null,sex:p.sex==='m'||p.sex==='f'?p.sex:null,age:num(p.age),ht:num(p.ht),dls:Array.isArray(p.dls)?p.dls.filter(d=>d&&isDay(d.s)&&isDay(d.e)).slice(-60).map(d=>({s:d.s,e:d.e})):null,wpn:LOOT[p.wpn-1]?p.wpn:null,theme:LOOT[p.theme-1]?p.theme:null,title:skOf(p.title)||ttId(p.title)?p.title:null,tt:(o=>Object.keys(o).length?o:null)(Object.fromEntries(TITLES.filter(q=>num(p.tt?.[q.id])>0).map(q=>[q.id,num(p.tt[q.id])]))),water:num(p.water)>=1000&&num(p.water)<=5000?num(p.water):null,act:ACTIVITY.some(a=>a[0]===p.act)?p.act:null,goal:GOALS[p.goal]?p.goal:null,past:cleanPast(p.past)}).filter(e=>e[1]));
/* a backup file or a safe copy: adds to what is here, returns how many workouts it held */
function loadData(d){
  if(d?.app!=='gym-log')throw new SyntaxError('not a backup');const w=d.workouts.map(cleanW).filter(Boolean);w.forEach(w=>save('w/'+w.id,w));d.routines.map(cleanR).filter(Boolean).forEach(r=>save('r/'+r.id,r));for(const[k,v]of Object.entries(d.food||{}))if(isDay(k)){const it=cleanF(v.items);if(it.length)save('f/'+k,{items:it})}for(const[k,v]of Object.entries(d.weights||{}))if(isDay(k)&&num(v.kg))save('b/'+k,{kg:num(v.kg)});for(const[k,v]of Object.entries(d.meals||{})){const it=cleanF(v.items);if(it.length)save('l/'+k,{n:String(v.n).slice(0,80),items:it})}for(const[k,v]of Object.entries(d.goals||{}))if(num(v.kg)&&num(v.made))save('g/'+k.replace(/[^a-z0-9]/gi,''),{n:String(v.n).slice(0,80),kg:num(v.kg),from:num(v.from)||0,made:num(v.made),by:isDay(v.by)?v.by:null});for(const[k,v]of Object.entries(d.water||{}))if(isDay(k)&&num(v.ml))save('h/'+k,{ml:Math.min(10000,num(v.ml)),g:num(v.g)||null,w:LOOT[v.w-1]?v.w:null,x:num(v.x)>0?Math.min(500,num(v.x)):null});if(d.prefs?.vault)unlockV();if(!act.w)save('prefs',{...(prefs.keep?{keep:prefs.keep}:{}),...(prefs.vault?{vault:prefs.vault}:{}),...cleanP(d.prefs||{}),ork:Math.max(prefs.ork||1,int_(d.prefs?.ork,10)||1),pres:(c=>(c?.length||0)>=(prefs.pres?.length||0)?c||null:prefs.pres)(cleanP(d.prefs||{}).pres),ds:joinDs(prefs.ds,cleanDs(d.prefs?.ds)),dh:joinDh(prefs.dh,cleanDh(d.prefs?.dh)||(s=>s&&dhFill(s))(cleanDs(d.prefs?.ds))),rv:(r=>Object.keys(r).length?r:null)({...cleanRv(d.prefs?.rv),...prefs.rv}),unit:d.prefs?.unit==='kg'?'kg':'lb',rest:Math.min(300,Math.max(30,Math.round(+d.prefs?.rest)||90)),bw:num(d.prefs?.bw)||prefs.bw});for(const[k,v]of Object.entries(d.measures||{}))if(isDay(k)&&v){const o=Object.fromEntries(MEAS.map(m=>[m[0],num(v[m[0]])]).filter(x=>x[1]>=15&&x[1]<=250));if(Object.keys(o).length)save('z/'+k,o)}for(const[k,v]of Object.entries(d.chests||{}))if(/^\d+$/.test(k)&&v&&(isRw(v.i)||v.i==='xp')&&num(v.t))save('k/'+k,{i:v.i,t:num(v.t),...(REWARDS.includes(v.p)?{p:v.p,...(v.y?{y:1}:{})}:{}),...(num(v.s)>0?{s:Math.min(60,Math.round(num(v.s)))}:{})});for(const[k,v]of Object.entries(d.fused||{}))if(FUS.includes(+k)&&v&&num(v.t)&&ART.PET[v.a-1]&&ART.PET[v.b-1])save('n/'+k,{a:+v.a,b:+v.b,t:num(v.t),c:FUSE_SH,...(v.y?{y:1}:{})});for(const[k,v]of Object.entries(d.levels||{}))if(/^(aura|skin|cape|frame|relic|hat|wpn|pet)-\d+$/.test(k)&&v){const s=canStar(k)&&Array.isArray(v.s)?[0,1,2].map(i=>Math.max(UP[k]?.s?.[i]||0,int_(v.s[i],9999)||0)):UP[k]?.s,l=k.startsWith('pet')?0:Math.min(5,Math.max(0,Math.round(num(v.l)||0)))||UP[k]?.l||0;if(l||s)save('u/'+k,{l,...(s?{s}:{})})}for(const[k,v]of Object.entries(d.bought||{}))if(/^\d+-\d$/.test(k)&&v&&isRw(v.i)&&num(v.t))save('e/'+k,{i:v.i,c:Math.max(0,num(v.c)||0),t:num(v.t),...(v.y?{y:1}:{})});for(const[k,v]of Object.entries(d.duels||{})){const x=cleanVs(v);if(x&&/^[A-Za-z0-9]{8,40}$/.test(k))save('v/'+k,x)}(Array.isArray(d.tasks)?d.tasks:[]).map(cleanTk).filter(Boolean).forEach(o=>save('o/'+o.id,o));for(const[k,v]of Object.entries(d.taskDays||{})){const x=isDay(k)&&cleanTd(v);if(x)save('i/'+k,x)}for(const[k,v]of Object.entries(d.steps||{})){const x=isDay(k)&&cleanSt(v);if(x)save('s/'+k,x)}fixNames();moveStart();if(Array.isArray(d.claimed))claimed(d.claimed.filter(k=>/^[dqheS]\d[\d-]*$/.test(k)));else claimOld();if(!d.prefs?.rn)save('prefs',{...prefs,rn:null});fixRuns();if(!d.prefs?.ork)keepRank(1);if(!d.prefs?.ofs)newGear(1);return w.length;
}
function csvRows(t){const rows=[];let row=[],c='',q=false;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=x}else if(x==='"')q=true;else if(x===','){row.push(c);c=''}else if(x==='\n'){row.push(c.trim());rows.push(row);row=[];c=''}else c+=x}if(c||row.length){row.push(c.trim());rows.push(row)}return rows}
function importCsv(t){const m={};for(const[d,name,n,,w,u,r,h,km,dr,sx]of csvRows(t)){if(!/^\d{4}-\d\d-\d\d$/.test(d)||!n)continue;const[y,mo,da]=d.split('-').map(Number),id='csv-'+d+'-'+encodeURIComponent(name),start=new Date(y,mo-1,da,12).getTime();
  const o=m[id]??={id,name,start,end:start+60000,unit:u,ex:[]};let e=o.ex.find(e=>e.n===n);if(!e)o.ex.push(e={n,sets:[]});e.sets.push({w,r,h,d:km,sx,dr:dr?dr.split(';').map(x=>({w:num(x.split('x')[0])||null,r:x.split('x')[1]})):null})}
  return Object.values(m).map(cleanW).filter(Boolean)}

function wear(k,n){
  if(k==='wpn')setOn({wpn:prefs.wpn===n?null:n});else save('prefs',{...prefs,[k]:prefs[k]===n?null:n});render();
  dlg.querySelectorAll('[data-loot]').forEach(e=>e.outerHTML=lootRow(+e.dataset.loot));
}
function drink(d,v){
  const before=derive(),was=!!before.items['h'+d],o=H[d],n=Math.max(0,Math.min(10000,(o?.ml||0)+v));
  const kept=was&&n>=(o.g||0);save('h/'+d,n?{ml:n,g:kept?o.g||waterGoal(d):waterGoal(d),w:kept?o.w||null:null,x:kept?o.x||null:fxNow()?.w||null}:null);render();
  const now=derive();if(!was&&now.items['h'+d]){if(rankOf(now.rx)>rankOf(before.rx)||Object.keys(now.items).length-Object.keys(before.items).length>1)reward(before,'Skill unlocked');else toast(`Water quest complete. Claim your ${now.items['h'+d].xp} XP.`)}
}
const setBw=k=>{save('prefs',{...prefs,bw:k});save('b/'+ymd(Date.now()),{kg:k})};
const A={
  savep(_,i_,j_,b){const $=i=>(b.closest('dialog')||main).querySelector('#'+i),a=num($('p-age').value),h=num($('p-ht').value),w=num($('p-bw').value),x=$('p-sex').value,k=w&&kg(w,prefs.unit);
    if(!x||!(a>=13&&a<=100)||!(h>=120&&h<=230)||!(k>=30&&k<=250))return toast(!x?'Choose male or female, the formulas need it':!(a>=13&&a<=100)?'Enter an age from 13 to 100':!(h>=120&&h<=230)?'Enter your height in cm, such as 175':'Check your weight');
    const same=prefs.bw&&Math.abs(k-prefs.bw)<.06;save('prefs',{...prefs,sex:x,age:Math.round(a),ht:h,act:+$('p-act').value});if(!same)setBw(Math.round(k*10)/10);if(dlg.open)dlg.close();render();toast('Saved')},
  pastform:pastForm,past(){const x=pastIn();if(typeof x==='string')return toast(x);const o=prefs.past||null;save('prefs',{...prefs,past:x});dlg.close();render();toast('Your stats are up to date',()=>{save('prefs',{...prefs,past:o});render()})},
  nopast(){const o=prefs.past;save('prefs',{...prefs,past:null});dlg.close();render();toast('Past training removed',()=>{save('prefs',{...prefs,past:o});render()})},
  lv(v){lv=v;render()},sv(v){sv=v;cw=null;tab='stats';ls.set('tab',tab);render()},gv(v){gv=v;calM=0;render()},cal(v){calM+=+v;render()},calday:calDay,cw(v){cw=coachWeek()+ +v;render()},coachgo(v){ls.set('coach',+v);cw=+v;sv='coach';A.tab('stats')},addto:addTo,addto2:addTo2,zsave:zSave,addshot(){$('shot').click()},shot,shotsave:shotSave,shotdel:shotDel,
  awopen(){awD=null;awPage()},awedit(v){awD=v;awPage()},awsave,awdel,tkday,tkmove,tkmon,tkpick,tkgo,tkrep,tktick,tkadd,tkbring,tkedit,tksave,tkskip,tkdel,finds,things,trip,trippick,tripgo,triphome,sets,setwear,hard,hmgo,hmend,hmwin,hmwear,mastery,caps,capnew,capk,capseal,capdel,capopen,grudge,fwork,fws,fwc,fwgo,kbuild,town,chestq,visit,quote,qshare,
  tower,seasn,mystery,mygo,testday,tdgo,classes,cls(v){save('prefs',{...prefs,cls:+v});dlg.close();render();snd('special');toast(`You are a ${ADV.C[v-1].n}`)},powers,play,powset,safeon,safecode,safeshare,safenow,safeget,safepull,safeoff,safeoffgo,streak,fon,foff,foffgo,fadd,fcode,fshare,fyes,fno,friend,fdrop,duel,dk,dd,dsend,dyes,dno,dstop,fsync(){sync(0,true)},fgo(){dlg.close();qv='friends';A.tab('quests');sync(30)},prestige,presgo,arm(v){save('prefs',{...prefs,arm:prefs.arm===+v?null:+v});render();wardrobe()},
  hello(v){save('prefs',{...prefs,unit:v});dlg.close();render()},
  titles,ttl,games,game,shop,box,boxgo:boxGo,stack,merge,mergego:mergeGo,build:building,replay,pcard,nick(){save('prefs',{...prefs,nick:$('nick').value.trim().slice(0,18)||null});pcard()},golo(v){dlg.close();qv='loot';lo=v;render();scrollTo(0,0)},
  eq,eqbest,eqnone,slot(v){slot=v;render()},chest,chestgo:chestGo,kit,pet:petCard,timer,tgo,tstop,
  claim,qv(v){if(v==='mast')v=mastV;qv=v;if(HERO.includes(v))heroV=v;if(MAST.includes(v))heroV=mastV=v;render();if(v==='friends')sync(30);if(v==='map')document.getElementById('me')?.scrollIntoView({block:'center'})},jump:hop,land,door,knock,unseal,prism(){save('prefs',{...prefs,glow:prefs.glow?null:1});render();open(bar('Behind the door')+vault.page())},pets(){dlg.close();qv='loot';lo='pets';A.tab('quests')},lo(v){lo=v;render()},item,bossgo(){open(bar('Boss fight')+bossCard())},tree(v){tree=+v;render()},skill,
  wear(v){save('prefs',{...prefs,title:prefs.title===v?null:v});dlg.close();render();toast(prefs.title?'Title on. It shows under your rank.':'Title removed')},
  ranks(){qv=heroV=mastV='ranks';tab='quests';ls.set('tab',tab);render();scrollTo(0,0)},plan,week:setWeek,deload,swap,swapto:swapTo,swapany(){picker(swapTo)},
  dlsnooze(){ls.set('dlsnooze',Date.now()+7*864e5);render()},
  dlstart(v){const o=prefs.dls||null;setDls([...dls(),{s:v,e:shift(v,7)}]);dlg.close();render();toast(v===today()?'Deload week started':'Deload week planned',()=>{save('prefs',{...prefs,dls:o});render()})},
  dlend(){const o=prefs.dls,d=dlNow()||dlNext();setDls(dls().flatMap(x=>x!==d?[x]:d.s>=today()?[]:[{s:d.s,e:today()}]));dlg.close();render();toast(d.s>today()?'Deload cancelled':'Deload ended',()=>{save('prefs',{...prefs,dls:o});render()})},
  muscle,fighter:wardrobe,recap,share:shareRecap,
  wield(v){wear('wpn',+v)},theme(v){wear('theme',+v)},
  later(){ls.set('later',Date.now()+7*864e5);render()},
  gset(){const n=shown,w=num($('g-w').value)??num($('g-w').placeholder),k=w&&kg(w,prefs.unit),h=Math.max(0,...hist().flatMap(x=>x.ex.filter(e=>e.n===n).flatMap(e=>e.sets.map(s=>kg(s.w,x.unit))))),by=$('g-by').value;
    if(!k||k>700)return toast('Enter a weight');if(k<h*1.05-.01)return toast(`Pick at least ${half(Math.ceil(out(h*1.05)*2)/2)} ${prefs.unit}, 5% above your heaviest set`);
    const P=project(n);save('g/'+uid(),{n,kg:Math.round(k*100)/100,from:Math.min(k*.99,kg(P.cur-P.bw,prefs.unit)),made:Date.now(),by:isDay(by)?by:null});render();show(n);toast('Goal set')},
  gdel(v){const o=G[v];save('g/'+v,null);render();show(o.n);toast('Goal removed')},
  warm(_,i){const e=act.w.ex[i],w=e.sets.find(s=>s.w)?.w??(aim(e,act.w.id,act.w.dl)?.sets||[])[0]?.w;if(!w)return toast('Enter your working weight first');warm(e.n,w)},
  copyday(){save('f/'+fday,{items:F[shift(fday,-1)].items});render();toast('Copied')},
  mkmeal(){open(bar('Save as a meal')+`<input id="mname" class="w" style="margin-block:12px" placeholder="Name, such as Breakfast" aria-label="Meal name">${F[fday].items.map((x,i)=>`<label class="row" style="min-height:44px"><input type="checkbox" class="mi" value="${i}" checked> ${esc(x.n)} <span class="dim">${Math.round(x.k)} kcal</span></label>`).join('')}<button class="go w" data-a="savemeal" style="margin-top:12px">Save meal</button>`)},
  savemeal(){const n=$('mname').value.trim().slice(0,80),it=[...dlg.querySelectorAll('.mi:checked')].map(c=>F[fday].items[c.value]);if(!n){$('mname').focus();return toast('Give the meal a name')}if(!it.length)return toast('Tick at least one food');save('l/'+uid(),{n,items:it});dlg.close();toast('Meal saved. Find it under Add food.')},
  eatmeal(v){const m=ML[v];save('f/'+fday,{items:[...(F[fday]?.items||[]),...m.items]});dlg.close();render();toast(m.n+' added')},
  delmeal(v){const o=ML[v];save('l/'+v,null);addFood();toast('Meal deleted',()=>{save('l/'+v,o);if(dlg.open)addFood()})},
  goal(v){save('prefs',{...prefs,goal:v});render()},
  fday(v){fday=shift(fday,+v);render()},
  addf:addFood,again_f(_,i){eat({...recent[i]})},
  pf(_,i){pickF=FOODS[i];open(bar('How much?')+`<p style="margin-block:14px 10px"><b>${pickF.n}</b></p><label class="row">Grams <input id="grams" inputmode="decimal" style="width:110px" value="100"></label><p id="gsum" style="margin-block:12px"></p><button class="go w" data-a="eatg">Add</button>`);$('grams').dispatchEvent(new Event('input',{bubbles:true}));$('grams').select()},
  eatg(){const g=num($('grams').value);if(!g||g>5000)return toast('Enter the grams');eat(mk(pickF,g))},
  cust(){const v=i=>num($('c-'+i).value),p=v('p')||0,c=v('c')||0,f=v('f')||0,k=v('k')??p*4+c*4+f*9;if(!k||k>10000)return toast('Enter the calories or macros');eat({n:($('c-n').value.trim()||'Food').slice(0,80),g:null,k,p,c,f})},
  delf(_,i){const d=fday,o=clone(F[d]),n=clone(o);n.items.splice(i,1);save('f/'+d,n.items.length?n:null);render();toast('Removed',()=>{save('f/'+d,o);render()})},
  water(v){drink(fday,+v)},drink(v){drink(ymd(Date.now()),+v)},sungo:sunGo,suned(){sunEd=!sunEd;render();scrollTo(0,0)},sunon(){const n=Date.now();sunSet({...sun,at:n,due:n+sunMin(sun.uv,sun.tc,sun.wet)*6e4,r:0,sw:0});render();toast(`Reapply at ${sunAt(sun.due)}`)},sunwash(){sunSet({...sun,due:Date.now(),sw:1,r:1});render()},sunoff(){const o=sun;sunSet(null);render();toast('Tan mode is off',()=>{sunSet(o);render()})},qinfo:qInfo,stadd:stepAsk,stsave(v,i){stepSave(v,i)},stgoal(){const n=Math.round(num($('stgoal').value.replace(/[\s,]/g,''))||0);if(!(n>=1000&&n<=50000))return toast('Enter 1,000 to 50,000 steps');save('prefs',{...prefs,stg:n});const o=ST[today()];if(o&&!derive().items['S'+today()])save('s/'+today(),{...o,g:n});render();toast('Steps goal saved')},
  wset(){const n=num($('wgoal').value);if(!(n>=1&&n<=5))return toast('Enter 1 to 5 litres');save('prefs',{...prefs,water:Math.round(n*1000)});render();toast('Water target saved')},
  wreset(){save('prefs',{...prefs,water:null});render()},
  logbw(){const w=num($('bwlog').value),k=w&&kg(w,prefs.unit);if(!(k>=30&&k<=250))return toast('Enter your weight');setBw(Math.round(k*10)/10);render();toast('Weight logged. Your targets are updated.')},
  nav(v){tv='';if(v==='hero'||v==='mast'){qv=heroV=v==='hero'?heroV:mastV;tab='quests'}else{if(v==='quests'){qv='quests';tday=null;trep=''}tab=v}ls.set('tab',tab);render();scrollTo(0,0);if(v==='hero'&&qv==='map')document.getElementById('me')?.scrollIntoView({block:'center'})},
  pg(v){if(dlg.open)dlg.close();PAGES[v][2]();ls.set('tab',tab);render();scrollTo(0,0);if(v==='friends')sync(30)},back(){A.nav(navOf())},
  stm(v){stM+=+v;streak(1)},
  hurt,hset,hfix,card,unswap,putback,skgoal,skday,skskip,skgo,year,skills(){lv='path';A.tab('lifts')},
  plans,planv,planadd,rview,raway,woff(){weekendsOff(!prefs.wo)},raidgo(){open(bar('Raid boss')+raidCard())},holgo(){open(bar('Holiday boss')+holCard())},xphow(){open(bar('How you earn XP')+XPHOW())},opts(_,i){optI=optI===+i?-1:+i;render()},
  tab(v){tab=v;tv='';ls.set('tab',v);render();scrollTo(0,0)},qgo(){tab=qv='quests';tday=null;ls.set('tab',tab);render();scrollTo(0,0)},settings,
  period(v){period=v==='all'?v:+v;render()},show,picked(v){if(!looking&&LB[v]&&!BY[v]&&!names().includes(v)&&!prefs.kinds?.[v])save('prefs',{...prefs,kinds:{...prefs.kinds,[v]:'l'}});onPick(v)},pgrp(v){pg=v;pm=40;list()},pmore(){pm+=60;list()},browse(){picker(show,true)},newx(v,i,j_,b){v=v.slice(0,80);setKind(v,b.dataset.k);onPick(v)},kind(v){setKind(shown,v);render();show(shown);toast('Saved. Your logged sets use it too.')},finish,close(){if(draft&&dsub)return rback();shrink();dlg.close()},undo(){$('toast').hidden=true;undoFn?.()},
  start(v){const r=routines().find(r=>r.id===v);begin(r?r.name:'Workout',r?.id||null,r?readyEx(r):[])},short,shortgo,lite,fixit,fixgo,fixend,fixx,
  again(v){const w=W[v];begin(w.name,w.rid,w.ex.map(e=>({n:e.n,r:null,ss:!!e.ss,sets:blank(e.sets.length)})))},
  edit(v){if(act.w)return toast('Finish your current workout first');const w=clone(W[v]);w.ex.forEach(e=>e.sets.forEach(s=>{Object.assign(s,convS(s,w.unit));s.done=true}));w.unit=prefs.unit;w.edit=true;act.w=w;tab='train';saveAct();render();scrollTo(0,0)},
  delw(v){const o=W[v];save('w/'+v,null);render();toast('Workout deleted',()=>{save('w/'+v,o);render()})},
  more(){more+=30;render()},
  cgo,tick(_,i,j,b){
    const e=act.w.ex[i],s=e.sets[j],row=b.closest('.set'),[iw,ir,iq]=row.querySelectorAll('input');
    main.querySelector('.eff')?.remove();rate='';const f0=act.w.edit?null:fightNow();
    if(s.done){s.done=false;s.e=null;s.c=null;if(!act.w.edit){s.z=null;dunBack(s)}}else{
      const c=info(e.n).c;if(c)s.d=dIn(num(iw.value)??(ir.value?null:num(iw.placeholder)));else s.w=num(iw.value)??num(iw.placeholder);if(c){const v=ir.value||iq.value?'value':'placeholder';setDur(s,num(ir[v]),num(iq[v]))}else s.r=Math.round(num(ir.value)??num(ir.placeholder)??0);
      if(!s.r){s.r=null;ir.focus();return toast(c?'Enter the time first':info(e.n).s?'Enter the seconds first':'Enter the reps first')}
      iw.value=(c?dOut(s.d):s.w)??'';ir.value=c?mmOf(s):s.r;if(c)iq.value=ssOf(s)??'';s.dr?.forEach((x,k)=>{const q=f=>main.querySelector(`[data-f=${f}][data-i="${i}"][data-j="${j}"][data-k="${k}"]`),a=q('dw'),b=q('dr');x.w=num(a.value)??num(a.placeholder);x.r=Math.round(num(b.value)??num(b.placeholder)??0)||null;a.value=x.w??'';b.value=x.r??''});s.done=true;s.t=Date.now();if(!act.w.edit)s.z=doneN()%4===0&&!!fxNow()?.a?1:null;const sn=c||act.w.edit?-1:ssNext(i);if(!act.w.edit){combo(s,c,sn>=0);dunSet(e,s,j)}
      const nx=e.sets[j+1],ni=main.querySelector(`[data-f=w][data-i="${i}"][data-j="${j+1}"]`);if(nx&&!nx.done&&nx.w==null&&s.w!=null&&!prev(e.n,act.w.id)[j+1]&&ni)ni.placeholder=s.w;
      if(!act.w.edit){const p=document.createElement('span');p.className='pop';p.hidden=!!prefs.lite;p.textContent=`+${dbl((act.w.dl?20:10)*(setN(e.n,s)+flat([s]).length-1)+2*(s.c||0),act.w.start)} XP`;b.append(p);setTimeout(()=>p.remove(),900);
        audio();if(sn>=0){toast(`Superset: now ${act.w.ex[sn].n}`);setTimeout(()=>main.querySelector(`[data-card="${sn}"]`)?.scrollIntoView({block:'center',behavior:'smooth'}),700)}else if(!c)rest={end:Date.now()+prefs.rest*1000,len:prefs.rest};ls.set('rest',rest);tick()}
    }
    row.classList.toggle('done',s.done);b.setAttribute('aria-pressed',s.done);
    row.children[1].outerHTML=lastCell(prev(e.n,act.w.id)[j],e.n,s,i,j);
    if(s.done&&!act.w.edit){rate=i+','+j;row.insertAdjacentHTML('afterend',effRow(i,j,s))}
    saveAct();sub();if(f0&&prefs.lite){const pb=s.done&&isBest(e,s);if(pb){toast(`New best: ${setTxt(pb.now,e.n)}`);snd('coin')}}else if(f0){if(s.done){const pb=isBest(e,s);strike(f0,s,e,pb);if(pb)setTimeout(()=>newBest(e,s,pb),still_()?0:1500);}else{$('rbs')?.remove();$('fight').outerHTML=fightBar()}dunStep();comboTxt()}
  },
  rate(_,i,j){rate=rate===i+','+j?'':i+','+j;render()},
  effort(v,i,j){const s=act.w.ex[i].sets[j];s.e=s.e===+v?null:+v;rate='';saveAct();render()},
  addset(_,i){rate='';const e=act.w.ex[i],s=e.sets,l=s.at(-1),p=prev(e.n,act.w.id),o=l&&handOn(e,p)&&{l:'r',r:'l'}[handOf(l,p[s.length-1])];s.push({w:l?.w??null,r:null,h:o||null});saveAct();render()},
  drops(_,i){const e=act.w.ex[i],on=dropOn(e,prev(e.n,act.w.id)),u=undoable('Drops removed'),had=e.sets.some(s=>s.dr?.length);e.dm=!on;if(on)e.sets.forEach(s=>delete s.dr);saveAct();render();if(on&&had)u()},
  adddrop(_,i,j){const s=act.w.ex[i].sets[j];if((s.dr||[]).length>5)return;(s.dr??=[]).push({w:null,r:null});saveAct();render();main.querySelector(`[data-f=dw][data-i="${i}"][data-j="${j}"][data-k="${s.dr.length-1}"]`)?.focus()},
  deldrop(_,i,j,b){act.w.ex[i].sets[j].dr.splice(+b.dataset.k,1);saveAct();render()},
  super(_,i){const e=act.w.ex[i];e.ss=!e.ss;saveAct();render();toast(e.ss?`${e.n} and ${act.w.ex[i+1].n} are now a superset`:'Superset removed')},
  hand(v,i,j){act.w.ex[i].sets[j].h=v;saveAct();render()},
  hands(_,i){const e=act.w.ex[i],on=handOn(e,prev(e.n,act.w.id));e.hand=!on;if(on)e.sets.forEach(s=>s.h=null);saveAct();render()},
  delset(_,i,j){rate='';const u=undoable('Set removed');act.w.ex[i].sets.splice(j,1);saveAct();render();u()},
  delex(_,i){optI=-1;const u=undoable('Exercise removed');if(i)act.w.ex[i-1].ss=false;act.w.ex.splice(i,1);saveAct();render();u()},
  up(_,i){optI=-1;const x=act.w.ex;[x[i-2],x[i-1],x[i]].forEach(e=>e&&(e.ss=false));[x[i-1],x[i]]=[x[i],x[i-1]];saveAct();render()},
  pick(){picker(n=>{act.w.ex.push({n,r:null,sets:blank(info(n).c?1:3)});saveAct();dlg.close();render()})},
  discard(){const e=act.w.edit,u=undoable(e?'Edit cancelled':'Workout discarded');act.w=null;rest=null;ls.set('rest',null);saveAct();if(e)tab='log';render();u()},
  rest(v){if(!rest)return;if(!v)rest=null;else{if(v>0&&act.w?.cb?.due)act.w.cb.due+=v*1000,saveAct();rest.end+=v*1000;rest.len=Math.max(rest.len,(rest.end-Date.now())/1000)}ls.set('rest',rest);tick()},
  redit(v){const r=routines().find(r=>r.id===v);edit(r?clone(r):{id:uid(),name:'',ex:[],isNew:true})},
  ropen(_,i){rx=rx===i?-1:i;redit(true);if(rx>=0)dlg.querySelectorAll('.re')[rx]?.scrollIntoView({block:'nearest'})},rstep,rrep,rto,rany(){picker(rto,false,'Replace '+draft.ex[rx].n)},
  rup(_,i){rmove(i,i-1)},rdown(_,i){rmove(i,i+1)},
  rdel(_,i){const old=clone(draft.ex);if(i)draft.ex[i-1].ss=false;draft.ex.splice(i,1);rx=-1;redit(true);toast('Removed',()=>{if(draft){draft.ex=old;redit(true)}})},
  radd(){dsub=true;picker(n=>{if(draft.ex.some(e=>e.n===n))return toast('Already in this workout');draft.ex.push({n,s:info(n).c?1:3,r:info(n).c?20:info(n).s?30:10,note:''});rx=draft.ex.length-1;rback()})},
  rkill(){const id=draft.id,o=RT[id]||null;draft=null;save('r/'+id,BUILT.some(b=>b.id===id)?{id,deleted:true}:null);dlg.close();render();toast('Workout deleted',()=>{save('r/'+id,o);render()})},
  rsave,planed,planun,
  photo(){$('photo').click()},picadd(){$('mepic').click()},picsave,picdel,
  async unphoto(){const n=shown;try{await done((await store('readwrite')).delete(n))}catch{}delete mine[n];render();show(n)},
  async copy(){const q=s=>'"'+String(s).replace(/"/g,'""')+'"',t='date,workout,exercise,set,weight,unit,reps,hand,km,drops,seconds\n'+hist().reverse().flatMap(w=>w.ex.flatMap(e=>e.sets.map((s,i)=>[ymd(w.start),q(w.name),q(e.n),i+1,s.w??'',w.unit,s.r,s.h||'',s.d??'',(s.dr||[]).map(x=>(x.w??0)+'x'+x.r).join(';'),s.sx??''].join()))).join('\n');dlg.close();try{await navigator.clipboard.writeText(t);toast('Copied. Paste it into a spreadsheet.')}catch{toast('Copying was blocked by the browser')}},
  async backup(){const f=new File([payload()],`gym-log-${ymd(Date.now())}.json`,{type:'application/json'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});ls.set('backed',Date.now());dlg.close();render();return}catch(e){if(e.name==='AbortError')return}}
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);ls.set('backed',Date.now());dlg.close();render();toast('Backup file downloaded')},
  restore(){$('file').click()},
  paste(){open(bar('Import from CSV')+'<p style="margin-block:12px">In the Claude version, open History, tap Copy as CSV, then paste it here.</p><textarea id="csv" aria-label="CSV text" rows="8"></textarea><div class="row" style="margin-top:12px"><button class="go" data-a="csvgo">Import</button></div>')},
  csvgo(){const l=importCsv($('csv').value);if(!l.length)return void($('csv').value='',$('csv').placeholder='No workouts found in that text. Copy it again and paste it here.');l.forEach(w=>save('w/'+w.id,w));fixNames();claimOld();dlg.close();render();toast(`${l.length} workout${l.length>1?'s':''} imported`)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;if(!prefs.mute)audio();{const q=b.getBoundingClientRect();tapAt={x:q.left+q.width/2,y:q.top+q.height/2,t:performance.now()}}const v=b.dataset.v,a=b.dataset.a,n0=heard,was=dlg.open,q0=unclaimed().length;A[a](a==='rest'?+v:v,+b.dataset.i,+b.dataset.j,b);tapSnd(a,n0,was,q0,b)});
/* outlines on the map are only for people moving around with a keyboard */
document.addEventListener('keydown',e=>{if(e.key==='Tab')document.documentElement.classList.add('keys')});document.addEventListener('pointerdown',()=>document.documentElement.classList.remove('keys'));
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('svg [role=button]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
const plateFor=(t,v)=>{const p=main.querySelector(`[data-p="${t.dataset.i}"]`);if(p&&v)p.innerHTML=plates(v)};
document.addEventListener('input',e=>{const t=e.target,d=t.dataset;
  if(t.id==='cmpr')return $('cmp').style.setProperty('--c',t.value+'%');
  if(t.id==='q')list();else if(t.id==='fq')flist();else if(t.id==='grams'){const g=num(t.value)||0,x=mk(pickF,g);$('gsum').textContent=`${Math.round(x.k)} kcal, P ${Math.round(x.p)} g, C ${Math.round(x.c)} g, F ${Math.round(x.f)} g`}else if(t.id==='rname')draft.name=t.value;else if(d.r){draft.ex[d.i][d.r]=t.value;const o=$('rs'+d.i);if(o)o.textContent=reTxt(draft.ex[d.i])}
  else if(d.k!=null){const n=num(t.value);act.w.ex[d.i].sets[d.j].dr[d.k][d.f==='dw'?'w':'r']=d.f==='dr'&&n!=null?Math.round(n):n;saveAct();sub()}
  else if(d.f){const s=act.w.ex[d.i].sets[d.j],n=num(t.value),q=t.closest('.set').querySelector('[data-f=sx]');if(q&&d.f!=='d')setDur(s,num(t.closest('.set').querySelector('[data-f=r]').value),num(q.value));else s[d.f]=d.f==='d'?dIn(n):d.f==='r'&&n!=null?Math.round(n):n;
    if(s.done&&!s.r){s.done=false;s.e=null;const r=t.closest('.set');r.classList.remove('done');r.querySelector('.tick').setAttribute('aria-pressed',false)}
    if(d.f==='w')plateFor(t,n);saveAct();sub()}
});
document.addEventListener('focusin',e=>{const t=e.target;if(t.dataset?.f==='w')plateFor(t,num(t.value)??num(t.placeholder))});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='thm'){save('prefs',{...prefs,theme:+t.value||null});render();return}
  if(t.id==='unit'){const o=prefs.unit;save('prefs',{...prefs,unit:t.value});if(act.w){act.w.ex.forEach(x=>x.sets.forEach(s=>Object.assign(s,convS(s,o))));act.w.unit=t.value;saveAct()}render();settings()}
  if(t.id==='shot'&&t.files[0]){addShot(t.files[0]);t.value=''}
  if(t.id==='cmpa'||t.id==='cmpb'){if(t.id==='cmpa'){if(t.value===cmpB)cmpB=cmpA;cmpA=t.value}else{if(t.value===cmpA)cmpA=cmpB;cmpB=t.value}render()}
  if(t.id==='dfoe')nd.u=t.value;
  if(t.className==='wo')return weekendsOff(t.checked);
  if(t.id==='aws'){const e=$('awe');e.min=t.value;if(e.value&&e.value<t.value)e.value=t.value;return}
  if(t.id==='bdd'||t.id==='bdm'){const a=$('bdm').value,b=$('bdd').value;save('prefs',{...prefs,bd:a&&b?a.padStart(2,'0')+'-'+b.padStart(2,'0'):null});if(a&&b){render();toast('Birthday saved')}return}
  if(t.id==='capn'){capKeep();capD.v='';return capForm()}
  if(t.id==='stk'){save('prefs',{...prefs,stk:t.checked?1:null});render();return toast(t.checked?'Walking now comes off your calories':'Walking no longer changes your calories')}
  if(t.id==='trox'){save('prefs',{...prefs,tro:t.checked?1:null});if(net)pushMe(true).catch(()=>{});return toast(t.checked?'Friends can visit':'Closed to visitors')}
  if(t.dataset.rss!=null){draft.ex[+t.dataset.rss].ss=t.checked;return redit(true)}
  if(t.id==='rday'){if(t.value==='')delete draft.d;else draft.d=+t.value;return}
  if(t.id==='mov'){save('prefs',{...prefs,still:t.checked?null:1});render()}
  if(t.id.startsWith('xt-')&&t.type==='checkbox'){const k=t.id.slice(3);save('prefs',{...prefs,xt:{...prefs.xt,[k]:t.checked?1:2}});if(k==='tan'&&!t.checked)sunSet(null);if(!t.checked&&(k==='tan'&&pgNow()==='sun'||k==='adv'&&qv==='adv'||k==='fr'&&qv==='friends')){tv='';if(tab==='quests')qv='quests'}render()}
  if(t.id==='litex'){save('prefs',{...prefs,lite:t.checked?1:null});render()}
  if(t.id==='dunx'){save('prefs',{...prefs,nod:t.checked?null:1});render()}
  if(t.id==='sfx'){save('prefs',{...prefs,mute:t.checked?null:1});audio();snd('clink')}
  if(t.id==='restsel')save('prefs',{...prefs,rest:+t.value});
  if(t.id==='mepic'&&t.files[0]){picOpen(t.files[0]);t.value=''}
  if(t.id==='photo'&&t.files[0]){const n=shown;createImageBitmap(t.files[0]).then(async b=>{const k=Math.min(1,1000/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);
    const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.82)),buf=await bl.arrayBuffer();await done((await store('readwrite')).put(buf,n));mine[n]=URL.createObjectURL(bl);render();show(n)}).catch(()=>toast('That photo could not be saved'));t.value=''}
  if(t.id==='file'&&t.files[0]){t.files[0].text().then(x=>{const n=loadData(JSON.parse(x));dlg.close();render();toast(`${n} workout${n===1?'':'s'} loaded`)}).catch(()=>{dlg.close();toast('That is not a MDS backup file')});t.value=''}
  if(t.id==='wdate'&&t.value){const[y,m,d]=t.value.split('-').map(Number),w=act.w,n=new Date(w.start);n.setFullYear(y,m-1,d);w.end+=n.getTime()-w.start;w.start=n.getTime();saveAct();sub()}
});
dlg.addEventListener('cancel',e=>{if(draft&&dsub){e.preventDefault();rback()}});
dlg.addEventListener('close',()=>{if(dlg.open)return;purse();const lost=draft&&dKey()!==draft0?[draft,draftP,draft0]:null;draft=null;draftP=null;dsub=false;if(lost)toast('Changes not saved',()=>{[draft,draftP,draft0]=lost;rx=-1;redit()});tmr=null;wake?.release();wake=null;document.body.append(...dlg.querySelectorAll('.moment'));document.body.append($('toast'))});

/* holds typed in by hand before they were in the list move to the listed exercise, which counts seconds */
const RENAME=[[/^hollow[\s-]*(body)?[\s-]*(holds?)?(\s*\(.*\))?$/i,'Hollow hold (seconds)'],[/^farmer['’]?s?['’]?[\s-]*holds?(\s*\(.*\))?$/i,"Farmer's hold (seconds)"]];
/* once per phone (or old backup): runs typed in by hand used to count reps, and so did a few sprints in the library. Now they count time. What was typed as reps
   is read as minutes, or as seconds when it's too big for that. XP already earned stays, and so does every boss win */
const SPR=['Wind sprints','Flying 10 sprint','Falling start sprint','Block start sprint','Parachute sprint run','Resisted band sprint'];
function fixRuns(){
  if(prefs.rn)return;const all=[...new Set([...hist().flatMap(w=>w.ex),...Object.values(RT).flatMap(r=>r.ex||[]),...(act.w?.ex||[])].map(e=>e.n))],K={...prefs.kinds},spr=all.filter(n=>SPR.includes(n)&&K[n]==='l'),typed=all.filter(n=>!BY[n]&&!K[n]&&(LB[n]?LB[n].c:RUNS(n)));
  if(!spr.length&&!typed.length)return save('prefs',{...prefs,rn:1});
  save('prefs',{...prefs,kinds:{...K,...Object.fromEntries(spr.map(n=>[n,'lr']))}});const a=derive(),win=d=>Object.keys(d.items).filter(k=>/^[mrj]\d/.test(k)),was={},ns=[...spr,...typed];
  for(const o of hist())if(o.ex.some(e=>ns.includes(e.n)&&e.sets.some(s=>s.r>180&&!s.sx))){was[o.id]=o;const c=clone(o);c.ex.filter(e=>ns.includes(e.n)).forEach(e=>e.sets.forEach(s=>{if(s.r>180&&!s.sx)setDur(s,0,s.r)}));save('w/'+c.id,c)}
  save('prefs',{...prefs,rn:1,kinds:{...K,...Object.fromEntries(typed.map(n=>[n,LB[n]?'l':'c']))}});const b=derive();
  if(win(a).some(k=>!b.items[k])){                                          // the old ones stay as they were, under their own name
    for(const k in was)save('w/'+k,was[k]);
    for(const o of hist())if(o.ex.some(e=>typed.includes(e.n))){const c=clone(o);c.ex.forEach(e=>{if(typed.includes(e.n))e.n+=' (reps)'});save('w/'+c.id,c)}
    save('prefs',{...prefs,kinds:{...prefs.kinds,...Object.fromEntries(spr.map(n=>[n,'lr']))}})}
  const c=derive();if(a.xp>c.xp)save('prefs',{...prefs,keep:(prefs.keep||0)+a.xp-c.xp});
}
function fixNames(){
  const fix=l=>{let c=false;l?.forEach(e=>{const to=!BY[e.n]&&RENAME.find(r=>r[0].test(e.n.trim()));if(to){e.n=to[1];c=true}});return c};
  for(const[k,m]of[['w/',W],['r/',RT]])for(const o of Object.values(m)){const c=clone(o);if(fix(c.ex))save(k+c.id,c)}
  if(act.w&&fix(act.w.ex))saveAct();
}

/* start */
for(const k in pend)put(k,pend[k]);
const fresh=!ls.get('seeded',0)&&!Object.keys(pend).length&&!act.w;
if(!ls.get('seeded',0)){
  /* someone new starts with nothing logged. Pounds in the US, kilos everywhere else */
  if(fresh)save('prefs',{...prefs,nob:1,unit:/-US\b/i.test(navigator.language)?'lb':'kg'});
}else if(ls.get('seeded',0)<2){
  /* correct the first set of starter workouts where they are already on the phone */
  const hs='Handstand push-up';
  for(const[k,o]of[...Object.values(W).filter(w=>w.rid==='my-wed').map(w=>['w/',w]),...(RT['my-wed']?[['r/',RT['my-wed']]]:[])]){const c=clone(o),e=c.ex?.find(e=>e.n==='Push-up');if(!e)continue;e.n=hs;
    if(k==='r/'){if(e.s===1)e.s=3;e.note||='Done with the holds'}else if(c.id==='my-start-wed'&&e.sets.length===1&&e.sets[0].r===12)e.sets=[1,2,3].map(()=>({...e.sets[0]}));save(k+c.id,c)}
  if(act.w?.rid==='my-wed'){act.w.ex.forEach(e=>{if(e.n==='Push-up')e.n=hs});saveAct()}
  const t=RT['my-thu']&&clone(RT['my-thu']),q=t?.ex?.find(e=>e.note?.startsWith('PR 100 kg. Notes say'));if(q){q.note='PR 100 kg';save('r/my-thu',t)}
}
if(prefs.sex)for(const d in H)if(!H[d].g)save('h/'+d,{ml:H[d].ml,g:waterGoal(d)});   // days logged before targets were kept
/* Friday's drop sets were logged as separate sets before drop sets existed: join each lighter part to the set before it. Totals and XP stay the same */
function joinDrops(){
  const N=['Cable lateral raise','Rope cable curl'];
  for(const o of Object.values(W))if(o.rid==='my-fri'){const c=clone(o);let ch=false;c.ex.filter(e=>N.includes(e.n)&&!e.sets.some(s=>s.dr)).forEach(e=>{const l=[];e.sets.forEach(s=>{const p=l.at(-1);if(p&&!p.dr&&p.w&&s.w&&s.w<=p.w*.7){p.dr=[{w:s.w,r:s.r,c:s.c||null}];ch=true}else l.push(s)});e.sets=l});if(ch)save('w/'+c.id,c)}
  const r=RT['my-fri']&&clone(RT['my-fri']),was={'Cable lateral raise':[2,1],'Rope cable curl':[4,2]};if(r?.ex){r.ex.forEach(e=>{const x=was[e.n];if(x&&e.s===x[0]&&/drop set/i.test(e.note||''))e.s=x[1]});save('r/my-fri',r)}
}
if(ls.get('seeded',0)<4)joinDrops();
if(ls.get('seeded',0)<3){fixNames();claimOld()}        // quests finished before claiming existed are already paid
/* the starter Monday to Wednesday were first dated a week too early. Ones still on that date move to the week they were done in, unless that day was logged since */
function moveStart(){
  const from={mon:1797271200000,tue:1797357600000,wed:1797444000000},wk=6048e5;
  for(const d in from){const w=W['my-start-'+d];if(w&&w.start===from[d]&&!hist().some(o=>o.id!==w.id&&ymd(o.start)===ymd(w.start+wk)))save('w/'+w.id,{...w,start:w.start+wk,end:w.end+wk})}
}
if(ls.get('seeded',0)<5){
  /* weeks began on Mondays until now. XP already earned stays, whatever the new weeks add up to */
  wkOff=3;D=null;const had=derive().xp;wkOff=4;D=null;moveStart();
  const l=dls();if(l.some(x=>x.e>today()))save('prefs',{...prefs,dls:l.map(x=>x.e>today()?{s:x.s>today()?shift(x.s,-1):x.s,e:shift(x.e,-1)}:x).filter(x=>x.s<x.e)});
  D=null;const gap=had-derive().xp;if(gap>0)save('prefs',{...prefs,keep:(prefs.keep||0)+gap});D=null;
}
ls.set('seeded',5);
fixRuns();
const rk_=keepRank();
if(prefs.vault)unlockV();
newGear();
if(!prefs.egg)save('prefs',{...prefs,egg:Date.now()});                     // the first egg arrives with this version
render();{const s=$('splash');if(s){if(still_()||act.w)s.remove();else{const go=()=>{s.classList.add('out');setTimeout(()=>s.remove(),350)};setTimeout(go,Math.max(0,1150-performance.now()))}}}
loadPhotos();setInterval(tick,250);tick();dsDay();sync(0);
if(fresh){ls.set('intro',1);open(`<div class="win"><div class="stage">${fighter(0)}</div><h1>Welcome</h1><p style="margin-block:10px 14px">Every set you do hits a boss, earns XP and moves you up the ranks. You start at Copper. Bedrock is the top.</p><p style="margin-bottom:8px"><b>Which weights do you use?</b></p><div class="row" style="margin-bottom:14px">${['kg','lb'].map(u=>`<button class="sp ${prefs.unit===u?'go':''}" data-a="hello" data-v="${u}">${u==='kg'?'Kilos (kg)':'Pounds (lb)'}</button>`).join('')}</div><p class="dim">Everything you log stays on this phone. Had the app before? Load your backup in Settings, or <button class="lnk" data-a="safeget">use a safe copy code</button>.</p></div>`)}
if(!ls.get('intro',0)){ls.set('intro',1);const d=derive(),i=rankOf(d.rx);if(d.all.w&&!act.w)open(`<div class="win">${emblem(i)}<p>Level ${lvT(lvAt(d.rx))}</p><h1>You start at ${rankN(d.rx)}</h1><p style="margin-block:12px 18px">Your ${d.all.w} logged workout${d.all.w>1?'s':''} earned you ${fmt(d.xp)} XP. Tick sets, beat your bests and finish quests to climb to Bedrock.</p><button class="go w" data-a="close">Let's go</button></div>`)}
/* told once, after any other message has gone */
/* once: say that the shards spent on upgrades and metal are back. rfd 1 is gear, 2 is weapons and metal too */
if(!(prefs.rfd>1)){const n=Object.entries(UP).reduce((a,[k,u])=>a+(prefs.rfd&&!k.startsWith('wpn')?0:[20,40,60,80,100].slice(0,Math.min(5,u.l||0)).reduce((x,y)=>x+y,0)),0)+(prefs.mt||0)*40;if(n){save('prefs',{rfd:2});const go=q=>{if(dlg.open||act.w||!$('toast').hidden)return q&&setTimeout(go,2000,q-1);toast(`The forge is gone. Your ${fmt(n)} shards are back.`)};setTimeout(go,1800,30)}}
if(rk_){const go=n=>{if(dlg.open||act.w||!$('toast').hidden)return n&&setTimeout(go,2000,n-1);toast('Levels are new. Every 10 is a star. All your XP is safe.')};setTimeout(go,1500,30)}
navigator.storage?.persist?.().catch(()=>{});
if('serviceWorker' in navigator){
  const had=navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!dlg.open&&!act.w&&!$('game'))location.reload()});
  navigator.serviceWorker.register('sw.js').catch(()=>{});
}
}
