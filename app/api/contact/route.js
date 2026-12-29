import {createHash,randomUUID} from 'node:crypto'
import {sign} from './proof'
const endpoint='https://ibrahimdh.dk/wp-json/somalimed/v1/contact'
const attempts = new Map()
const categories = { praise: 'Ros', criticism: 'Ris', suggestion: 'Forslag', testimonial: 'Oplevelse til godkendelse' }
async function ready() {
  if(!sign('check'))return false
  try {
    const res=await fetch(endpoint,{redirect:'error',cache:'no-store',signal:AbortSignal.timeout(4500)})
    const data=await res.json()
    return res.ok && data.somalimed===1 && data.ok===true
  } catch {return false}
}
export async function GET() {
  return Response.json({ready: await ready()}, {headers:{'Cache-Control':'no-store'}})
}
export async function POST(req) {
  const fail = status => Response.json({ok:false},{status})
  if (!await ready()) return fail(503)
  if (req.headers.get('origin') !== new URL(req.url).origin || !req.headers.get('content-type')?.startsWith('application/json')) return fail(403)
  if (Number(req.headers.get('content-length')) > 32000) return fail(413)
  const data = await req.json().catch(()=>null)
  if (!data || !Object.hasOwn(categories,data.type) || data.website) return fail(400)
  for(const [key,max] of Object.entries({name:100,city:100,email:254,phone:40,msg:4000})) {
    if(typeof data[key] !== 'string' || data[key].length > max || (key !== 'msg' && /[\r\n]/.test(data[key]))) return fail(400)
  }
  const {name,city,email,phone,msg,type}=data
  if(!name.trim() || !city.trim() || !msg.trim() || (email && !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email))) return fail(400)
  const ip=req.headers.get('x-vercel-forwarded-for') || req.headers.get('x-real-ip') || 'local'
  const now=Date.now()
  if(email) {
    const bucket=createHash('sha256').update(email.toLowerCase()).digest('hex')
    if(attempts.get(bucket)?.until>now)return fail(429)
    attempts.set(bucket,{until:now+60000})
  }
  for(const [k,v] of attempts) if(v.until<=now) attempts.delete(k)
  const entry=attempts.get(ip) || {count:0,until:now+60000}
  if(++entry.count>4) return fail(429)
  attempts.set(ip,entry)
  try {
    const ack=email && email.toLowerCase()!=='ibrahim_skb@live.dk' ? receipt(data) : null
    const body=JSON.stringify({
      time:Math.floor(Date.now()/1000),id:randomUUID(),email,
      subject:'[SomaliMed] '+categories[type],
      text:['Navn: '+name,'By: '+city,'Mail: '+email,'Telefon: '+phone,'',msg].join('\n'),
      receipt:ack && {subject:ack.subject,html:ack.html}
    })
    const sig=sign(createHash('sha256').update(body).digest('hex'))
    if(!sig)return fail(503)
    const response=await fetch(endpoint,{method:'POST',body,redirect:'error',cache:'no-store',
      signal:AbortSignal.timeout(24000),headers:{'Content-Type':'application/json','X-SM-Proof':sig}})
    const result=await response.json()
    if(response.ok && result.somalimed===1 && result.ok===true) return Response.json({ok:true,receipt:result.receipt===true})
  } catch {}
  return fail(502)
}

const replies = {
 da:['Tak for din besked til SomaliMed','Kære','Tak, fordi du tog dig tid til at skrive til mig.','Jeg læser selv alle henvendelser og vender normalt tilbage inden for 1–2 hverdage.','Er der noget på siden, du savner eller synes, jeg kan forklare bedre? Du er velkommen til at svare direkte på denne mail. Undlad at sende CPR-nummer eller private helbredsoplysninger.','Med venlig hilsen','Farmakonom og stifter af SomaliMed'],
 en:['Thank you for contacting SomaliMed','Dear','Thank you for taking the time to write to me.','I read every message personally and usually reply within 1–2 working days.','Is anything missing or unclear on the site? You can reply directly to this email. Please leave out your CPR number and personal health details.','Kind regards','Pharmacy technician and founder of SomaliMed'],
 so:['Waad ku mahadsan tahay farriinta aad u dirtay SomaliMed','Salaan','Waad ku mahadsan tahay waqtiga aad u hurtay inaad ii soo qorto.','Aniga ayaa akhriya farriin kasta. Caadi ahaan waxaan kuugu soo jawaabaa hal ama laba maalmood oo shaqo gudahood.','Ma jiraan wax aad ka weyday bogga ama aad jeclaan lahayd inaan si fiican u sharaxo? Waxaad si toos ah uga jawaabi kartaa iimaylkan. Fadlan ha soo dirin lambarkaaga CPR ama xogtaada caafimaad ee gaarka ah.','Mahadsanid','Farsamayaqaan farmashiye ah iyo aasaasaha SomaliMed'],
 ar:['شكرًا لتواصلك مع SomaliMed','مرحبًا','شكرًا لك على تخصيص وقت للكتابة إليّ.','أقرأ كل رسالة بنفسي، وأردّ عادةً خلال يوم أو يومين من أيام العمل.','هل هناك ما ينقص الموقع أو ما تودّ أن أشرحه بشكل أوضح؟ يمكنك الرد مباشرةً على هذا البريد. يُرجى عدم إرسال رقمك الشخصي CPR أو معلوماتك الصحية الخاصة.','مع أطيب التحيات','فني صيدلة ومؤسس SomaliMed']
}
function receipt({language,name}) {
  const lang=Object.hasOwn(replies,language)?language:'da'
  const [subject,hello,thanks,timing,more,bye,role]=replies[lang]
  const first=name.trim().split(/\s+/)[0]
  const greeting=/^[\p{L}\p{M}’'-]{1,35}$/u.test(first)?hello+' '+first:null
  const lines=[greeting,thanks,timing,more,bye].filter(Boolean)
  const url='https://www.somalimed.dk'
  return {subject,
    text:lines.join('\n\n')+'\nIbrahim Dahir Hanaf\n'+role+'\n'+url,
    html:`<div lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}" style="max-width:590px;margin:auto;padding:22px;font:16px/1.6 Arial,sans-serif;color:#253f39">
    ${lines.map(line=>'<p>'+line+'</p>').join('')}
    <table role="presentation"><tr><td style="padding:0 14px 0 0"><img width="58" height="58" src="${url}/icon-192.png" alt="SomaliMed"></td>
    <td style="border-left:3px solid #78bcaa;padding:0 14px;font:15px/1.5 Arial,sans-serif"><strong>Ibrahim Dahir Hanaf</strong><br>${role}<br><a style="color:#075b48" href="${url}">www.somalimed.dk</a></td></tr></table></div>`}
}
