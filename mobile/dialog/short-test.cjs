const assert=require('node:assert/strict')
const {transcribe}=require('./short-speech.cjs')
const config={SPEECH_TIER:'F0',SPEECH_HOST:'https://demo.cognitiveservices.azure.com',SPEECH_KEY:'mock'}
const b=Buffer.alloc(32044)
b.write('RIFF');b.writeUInt32LE(32036,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(16000,24);b.writeUInt32LE(32000,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(32000,40)
for(let i=0;i<16000;i++)b.writeInt16LE(Math.round(6000*Math.sin(i/8)),44+2*i)
;(async()=>{
 let calls=0
 const mock=async(url,o)=>{
  assert.ok(url.includes('/stt/speech/recognition/conversation/cognitiveservices/v1?language='+['so-SO','ar-SA','da-DK','en-GB'][calls++]))
  assert.equal(o.body,b)
  return {ok:true,json:async()=>({RecognitionStatus:'Success',DisplayText:'أتورفاستاتين'})}
 }
 for(let a=0;a<4;a++)assert.equal((await transcribe(b,a,config,mock)).candidate,'atorvastatin')
 for(const tier of ['S0','',undefined])await assert.rejects(transcribe(b,0,{...config,SPEECH_TIER:tier},mock))
 await assert.rejects(transcribe(Buffer.alloc(20),0,config,mock))
 assert.equal(calls,4)
 let requests=0
 await assert.rejects(transcribe(b,0,config,async()=>{requests++;return {ok:false,status:429}}),/429/)
 assert.equal(requests,1)
 console.log('Mock short audio routes, tier gate, WAV validation, quota stop OK')
})()
