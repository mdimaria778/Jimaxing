/* the online safe copy. Everything is locked on the phone before it is sent, with a key made from a code only the owner has.
   The database sees a random-looking name and locked text. Without the code nobody can find it or open it */
const SAFE=(()=>{
  const L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',S=crypto.subtle,T=new TextEncoder(),MAX=1e6;
  const tidy=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,''),good=c=>/^[A-HJ-NP-Z2-9]{16}$/.test(c),show=c=>c.match(/.{4}/g).join('-');
  const code=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(x=>L[x%32]).join('');
  let memo=null;
  /* 80 random bits, so one fixed salt is enough. The first part names the copy, the rest is the key: one can't be worked out from the other */
  async function keys(c){
    if(memo?.c===c)return memo;
    const k=await S.importKey('raw',T.encode(c),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-512',salt:T.encode('gym-log safe copy 1'),iterations:210000},k,512));
    return memo={c,id:[...b.slice(0,20)].map(x=>x.toString(16).padStart(2,'0')).join(''),key:await S.importKey('raw',b.slice(32),'AES-GCM',false,['encrypt','decrypt'])};
  }
  const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},un64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  const pipe=async(u,t)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(t)).arrayBuffer());
  async function lock(c,text){
    const{id,key}=await keys(c);let u=T.encode(text),z='0';if(globalThis.CompressionStream){u=await pipe(u,new CompressionStream('gzip'));z='1'}
    const iv=crypto.getRandomValues(new Uint8Array(12)),e=new Uint8Array(await S.encrypt({name:'AES-GCM',iv},key,u)),o=new Uint8Array(12+e.length);o.set(iv);o.set(e,12);
    const d=z+b64(o);if(d.length>MAX)throw Object.assign(new Error('big'),{big:1});return{id,d};
  }
  async function unlock(c,d){
    const{key}=await keys(c),o=un64(d.slice(1));let u=new Uint8Array(await S.decrypt({name:'AES-GCM',iv:o.slice(0,12)},key,o.slice(12)));if(d[0]==='1')u=await pipe(u,new DecompressionStream('gzip'));return new TextDecoder().decode(u);
  }
  return{code,tidy,good,show,keys,lock,unlock};
})();
