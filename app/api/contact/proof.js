import {createHmac} from 'node:crypto'
export function sign(hash) {
  const root=process.env.SOMALIMED_MAIL_SECRET || process.env.SESSION_SECRET
  if (!root || root.length<32) return null
  const key=createHmac('sha256',root).update('somalimed:mail:ibrahimdh.dk:v1').digest()
  return createHmac('sha256',key).update(hash).digest('hex')
}
