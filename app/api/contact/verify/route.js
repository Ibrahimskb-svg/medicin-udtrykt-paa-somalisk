import {timingSafeEqual} from 'node:crypto'
import {sign} from '../proof'
export async function POST(req) {
  const deny=()=>new Response('invalid',{status:403})
  if(Number(req.headers.get('content-length'))>512)return deny()
  const data=await req.json().catch(()=>null)
  if(![data?.hash,data?.sig].every(v=>typeof v==='string' && /^[a-f0-9]{64}$/.test(v)))return deny()
  const expected=sign(data.hash)
  if(!expected || !timingSafeEqual(Buffer.from(expected),Buffer.from(data.sig)))return deny()
  return new Response('valid',{headers:{'Cache-Control':'no-store'}})
}
