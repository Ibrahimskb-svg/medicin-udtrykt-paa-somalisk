// Somalisk til og fra engelsk: TranslatePsy-AfriSLM 0.8B (Apache 2.0). Kører i browseren med llama.cpp. Andre sprog går via engelsk.
const WL='https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/';
const FILE={repo:'qvac/TranslatePsy-AfriSLM-0.8B-Q4-GGUF',file:'TranslatePsy-AfriSLM-0.8B-Q4_K_M-imat.gguf'};
let wl=null,opening=null;
function openSomali(onPart){
 if(!opening)opening=(async()=>{
  const {Wllama,LoggerWithoutDebug}=await import(WL+'index.min.js'),w=new Wllama({default:WL+'wasm/wllama.wasm'},{logger:LoggerWithoutDebug,allowOffline:true});
  w.setCompat('default');
  const load=()=>w.loadModelFromHF(FILE,{n_ctx:1024,progressCallback:({loaded,total})=>onPart?.(loaded,total)}),full=e=>/quota|space|NotReadable/i.test(e?.name+' '+e?.message);
  // Ligger hele filen allerede på telefonen, åbnes den uden at spørge nettet.
  try{
   const url='https://huggingface.co/'+FILE.repo+'/resolve/main/'+FILE.file,f=(await w.cacheManager.list()).find(x=>x.metadata?.originalURL===url&&x.size>1e6&&x.size===x.metadata.originalSize),blob=f&&await w.cacheManager.open(f.name);
   if(blob){await w.loadModel([blob],{n_ctx:1024});return wl=w}
  }catch{try{await w.exit()}catch{}}
  try{await load()}catch(e){
   if(!full(e))throw e;
   // Mangler der plads, ryddes halve filer og talefilen, som kan hentes igen.
   try{await w.cacheManager.clear()}catch{}
   try{await caches.delete('somalimed-dialog-1')}catch{}
   try{await load()}catch(e){
    if(!full(e))throw e;
    // Sidste udvej: brug modellen fra hukommelsen, til siden lukkes.
    try{await w.cacheManager.clear()}catch{}
    const r=await fetch('https://huggingface.co/'+FILE.repo+'/resolve/main/'+FILE.file);if(!r.ok)throw Error('download '+r.status);
    const total=Number(r.headers.get('content-length')),reader=r.body.getReader(),parts=[];let some=[],size=0,got=0;
    for(;;){const {done,value}=await reader.read();if(value){some.push(value);size+=value.length;got+=value.length}if(done||size>3e7){parts.push(new Blob(some));some=[];size=0;onPart?.(got,total)}if(done)break}
    await w.loadModel([new Blob(parts)],{n_ctx:1024})
   }
  }
  return wl=w
 })().catch(e=>{opening=null;throw e});
 return opening
}
async function closeSomali(){const w=wl;wl=null;opening=null;try{await w?.exit()}catch{}}
async function somali(text,from,onPart){
 const [a,b]=from==='so'?['Somali','English']:['English','Somali'],w=await openSomali(onPart);
 const r=await w.createChatCompletion({messages:[{role:'system',content:'You are a professional '+a+' to '+b+' translator. Produce only the '+b+' translation, without any additional explanations or commentary.'},{role:'user',content:'Please translate the following '+a+' text into '+b+': '+text+'\n\nTranslation:'}],max_tokens:200,temperature:0,chat_template_kwargs:{enable_thinking:false}});
 return r.choices[0].message.content.trim()
}

// En telefon har ikke plads til tale og somalisk samtidig. Den ene lukkes, før den anden åbnes. Filerne bliver på telefonen.
const tight=/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||navigator.maxTouchPoints>1;
// Modellerne kan springe sætninger over, når de får flere ad gangen. Derfor oversættes de én for én.
const sentences=t=>t.split(/\n+/).flatMap(l=>l.replace(/([.!?؟])\s+(?=[\p{Lu}\p{Script=Arabic}\d])/gu,(x,a,i)=>/(?:^|\s)(?:\p{L}{1,3}|ca|evt|dvs)$/u.test(l.slice(0,i))&&a==='.'&&!/(?:^|\s)(?:nej|ja|haa|no|yes|tak|ok|vej|dag)$/iu.test(l.slice(0,i))?x:a+'\n').split('\n')).map(x=>x.trim()).filter(Boolean);
async function route(op,m,call,onPart){
 const so=m.a==='so'||m.b==='so',other=m.a==='so'?m.b:m.a;
 if(op==='translate'){
  const all=sentences(m.text);
  if(all.length>1&&m.a==='so'){
   // Hele teksten på én gang, så modellen ved, hvem der tales om. Passer antallet af sætninger ikke, tages de enkeltvis.
   if(tight)await call('rest',{});
   const en=await somali(m.text,'so',onPart);
   if(sentences(en).length===all.length)return other==='en'?en:route(op,{text:en,a:'en',b:other},call,onPart)
  }
  if(all.length>1&&m.b==='so'){
   // Først alt til engelsk, så alt til somalisk. Så skiftes der kun model én gang.
   const mid=[],out=[];for(const text of all)mid.push(other==='en'?text:await call('translate',{text,a:other,b:'en'},onPart));
   if(tight)await call('rest',{});
   for(const text of mid)out.push(await somali(text,'en',onPart));return out.join(' ')
  }
  if(all.length>1){const out=[];for(const text of all)out.push(await route(op,{...m,text},call,onPart));return out.join(' ')}
 }
 if(op==='hear'&&tight)await closeSomali();
 if(op==='speech'&&tight)return call('keep',m,onPart);
 if(op==='words'&&so){if(tight)await call('rest',{});if(other!=='en')await call('words',{a:other,b:'en'},onPart);await openSomali(onPart);return true}
 if(op!=='translate'||!so)return call(op,m,onPart);
 if(m.a==='so'){if(tight)await call('rest',{});const en=await somali(m.text,'so',onPart);return other==='en'?en:call('translate',{text:en,a:'en',b:other},onPart)}
 const en=other==='en'?m.text:await call('translate',{text:m.text,a:other,b:'en'},onPart);
 if(tight)await call('rest',{});
 return somali(en,'en',onPart)
}
