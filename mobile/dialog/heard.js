// Fra lyd til kendte sætninger. Motoren giver et mål for, hvor godt hver kendt sætning passer på lyden.
// Her afgøres det, om appen er sikker, eller om brugeren skal vælge mellem de bedste bud.
const {languages,phrases}=require('./core');
const size=s=>(s.match(/\p{L}/gu)||[]).length;
// Alle måder at sige sætningerne på. say er det, der lyttes efter. show er den tekst, appen bruger.
function listFor(i,{cards,draft,own,book,meds}){
 const l=languages[i],out=[],add=(say,show)=>{if(say&&size(say)>4)out.push({say,show})};
 for(const g of cards)for(const p of g.phrases)add(p[l],p[l]);
 for(const p of phrases)add(p[i],p[i]);
 const fixed=new Map(cards.flatMap(g=>g.phrases.map(p=>[p.da.replace(/[.?!]+$/,'').toLowerCase(),p[l]])).concat(phrases.map(p=>[p[2].replace(/[.?!]+$/,'').toLowerCase(),p[i]])));
 for(const p of [...own,...draft]){const v=p[l]||[],same=(p.da||[]).map(d=>fixed.get(d.replace(/[.?!]+$/,'').toLowerCase())).find(Boolean);for(const say of v)add(say,same||v[0])}
 out.push(...book.frames(i));
 for(const m of meds)for(const n of new Set(book.sounds(m.slug,i)))if(size(n)>5)out.push({say:n,med:m.slug});
 return out;
}
function decide(r,list){
 const full=size(r.text)||1,seen=new Set(),phrasesFound=[],meds=[];
 for(const [i,score] of r.found||[]){
  const c=list[i];if(!c)continue;
  const key=c.med||c.show;if(seen.has(key))continue;seen.add(key);
  if(c.med){if(score>-.6)meds.push(c.med)}else phrasesFound.push({text:c.show,score,part:size(c.say)/full,confirm:c.confirm});
 }
 // Korte sætninger kan gemme sig i lange. De tæller kun, når de fylder en rimelig del af det sagte.
 const good=phrasesFound.filter(x=>x.part>.45),best=good[0],clear=r.confidence>=.85&&r.weakest>=.7;
 // Navne og tal bliver altid bekræftet af den, der taler.
 const near=good.filter(x=>x.score>best.score-.45);
 if(near.some(x=>x.confirm)&&best.part>.7)return {kind:'ask',options:near.slice(0,3).map(x=>x.text),meds:[]};
 if(best&&best.score>-.2&&best.part>.85&&best.part<1.3&&!(good[1]&&good[1].score>best.score-.2))return {kind:'known',text:best.text};
 if(clear&&!(best&&best.part>.7))return {kind:'free'};
 const options=good.filter(x=>x.score>best.score-.45).slice(0,3).map(x=>x.text);
 return options.length||meds.length?{kind:'ask',options,meds:meds.slice(0,2)}:{kind:clear?'free':'unclear'};
}
module.exports={listFor,decide,size};
