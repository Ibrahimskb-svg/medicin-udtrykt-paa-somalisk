// Recognition suggests a page. Only the user's explicit choice opens it.
const labels={
 da:['Stemmer navnet med det, der står på æsken?','Annuller','Ja, vis medicinen'],
 so:['Magacu ma la mid yahay kan ku qoran baakadka?','Ka noqo','Haa, i tus daawada'],
 en:['Does the name match the package?','Cancel','Yes, show medicine'],
 ar:['هل يطابق الاسم ما هو مكتوب على العبوة؟','إلغاء','نعم، اعرض الدواء']
};
function confirmScan(items,slug,lang,alert,open){
 const name=items.find(m=>m.slug===slug)?.names?.[lang];
 if(!name||!labels[lang])return false;
 const [prompt,cancel,yes]=labels[lang];
 alert(name,prompt,[{text:cancel,style:'cancel'},{text:yes,onPress:()=>open(slug)}],{cancelable:true});
 return true;
}
module.exports={confirmScan};
