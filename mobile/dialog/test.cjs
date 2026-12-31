const assert=require('node:assert/strict')
const {phrases,local,matches}=require('./core')
const meds=require('../med.json')
assert.equal(meds.length,25)
let count=0
for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){
 for(const p of phrases){assert.ok(p[b]);assert.equal(local(' '+p[a],a,b),p[b]);count++}
}
for(const m of meds)assert.ok(matches(m.slug,meds).includes(m))
assert.equal(matches('morfin',meds).length,2)
assert.equal(matches('أتورفاستاتين',meds)[0].slug,'atorvastatin')
assert.equal(matches('atovastatin',meds)[0].slug,'atorvastatin')
assert.equal(local('Jeg leder ikke efter Atorvastatin.',2,0),undefined)
assert.equal(local('Atorvastatin 40 mg',2,1),undefined)
console.log(count,'phrase routes, 25 names, ambiguity, Arabic, typo and rejection checks passed')
process.env.SPEECH_HOST='https://demo.cognitiveservices.azure.com'
const {processTurn}=require('./service.cjs')
;(async()=>{
 for(let a=0;a<4;a++){
  assert.equal(await processTurn({a,audio:'YQ=='},async(url,o)=>{
   assert.equal(JSON.parse(o.body.get('definition')).locales[0],require('./core').locales[a])
   return {ok:true,json:async()=>({combinedPhrases:[{text:'demo'}]})}
  }),'demo')
  for(let b=0;b<4;b++)if(a!==b)assert.equal(await processTurn({a,b,text:'hello'},async(url,o)=>{
   assert.ok(url.endsWith('from='+require('./core').languages[a]+'&to='+require('./core').languages[b]))
   return {ok:true,json:async()=>[{translations:[{text:'ok'}]}]}
  }),'ok')
 }
 await assert.rejects(processTurn({a:0,b:2,text:'x'},async()=>({ok:false})))
 console.log('4 transcription and 12 translation routes passed with mocks')
})()
for(const s of ['١٠ ملغ','٥','20mg','qiyaas','one tablet','dosis'])assert.ok(require('./core').caution(s))
assert.deepEqual(matches('Jeg skal bruge Atvastatin demod kolesterolen',meds).map(m=>m.slug),['atorvastatin'])
assert.deepEqual(matches('kolesterol',meds),[])
for(const m of meds)for(const name of Object.values(m.names))if(!name.startsWith('أسبرين'))assert.ok(matches(name,meds).includes(m),name)
console.log('Atvastatin, no symptom-only guess and all localized labels passed')
assert.deepEqual(matches('أسبرين',meds),[])
const {review}=require('./core')
for(const x of ['ikke atorvastatin','لا أريد أتورفاستاتين','ma rabo atorvastatin','not Atvastatin','Atvastatin ٤٠','morfin','metformin og atorvastatin']){
 assert.ok(review(x,meds).blocked,x)
 assert.deepEqual(review(x,meds).suggestions,[])
}
assert.equal(review('Jeg skal bruge Atvastatin demod kolesterolen',meds).suggestions[0].slug,'atorvastatin')
console.log('8 confirmation and stop checks passed')
for(const word of ['atorvastatni','metformn','amlodipinn','أتورفاستاتن'])assert.equal(review(word,meds).suggestions.length,1,word)
assert.ok(review('ikke atorvastatni',meds).blocked)
assert.ok(review('metformn og atorvastatin',meds).blocked)
assert.equal(review('kolesterolen',meds).suggestions.length,0)
const {server,pcm}=require('./voice.cjs')
const wav=Buffer.alloc(16044)
wav.write('RIFF');wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(16000,24);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(16000,40)
assert.throws(()=>pcm(wav))
wav.fill(12,44)
assert.equal(pcm(wav).length,8000)
const srv=server('test',async(samples,language)=>({text:language}))
srv.listen(0,'127.0.0.1',async()=>{
 try{
 const url='http://127.0.0.1:'+srv.address().port+'/turn'
 assert.equal((await fetch(url)).status,403)
 for(let a=0;a<4;a++){
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Bearer test'},body:JSON.stringify({a,audio:wav.toString('base64')})})
 assert.equal((await r.json()).result,require('./core').languages[a])
 }
 console.log('Local voice transport OK with mock audio and recognizer')
 }finally{srv.close()}
})
for(const m of meds)for(const l of require('./core').languages){
 const t=m.translations[l]
 assert.ok((t.useList||[t.introBox]).every(s=>typeof s==='string'&&s.trim()),m.slug+l)
}
console.log('100 medicine and language combinations populated')
const {wrongScript,translateSafe}=require('./core')
assert.ok(wrongScript('أبحث عن',0))
assert.ok(!wrongScript('أبحث عن',1))
assert.ok(!wrongScript('Waxaan raadinayaa',0))
assert.equal(translateSafe('Waxaan raadinayaa Metformin',0,2,meds),'Jeg leder efter Metformin.')
assert.equal(translateSafe('Hvad bruges Metformin til?',2,0,meds),'Maxaa loo isticmaalaa Metformin?')
assert.equal(translateSafe('Waxaan raadinayaa Atorvastatin.',0,2,meds),'Jeg leder efter Atorvastatin.')
assert.equal(translateSafe('Jeg leder ikke efter Metformin',2,0,meds),'')
assert.equal(translateSafe('أبحث عن أتورفاستاتين',0,2,meds),'')
assert.equal(translateSafe('Waxaan raadinayaa Metformin 500 mg',0,2,meds),'')
const arabic=server('secret',async()=>({text:'أبحث عن الدواء'}))
arabic.listen(0,'127.0.0.1',async()=>{
 try{
 const url='http://127.0.0.1:'+arabic.address().port
 const headers={Authorization:'Bearer secret'}
 assert.equal((await (await fetch(url+'/ready',{headers})).json()).ready,true)
 for(const a of [0,1,2,3]){
 const r=await fetch(url+'/turn',{method:'POST',headers,body:JSON.stringify({a,audio:wav.toString('base64')})})
 assert.equal(r.status,a===1?200:422)
 if(a!==1)assert.equal((await r.json()).reason,'script')
 }
 console.log('Ready signal and script filtering passed')
 }finally{arabic.close()}
})
const {isolated}=require('./core')
for(const x of ['أتورفاستاتين','اتورفاستاتين','أتورڤاستاتين','Atorvastatin','Atvastatin'])assert.equal(isolated(x,meds)?.slug,'atorvastatin')
for(const x of ['لا أريد أتورفاستاتين','أتورفاستاتين ٤٠','مورفين','دواء','atorvastatin metformin'])assert.equal(isolated(x,meds),null)
assert.equal(translateSafe('Kan du lede efter atorvastatin for mig?',2,0,meds),'Ma ii raadin kartaa Atorvastatin?')
const spoken=server('secret',async()=>({text:'أتورفاستاتين'}))
spoken.listen(0,'127.0.0.1',async()=>{
 try{
 const r=await fetch('http://127.0.0.1:'+spoken.address().port+'/turn',{method:'POST',headers:{Authorization:'Bearer secret'},body:JSON.stringify({a:0,audio:wav.toString('base64')})})
 assert.equal((await r.json()).candidate,'atorvastatin')
 console.log('Arabic spelling in Somali mode yields confirmation only')
 }finally{spoken.close()}
})
for(const word of ['Amlodipin','Amlodipine','أملوديبين','املوديبين','أملو ديبين'])assert.equal(isolated(word,meds)?.slug,'amlodipin')
assert.equal(translateSafe('Amlodipin',0,2,meds),'Amlodipin')
assert.equal(translateSafe('أنا أرغب في الأكل',1,2,meds),'Jeg har lyst til at spise.')
assert.equal(translateSafe('أنا أتوىستين',1,2,meds),'')
assert.equal(isolated('أنا أتوىستين',meds),null)
