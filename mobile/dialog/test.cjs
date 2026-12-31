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
