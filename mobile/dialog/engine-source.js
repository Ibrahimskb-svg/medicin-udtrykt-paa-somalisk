// Tale og oversættelse, der regnes ud på telefonen. Koden kører i en skjult webside (WebView),
// ligesom kameraets tekstlæsning. Lyd og tekst forlader ikke telefonen. Kun selve modelfilerne hentes.
// Tale: Meta Omnilingual ASR 300M CTC (Apache 2.0). Oversættelse: Opus-MT (Apache 2.0). Somalisk ligger i somali-source.js.
const ORT='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
const TF='https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js';
const ASR='https://huggingface.co/csukuangfj/sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12/resolve/main/';
const STORE='somalimed-dialog-1';
let asr=null,tokens=null,tf=null,kept=false;
const pipes=new Map();
async function download(url,onProgress){
 let store=null;
 try{store=await caches.open(STORE)}catch{}
 const hit=await store?.match(url);
 if(hit){kept=true;return new Uint8Array(await hit.arrayBuffer())}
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
 try{await store.put(url,new Response(data));kept=true}catch{kept=false}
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
// Kun sprogets egne bogstaver må vælges. Ellers blander modellen skrifter, når der tales hurtigt.
const scripts={};
function letters(arabic){return scripts[arabic]||=Uint8Array.from({length:tokens.length},(_,i)=>i===0||tokens[i]===' '||(arabic?/^[\u0621-\u0652\u0670-\u06d3]$/:/^[a-zæøåäöéü'’-]$/).test(tokens[i]??'')?1:0)}
// Trækker lyden ud uden at gøre stemmen dybere (WSOLA). Hurtig tale bliver da til at forstå for modellen.
function slower(x,rate){
 const N=640,H=320,A=Math.round(H*rate),seek=160,out=new Float32Array(Math.floor(x.length/rate)+N),win=Float32Array.from({length:N},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/N));
 let at=0;
 for(let k=0;;k++){
  const want=k*A,to=k*H;if(want+N+seek>=x.length||to+N>=out.length)break;
  let best=want;
  if(k){
   let top=-Infinity;const ref=at+H;
   for(let c=Math.max(0,want-seek);c<=want+seek;c+=4){let dot=0,e=1e-6;for(let i=0;i<H;i+=2){dot+=x[c+i]*x[ref+i];e+=x[c+i]*x[c+i]}const v=dot/Math.sqrt(e);if(v>top){top=v;best=c}}
  }
  for(let i=0;i<N;i++)out[to+i]+=x[best+i]*win[i];
  at=best;
 }
 return out;
}
async function listen(samples){
 let mean=0;for(const v of samples)mean+=v;mean/=samples.length;
 let power=0;for(const v of samples)power+=(v-mean)**2;power/=samples.length;
 const x=new Float32Array(samples.length),d=Math.sqrt(power+1e-5);
 for(let i=0;i<x.length;i++)x[i]=(samples[i]-mean)/d;
 const {ort,session}=asr,out=await session.run({[session.inputNames[0]]:new ort.Tensor('float32',x,[1,x.length])}),t=out[session.outputNames[0]];
 return {T:t.dims[1],V:t.dims[2],p:t.data};
}
// Grådig CTC. Giver også en sikkerhed: hvor sikker modellen var på de tegn, den valgte.
function read({T,V,p},arabic){
 const ok=letters(arabic),peak=new Float32Array(T);
 let last=0,text='',sum=0,count=0,part=[],weakest=1;
 // Ét mumlet ord skjuler sig i et pænt gennemsnit. Derfor måles hvert ord for sig.
 const word=()=>{if(part.length>2)weakest=Math.min(weakest,part.reduce((a,b)=>a+b)/part.length);part=[]};
 for(let i=0;i<T;i++){
  let best=0,top=-Infinity;const o=i*V;
  for(let j=0;j<V;j++)if(ok[j]&&p[o+j]>top){top=p[o+j];best=j}
  peak[i]=top;
  if(best!==0&&best!==last){
   let z=0;for(let j=0;j<V;j++)z+=Math.exp(p[o+j]-top);
   sum+=1/z;count++;const c=tokens[best]??'';text+=c;if(/^\s/.test(c))word();if(c.trim())part.push(1/z);
  }
  last=best;
 }
 word();
 return {text:text.replace(/\s+/g,' ').trim(),confidence:count?sum/count:0,weakest,peak};
}
// Hvor godt passer en kendt sætning på lyden? 0 er perfekt. Den må gerne stå midt i noget andet.
let index=null;
function fit({T,V,p},peak,phrase,arabic){
 index||=new Map(tokens.map((c,i)=>[c,i]).reverse());
 const clean=arabic?phrase.replace(/[\u064b-\u0652\u0640]/g,'').replace(/[^\u0621-\u064a\s]/g,' '):phrase.toLowerCase().replace(/’/g,"'").replace(/[^a-zæøåäöéü' ]/g,' ');
 const k=[];for(const c of clean.replace(/\s+/g,' ').trim()){const id=index.get(c);if(id!==undefined)k.push(id)}
 const L=k.length;if(L<5)return -99;
 const N=2*L-1;let a=new Float32Array(N).fill(-1e9),b=new Float32Array(N),top=-1e9;
 for(let t=0;t<T;t++){
  const o=t*V,m=peak[t];
  for(let i=0;i<N;i++){
   let v=a[i];if(i&&a[i-1]>v)v=a[i-1];
   if(!(i&1)&&i>1&&k[i>>1]!==k[(i>>1)-1]&&a[i-2]>v)v=a[i-2];
   if(!i&&v<0)v=0;
   b[i]=v+p[o+(i&1?0:k[i>>1])]-m;
  }
  [a,b]=[b,a];if(a[N-1]>top)top=a[N-1];
 }
 return top/L;
}
async function recognize(samples,{arabic=false,known=[],quick=false}={}){
 let net=await listen(samples),r=read(net,arabic);
 // Passer en kendt sætning allerede på det hele, er der ingen grund til at lytte igen.
 const sure=known.some(s=>s.length>8&&s.length>r.text.length*.8&&fit(net,r.peak,s,arabic)>-.15);
 if(!quick&&!sure&&r.confidence<.95){const n=await listen(slower(samples,.7)),q=read(n,arabic);if(q.confidence>r.confidence){net=n;r=q}}
 const {peak,...out}=r;
 out.found=known.map((s,i)=>[i,fit(net,peak,s,arabic)]).filter(x=>x[1]>-.7).sort((a,b)=>b[1]-a[1]).slice(0,12);
 return out;
}
const OPUS=(a,b)=>'Xenova/opus-mt-'+a+'-'+b;
// Talen lukkes kun, hvis filen er gemt. Ellers skulle den hentes igen hver gang.
async function rest(){if(kept){const s=asr?.session;asr=null;await s?.release?.()}for(const [k,p] of pipes){pipes.delete(k);await p.dispose?.()}}
const plan=(a,b)=>a==='en'||b==='en'?[step(a,b)]:[step(a,'en'),step('en',b)];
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
 for(const s of steps){const p=await pipe(s.model,onProgress),r=await p((s.prefix||'')+text,{max_new_tokens:200,num_beams:1,...s.options});text=r[0].translation_text.trim()}
 return text;
}
async function hear(samples,onProgress,how){
 await loadSpeech(onProgress);
 return recognize(samples,how);
}
const ops={
 keep:(m,p)=>asr?true:download(ASR+'model.int8.onnx',p).then(()=>true),
 rest:()=>rest().then(()=>true),
 speech:(m,p)=>loadSpeech(p).then(()=>true),
 words:async(m,p)=>{for(const s of [...plan(m.a,m.b),...plan(m.b,m.a)])await pipe(s.model,p);return true},
 hear:(m,p)=>{const raw=atob(m.audio),n=raw.length>>1,x=new Float32Array(n);for(let i=0;i<n;i++){const v=raw.charCodeAt(2*i)|raw.charCodeAt(2*i+1)<<8;x[i]=(v>32767?v-65536:v)/32768}return hear(x,p,{arabic:m.lang===1,known:m.known,quick:m.quick})},
 translate:(m,p)=>translate(m.text,m.a,m.b,p)
};
