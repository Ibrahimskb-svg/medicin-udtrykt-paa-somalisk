// Private F0 evaluation. Verify the resource tier in Azure before enabling.
const {pcm}=require('./voice.cjs')
const {locales,wrongScript,isolated}=require('./core')
const catalog=require('./names.json')
async function transcribe(bytes,a,config=process.env,send=fetch){
 const {SPEECH_HOST:host,SPEECH_KEY:key,SPEECH_TIER:tier}=config
 if(tier!=='F0'||!key||!/^https:\/\/[a-z0-9-]+\.cognitiveservices\.azure\.com$/.test(host))throw Error('Confirm F0 resource and set Speech credentials')
 if(!Number.isInteger(a)||!locales[a])throw Error('Unsupported language')
 pcm(bytes)
 const r=await send(host+'/stt/speech/recognition/conversation/cognitiveservices/v1?language='+locales[a]+'&format=simple',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),body:bytes,
  headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000',Accept:'application/json'}
 })
 if(!r.ok)throw Error('Speech HTTP '+r.status)
 const data=await r.json()
 if(data.RecognitionStatus!=='Success'||!data.DisplayText?.trim())throw Error('No speech match')
 const heard=data.DisplayText.trim()
 const candidate=isolated(heard,catalog)
 if(candidate)return {heard,candidate:candidate.slug,requiresConfirmation:true}
 if(wrongScript(heard,a))throw Error('Uncertain script')
 return {heard,requiresConfirmation:true}
}
module.exports={transcribe}
