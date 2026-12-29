const attempts = new Map()
const categories = { praise: 'Ros', criticism: 'Ris', suggestion: 'Forslag' }
const ready = () => Boolean(process.env.RESEND_API_KEY && process.env.SOMALIMED_FROM)
export function GET() {
  return Response.json({ready: ready()}, {headers:{'Cache-Control':'no-store'}})
}
export async function POST(req) {
  const fail = status => Response.json({ok:false},{status})
  if (!ready()) return fail(503)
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
  for(const [k,v] of attempts) if(v.until<=now) attempts.delete(k)
  const entry=attempts.get(ip) || {count:0,until:now+60000}
  if(++entry.count>4) return fail(429)
  attempts.set(ip,entry)
  try {
    const response=await fetch('https://api.resend.com/emails',{
      method:'POST',signal:AbortSignal.timeout(10000),
      headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({from:process.env.SOMALIMED_FROM,to:['Ibrahim_skb@live.dk'],
        subject:'[SomaliMed] '+categories[type],reply_to:email || undefined,
        text:['Navn: '+name,'By: '+city,'Mail: '+email,'Telefon: '+phone,'',msg].join('\n')})
    })
    if(response.ok && (await response.json()).id) return Response.json({ok:true})
  } catch {}
  return fail(502)
}
