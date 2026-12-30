const aliases={paracetamol:['panodil','pinex','pamol','panadol'],ibuprofen:['ipren','ibumetin'],atorvastatin:['lipitor'],eliquis:['apixaban'],xarelto:['rivaroxaban'],marevan:['warfarin'],enalapril:['enalapril krka'],zopiclon:['imozop']};
function norm(v){return v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[-(),:]/g,' ').replace(/\s+/g,' ').trim()}
function search(items,q){
 const key=norm(q).replace(/\s+\d+([.,]\d+)?\s*(mg|ml|g)$/,'');
 if(!key)return items;
 return items.filter(m=>[m.name,...Object.values(m.names),...aliases[m.slug]||[],...Object.values(m.sub),...Object.values(m.translations).map(t=>t.drugName.split(':')[0])].some(x=>norm(x).includes(key)))
}
module.exports=search;
