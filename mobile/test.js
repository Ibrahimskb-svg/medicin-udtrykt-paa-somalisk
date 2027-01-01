const assert=require('node:assert/strict'),db=require('./med.json');
const site=require('./site.json'),fs=require('fs'),read=f=>fs.readFileSync(__dirname+'/'+f,'utf8').replace(/^import .*$/gm,'').replace(/^export (default )?/gm,'');
const lookup=new Function('source',read('medicine-photo-match.js')+';'+read('site-search.js')+';return searchMedicines')(require('./site-index.json'));
const find=(items,q)=>{const {slugs}=lookup(q);return slugs?slugs.map(s=>items.find(m=>m.slug===s)):items};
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

for(const l of ['so','da','en','ar']){for(const k of ['front','nav','navShort','contact','feedback','severity','list','pharmacyText','faq','meBullets','siteBullets'])assert(site[k][l],k+' '+l);for(const v of Object.values(site.pairs))assert(site.pairText[v.text][l].action)}
for(const m of db)for(const k of ['side','warn'])for(const [key,i] of site.lines[m.slug][k])for(const l of ['so','da','en','ar'])assert(m.translations[l][key][i],m.slug+key+i+l);
for(const f of ['App.js','parts.js'])assert(!/Kun til test|Test only|Afventer faglig/.test(fs.readFileSync(__dirname+'/'+f,'utf8')));
console.log('PASS site.json, 4 sprog, ingen interne testbeskeder');
for(const m of db)for(const [kind,k,title] of site.sections[m.slug])for(const l of ['so','da','en','ar'])assert(m.translations[l][title]&&m.translations[l][k].length,m.slug+' '+k+' '+l);
assert(site.ramadan.length>=5);console.log('PASS alle afsnit på 25 medicinsider');
const match=new Function(fs.readFileSync(__dirname+'/medicine-photo-match.js','utf8').replace(/^export /gm,'')+';return matchMedicineFromText')();
const seen=match;
for(const [text,slug] of [['Panodil\n500 mg','paracetamol'],['lpren 200 mg','ibuprofen'],['lbuprofen','ibuprofen'],['Marevan','marevan'],['Losartan Krka','losartan'],['lnsulatard','insulin'],['Toothpaste',null],['',null]])assert.equal(seen(text)?.slug??null,slug,text);
console.log('PASS kamera finder rigtig medicin');
for(const [q,slug] of [['Voltaren','diclofenac'],['hovedpine','paracetamol'],['madax xanuun','paracetamol'],['فولتارين','diclofenac'],['barasetamol','paracetamol']])assert(find(db,q).some(m=>m.slug===slug),q);
for(const s of ['ventoline','symbicort'])for(const l of ['so','da','en','ar'])assert(site.inhaler.steps[s][l].length===site.inhaler.steps[s].da.length&&site.inhaler.warning[s][l]);
console.log('PASS søgning og inhalator');
for(const l of ['so','da','en','ar']){assert.equal(site.privacy[l].length,6);assert.equal(site.privacy[l][1].items.length,3);assert(site.bubble[l])}
const scenes=require('./inhaler-scenes.json');for(const s of ['ventoline','symbicort'])for(const l of ['so','da','en','ar']){assert.equal(scenes[s][l].length,site.inhaler.steps[s][l].length);assert(scenes[s][l].every(v=>v.includes('<svg')&&!/https?:\/\/(?!www\.w3\.org)/.test(v)))}
console.log('PASS persondata og animationer');

const manifest=require('./media-manifest.json').files;
const media=db.flatMap(m=>[m.audio.so,m.audio.ar]).concat(['da','so','en','ar'].map(l=>'guide-'+l+'.mp4'));
assert.equal(new Set(media).size,54);
assert(media.every(k=>manifest[k]));
const registry=fs.readFileSync(__dirname+'/offline.js','utf8');
if(registry.trim()!=='export default {};'){
 for(const name of media){
  const key=name.split('/').pop();
  assert(registry.includes(JSON.stringify(key)+':require('+JSON.stringify('./assets/bundled/'+key)+')'));
  assert(fs.existsSync(__dirname+'/assets/bundled/'+key));
 }
 console.log('PASS 50 offline tracks and 4 guides');
}
for(const [q,expected] of [['Morfin',null],['Morfin injektion','morfin_injektion'],['Morfin 10 mg tabletter','morfin_tablet'],['Panodil Ipren',null],['Morfin injektion tabletter',null]])assert.equal(match(q)?.slug??null,expected,q);
console.log('PASS ambiguous camera matches');
require('./test-plan.cjs');

const {confirmScan}=require('./scan-confirm');
const policy=require('./site.json').privacy; // Samme tekst som på hjemmesiden.
for(const lang of ['da','en','so','ar']){
 const sections=policy[lang];
 assert(sections.length>=5&&sections.every(s=>s.title.trim()&&s.items.length&&s.items.every(x=>x.trim())));
 assert(JSON.stringify(sections).includes('Crisp'));
 for(const item of db){
  let clicked=null, buttons;
  assert(confirmScan(db,item.slug,lang,(title,msg,actions)=>{
   assert.equal(title,item.names[lang]);assert(msg.trim());buttons=actions
  },slug=>clicked=slug));
  assert.equal(buttons[0].style,'cancel');buttons[0].onPress?.();assert.equal(clicked,null);
  buttons[1].onPress();assert.equal(clicked,item.slug);
 }
}
assert.equal(confirmScan(db,'unknown','da',assert.fail,assert.fail),false);
assert(!JSON.stringify(policy).includes('undefined'));
console.log('PASS 100 camera confirmation/cancel flows, unknown ID and 4 app privacy texts');
