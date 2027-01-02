// Én replik fra start til slut. Uden skærm, så den kan testes for sig.
const {languages,translateSafe,wrongScript}=require('./core');
const {check}=require('./check');
const {createIndex}=require('./names');
const frames=require('./frames');
const bare=s=>s.split(' (')[0];
const norm=s=>s.trim().toLowerCase().replace(/[.?!؟،,]+$/u,'').replace(/\s+/g,' ');
// Skrankekortene fra hjemmesiden er godkendte tekster på fire sprog.
// own.json er sætninger, Ibrahim selv har skrevet. Første sætning på hvert sprog er den, appen svarer med.
function approved(cards,own){
 const maps=languages.map(()=>new Map());
 for(const p of own)languages.forEach((l,i)=>(p[l]||[]).forEach(x=>maps[i].set(norm(x),Object.fromEntries(languages.map(k=>[k,p[k]?.[0]||''])))));
 for(const g of cards)for(const p of g.phrases)languages.forEach((l,i)=>maps[i].set(norm(p[l]),p));
 return (s,a,b)=>maps[a].get(norm(s))?.[languages[b]]||'';
}
function createDialog({meds,cards,extra=[],aliases={},own=require('./own.json'),draft=require('./draft.json')}){
 const book=approved(cards,own),byId=new Map(meds.map(m=>[m.slug,m]));
 // draft.json er skrevet af Claude og venter på Ibrahims godkendelse. Den går forud for den lille model, men mærkes som automatisk.
 const sketch=approved([],draft);
 const price=[/^waa (\d+(?:[.,]\d+)?) karoon$/,/^السعر (\d+(?:[.,]\d+)?) كرونة$/,/^det koster (\d+(?:[.,]\d+)?) (?:kroner|kr)$/,/^it costs (\d+(?:[.,]\d+)?) kroner$/],say=[n=>'Waa '+n+' karoon.',n=>'السعر '+n+' كرونة.',n=>'Det koster '+n+' kroner.',n=>'It costs '+n+' kroner.'];
 const ready=(x,a,b)=>{const to=sketch(x,a,b);if(to)return to;const n=price[a].exec(norm(x))?.[1];if(n)return say[b](n);const hit=index.scan(x).filter(h=>h.sure||h.options.length>1&&new Set(h.options.map(o=>label(o,a).toLowerCase())).size===1&&h.heard.toLowerCase()===label(h.options[0],a).toLowerCase());return frames.fill(x,a,b)||(hit.length===1?frames.around(x,hit[0],a,b,kept(hit[0],b)):'')};
 const index=createIndex([...meds.map(m=>({id:m.slug,names:[...Object.values(m.names).map(bare),...(m.slug.startsWith('morfin')?[]:Object.values(m.names)).flatMap(n=>/\(([^),]+)/.exec(n)?.[1]??[]),...(aliases[m.slug]||[])]})),...extra]);
 const extraById=new Map(extra.map(e=>[e.id,e]));
 const label=(id,i)=>{const m=byId.get(id);return m?bare(m.names[languages[i]]):extraById.get(id)?.names[0]||id};
 const spellings=(id,i)=>{const m=byId.get(id);return m?[bare(m.names[languages[i]]),...Object.values(m.names).map(bare),...(aliases[id]||[])]:extraById.get(id)?.names||[]};
 // Første usikre navn, som brugeren skal tage stilling til.
 const question=(text,skip=[])=>index.scan(text).find(h=>!h.sure&&!skip.includes(h.heard.toLowerCase()))||null;
 // Mærkenavnet bevares: siger kunden Panadool, foreslås Panodil og ikke kun Paracetamol.
 const offer=(hit,k,i)=>{const n=hit.names[k];return n&&/[\u0600-\u06ff]/.test(n)===(i===1)?n:label(hit.options[k],i)};
 // Mærkenavn med latinske bogstaver bliver stående. Ellers bruges navnet på målsproget.
 const kept=(h,b)=>{const latin=!/[\u0600-\u06ff]/.test(h.heard);return b!==1&&latin?h.heard:label(h.options[0],b)};
 const replace=(text,hit,k,i)=>text.slice(0,hit.at)+offer(hit,k,i)+text.slice(hit.end);
 async function translate(text,a,b,engine,skip=[]){
  const s=text.trim(),hits=index.scan(s).filter(h=>h.sure),ids=[...new Set(hits.map(h=>h.options[0]))];
  const known=x=>book(x,a,b)||translateSafe(x,a,b,meds);
  let fixed=a===b?s:known(s);
  // Flere sætninger: de godkendte bruges ordret, og kun resten sendes til maskinen.
  const parts=[];
  if(!fixed){
   for(const x of s.replace(/([.!?؟])\s+/gu,'$1\n').split('\n')){const to=known(x),last=parts.at(-1);if(!to&&last&&!last.to)last.text+=' '+x;else parts.push({text:x,to})}
   if(!parts.every(x=>x.to))parts.splice(0,parts.length,...s.replace(/([.!?؟])\s+/gu,'$1\n').split('\n').reduce((out,x)=>{const to=known(x)||ready(x,a,b),last=out.at(-1);if(!to&&last&&!last.to)last.text+=' '+x;else out.push({text:x,to});return out},[]));
   if(parts.every(x=>known(x.text)))fixed=parts.map(x=>x.to).join(' ');
   else if(parts.every(x=>x.to))return {text:s,result:parts.map(x=>x.to).join(' '),level:'machine',why:[],ids};
  }
  if(fixed)return {text:s,result:fixed,level:'approved',why:[],ids};
  if(wrongScript(s,a))return {text:s,result:'',level:'none',why:['script'],ids};
  if(!engine)return {text:s,result:'',level:'none',why:['engine'],ids};
  const ask=x=>engine.translate(x,languages[a],languages[b],index.scan(x).filter(h=>h.sure).map(h=>({at:h.at,end:h.end,to:kept(h,b)})));
  let r;
  if(parts.some(x=>x.to)){const out=[];for(const x of parts)out.push(x.to||await ask(x.text));r=out.every(Boolean)?out.join(' '):''}else r=await ask(s);
  const why=check(s,r,a,b,ids.map(id=>spellings(id,b)));
  if(question(s)&&skip.length)why.push('medicine');
  return {text:s,result:r,level:why.length?'check':'machine',why:[...new Set(why)],ids};
 }
 const sounds=(id,i)=>{const arabic=i===1;return spellings(id,i).filter(n=>/[\u0600-\u06ff]/.test(n)===arabic&&!/ inj/i.test(n))};
 return {index,label,sounds,frames:i=>frames.listen(i,label,meds.map(m=>m.slug)),question,offer,replace,translate,med:id=>byId.get(id)};
}
module.exports={createDialog};
