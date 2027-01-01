// Én replik fra start til slut. Uden skærm, så den kan testes for sig.
const {languages,translateSafe,wrongScript}=require('./core');
const {check}=require('./check');
const {createIndex}=require('./names');
const bare=s=>s.split(' (')[0];
const norm=s=>s.trim().toLowerCase().replace(/[.?!؟،,]+$/u,'').replace(/\s+/g,' ');
// Skrankekortene fra hjemmesiden er godkendte tekster på fire sprog.
function approved(cards){
 const maps=languages.map(()=>new Map());
 for(const g of cards)for(const p of g.phrases)languages.forEach((l,i)=>maps[i].set(norm(p[l]),p));
 return (s,a,b)=>maps[a].get(norm(s))?.[languages[b]]||'';
}
function createDialog({meds,cards,extra=[],aliases={}}){
 const book=approved(cards),byId=new Map(meds.map(m=>[m.slug,m]));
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
  const fixed=a===b?s:book(s,a,b)||translateSafe(s,a,b,meds);
  if(fixed)return {text:s,result:fixed,level:'approved',why:[],ids};
  if(wrongScript(s,a))return {text:s,result:'',level:'none',why:['script'],ids};
  if(!engine)return {text:s,result:'',level:'none',why:['engine'],ids};
  const terms=hits.map(h=>({at:h.at,end:h.end,to:kept(h,b)}));
  const r=await engine.translate(s,languages[a],languages[b],terms);
  const why=check(s,r,a,b,ids.map(id=>spellings(id,b)));
  if(question(s)&&skip.length)why.push('medicine');
  return {text:s,result:r,level:why.length?'check':'machine',why:[...new Set(why)],ids};
 }
 return {index,label,question,offer,replace,translate,med:id=>byId.get(id)};
}
module.exports={createDialog};
