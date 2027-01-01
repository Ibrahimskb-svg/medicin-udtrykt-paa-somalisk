// Samler mærkenavne fra hjemmesidens kode og pakker talemotoren til en tekst, appen kan indlæse.
// Kør igen, når medicinlisten eller engine-source.js er rettet: node dialog/build.cjs
const fs=require('node:fs'),path=require('node:path'),at=f=>path.join(__dirname,f);
const grab=(file,start)=>{const s=fs.readFileSync(at(file),'utf8'),i=s.indexOf(start);if(i<0)throw Error(start);const a=s.indexOf('{',i),b=s.indexOf('\n};',a);return Function('return '+s.slice(a,b+2))()};
const latin=grab('../medicine-photo-match.js','export const MEDICINE_ALIASES'),arabic=grab('../site-search.js','const ARABIC_NAMES');
const cap=s=>s.replace(/(^|[\s-])\p{L}/gu,c=>c.toUpperCase());
const out={};
for(const [slug,list] of Object.entries(latin))out[slug]=[...list.filter(n=>!/ inj|^ms /.test(n)).map(cap),...(arabic[slug]||[]).filter(n=>n!=='أسبرين')];
fs.writeFileSync(at('aliases.json'),JSON.stringify(out));
const code=fs.readFileSync(at('engine-source.js'),'utf8');
fs.writeFileSync(at('engine-html.js'),'// Lavet af build.cjs ud fra engine-source.js og somali-source.js. Ret dem dér.\nexport default '+JSON.stringify(code)+';\nexport const somali='+JSON.stringify(fs.readFileSync(at('somali-source.js'),'utf8'))+';\n');
