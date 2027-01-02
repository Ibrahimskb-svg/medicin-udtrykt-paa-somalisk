// Somaliske sætninger med Ibrahims egen stemme. voice.json er listen over dem, der er optaget og lagt i public/voice.
const {phrases}=require('./core');
const norm=s=>s.trim().toLowerCase().replace(/[.?!]+$/,'').replace(/\s+/g,' ');
const key=s=>{let h=2166136261;for(const c of norm(s))h=Math.imul(h^c.codePointAt(0),16777619)>>>0;return h.toString(36)};
function lines(cards,own,draft){
 const seen=new Set(),out=[],add=(text,da)=>{const id=key(text);if(text&&!seen.has(id)){seen.add(id);out.push({id,text,da})}};
 const fixed=new Set([...phrases.map(p=>p[2]),...cards.flatMap(g=>g.phrases.map(p=>p.da))].map(norm));
 for(const p of [...own,...draft])if(!p.da.some(d=>fixed.has(norm(d))))add(p.so[0],p.da[0]);
 for(const p of phrases)add(p[0],p[2]);
 for(const g of cards)for(const p of g.phrases)add(p.so,p.da);
 return out;
}
// Hele svaret skal være optaget. Ellers læses det ikke op, for en halv besked er værre end ingen.
function pieces(text,have){const ids=text.replace(/([.!?])\s+/g,'$1\n').split('\n').filter(x=>x.trim()).map(key);return ids.length&&ids.every(i=>have.includes(i))?ids:null}
module.exports={lines,pieces,key};
