// Tale og oversættelse, der regnes ud på telefonen. Koden kører i en skjult webside (WebView),
// ligesom kameraets tekstlæsning. Lyd og tekst forlader ikke telefonen. Kun selve modelfilerne hentes.
// Tale: Meta Omnilingual ASR 300M CTC (Apache 2.0). Oversættelse: Opus-MT (Apache 2.0) og M2M100 (MIT).
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const TF='https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js';
const ASR='https://huggingface.co/csukuangfj/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12/resolve/main/';
const STORE='somalimed-dialog-1';
let asr=null,tokens=null,tf=null;
const pipes=new Map();
async function download(url,onProgress){
 let store=null;
 try{store=await caches.open(STORE)}catch{}
 const hit=await store?.match(url);
 if(hit)return new Uint8Array(await hit.arrayBuffer());
 const r=await fetch(url);
 if(!r.ok)throw Error('download '+r.status);
 const total=Number(r.headers.get('content-length'))||0,reader=r.body.getReader();
 let data=new Uint8Array(total||1<<20),n=0;
 for(;;){
  const {done,value}=await reader.read();if(done)break;
  if(n+value.length>data.length){const next=new Uint8Array(Math.max(data.length*2,n+value.length));next.set(data.subarray(0,n));data=next}
  data.set(value,n);n+=value.length;
  onProgress?.(n,total);
 }
 if(total&&n!==total)throw Error('download incomplete');
 data=data.subarray(0,n);
 try{await store?.put(url,new Response(data))}catch{}
 return data;
}
async function loadSpeech(onProgress){
 if(asr)return;
 const ort=await import(ORT+'ort.wasm.min.mjs');
 ort.env.wasm.wasmPaths=ORT;ort.env.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;
 const text=new TextDecoder().decode(await download(ASR+'tokens.txt'));
 const table=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const m=/^(.*?)\s*(\d+)\s*$/.exec(line);
  if(m)table[Number(m[2])]=m[1]===''?' ':m[1];
 }
 const bytes=await download(ASR+'model.int8.onnx',onProgress);
 const session=await ort.InferenceSession.create(bytes,{executionProviders:['wasm'],graphOptimizationLevel:'basic'});
 asr={ort,session};tokens=table;
}
// Grådig CTC. Giver også en sikkerhed: hvor sikker modellen var på de tegn, den valgte.
async function recognize(samples){
 let mean=0;for(const v of samples)mean+=v;mean/=samples.length;
 let power=0;for(const v of samples)power+=(v-mean)**2;power/=samples.length;
 const x=new Float32Array(samples.length),d=Math.sqrt(power+1e-5);
 for(let i=0;i<x.length;i++)x[i]=(samples[i]-mean)/d;
 const {ort,session}=asr;
 const out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',x,[1,x.length])});
 const t=out[session.outputNames[0]],[,T,V]=t.dims,p=t.data;
 let last=0,text='',sum=0,count=0;
 for(let i=0;i<T;i++){
  let best=0,top=-Infinity;const o=i*V;
  for(let j=0;j<V;j++)if(p[o+j]>top){top=p[o+j];best=j}
  if(best!==0&&best!==last){
   let z=0;for(let j=0;j<V;j++)z+=Math.exp(p[o+j]-top);
   sum+=1/z;count++;text+=tokens[best]??'';
  }
  last=best;
 }
 return {text:text.replace(/\s+/g,' ').trim(),confidence:count?sum/count:0};
}
// En telefon har ikke plads til alle modeller på én gang. Den store somaliske model får pladsen alene.
const small=/iPhone|iPad|iPod|Android/.test(navigator.userAgent)||navigator.maxTouchPoints>1;
const BIG='Xenova/m2m100_418M',OPUS=(a,b)=>'Xenova/opus-mt-'+a+'-'+b;
async function dropSpeech(){const s=asr?.session;asr=null;await s?.release?.()}
async function dropPipes(keep=[]){for(const [k,p] of pipes)if(!keep.includes(k)){pipes.delete(k);await p.dispose?.()}}
const plan=(a,b)=>a==='so'||b==='so'?[{model:BIG,options:{src_lang:a,tgt_lang:b}}]:a==='en'||b==='en'?[step(a,b)]:[step(a,'en'),step('en',b)];
const step=(a,b)=>({model:OPUS(a,b),options:{},prefix:b==='ar'?'>>ara<< ':''});
async function pipe(model,onProgress){
 if(!tf){tf=await import(TF);tf.env.allowLocalModels=false}
 if(!pipes.has(model)){
  const files=new Map();
  pipes.set(model,await tf.pipeline('translation',model,{dtype:'q8',device:'wasm',progress_callback:e=>{if(e.status==='progress'){files.set(e.file,[e.loaded,e.total]);let a=0,b=0;for(const [x,y] of files.values()){a+=x;b+=y}onProgress?.(a,b)}}}));
 }
 return pipes.get(model);
}
async function translate(text,a,b,onProgress){
 const steps=plan(a,b);
 if(small&&steps[0].model===BIG){await dropSpeech();await dropPipes([BIG])}
 for(const s of steps){const p=await pipe(s.model,onProgress),r=await p((s.prefix||'')+text,{max_new_tokens:200,num_beams:1,...s.options});text=r[0].translation_text.trim()}
 return text;
}
async function hear(samples,onProgress){
 if(small&&pipes.has(BIG))await dropPipes();
 await loadSpeech(onProgress);
 return recognize(samples);
}
const ops={
 speech:(m,p)=>loadSpeech(p).then(()=>true),
 words:async(m,p)=>{for(const s of [...plan(m.a,m.b),...plan(m.b,m.a)])await pipe(s.model,p);return true},
 hear:(m,p)=>{const raw=atob(m.audio),n=raw.length>>1,x=new Float32Array(n);for(let i=0;i<n;i++){const v=raw.charCodeAt(2*i)|raw.charCodeAt(2*i+1)<<8;x[i]=(v>32767?v-65536:v)/32768}return hear(x,p)},
 translate:(m,p)=>translate(m.text,m.a,m.b,p)
};
