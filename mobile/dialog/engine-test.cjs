const assert=require('node:assert/strict');
const meds=require('../med.json'),site=require('../site.json');
const {createDialog}=require('./turn'),{check,numbers}=require('./check'),{createIndex}=require('./names');
const aliases=require('./aliases.json');
const d=createDialog({meds,cards:site.cards,aliases}),q=s=>d.question(s);
const ask={ 'Atorfastatiin':'atorvastatin','Waxaan rabaa Atorfastatiin':'atorvastatin','amlo dibin':'amlodipin','Ma haysaan amlodibiin?':'amlodipin','ibubrofeen':'ibuprofen','Jeg skal bruge metformiin':'metformin','metfoormin':'metformin','barasetamool':'paracetamol','diglofenac':'diclofenac','lossartaan':'losartan','kwetiabin':'quetiapin','bantobrasool':'pantoprazol','أبحث عن اتورفاستاتن':'atorvastatin','ميتفورمن':'metformin','siimbikoort':'symbicort','ventoliin':'ventoline','sertraliin':'sertralin','naprokseen':'naproxen','melatoniin':'melatonin','elikwis':'eliquis'};
let missed=[];
for(const [s,id] of Object.entries(ask)){const h=q(s);if(!h||h.options[0]!==id)missed.push(s+' -> '+JSON.stringify(h||d.index.scan(s)))}
console.log('Udtaleformer:',Object.keys(ask).length-missed.length,'af',Object.keys(ask).length);if(missed.length)console.log(missed.join('\n'));
// Ingen falske forslag i hjemmesidens egne sætninger.
let wrong=[],n=0;const real=['acetylsalicylic','وفورموتيرول','لوسارتان']; // Rigtige medicinnavne i teksten, ikke fejl.
const texts=site.cards.flatMap(g=>g.phrases.flatMap(p=>Object.values(p))).concat(site.glossary.flatMap(g=>[...Object.values(g.term),...Object.values(g.explanation)]),Object.values(site.faq).flatMap(f=>f.items.flatMap(i=>[i.q,...i.bullets])),meds.flatMap(m=>Object.values(m.translations).flatMap(t=>[t.introBox,t.ibrahimText,...(t.useList||[])])).filter(Boolean));
for(const t of texts){n++;const h=q(t);if(h&&!h.options.some(o=>o.startsWith('morfin'))&&!real.some(r=>h.heard.includes(r)))wrong.push(h.heard+' -> '+h.options)}
console.log('Falske forslag i',n,'tekster:',wrong.length);console.log([...new Set(wrong)].slice(0,40).join('\n'));
// Skalering: 5000 opdigtede navne oveni.
const syl=['lo','me','ra','ti','zo','pri','va','sta','fen','do','ne','ka','li','mu','cor','xi','bu','gle','tra','pi'];
let seed=7;const rnd=k=>{seed=(seed*1103515245+12345)%2147483648;return Math.floor(seed/2147483648*k)};
const extra=Array.from({length:5000},(_,i)=>({id:'x'+i,names:[syl[rnd(20)]+syl[rnd(20)]+syl[rnd(20)]+['pril','zol','statin','mab','dipin','lol'][rnd(6)]]}));
const big=createDialog({meds,cards:site.cards,aliases,extra});
const t0=process.hrtime.bigint();for(let i=0;i<100;i++)big.question('Waxaan rabaa inaan soo qaato Atorfastatiin maanta fadlan');
console.log('5025 lægemidler:',(Number(process.hrtime.bigint()-t0)/1e8).toFixed(1),'ms pr. sætning');
assert.ok(big.question('Atorfastatiin').options.includes('atorvastatin'));
// Navnet ændres kun ved ja.
const h=q('Waxaan rabaa Atorfastatiin maanta');
assert.equal(d.replace('Waxaan rabaa Atorfastatiin maanta',h,0,0),'Waxaan rabaa Atorvastatin maanta');
// Tal, nej og navne.
assert.deepEqual(numbers('Tag to tabletter 3 gange',2),[2,3]);assert.deepEqual(numbers('٤٠ ملغ',1),[40]);
const ok=(s,t,a,b,names)=>assert.deepEqual(check(s,t,a,b,names),[],s+' / '+t),bad=(s,t,a,b,w,names)=>assert.ok(check(s,t,a,b,names).includes(w),s+' / '+t+' '+check(s,t,a,b,names));
ok('Tag to tabletter om dagen','Take two tablets a day',2,3);bad('Tag to tabletter om dagen','Take three tablets a day',2,3,'numbers');bad('Tag 2,5 ml','Take 25 ml',2,3,'numbers');
bad('Du må ikke tage den','You may take it',2,3,'negation');ok('Du må ikke tage den','You must not take it',2,3);bad('لا تتناول الدواء','Tag medicinen',1,2,'negation');ok('لا تتناول الدواء','Tag ikke medicinen',1,2);
bad('Jeg tager Metformin','I take it',2,3,'medicine',[['Metformin']]);bad('Hej med dig','مرحبا hello there you',2,1,'script');bad('Hej','',2,3,'empty');
bad('Det koster 50 kroner','Waa $50',2,0,'numbers');ok('Det koster 50 kroner','Waa 50 karoon',2,0);ok('It costs $50','Det koster 50 dollar',3,2);
ok('Daawadani hadda nooma taallo.','Vi har ikke medicinen.',0,2);bad('Daawadani hadda nooma taallo.','Vi har medicinen.',0,2,'negation');
bad('Kan du komme igen i morgen? Medicinen er på vej.','Ma soo laaban kartaa berri?',2,0,'missing');ok('Kan du komme igen i morgen? Medicinen er på vej.','Ma soo laaban kartaa berri? Daawadu waa soo socotaa.',2,0);
const sent=Function(require('node:fs').readFileSync(__dirname+'/somali-source.js','utf8').match(/const sentences=.*/)[0]+';return sentences')();
assert.deepEqual(sent('Kan du komme igen i morgen? Medicinen er på vej. Ring først.'),['Kan du komme igen i morgen?','Medicinen er på vej.','Ring først.']);assert.deepEqual(sent('Tag 2.5 ml. efter maden'),['Tag 2.5 ml. efter maden']);assert.deepEqual(sent('هل لديك حساسية؟ خذ حبة واحدة.').length,2);assert.deepEqual(sent('Spørg Dr. Hansen'),['Spørg Dr. Hansen']);assert.deepEqual(sent('Haa. Waan qaatay.').length,2);
(async()=>{
 // Godkendte sætninger går uden om maskinen.
 let calls=0;const engine={translate:async()=>{calls++;return 'x'}};let c=0;
 for(const g of site.cards)for(const p of g.phrases)for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const L=['so','ar','da','en'];const r=await d.translate(p[L[a]],a,b,engine);assert.equal(r.level,'approved');assert.equal(r.result,p[L[b]]);c++}
 assert.equal(calls,0);console.log(c,'godkendte kortoversættelser uden maskine');
 const r=await d.translate('Du skal tage 2 Metformin',2,3,{translate:async()=>'You should take 3 Metformin'});
 assert.equal(r.level,'check');assert.deepEqual(r.why,['numbers']);assert.deepEqual(r.ids,['metformin']);
 assert.equal((await d.translate('Kan du komme i morgen?',2,3,{translate:async()=>'Can you come tomorrow?'})).level,'machine');
 assert.equal((await d.translate('Kan du komme i morgen?',2,3,null)).level,'none');
 // Ibrahims egne sætninger, alene og midt i en længere tekst.
 const seen=[],spy={translate:async x=>{seen.push(x);return 'Ma soo laaban kartaa berri?'}};
 let o=await d.translate('Medicinen er på vej',2,0,spy);assert.equal(o.result,'Daawadu way soo socotaa.');assert.equal(o.level,'approved');
 for(const x of ['Daawadu jidka ayay ku soo jirtaa.','daawadu way soo socotaa'])assert.equal((await d.translate(x,0,2,spy)).result,'Medicinen er på vej.');
 assert.equal(seen.length,0);
 o=await d.translate('Kan du komme igen på fredag? Medicinen er på vej.',2,0,spy);assert.equal(o.result,'Ma soo laaban kartaa berri? Daawadu way soo socotaa.');assert.equal(o.level,'machine');assert.deepEqual(seen,['Kan du komme igen på fredag?']);
 assert.equal((await d.translate('Medicinen er på vej',2,1,null)).level,'none');
 assert.equal((await d.translate('Tag 2.5 ml. Ring til os.',2,0,{translate:async x=>{seen.push(x);return x}})).text,seen.at(-1));
 const D=require('./draft.json');let bad2=[];
 for(const p of D)for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){const L=['so','ar','da','en'],to=p[L[b]][0];for(const from of p[L[a]]){const v=await d.translate(from,a,b,null);if(!v.result||v.result!==to&&v.level!=='approved')bad2.push(from+' -> '+v.result+' '+v.level);const w=check(from,to,a,b).filter(x=>x!=='length');if(w.length&&!/one/i.test(from+to))void(0)&&console.log('  tjek',w.join(),'|',from,'|',to)}}
 console.log(D.length,'kladdesætninger, fejl:',bad2);assert.equal(bad2.length,0);
 assert.equal((await d.translate('Det koster 149,95 kr.',2,0,null)).result,'Waa 149,95 karoon.');assert.equal((await d.translate('Det koster 50 kroner',2,1,null)).result,'السعر 50 كرونة.');
 assert.equal((await d.translate('Er du gravid? Medicinen er på vej.',2,0,null)).result,'Miyaad uur leedahay? Daawadu way soo socotaa.');
 if(missed.length||wrong.length)process.exitCode=1;else console.log('PASS navne, tal, nej og godkendte sætninger');
})();
// Fra lyd til kendt sætning.
{const {listFor,decide}=require('./heard'),draft=require('./draft.json'),own=require('./own.json'),L=listFor(0,{cards:site.cards,draft,own,book:d,meds}),at=s=>{const i=L.findIndex(x=>x.say===s);assert.ok(i>=0,s);return i};
 const r=(text,c,w,...f)=>decide({text,confidence:c,weakest:w,found:f.map(([s,v])=>[at(s),v])},L);
 assert.deepEqual(r('xagee ku xanuunaysa',.95,.9,['Xaggee ku xanuunaysa?',-.05]),{kind:'known',text:'Xaggee ku xanuunaysa?'});
 assert.deepEqual(r('halke ku xanunaysa',.8,.5,['Halkee ku xanuunaysa?',-.1]),{kind:'known',text:'Xaggee ku xanuunaysa?'});
 assert.equal(r('uur maledhy',.6,.4,['Uur ma leedahay?',-.5]).kind,'ask');assert.equal(r('uur maledhy',.6,.4,['Uur ma leedahay?',-.5]).options[0],'Miyaad uur leedahay?');
 assert.equal(r('ee hay noqlsa hawadheegaysanaysaa',.7,.4).kind,'unclear');
 assert.equal(r('waxaan rabaa inaan wax badan kaala hadlo maanta ma fahmin',.95,.9,['Ma fahmin.',-.01]).kind,'free');
 assert.deepEqual(r('maxaa lagu dhahaa atwesttfdnh',.7,.3,['Atorvastatin',-.5]),{kind:'ask',options:[],meds:['atorvastatin']});
 console.log('PASS fra lyd til kendt sætning,',[0,1,2,3].map(i=>listFor(i,{cards:site.cards,draft,own,book:d,meds}).length))}
(async()=>{const F=require('./frames'),L=[0,1,2,3],t=async(s,a,b)=>(await d.translate(s,a,b,null)).result;
 assert.equal(await t('Tag to tabletter tre gange om dagen.',2,0),'Qaado 2 kiniin 3 jeer maalintii.');
 assert.equal(await t('qaado laba kiniin saddex jeer maalintii',0,2),'Tag 2 tabletter 3 gange om dagen.');
 assert.equal(await t('Tag 1 tablet 2 gange om dagen',2,1),'تناول قرصًا واحدًا مرتين يوميًا.');assert.equal(await t('تناول قرصًا واحدًا مرتين يوميًا.',1,2),'Tag 1 tablet 2 gange om dagen.');
 assert.equal(await t('Tag 2,5 ml 3 gange om dagen',2,0),'Qaado 2,5 ml 3 jeer maalintii.');
 assert.equal(await t('Tag en halv tablet 2 gange om dagen',2,0),'');assert.equal(await t('Tag 1,5 tabletter 2 gange om dagen',2,0),'');assert.equal(await t('Tag nul tabletter 2 gange om dagen',2,0),'');
 assert.equal(await t('Har I Panodil?',2,0),'Ma haysaan Panodil?');assert.ok((await t('Ma haysaan Metformin?',0,2)).startsWith('Har I Metformin'));assert.equal(await t('هل تتناول ميتفورمين؟',1,2),'Tager du Metformin?');
 let n=0;for(const f of F.numbers)for(const v of f.try||[[2,3].slice(0,f.say[0].length)])for(const a of L)for(const b of L)if(a!==b){n++;assert.equal(await t(f.say[a](...v),a,b),f.say[b](...v),f.say[a](...v))}
 for(const m of meds)for(const f of F.medicine)for(const a of L)for(const b of L)if(a!==b){const x=f[a](d.label(m.slug,a)),r=await d.translate(x,a,b,null);n++;if(!r.result||(r.level!=='approved'&&!r.result.includes(d.label(m.slug,b))&&!r.result.includes(d.label(m.slug,a))))console.log('  hul',x,'->',r.result)}
 console.log('PASS skabeloner',n)})().catch(e=>{console.error(e.message);process.exitCode=1});
