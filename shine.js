/* shine: light on metal and gems, the sky behind your fighter, and barbell art. Nothing here reads your data */
const SHINE=(()=>{
  const st=l=>l.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join(''),W='#fff',B='#000';
  const G=(k,l)=>`<linearGradient id="sh-${k}" x1="0" y1="0" x2=".75" y2="1">${st(l)}</linearGradient>`;
  /* s satin, m mirror, g gem, d dark gloss, r rock */
  const defs='<defs>'+G('s',[[0,W,.3],[.5,W,0],[1,B,.26]])+G('m',[[0,W,.62],[.26,W,.08],[.42,B,.24],[.5,W,.5],[.62,W,.02],[1,B,.36]])+G('g',[[0,W,.8],[.22,W,.16],[.34,W,.02],[.35,W,.42],[.47,W,.06],[.48,B,.04],[1,B,.34]])+G('d',[[0,W,.46],[.2,W,.03],[.58,B,.4],[.74,W,.2],[.8,B,.1],[1,B,.42]])+G('r',[[0,W,.16],[.55,W,0],[1,B,.3]])+'<clipPath id="avc"><path d="M100 190L37.6 154V82L100 46L162.4 82V154Z"/></clipPath></defs>';
  const over=(p,k)=>k?`<polygon points="${p}" fill="url(#sh-${k})"/>`:'';
  const kind=i=>'ssmmgggmdd'[i];
  const rnd=s=>()=>(s=(s*9301+49297)%233280)/233280;
  const part=h=>h<5||h>=20?'night':h<8?'dawn':h<17?'day':'dusk';
  const SKY={night:['#070b16','#17233c'],dawn:['#241d3a','#5a3740'],day:['#143344','#275064'],dusk:['#20183a','#5e3532']};
  /* a sky for the hour and hills in your rank's colour */
  function sky(i,h,gem,mix){
    const t=part(h),[a,b]=SKY[t],r=rnd(i*77+5),col=(k,q)=>mix(gem,0,k*(q||1)),ridge=(y,j,n)=>{let p=`0,200 0,${y}`;for(let x=0;x<=n;x++)p+=` ${(x+.5)/n*400|0},${(y-(x%2?0:j)-r()*j*.7).toFixed(0)} ${(x+1)/n*400|0},${(y-r()*j*.3).toFixed(0)}`;return p+' 400,200'};
    const stars=t==='night'||t==='dusk'?[...Array(t==='night'?26:9)].map(()=>`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*105).toFixed(0)}" r="${(.6+r()).toFixed(1)}" fill="#fff" class="st" style="animation-delay:-${(r()*4).toFixed(1)}s" opacity="${(.35+r()*.5).toFixed(2)}"/>`).join(''):'';
    const orb=t==='night'?'<path d="M34 20a14 14 0 1 0 13 20A12 12 0 0 1 34 20Z" fill="#e8edf7" opacity=".8"/>':`<circle cx="${t==='day'?34:t==='dusk'?352:300}" cy="${t==='day'?34:118}" r="${t==='day'?14:22}" fill="${t==='day'?'#ffe9a8':'#ff9d6b'}" opacity="${t==='day'?.5:.42}"/>`;
    const cloud=(x,y,s,d)=>`<g class="cl" style="animation-duration:${d}s" opacity=".1"><path transform="translate(${x} ${y}) scale(${s})" d="M0 20h70c10 0 10-14-2-14C64-4 46-6 40 4 30-4 16 0 16 8 4 6-6 20 0 20Z" fill="#fff"/></g>`;
    return`<svg class="sky" data-t="${t}" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="200" fill="url(#skg)"/>${stars}${orb}${cloud(40,26,1,46)}${cloud(210,58,.8,64)}<polygon points="${ridge(142,34+i%3*8,7)}" fill="${col(.74)}" opacity=".75"/><polygon points="${ridge(166,22,10)}" fill="${col(.83)}"/><polygon points="${ridge(186,8,14)}" fill="${col(.89)}"/></svg>`;
  }
  /* a loaded bar: the plates match the weight */
  function bar(k){
    const P=[[25,'#d23b3b',46],[20,'#3a6fd8',46],[15,'#e9b82e',38],[10,'#3da35d',31],[5,'#dfe5e8',23],[2.5,'#d23b3b',17],[1.25,'#9aa6ad',13]];let l=Math.max(0,(k-20)/2),x=66,s='';const L=[];
    for(const p of P)while(l>=p[0]-.01&&L.length<7){L.push(p);l-=p[0]}
    if(!L.length)L.push(P[4]);
    for(const[,c,h]of L){for(const X of[x,200-x])s+=`<rect x="${X-3.4}" y="${60-h}" width="6.8" height="${h*2}" rx="2.4" fill="${c}" stroke="#0b0e10" stroke-width="1.4"/><rect x="${X-3.4}" y="${60-h}" width="6.8" height="${h*2}" rx="2.4" fill="url(#sh-m)"/>`;x-=7.4}
    return`<svg viewBox="0 0 200 120" aria-hidden="true"><rect x="8" y="57" width="184" height="6" rx="2" fill="#c3ccd1" stroke="#0b0e10" stroke-width="1.2"/><rect x="8" y="57" width="184" height="6" rx="2" fill="url(#sh-m)"/>${[70.6,129.4].map(X=>`<rect x="${X-2}" y="52" width="4" height="16" rx="1.4" fill="#e6ebee" stroke="#0b0e10" stroke-width="1"/>`).join('')}${s}</svg>`;
  }
  document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs}</svg>`);
  return{defs,over,kind,sky,bar,part};
})();
