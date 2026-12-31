const http=require('node:http')
const {languages}=require('./core')
function pcm(buf){
 if(buf.toString('ascii',0,4)!=='RIFF'||buf.toString('ascii',8,12)!=='WAVE')throw Error('wav')
 let valid=false
 for(let i=12;i+8<=buf.length;){
  const tag=buf.toString('ascii',i,i+4),size=buf.readUInt32LE(i+4)
  i+=8
  if(i+size>buf.length)throw Error('size')
  if(tag==='fmt ')valid=buf.readUInt16LE(i)===1&&buf.readUInt16LE(i+2)===1&&buf.readUInt32LE(i+4)===16000&&buf.readUInt16LE(i+14)===16
  if(tag==='data'&&valid&&size>=9600&&size<=550000){
   const floats=new Float32Array(size>>1)
   let power=0
   for(let j=0;j<floats.length;j++){floats[j]=buf.readInt16LE(i+2*j)/32768;power+=floats[j]**2}
   if(power/floats.length<0.000002)throw Error('silence')
   return floats
  }
  i+=size+(size%2)
 }
 throw Error('format')
}
function server(key,recognize){
 let busy=false
 return http.createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  if(!key||req.headers.authorization!=='Bearer '+key)return res.writeHead(403).end()
  if(req.url==='/ready')return res.end('{}')
  if(req.url!=='/turn'||req.method!=='POST'||busy)return res.writeHead(409).end()
  busy=true
  try{
   let raw=''
   for await(const part of req){raw+=part;if(raw.length>800000)throw Error()}
   const {a,audio}=JSON.parse(raw)
   if(!Number.isInteger(a)||!languages[a]||typeof audio!=='string')throw Error()
   const result=(await recognize(pcm(Buffer.from(audio,'base64')),languages[a])).text.trim()
   if(!result)throw Error()
   res.end(JSON.stringify({result}))
  }catch{res.writeHead(422).end('{}')}finally{busy=false}
 })
}
module.exports={server,pcm}
if(require.main===module)(async()=>{
 const {pipeline}=await import('@huggingface/transformers')
 const pipe=await pipeline('automatic-speech-recognition','onnx-community/whisper-base-ONNX',{dtype:'q8',device:'cpu'})
 server(process.env.VOICE_SECRET,(audio,language)=>pipe(audio,{language,task:'transcribe',max_new_tokens:80})).listen(8094,process.env.VOICE_IP,()=>console.log('Mikrofon klar til fiktive testeksempler'))
})().catch(e=>{console.error('Talemodel kunne ikke starte:',e.message);process.exitCode=1})
