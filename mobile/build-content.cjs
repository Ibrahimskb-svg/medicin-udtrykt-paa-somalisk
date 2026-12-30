// Henter tekster og data fra hjemmesidens kode, så appen altid siger det samme.
// Kør: node mobile/build-content.cjs
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
function grab(file,name){
 const s=read(file),m=new RegExp('^(?:export )?const '+name+' ?= ?([\\[{][\\s\\S]*?\\n[\\]}]);','m').exec(s);
 if(!m)throw Error(name+' mangler i '+file);
 return new Function('return '+m[1])()
}
const clean=v=>typeof v==='function'?v('{n}'):Array.isArray(v)?v.map(clean):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clean(x)])):v;
const C='src/components/',I=C+'site-index.jsx',out={};
for(const [key,file,name] of [
 ['front',I,'FRONT_TEXT'],['bubble',C+'chat-bubble.jsx','MESSAGES'],['nav',I,'NAV_LABELS'],['navShort',C+'app-navbar.jsx','NAV_LABELS_SHORT'],['faqTitle',I,'FAQ_MODAL_TITLE'],
 ['glossaryLink',I,'GLOSSARY_LINK_TEXT'],['cardsLink',I,'COUNTER_CARDS_LINK_TEXT'],['listTitle',I,'MYLIST_CARD_TEXT'],['fast',I,'PRAYER_CARD_TEXT'],['severityCard',I,'SEVERITY_BANNER_TEXT'],
 ['contact',I,'CONTACT_DATA'],['meMeta',I,'ABOUT_ME_META'],['meBullets',I,'ABOUT_ME_BULLETS'],['linkedin',I,'LINKEDIN_TEXT'],['idh',I,'IBRAHIMDH_SECTION'],
 ['siteTagline',I,'ABOUT_SITE_TAGLINE'],['siteBullets',I,'ABOUT_SITE_BULLETS'],['feedback',I,'FEEDBACK_DATA'],
 ['severity',C+'severity-check-modal.jsx','TEXTS'],['list',C+'my-list-modal.jsx','TEXTS'],['pharmacyText',C+'pharmacy-finder-modal.jsx','TEXTS'],['cardsText',C+'counter-cards-modal.jsx','TEXTS'],
 ['hoyga',C+'site-footer.jsx','HOYGA_AFKA_TEXT'],['idhFooter',C+'site-footer.jsx','IDH_TEXT'],['quality',C+'site-footer.jsx','QUALITY_NOTE'],['help',C+'site-footer.jsx','labels'],['wall',C+'testimonial-wall.jsx','TEXT'],['prayer',C+'prayer-reminder-modal.jsx','LABELS'],['share',C+'medicine-page.jsx','SHARE_LABELS'],['overview',C+'medicine-page.jsx','overviewLabel'],['tabs',C+'pharmacy-glossary-content.jsx','TAB_LABELS'],['noWord',C+'pharmacy-glossary-content.jsx','EMPTY_RESULT'],['glossaryTitle',C+'pharmacy-glossary-content.jsx','TITLE'],['glossarySub',C+'pharmacy-glossary-content.jsx','SUBTITLE'],['ui','src/lib/site.js','uiText'],
 ['faq','src/data/faq-data.js','FAQ_DATA'],['pharmacies','src/data/pharmacies.js','PHARMACIES'],['glossary','src/data/pharmacy-glossary.js','pharmacyGlossary'],['cards','src/data/counter-cards.js','COUNTER_CARD_CATEGORIES'],
 ['pairText','src/data/interactions.js','interactionTexts'],['pairs','src/data/interactions.js','knownInteractions'],['accent','src/lib/site.js','SLUG_ACCENT_COLORS'],
])out[key]=clean(grab(file,name));
const idx=new Function(read('src/data/site-data.js').replace(/^export /gm,'')+';return siteIndex')().translations;
out.foot=Object.fromEntries(Object.entries(idx).map(([l,v])=>[l,[v.footerStrong,v.footer1,v.footer2]]));
const intro=[...read(C+'site-footer.jsx').matchAll(/<p>\{(\{[\s\S]*?\})\[language\]\}[\s\S]*?\{(\{[\s\S]*?\})\[language\]\}/g)][0];
out.founded=[1,2].map(i=>new Function('return '+intro[i])());
const emergency=/const EMERGENCY_TERMS = (\[[\s\S]*?\])\.map/.exec(read(C+'severity-check-modal.jsx'))[1];
out.emergencyTerms=new Function('return '+emergency)();
const urgent=grab('src/data/urgent-lines.js','URGENT_LINES');
const sd=new Function(read('src/data/site-data.js').replace(/^export (default )?/gm,(m,d)=>d?'var __d=':'')+';return typeof siteData!=="undefined"?siteData:__d')();
const meds=Array.isArray(sd.medicines)?sd.medicines:Object.values(sd.medicines||sd);
out.lines={};out.indexText={};out.sections={};out.chips={};
const word=/const SEARCH_PLACEHOLDER = (\{.*?\});/.exec(read(C+'pharmacy-glossary-content.jsx'))[1];out.wordSearch=new Function('return '+word)();
// Bønnetiderne regnes ud med præcis samme kode som på hjemmesiden.
const prayer=read('src/lib/prayer-times.js');
fs.writeFileSync(path.join(__dirname,'prayer-times.js'),'// Kopieret af build-content.cjs fra src/lib/prayer-times.js. Ret den dér.\n'+prayer);
fs.writeFileSync(path.join(__dirname,'medicine-photo-match.js'),'// Kopieret af build-content.cjs fra src/lib/medicine-photo-match.js. Ret den dér.\n'+read('src/lib/medicine-photo-match.js'));
// Søgningen er også hjemmesidens egen.
const IG=C+'inhaler-guide.jsx',DS=C+'dose-schedule-panel.jsx',one=(file,name)=>new Function('return '+new RegExp('const '+name+' *= (\\{[^\\n]*\\});').exec(read(file))[1])();
out.inhaler={title:grab(IG,'TITLE'),sub:grab(IG,'SUBTITLE'),warning:grab(IG,'WARNING'),steps:grab(IG,'STEPS'),prev:one(IG,'NAV_PREV'),next:one(IG,'NAV_NEXT'),step:one(IG,'STEP_LBL'),of:one(IG,'STEP_OF')};
out.dose=grab(DS,'TEXTS');out.times=grab(DS,'TIME_LABELS');out.batch=clean(grab(C+'batch-scan-panel.jsx','TEXTS'));
const sidx=new Function(read('src/data/site-data.js').replace(/^export /gm,'')+';return siteIndex')();
fs.writeFileSync(path.join(__dirname,'site-index.json'),JSON.stringify({index:{items:sidx.items.map(({slug,name})=>({slug,name})),subtitles:sidx.subtitles},names:grab('src/lib/site.js','SLUG_DISPLAY_NAMES')}));
let ss=read('src/lib/medicine-search.js').replace(/^import .*\n/gm,'').replace('const indexData = getIndexData();','const indexData = source.index, SLUG_DISPLAY_NAMES = source.names;');
if(/getIndexData/.test(ss.replace(/\/\/.*/g,'')))throw Error('Søgningen kunne ikke kopieres');
fs.writeFileSync(path.join(__dirname,'site-search.js'),'// Kopieret af build-content.cjs fra src/lib/medicine-search.js. Ret den dér.\nimport source from "./site-index.json";\nimport { MEDICINE_ALIASES } from "./medicine-photo-match";\n'+ss);
const P=new Function(prayer.replace(/^export /gm,'')+';return {ramadanStart,addDays}')();
out.ramadan=[];for(let d='2026-12-31',i=0;i<8;i++){const s=P.ramadanStart(d);if(!s)throw Error('Ramadan kunne ikke beregnes');out.ramadan.push(s);d=P.addDays(s,40)}

for(const m of meds){
 out.sections[m.slug]=m.sections.map(s=>[s.variant,s.listKey,s.titleKey]);out.chips[m.slug]=m.dosagePictogram||null;
 const pick=v=>(m.sections||[]).filter(s=>s.variant===v).flatMap(s=>(m.translations.da[s.listKey]||[]).map((d,i)=>[s.listKey,i,(urgent[m.slug]||[]).some(x=>d.replace(/<[^>]+>/g,'').startsWith(x))?1:0]));
 out.lines[m.slug]={side:pick('side'),warn:pick('warn')}
}
if(Object.keys(out.lines).length!==25)throw Error('Forventede 25 lægemidler, fik '+Object.keys(out.lines).length);
delete out.indexText;
// JSX fra hjemmesiden læses med Next.js' egen babel.
const babel=require(path.join(root,'node_modules/next/dist/compiled/babel/core')),react=require(path.join(root,'node_modules/next/dist/compiled/babel/preset-react'));
const jsx=(code,pragma)=>babel.transformSync(code,{babelrc:false,configFile:false,sourceType:'module',presets:[[react,{runtime:'classic',pragma,pragmaFrag:"'f'"}]]}).code;
const flat=(...c)=>c.flat(9).filter(v=>v!=null&&v!==false).join('');
const pp=read(C+'persondatapolitik-content.jsx'),body=pp.slice(pp.indexOf('const REVISED_PREFIX'),pp.indexOf('export function'));
const priv=new Function('h',jsx(body,'h')+';return CONTENT')((type,props,...c)=>flat(c));
out.privacy=Object.fromEntries(Object.entries(priv).map(([l,v])=>[l,v.sections.map(s=>({title:s.title,items:s.table?v.rows.map(r=>r[0]+': '+r.slice(1).join('. ').replace(/\.\./g,'.')):s.list||[s.body]}))]));
const React=require(path.join(root,'node_modules/react')),{renderToStaticMarkup}=require(path.join(root,'node_modules/react-dom/server'));
const Human=new Function('React',jsx(read(C+'human-inhaler-svg.jsx').replace(/^["']use client["'];?/m,'').replace(/^import .*$/gm,'').replace(/^export (default )?/gm,''),'React.createElement').replace(/'f'/g,'React.Fragment')+';return HumanInhalerSVG')(React);
const scenes={};for(const type of ['ventoline','symbicort']){scenes[type]={};for(const l of ['so','da','en','ar'])scenes[type][l]=out.inhaler.steps[type][l].map((_,step)=>renderToStaticMarkup(React.createElement(Human,{step,type,language:l})))}
fs.writeFileSync(path.join(__dirname,'inhaler-scenes.json'),JSON.stringify(scenes));console.log('inhaler-scenes.json',Math.round(JSON.stringify(scenes).length/1024)+' KB');
fs.writeFileSync(path.join(__dirname,'site.json'),JSON.stringify(out));
console.log('site.json skrevet',Math.round(JSON.stringify(out).length/1024)+' KB');
