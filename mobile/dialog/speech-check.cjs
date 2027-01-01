// Private evaluation only. Never called by the app. No patient recordings.
const fs=require('node:fs')
const path=require('node:path')
const {pcm}=require('./voice.cjs')
const {processTurn}=require('./service.cjs')
const {languages,wrongScript,find}=require('./core')
const meds=require('./names.json')
const clips=['Atorvastatin','Amlodipin','Atorvastatin-arabisk','Amlodipin-arabisk']
async function evaluate(folder,send,live=false){
 const rows=[]
 for(const file of clips){
  const audio=fs.readFileSync(path.join(folder,file+'.wav'))
  const samples=pcm(audio),a=file.endsWith('-arabisk')?1:0
  const info={file,language:languages[a],seconds:samples.length/16000}
  if(!send&&!live){rows.push({...info,recognition:'not run'});continue}
  if(live){
   const result=await require('./short-speech.cjs').transcribe(audio,a)
   rows.push({...info,...result})
   continue
  }
  for(const hints of [false,true]){
   const start=Date.now()
   const text=await processTurn({audio:audio.toString('base64'),a,hints},send)
   const candidates=find(text,meds).map(m=>m.slug)
   rows.push({...info,hints,ms:Date.now()-start,wrongScript:wrongScript(text,a),candidates,text})
  }
 }
 return rows
}
module.exports={evaluate}
if(require.main===module){
 const live=process.argv[3]==='--send-public-clips-to-f0'
 if(live&&(!process.env.SPEECH_HOST||!process.env.SPEECH_KEY))throw Error('Missing Azure Speech credentials')
 evaluate(process.argv[2],undefined,live).then(rows=>console.log(JSON.stringify(rows,null,2))).catch(()=>{console.error('Evaluation incomplete. Check files, service configuration and region.');process.exitCode=1})
}
