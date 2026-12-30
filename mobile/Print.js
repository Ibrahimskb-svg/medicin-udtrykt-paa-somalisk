// Print eller gem som PDF. Telefonens egen udskriftsboks har begge dele.
import * as Print from 'expo-print';
const esc=v=>String(v).replace(/<[^>]+>/g,'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const h=(tag,v)=>`<${tag}>${esc(v)}</${tag}>`;
export const ul=list=>'<ul>'+list.map(v=>h('li',v)).join('')+'</ul>';
export function print(lang,title,body,note){
 const html=`<!doctype html><html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}"><head><meta charset="utf-8"><style>@page{margin:18mm}body{font:15px/1.55 -apple-system,Helvetica,Arial,sans-serif;color:#17252b}header{border-bottom:3px solid #0b3b33;padding-bottom:8px;margin-bottom:18px;font-weight:700;color:#0b3b33}h1{font-size:25px;margin:0 0 12px}h2{font-size:17px;margin:20px 0 6px;color:#0b3b33;page-break-after:avoid}li{margin:4px 0}table{width:100%;border-collapse:collapse}th,td{border:1px solid #b9cac4;padding:9px;text-align:center}th:first-child,td:first-child{text-align:start}.box{border:1px solid #b9cac4;border-radius:8px;padding:8px 14px;margin:10px 0;page-break-inside:avoid}footer{margin-top:24px;font-size:12px;color:#526965}</style></head><body><header>SomaliMed</header>${h('h1',title)}${body}<footer>${esc(note)}<br>www.somalimed.dk</footer></body></html>`;
 // Lukker man boksen uden at printe, melder iPhone det som en fejl. Det er det ikke.
 return Print.printAsync({html}).catch(()=>{})
}
