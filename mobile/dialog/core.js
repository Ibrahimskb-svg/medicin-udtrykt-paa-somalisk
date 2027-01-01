const languages=['so','ar','da','en']
const names=['Af-Soomaali','العربية','Dansk','English']
const locales=['so-SO','ar-SA','da-DK','en-GB']
const phrases=[
 ['Waxaan jeclaan lahaa inaan wax cuno.','أرغب في تناول الطعام.','Jeg har lyst til at spise.','I feel like eating.'],
 ['Waxaan rabaa inaan soo qaato daawadayda.','أريد استلام دوائي.','Jeg vil gerne hente min medicin.','I would like to collect my medicine.'],
 ['Waxaan raadinayaa Atorvastatin.','أبحث عن أتورفاستاتين.','Jeg leder efter Atorvastatin.','I am looking for Atorvastatin.'],
 ['Ma ii tusi kartaa baakadka daawada?','هل يمكنك أن تريني عبوة الدواء؟','Kan du vise mig medicinpakningen?','Can you show me the medicine package?'],
 ['Ma ku celin kartaa?','هل يمكنك إعادة ما قلت؟','Kan du gentage det?','Could you repeat that?'],
 ['Ma fahmin.','لم أفهم.','Jeg forstod det ikke.','I did not understand.'],
 ['Waxaan u baahanahay turjubaan.','أحتاج إلى مترجم شفوي.','Jeg har brug for en tolk.','I need an interpreter.'],
 ['Maxaa la yiraahdaa daawadan?','ما اسم الدواء؟','Hvad hedder medicinen?','What is the name of the medicine?'],
 ['Ma ii qori kartaa magaca?','هل يمكنك كتابة الاسم لي؟','Kan du skrive navnet til mig?','Could you write the name down for me?']
]
const norm=s=>s.trim().toLowerCase().replace(/[.?!؟]+$/u,'').replace(/\s+/g,' ')
function local(s,a,b){
 return phrases.find(p=>norm(p[a])===norm(s))?.[b]
}
function matches(s,meds){
 const words=norm(s).replace(/[ًٌٍَُِّْـ]/g,'').split(/[^\p{L}]+/u)
 return meds.filter(m=>Object.values(m.names||{}).some(n=>!n.startsWith('أسبرين')&&words.includes(norm(n).split(' ')[0]))||words.includes(m.slug.split('_')[0])||
 (m.slug==='atorvastatin'&&words.some(w=>['atorvastatine','atovastatin','atvastatin','أتورفاستاتين','اتورفاستاتين'].includes(w))))
}
module.exports={languages,names,locales,phrases,local,matches}
function caution(s){
 return /\p{N}|جرعة|مليغرام|ملغ|ميكروغرام|(?:^|[^\p{L}])(?:mg|ml|mcg|µg|milligram|dosis|dose|dosage|qiyaas|tablet\p{L}*|kiniin\p{L}*)(?!\p{L})/iu.test(s)
}
module.exports.caution=caution
function review(s,meds){
 const found=find(s,meds)
 const uncertain=/(?:^|[^\p{L}])(?:ikke|ingen|aldrig|nej|not|never|no|don't|isn't|لا|ليس|لم|مش|مو|بدون|maya|ma|aan|uma|allerg\p{L}*|xasaasiyad\p{L}*|حساسية)(?!\p{L})/iu.test(s)
 const blocked=found.length>0&&(uncertain||found.length>1||caution(s))
 return {blocked,suggestions:blocked?[]:found}
}
module.exports.review=review
// One edit or adjacent swap for long names only. Never replace text.
function closeName(x,y){
 if(x.length<7||y.length<7||Math.abs(x.length-y.length)>1||x[0]!==y[0])return false
 if(x.length>y.length)return closeName(y,x)
 let i=0
 while(i<x.length&&x[i]===y[i])i++
 return x.length<y.length?x.slice(i)===y.slice(i+1):
 x.slice(i+1)===y.slice(i+1)||(x[i]===y[i+1]&&x[i+1]===y[i]&&x.slice(i+2)===y.slice(i+2))
}
function find(s,meds){
 const words=norm(s).replace(/[ًٌٍَُِّْـ]/g,'').split(/[^\p{L}]+/u)
 const exact=matches(s,meds)
 return meds.filter(m=>exact.includes(m)||Object.values(m.names).some(n=>!n.startsWith('أسبرين')&&words.some(w=>closeName(w,norm(n).split(' ')[0]))))
}
module.exports.find=find
function wrongScript(s,i){
 return i!==1&&/[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]/u.test(s)
}
function translateSafe(s,a,b,items){
 const item=stockMatch(s,a,items);if(item)return stock(item,b)
 if(a===b||wrongScript(s,a))return ''
 const one=isolated(s,items)
 if(one&&norm(s)===norm(one.names[languages[a]].split(' (')[0]))return one.names[languages[b]]
 if(a===1&&['أنا أرغب في تناول الطعام','أنا أرغب في الأكل','أرغب في الأكل'].some(v=>norm(v)===norm(s)))return phrases[0][b]
 const known=local(s,a,b)
 if(known)return known
 for(const m of items){
  if(m.slug==='hjertemagnyl'||m.slug.startsWith('morfin'))continue
  const name=i=>m.names[languages[i]].split(' (')[0]
  const patterns=i=>[
   ['Waxaan raadinayaa ','أبحث عن ','Jeg leder efter ','I am looking for '],
   ['Waxaan rabaa inaan soo qaato ','أريد استلام ','Jeg vil gerne hente ','I would like to collect '],
   ['Maxaa loo isticmaalaa ','فيم يستخدم ','Hvad bruges ','What is ']
  ].map((p,k)=>p[i]+name(i)+(k===2?['?','؟',' til?',' used for?'][i]:'.'))
  if(norm(s)===norm(['Ma ii raadin kartaa ','هل يمكنك البحث لي عن ','Kan du lede efter ','Can you look for '][a]+name(a)+['?','؟',' for mig?',' for me?'][a]))return ['Ma ii raadin kartaa ','هل يمكنك البحث لي عن ','Kan du lede efter ','Can you look for '][b]+name(b)+['?','؟',' for mig?',' for me?'][b]
  const from=patterns(a).findIndex(p=>norm(s)===norm(p))
  if(from!==-1)return patterns(b)[from]
 }
 return ''
}
Object.assign(module.exports,{wrongScript,translateSafe})
// Only a complete, isolated drug label can cross scripts. Never strip a sentence.
function isolated(text,items){
 const clean=s=>norm(s.normalize('NFKC')).replace(/[ًٌٍَُِّْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/[؟،,.:!]+$/,'').trim()
 const t=clean(text)
 if(!t||/\p{N}/u.test(t))return null
 const found=items.filter(m=>!m.slug.startsWith('morfin')&&m.slug!=='hjertemagnyl'&&
  (Object.values(m.names).some(v=>clean(v.split(' (')[0])===t)||
  (m.slug==='amlodipin'&&['املوديبين','املو ديبين','amlo dipin','amlo dipine'].includes(t))||
  (m.slug==='atorvastatin'&&['اتورفاستاتين','اتورفاستاتن','اتورڤاستاتين','اتورفا ستاتين','اتورفاستاتين','atorva statin','atorvastatine','atvastatin','atovastatin'].includes(t))))
 return found.length===1?found[0]:null
}
module.exports.isolated=isolated

// Recognition variants are suggestions only, never automatic substitutions.
const variants=new Map([
 ['amlo dibin','amlodipin'],['atorfastatiin','atorvastatin'],
 ['diglofenac','diclofenac'],['inna labril','enalapril'],['ibu proven','ibuprofen']
])
function suggestion(text,items){
 const slug=variants.get(norm(text))
 return slug?items.find(m=>m.slug===slug):isolated(text,items)
}
function stock(m,i){
 const n=m.slug==='hjertemagnyl'?'Hjertemagnyl':m.names[languages[i]]
 return ['Ma haysaan '+n+'?','هل يتوفر لديكم '+n+'؟','Har I '+n+' på lager?','Do you have '+n+' in stock?'][i]
}
function stockMatch(text,i,items){
 const hits=items.filter(m=>norm(stock(m,i))===norm(text))
 return hits.length===1?hits[0]:null
}
Object.assign(module.exports,{stock,stockMatch,suggestion})
