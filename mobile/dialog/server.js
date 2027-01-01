// Forbindelsen til Microsofts tale, oversættelse og stemmer. Nøglerne ligger kun på serveren.
// Lyd og tekst gemmes ikke og skrives ikke i logfiler. Kun opdigtede eksempler, indtil der er en databehandleraftale.
const crypto=require('node:crypto');
const {languages,locales}=require('./core');
const voices=['so-SO-UbaxNeural','ar-SA-ZariyahNeural','da-DK-ChristelNeural','en-GB-SoniaNeural'];
const regions=['northeurope','westeurope','swedencentral','francecentral','germanywestcentral','norwayeast'];
class Refused extends Error{constructor(status,code){super(code);this.status=status;this.code=code}}
const same=(a,b)=>{const h=v=>crypto.createHash('sha256').update(String(v)).digest();return crypto.timingSafeEqual(h(a),h(b))};
const xml=s=>s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'})[c]);
function wav(pcm){
 const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+pcm.length,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(16000,24);h.writeUInt32LE(32000,28);h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(pcm.length,40);
 return Buffer.concat([h,pcm]);
}
// Bekræftede medicinnavne låses, så oversætteren ikke kan ændre dem.
function locked(text,terms){
 let out='',from=0;
 for(const t of [...terms].sort((a,b)=>a.at-b.at)){if(t.at<from||t.end>text.length||t.end<=t.at)continue;out+=xml(text.slice(from,t.at))+'<mstrans:dictionary translation="'+xml(t.to)+'">'+xml(text.slice(t.at,t.end))+'</mstrans:dictionary>';from=t.end}
 return out+xml(text.slice(from));
}
const unxml=s=>s.replace(/<[^>]*>/g,'').replace(/&(lt|gt|quot|apos|#39|amp);/g,(m,k)=>({lt:'<',gt:'>',quot:'"',apos:"'",'#39':"'",amp:'&'})[k]);
const open=(env=process.env)=>!!env.DIALOG_CODE&&env.DIALOG_CODE.length>=8&&!!env.SPEECH_KEY&&!!env.TRANSLATOR_KEY&&regions.includes(env.AZURE_REGION);
async function turn(body,env=process.env,send=fetch){
 const {DIALOG_CODE:code,SPEECH_KEY:speech,TRANSLATOR_KEY:translator,AZURE_REGION:region}=env;
 if(!open(env))throw new Refused(503,'setup');
 if(!body||typeof body!=='object'||!same(body.code??'',code))throw new Refused(403,'code');
 const lang=v=>{const i=languages.indexOf(v);if(i<0)throw new Refused(400,'input');return i};
 const go=async(url,init)=>{let r;try{r=await send(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(25000),...init})}catch{throw new Refused(502,'service')}if(r.status===429||r.status===403)throw new Refused(429,'quota');if(!r.ok)throw new Refused(502,'service');return r};
 const words=v=>{if(typeof v!=='string'||!v.trim()||v.length>400)throw new Refused(400,'input');return v.trim()===v?v:v.trim()};
 if(body.op==='ready')return {value:true};
 if(body.op==='hear'){
  const a=lang(body.lang);if(typeof body.audio!=='string'||body.audio.length>1500000)throw new Refused(400,'input');
  const pcm=Buffer.from(body.audio,'base64');if(pcm.length<3200||pcm.length%2)throw new Refused(400,'input');
  const d=await (await go('https://'+region+'.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language='+locales[a]+'&format=detailed&profanity=raw',{headers:{'Ocp-Apim-Subscription-Key':speech,'Content-Type':'audio/wav; codecs=audio/pcm; samplerate=16000',Accept:'application/json'},body:wav(pcm)})).json();
  const best=d.NBest?.[0];return {value:{text:(d.RecognitionStatus==='Success'&&(best?.Display||d.DisplayText)||'').trim(),confidence:best?.Confidence??0}};
 }
 if(body.op==='translate'){
  const a=lang(body.a),b=lang(body.b),text=words(body.text);if(a===b)throw new Refused(400,'input');
  const terms=(Array.isArray(body.terms)?body.terms:[]).slice(0,10).filter(t=>Number.isInteger(t?.at)&&Number.isInteger(t.end)&&t.at>=0&&typeof t.to==='string'&&t.to.length<80);
  const d=await (await go('https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&textType=html&from='+languages[a]+'&to='+languages[b],{headers:{'Content-Type':'application/json','Ocp-Apim-Subscription-Key':translator,'Ocp-Apim-Subscription-Region':region},body:JSON.stringify([{Text:locked(text,terms)}])})).json();
  const out=d?.[0]?.translations?.[0]?.text;if(!out?.trim())throw new Refused(502,'service');return {value:unxml(out).trim()};
 }
 if(body.op==='speak'){
  const a=lang(body.lang),text=words(body.text);
  const r=await go('https://'+region+'.tts.speech.microsoft.com/cognitiveservices/v1',{headers:{'Ocp-Apim-Subscription-Key':speech,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'SomaliMed'},body:'<speak version="1.0" xml:lang="'+locales[a]+'"><voice name="'+voices[a]+'"><prosody rate="-8%">'+xml(text)+'</prosody></voice></speak>'});
  return {value:Buffer.from(await r.arrayBuffer()).toString('base64')};
 }
 throw new Refused(400,'input');
}
module.exports={turn,open,locked,wav,Refused};
