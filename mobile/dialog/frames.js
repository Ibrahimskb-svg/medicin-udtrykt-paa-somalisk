// Faste sætninger med et hul til et medicinnavn eller et tal. Kun hullet skifter, så resten altid er den samme tekst.
// Somalisk, arabisk, dansk og engelsk i samme rækkefølge som languages. Alt med navn eller tal bekræftes, når det er hørt.
const words=[
 {hal:1,kow:1,mid:1,laba:2,saddex:3,sadex:3,afar:4,shan:5,lix:6,toddoba:7,siddeed:8,sagaal:9,toban:10},
 {واحد:1,واحدة:1,اثنان:2,اثنين:2,ثلاث:3,ثلاثة:3,أربع:4,أربعة:4,خمس:5,خمسة:5,ست:6,ستة:6,سبع:7,سبعة:7,ثمان:8,ثمانية:8,تسع:9,تسعة:9,عشر:10,عشرة:10},
 {en:1,et:1,én:1,ét:1,to:2,tre:3,fire:4,fem:5,seks:6,syv:7,otte:8,ni:9,ti:10},
 {one:1,a:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10}
];
const spoken=[['','hal','laba','saddex','afar','shan','lix','toddoba','siddeed','sagaal','toban'],['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'],['','en','to','tre','fire','fem','seks','syv','otte','ni','ti'],['','one','two','three','four','five','six','seven','eight','nine','ten']];
// Arabisk bøjer ordet efter tallet: قرص واحد, قرصين, 3 أقراص, 11 قرصًا.
const arabic=(n,one,two,few,many)=>n===1?one:n===2?two:n%100>=3&&n%100<=10?n+' '+few:n+' '+many;
const tablets=n=>arabic(n,'قرصًا واحدًا','قرصين','أقراص','قرصًا'),times=n=>arabic(n,'مرة واحدة','مرتين','مرات','مرة'),days=n=>arabic(n,'يوم واحد','يومين','أيام','يومًا'),hours=n=>arabic(n,'ساعة واحدة','ساعتين','ساعات','ساعة'),years=n=>arabic(n,'سنة واحدة','سنتان','سنوات','سنة');
const pl=(n,a,b)=>n===1?a:b;
const medicine=[
 [m=>`Ma haysaan ${m}?`,m=>`هل لديكم ${m}؟`,m=>`Har I ${m}?`,m=>`Do you have ${m}?`],
 [m=>`Waxaan rabaa ${m}.`,m=>`أريد ${m}.`,m=>`Jeg vil gerne have ${m}.`,m=>`I would like ${m}.`],
 [m=>`Waxaan raadinayaa ${m}.`,m=>`أبحث عن ${m}.`,m=>`Jeg leder efter ${m}.`,m=>`I am looking for ${m}.`],
 [m=>`Waxaan qaataa ${m}.`,m=>`أتناول ${m}.`,m=>`Jeg tager ${m}.`,m=>`I take ${m}.`],
 [m=>`Ma qaadataa ${m}?`,m=>`هل تتناول ${m}؟`,m=>`Tager du ${m}?`,m=>`Do you take ${m}?`],
 [m=>`Waa maxay ${m}?`,m=>`ما هو ${m}؟`,m=>`Hvad er ${m}?`,m=>`What is ${m}?`],
 [m=>`Sideen u qaataa ${m}?`,m=>`كيف أتناول ${m}؟`,m=>`Hvordan skal jeg tage ${m}?`,m=>`How should I take ${m}?`],
 [m=>`Hadda ma hayno ${m}.`,m=>`لا يتوفر لدينا ${m} حاليًا.`,m=>`Vi har ikke ${m} på lager.`,m=>`We do not have ${m} in stock.`],
 [m=>`Waa immisa ${m}?`,m=>`كم سعر ${m}؟`,m=>`Hvad koster ${m}?`,m=>`How much is ${m}?`],
 [m=>`Xasaasiyad ayaan ka qabaa ${m}.`,m=>`لدي حساسية من ${m}.`,m=>`Jeg er allergisk over for ${m}.`,m=>`I am allergic to ${m}.`],
 [m=>`Hore ma u qaadatay ${m}?`,m=>`هل تناولت ${m} من قبل؟`,m=>`Har du taget ${m} før?`,m=>`Have you taken ${m} before?`]
];
const N='(\\d+(?:[.,]\\d+)?|\\p{L}+)';
// read: mønstre pr. sprog. say: den færdige tekst. try: tal, der lyttes efter.
const numbers=[
 {read:[`qaado ${N} kiniin ${N} jeer maalintii`,null,`tag ${N} tablet(?:ter)? ${N} gange? (?:om dagen|dagligt)`,`take ${N} tablets? ${N} times? (?:a|per) day`],try:[[1,1],[1,2],[1,3],[1,4],[2,1],[2,2],[2,3],[2,4]],
  say:[(a,b)=>`Qaado ${a} kiniin ${b} jeer maalintii.`,(a,b)=>`تناول ${tablets(a)} ${times(b)} يوميًا.`,(a,b)=>`Tag ${a} ${pl(a,'tablet','tabletter')} ${b} ${pl(b,'gang','gange')} om dagen.`,(a,b)=>`Take ${a} ${pl(a,'tablet','tablets')} ${b} ${pl(b,'time','times')} a day.`]},
 {read:[`qaado ${N} ml ${N} jeer maalintii`,null,`tag ${N} ml ${N} gange? (?:om dagen|dagligt)`,`take ${N} ml ${N} times? (?:a|per) day`],loose:true,
  say:[(a,b)=>`Qaado ${a} ml ${b} jeer maalintii.`,(a,b)=>`تناول ${a} مل ${times(b)} يوميًا.`,(a,b)=>`Tag ${a} ml ${b} ${pl(b,'gang','gange')} om dagen.`,(a,b)=>`Take ${a} ml ${b} ${pl(b,'time','times')} a day.`]},
 {read:[`daawada qaado ${N} maalmood`,null,`tag medicinen i ${N} dage`,`take the medicine for ${N} days`],min:2,try:[[3],[5],[7],[10]],
  say:[a=>`Daawada qaado ${a} maalmood.`,a=>`تناول الدواء لمدة ${days(a)}.`,a=>`Tag medicinen i ${a} dage.`,a=>`Take the medicine for ${a} days.`]},
 {read:[`ha ka badin ${N} kiniin 24 saacadood gudahood`,null,`(?:tag )?højst ${N} tablet(?:ter)? (?:i døgnet|på et døgn|på 24 timer)`,`(?:take )?no more than ${N} tablets? in 24 hours`],try:[[4],[6],[8]],
  say:[a=>`Ha ka badin ${a} kiniin 24 saacadood gudahood.`,a=>`لا تتجاوز ${tablets(a)} خلال 24 ساعة.`,a=>`Tag højst ${a} ${pl(a,'tablet','tabletter')} på 24 timer.`,a=>`Take no more than ${a} ${pl(a,'tablet','tablets')} in 24 hours.`]},
 {read:[`u dhaxaysii ugu yaraan ${N} saacadood qiyaas kasta`,null,`der skal gå mindst ${N} timer mellem hver dosis`,`leave at least ${N} hours between doses`],min:2,try:[[4],[6],[8]],
  say:[a=>`U dhaxaysii ugu yaraan ${a} saacadood qiyaas kasta.`,a=>`اترك ${hours(a)} على الأقل بين كل جرعة وأخرى.`,a=>`Der skal gå mindst ${a} timer mellem hver dosis.`,a=>`Leave at least ${a} hours between doses.`]},
 {read:[`ilmuhu waa ${N} jir`,null,`barnet er ${N} år(?: gammelt)?`,`the child is ${N} years? old`],try:[1,2,3,4,5,6,7,8,9,10].map(n=>[n]),
  say:[a=>`Ilmuhu waa ${a} jir.`,a=>`عمر الطفل ${years(a)}.`,a=>`Barnet er ${a} år.`,a=>`The child is ${a} ${pl(a,'year','years')} old.`]},
 {read:[`ilmuhu wuxuu miisaamaa ${N} kiilo`,null,`barnet vejer ${N} (?:kg|kilo)`,`the child weighs ${N} (?:kg|kilos?)`],loose:true,
  say:[a=>`Ilmuhu wuxuu miisaamaa ${a} kiilo.`,a=>`وزن الطفل ${a} كغ.`,a=>`Barnet vejer ${a} kg.`,a=>`The child weighs ${a} kg.`]},
 {read:[`waxaan ahay ${N} jir`,null,`jeg er ${N} år(?: gammel)?`,`i am ${N} years? old`],
  say:[a=>`Waxaan ahay ${a} jir.`,a=>`عمري ${years(a)}.`,a=>`Jeg er ${a} år.`,a=>`I am ${a} ${pl(a,'year','years')} old.`]},
 {read:[`daawadu waxay imanaysaa ${N} maalmood ka dib`,null,`medicinen kommer om ${N} dage`,`the medicine will arrive in ${N} days`],min:2,try:[[2],[3],[4],[5]],
  say:[a=>`Daawadu waxay imanaysaa ${a} maalmood ka dib.`,a=>`سيصل الدواء بعد ${days(a)}.`,a=>`Medicinen kommer om ${a} dage.`,a=>`The medicine will arrive in ${a} days.`]}
];
const clean=s=>s.trim().replace(/[.?!؟،,]+$/u,'').replace(/\s+/g,' ');
// Kun hele tal får bøjning. Halve tabletter går til maskinen og bliver tjekket dér.
function number(w,i,loose){const k=w.toLowerCase();if(/^\d+$/.test(k))return +k;if(/^\d+[.,]\d+$/.test(k))return loose?k:null;return words[i][k]??null}
function build(rows,i){return rows.map(f=>f.read[i]&&new RegExp('^'+f.read[i]+'$','iu'))}
const patterns=[0,1,2,3].map(i=>build(numbers,i));
// Arabisk læses ved at sammenligne med de færdige sætninger, fordi tallet bøjer ordene.
const arabicBook=new Map();
for(const [k,f] of numbers.entries()){const two=f.say[1].length===2;for(let a=f.min||1;a<=(two?12:120);a++)for(let b=1;b<=(two?12:1);b++)arabicBook.set(clean(f.say[1](a,b)),[k,two?[a,b]:[a]])}
function fill(text,a,b){
 const s=clean(text);
 if(a===1){const hit=arabicBook.get(s);return hit?numbers[hit[0]].say[b](...hit[1]):''}
 for(const [k,re] of patterns[a].entries()){
  const m=re?.exec(s),f=numbers[k];if(!m)continue;
  const v=m.slice(1).filter(x=>x!==undefined).map((x,n)=>number(x,a,f.loose&&n===0));
  if(v.every(x=>x!==null&&(typeof x==='string'||x>=(f.min||1))))return f.say[b](...v);
 }
 return '';
}
// Medicinnavnet findes af navnelisten. Her sammenlignes kun resten af sætningen.
function around(text,hit,a,b,name){
 const s=clean(text),slot=text.slice(hit.at,hit.end),row=medicine.find(f=>clean(f[a](slot)).toLowerCase()===s.toLowerCase());
 return row?row[b](name):'';
}
function listen(i,label,ids){
 const out=[];
 for(const id of ids)for(const f of medicine)out.push({say:f[i](label(id,i)),show:f[i](label(id,i)),confirm:true});
 for(const f of numbers)for(const v of f.try||[]){const show=f.say[i](...v);out.push({say:i===1?show:show.replace(/\d+/g,n=>spoken[i][n]||n),show,confirm:true})}
 return out;
}
module.exports={fill,around,listen,medicine,numbers};
