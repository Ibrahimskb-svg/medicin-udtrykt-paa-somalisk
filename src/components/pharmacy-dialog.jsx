"use client";
import {useState} from "react";
import Link from "next/link";
import {MessagesSquare} from "lucide-react";
import {VoiceSearchButton} from "./voice-search-button";
import medicines from "./dialog-names.json";
import {languages,names,isolated,wrongScript,review,translateSafe,phrases} from "./dialog-core";
import styles from "./pharmacy-dialog.module.css";

const copy={
 so:["Wadahadalka farmashiyaha","Tijaabo. Ha gelin xogta bukaanka. Adeegga biraawsarku wuxuu farsamayn karaa codkaaga.","Macmiil","Farmashiye","Hadal ama qor","Turjun","Ma daawadan ayaad raadinaysaa?","Fur bogga daawada","Lama hubo. Hubi magaca ama dooro weedh.","Xir oo tirtir","Weedho"],
 da:["Samtale på apoteket","Test uden patientdata. Browserens taletjeneste kan behandle din lyd.","Kunde","Apotek","Tal eller skriv","Oversæt","Mener du dette lægemiddel?","Åbn medicinsiden","Usikkert resultat. Tjek navnet eller vælg en sætning.","Luk og ryd","Sætninger"],
 en:["Pharmacy conversation","Test without patient data. Your browser’s speech service may process audio.","Customer","Pharmacy","Speak or type","Translate","Is this the medicine you mean?","Open medicine page","Uncertain result. Check the name or choose a phrase.","Close and clear","Phrases"],
 ar:["حوار في الصيدلية","للتجربة فقط دون بيانات المرضى. قد تعالج خدمة المتصفح صوتك.","العميل","الصيدلية","تحدّث أو اكتب","ترجم","هل هذا هو الدواء المقصود؟","افتح صفحة الدواء","النتيجة غير مؤكدة. تحقّق من الاسم أو اختر عبارة.","إغلاق ومسح","عبارات"]
};
export function PharmacyDialog({language,items,text}){
 const [open,setOpen]=useState(false);
 const t=copy[language]||copy.so;
 return <div className={styles.wrap}>
  <button type="button" className={styles.trigger} aria-expanded={open} onClick={()=>setOpen(!open)}><MessagesSquare size={19} aria-hidden/> SomaliMed Dialog · {t[0]}</button>
  {open&&<Conversation key={language} language={language} items={items} text={text} close={()=>setOpen(false)}/>}
 </div>;
}
function Conversation({language,items,text,close}){
 const [pair,setPair]=useState([language==="da"?"so":language,"da"]);
 const [values,setValues]=useState(["",""]);
 const [result,setResult]=useState(null);
 const t=copy[language];
 return <div className={styles.body}>
 <small>{t[1]}</small>
 {pair.map((lang,i)=>{
  const other=pair[1-i],a=languages.indexOf(lang),b=languages.indexOf(other),c=copy[lang],value=values[i];
  const exact=isolated(value,medicines);
  const check=review(value,medicines);
  const candidate=exact||(!wrongScript(value,a)&&!check.blocked?check.suggestions[0]:null);
  const item=candidate&&items.find(x=>x.slug===candidate.slug);
  function edit(v){setValues(prev=>prev.map((old,j)=>j===i?v:old));setResult(null)}
  return <section className={styles.panel} key={i+lang} lang={lang} dir={lang==="ar"?"rtl":"ltr"}>
   <div><strong>{c[2+i]}</strong>
   <select aria-label={c[2+i]} value={lang} onChange={e=>{
    const v=e.target.value;
    setPair(v===other?[pair[1],pair[0]]:pair.map((l,j)=>i===j?v:l));setValues(["",""]);setResult(null)
   }}>{languages.map((l,j)=><option key={l} value={l}>{names[j]}</option>)}</select></div>
   <div><textarea aria-label={c[4]} placeholder={c[4]} autoComplete="off" spellCheck={false} rows={2} maxLength={400} value={value} onChange={e=>edit(e.target.value)}/>
   <VoiceSearchButton language={lang} text={text} onResult={v=>{edit(v);const translated=translateSafe(v,a,b,medicines);if(translated)setResult({i,translation:translated})}}/></div>
   <div><select aria-label={c[10]} value="" onChange={e=>{if(e.target.value)edit(e.target.value)}}><option value="">{c[10]}</option>{phrases.map(p=><option key={p[2]} value={p[a]}>{p[a]}</option>)}</select>
   <button type="button" disabled={!value.trim()} onClick={()=>setResult({i,translation:translateSafe(value,a,b,medicines)})}>{c[5]} → {names[b]}</button></div>
   <div role="status">
    {result?.i===i&&result.translation&&<output lang={other} dir={other==="ar"?"rtl":"ltr"}>{result.translation}</output>}
    {item&&<><span>{c[6]} <b>{candidate.names[lang]}</b></span><Link href={{pathname:'/'+item.href,query:{lang}}}>{c[7]} ↗</Link></>}
    {(check.blocked||(!item&&(wrongScript(value,a)||(result?.i===i&&!result.translation))))&&<span>{c[8]}</span>}
   </div>
  </section>
 })}
 <button type="button" onClick={close}>{t[9]}</button>
 </div>
}
