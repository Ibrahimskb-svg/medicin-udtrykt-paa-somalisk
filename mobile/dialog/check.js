// Tjekker en maskinoversættelse for de fejl, der er farlige på et apotek: tal, "ikke" og medicinnavne.
// Finder ikke alle fejl. Derfor får en maskinoversættelse aldrig mærket "godkendt".
const counts=[
 [/^(?:hal|kow|mid)$/,/^laba(?:da)?$/,/^saddex(?:da)?$/,/^afar(?:ta)?$/,/^shan(?:ta)?$/,/^lix(?:da)?$/,/^toddoba(?:da)?$/,/^siddeed(?:da)?$/,/^sagaal(?:ka)?$/,/^toban(?:ka)?$/],
 [/^(?:واحد|واحدة)$/,/^(?:اثنان|اثنين|اثنتان|اثنتين|مرتين|مرتان|حبتين|حبتان|قرصين|قرصان|يومين|ساعتين)$/,/^(?:ثلاثة|ثلاث)$/,/^(?:أربعة|أربع)$/,/^(?:خمسة|خمس)$/,/^(?:ستة|ست)$/,/^(?:سبعة|سبع)$/,/^(?:ثمانية|ثماني|ثمان)$/,/^(?:تسعة|تسع)$/,/^(?:عشرة|عشر)$/],
 [/^(?:én|ét)$/,/^to$/,/^tre$/,/^fire$/,/^fem$/,/^seks$/,/^syv$/,/^otte$/,/^ni$/,/^ti$/],
 [/^(?:one|once)$/,/^(?:two|twice)$/,/^(?:three|thrice)$/,/^four$/,/^five$/,/^six$/,/^seven$/,/^eight$/,/^nine$/,/^ten$/]
];
const western=s=>s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g,'.').replace(/(\d),(?=\d)/g,'$1.');
function numbers(s,i){
 s=western(s);
 const out=(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number);
 for(const w of s.toLowerCase().match(/[\p{L}\p{M}]+/gu)||[]){const n=counts[i].findIndex(r=>r.test(w));if(n>=0)out.push(n+1)}
 return out.sort((a,b)=>a-b);
}
const no=[
 s=>/(?:^|\s)(?:ha|maya|lama|kuma|uma|kama|may|aadan|aanan|aan|aanad|aanay|la['’]aan|weligay|marna)(?=\s|[.,!?]|$)/i.test(s)||(!/[?؟]/.test(s)&&/(?:^|\s)(?:noo|ii|kuu|loo)?ma(?=\s)/i.test(s)),
 s=>/(?:^|[\s،])و?ف?(?:لا|لم|لن|ليس|ليست|لست|ما|غير|بدون|دون|أبدا|أبدًا|ممنوع|تجنب)(?=[\s،.؟!]|$)/.test(s),
 s=>/(?:^|[^\p{L}])(?:ikke|aldrig|ingen|intet|uden|nej|hverken|undgå)(?!\p{L})/iu.test(s),
 s=>/\b(?:not|never|no|without|cannot|avoid|neither|nor|none)\b|n['’]t\b/i.test(s)
];
// names: for hvert medicinnavn i kilden de skrivemåder, der er i orden på målsproget.
function check(source,target,a,b,names=[]){
 const why=[];
 if(!target||!target.trim())return ['empty'];
 if(String(numbers(source,a))!==String(numbers(target,b)))why.push('numbers');
 // Kroner må ikke blive til dollar eller euro.
 const money=t=>[/\$|dollar|doolar|doollar|دولار/i,/€|\beuro|yuuro|يورو/i].map(r=>r.test(t));
 if(!why.includes('numbers')&&money(target).some((x,i)=>x&&!money(source)[i]))why.push('numbers');
 if(no[a](source)!==no[b](target))why.push('negation');
 const low=target.toLowerCase();
 if(names.some(list=>!list.some(n=>low.includes(n.toLowerCase()))))why.push('medicine');
 const ar=(target.match(/[\u0600-\u06ff]/g)||[]).length,la=(target.match(/[a-z]/gi)||[]).length;
 if(b===1?ar<la:ar>0)why.push('script');
 const sw=source.trim().split(/\s+/).length,tw=target.trim().split(/\s+/).length;
 if(tw>sw*4+4||(sw>5&&tw*4<sw)||/(\S+)(?:\s+\1){3,}/u.test(target))why.push('length');
 // En hel sætning må ikke forsvinde.
 const count=t=>(t.match(/[.!?؟]+(?=\s|$)/g)||[]).length+(/[.!?؟]\s*$/.test(t)?0:1);
 if(count(source)>1&&count(target)<count(source))why.push('missing');
 if(source.trim().toLowerCase()===low.trim()&&sw>1)why.push('same');
 return why;
}
module.exports={check,numbers,negated:(s,i)=>no[i](s)};
