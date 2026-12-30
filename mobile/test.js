const assert=require('node:assert/strict'),db=require('./med.json'),find=require('./search');
assert.equal(db.length,25);
for(const m of db){
 for(const l of ['so','da','en','ar']){
 const t=m.translations[l];assert(t.drugName&&t.sourcesList.length&&m.sub[l]&&m.names[l]);assert(find(db,m.names[l]).includes(m));for(let k of Object.keys(t))if(k.endsWith('List'))assert(Array.isArray(t[k]));
 }
 for(const l of ['so','ar'])assert(m.audio[l].endsWith('.mp3'));
}
for(const [q,slug] of [['Panodil 500 mg','paracetamol'],['Ipren','ibuprofen'],['باراسيتامول','paracetamol'],['Imozop','zopiclon']])assert.deepEqual(find(db,q).map(m=>m.slug),[slug]);
assert.equal(find(db,'Ozempic').length,0);
console.log('PASS 25 x 4, 50 audio paths, 5 search cases');
