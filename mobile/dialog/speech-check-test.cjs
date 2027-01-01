const assert=require('node:assert/strict')
process.env.SPEECH_HOST='https://demo.cognitiveservices.azure.com'
process.env.SPEECH_KEY='mock'
const {evaluate}=require('./speech-check.cjs')
const {vocabulary}=require('./service.cjs')
for(let a=0;a<4;a++){
 const words=vocabulary(a)
 assert.ok(words.includes('Atorvastatin')&&words.includes('Amlodipin'))
 assert.equal(words.length,new Set(words).size)
}
assert.ok(vocabulary(1).includes('أتورفاستاتين'))
let count=0
evaluate(process.argv[2],async(url,opts)=>{
 const payload=opts.body
 const definition=JSON.parse(payload.get('definition'))
 const file=payload.get('audio')
 assert.equal(file.type,'audio/wav')
 assert.equal(file.name,'turn.wav')
 assert.equal(definition.locales[0],count<4?'so-SO':'ar-SA')
 assert.equal(Boolean(definition.phraseList),Boolean(count%2))
 assert.ok(file.size>300000)
 count++
 return {ok:true,json:async()=>({combinedPhrases:[{text:'mock'}]})}
}).then(rows=>{assert.equal(count,8);assert.equal(rows.length,8);console.log('Eight WAV request checks passed with simulated responses')})
