// Private test harness. Only fictional examples. Never publish credentials to Expo.
const http=require('node:http')
const {languages,locales}=require('./core')
const catalog=require('./names.json')
function vocabulary(a){
 const terms=catalog.flatMap(m=>[m.names.da,m.names[languages[a]]])
 return [...new Set(terms.map(v=>v.split(' (')[0]))]
}
const {SPEECH_HOST,SPEECH_KEY,TRANSLATOR_KEY,REGION,DIALOG_TOKEN}=process.env
async function processTurn({audio,text,a,b,hints=false},send=fetch){
 if(!locales[a]||!Number.isInteger(a))throw Error()
 let response
 const signal=AbortSignal.timeout(20000)
 if(audio){
  if(typeof audio!=='string'||audio.length>1500000||!/^https:\/\/[a-z0-9-]+\.cognitiveservices\.azure\.com$/.test(SPEECH_HOST))throw Error()
  const body=new FormData()
  const bytes=Buffer.from(audio,'base64')
  const wav=bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WAVE'
  body.append('audio',new Blob([bytes],{type:wav?'audio/wav':'audio/mp4'}),wav?'turn.wav':'turn.m4a')
  body.append('definition',JSON.stringify({locales:[locales[a]],...(hints?{phraseList:{phrases:vocabulary(a)}}:{})}))
  response=await send(SPEECH_HOST+'/speechtotext/transcriptions:transcribe?api-version=2025-10-15',{method:'POST',signal,headers:{'Ocp-Apim-Subscription-Key':SPEECH_KEY},body})
 }else{
  if(!Number.isInteger(b)||!languages[b]||a===b||typeof text!=='string'||!text.trim()||text.length>400)throw Error()
  response=await send('https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&from='+languages[a]+'&to='+languages[b],{method:'POST',signal,headers:{'Content-Type':'application/json','Ocp-Apim-Subscription-Key':TRANSLATOR_KEY,'Ocp-Apim-Subscription-Region':REGION},body:JSON.stringify([{Text:text}])})
 }
 if(!response.ok)throw Error()
 const data=await response.json()
 const result=audio?data.combinedPhrases?.map(p=>p.text).join(' '):data[0]?.translations?.[0]?.text
 if(!result?.trim())throw Error()
 return result
}
module.exports={processTurn,vocabulary}
if(require.main===module){
 if(!DIALOG_TOKEN||DIALOG_TOKEN.length<32||!SPEECH_KEY||!TRANSLATOR_KEY||!REGION||!SPEECH_HOST)throw Error('Missing private test configuration')
 http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  if(req.method!=='POST'||req.url!=='/turn'||req.headers.authorization!=='Bearer '+DIALOG_TOKEN)return res.writeHead(403).end()
  try{
   let raw=''
   req.setEncoding('utf8')
   for await(const part of req){raw+=part;if(raw.length>1600000)throw Error()}
   res.end(JSON.stringify({result:await processTurn(JSON.parse(raw))}))
  }catch{res.writeHead(400).end('{}')}
 }).listen(8787,'127.0.0.1')
}
