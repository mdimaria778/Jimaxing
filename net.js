/* friends and duels: the only part of the app that goes online, and only after it is turned on.
   The key below names the database, it is not a secret. Who can read and write what is decided by firestore.rules */
const NETC={key:'AIzaSyCPV_kooNFHa-SJeLS0a74_xIFFGjyslIY',pid:'gym-log-b1019',fs:'https://firestore.googleapis.com',id:'https://identitytoolkit.googleapis.com',tk:'https://securetoken.googleapis.com'};
const NET=(()=>{
  const root=()=>`projects/${NETC.pid}/databases/(default)/documents`;
  const enc=v=>typeof v==='number'?{integerValue:String(Math.round(v))}:Array.isArray(v)?{arrayValue:{values:v.map(enc)}}:{stringValue:String(v)};
  const dec=v=>'integerValue'in v?+v.integerValue:'doubleValue'in v?+v.doubleValue:'arrayValue'in v?(v.arrayValue.values||[]).map(dec):v.stringValue??null;
  const doc=d=>Object.fromEntries(Object.entries(d.fields||{}).map(([k,v])=>[k,dec(v)])),fields=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,enc(v)]));
  let tok=null,till=0,who=null;
  async function call(url,o={}){
    const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);
    try{const r=await fetch(url,{...o,signal:c.signal}),j=await r.json().catch(()=>null);if(!r.ok){const e=new Error((Array.isArray(j)?j[0]:j)?.error?.message||'http');e.code=r.status;throw e}return j}finally{clearTimeout(t)}
  }
  const post=(u,b,h={})=>call(u,{method:'POST',headers:{'Content-Type':'application/json',...h},body:JSON.stringify(b)});
  async function token(s){
    if(tok&&who===s.uid&&Date.now()<till)return tok;
    const j=await call(`${NETC.tk}/v1/token?key=${NETC.key}`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:`grant_type=refresh_token&refresh_token=${encodeURIComponent(s.rt)}`});
    tok=j.id_token;who=s.uid;till=Date.now()+(+j.expires_in-120)*1e3;return tok;
  }
  const auth=async s=>({Authorization:'Bearer '+await token(s)});
  return{
    ready:()=>!!(NETC.key&&NETC.pid),
    async join(){const j=await post(`${NETC.id}/v1/accounts:signUp?key=${NETC.key}`,{returnSecureToken:true});tok=j.idToken;who=j.localId;till=Date.now()+(+j.expiresIn-120)*1e3;return{uid:j.localId,rt:j.refreshToken}},
    async leave(s){await post(`${NETC.id}/v1/accounts:delete?key=${NETC.key}`,{idToken:await token(s)});tok=null},
    /* null when it does not exist or is not shared with you */
    async get(s,path){try{return doc(await call(`${NETC.fs}/v1/${root()}/${path}`,{headers:await auth(s)}))}catch(e){if(e.code===404||e.code===403)return null;throw e}},
    async find(s,col,field,op,val){const j=await post(`${NETC.fs}/v1/${root()}:runQuery`,{structuredQuery:{from:[{collectionId:col}],where:{fieldFilter:{field:{fieldPath:field},op,value:enc(val)}},limit:60}},await auth(s));return j.filter(x=>x.document).map(x=>({id:x.document.name.split('/').pop(),...doc(x.document)}))},
    /* all or nothing. [path, fields, 'merge'] writes, [path] deletes */
    async write(s,l){return post(`${NETC.fs}/v1/${root()}:commit`,{writes:l.map(([p,f,merge])=>f?{update:{name:`${root()}/${p}`,fields:fields(f)},...(merge?{updateMask:{fieldPaths:Object.keys(f)},currentDocument:{exists:true}}:{})}:{delete:`${root()}/${p}`})},await auth(s))},
  };
})();
