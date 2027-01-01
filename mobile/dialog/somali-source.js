// Somalisk til og fra engelsk: TranslatePsy-AfriSLM 0.8B (Apache 2.0). Kører i browseren med llama.cpp. Andre sprog går via engelsk.
const WL='https://cdn.jsdelivr.net/npm/@wllama/wllama@4.1.0/esm/';
const FILE={repo:'qvac/TranslatePsy-AfriSLM-0.8B-Q4-GGUF',file:'TranslatePsy-AfriSLM-0.8B-Q4_K_M-imat.gguf'};
let wl=null,opening=null;
function openSomali(onPart){
 if(!opening)opening=(async()=>{
  const {Wllama,LoggerWithoutDebug}=await import(WL+'index.min.js'),w=new Wllama({default:WL+'wasm/wllama.wasm'},{logger:LoggerWithoutDebug,allowOffline:true});
  w.setCompat('default');
  try{await w.loadModelFromHF(FILE,{n_ctx:1024,progressCallback:({loaded,total})=>onPart?.(loaded,total)})}
  catch(e){
   if(!/quota|space/i.test(e.name+e.message))throw e;
   // Ingen plads til at gemme filen. Så bruges den fra hukommelsen, til siden lukkes.
   const r=await fetch('https://huggingface.co/'+FILE.repo+'/resolve/main/'+FILE.file);if(!r.ok)throw Error('download '+r.status);
   await w.loadModel([await r.blob()],{n_ctx:1024})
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
async function route(op,m,call,onPart){
 const so=m.a==='so'||m.b==='so',other=m.a==='so'?m.b:m.a;
 if(op==='hear'&&tight)await closeSomali();
 if(op==='speech'&&tight)return call('keep',m,onPart);
 if(op==='words'&&so){if(tight)await call('rest',{});if(other!=='en')await call('words',{a:other,b:'en'},onPart);await openSomali(onPart);return true}
 if(op!=='translate'||!so)return call(op,m,onPart);
 if(m.a==='so'){if(tight)await call('rest',{});const en=await somali(m.text,'so',onPart);return other==='en'?en:call('translate',{text:en,a:'en',b:other},onPart)}
 const en=other==='en'?m.text:await call('translate',{text:m.text,a:other,b:'en'},onPart);
 if(tight)await call('rest',{});
 return somali(en,'en',onPart)
}
