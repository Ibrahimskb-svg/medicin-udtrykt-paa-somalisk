const assert=require('node:assert/strict')
const {stock,translateSafe,suggestion}=require('./core')
const meds=require('../med.json')
assert.equal(meds.length,25)
for(const m of meds)for(let a=0;a<4;a++)for(let b=0;b<4;b++)if(a!==b){
 assert.equal(translateSafe(stock(m,a),a,b,meds),stock(m,b))
}
for(const [s,name] of Object.entries({'amlo dibin':'amlodipin',atorfastatiin:'atorvastatin',diglofenac:'diclofenac','inna labril':'enalapril','ibu proven':'ibuprofen',insulin:'insulin'})){
 assert.equal(suggestion(s,meds)?.slug,name)
 for(const x of ['ikke '+s,s+' 20 mg',s+' eller metformin'])assert.ok(!suggestion(x,meds))
}
console.log('300 stock pairs, 6 names, 18 negative controls passed')
