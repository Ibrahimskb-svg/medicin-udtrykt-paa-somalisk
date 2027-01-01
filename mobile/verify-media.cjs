// Production must include every pinned file, even when the preview streams.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const {files}=require('./media-manifest.json');
const names=require('./med.json').flatMap(m=>[m.audio.so,m.audio.ar]).concat(['da','so','en','ar'].map(l=>'guide-'+l+'.mp4'));
assert.equal(new Set(names.map(n=>path.basename(n))).size,54);
const root=process.argv[2];
const registry=fs.readFileSync('./offline.js','utf8');
function hash(b){return crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')}
const exported=root?new Set(JSON.parse(fs.readFileSync(path.join(root,'metadata.json'),'utf8')).fileMetadata.ios.assets.filter(a=>['mp3','mp4'].includes(a.ext)).map(a=>hash(fs.readFileSync(path.join(root,a.path))))):null;
for(const name of names){
 const key=path.basename(name),file='./assets/bundled/'+key;
 assert(registry.includes(JSON.stringify(key)+':require('+JSON.stringify(file)+')'),key);
 assert.equal(hash(fs.readFileSync(file)),files[name],key);
 if(exported)assert(exported.has(files[name]),'Not included in export: '+key)
}
console.log('PASS 54 verified files in '+(root?'iOS export':'production inputs'));
