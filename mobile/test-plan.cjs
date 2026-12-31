const assert=require('node:assert/strict');
const {load,commit}=require('./list-state');
const valid=new Set(require('./med.json').map(m=>m.slug));
async function run(){
 const db=new Map([['somalimed.meds.v1','["losartan","amlodipin","losartan"]'],['somalimed.dose.v1','{"losartan":["morning"],"amlodipin":["night"],"stale":["noon"]}']]);
 const store={getItemAsync:async k=>db.get(k)??null,setItemAsync:async(k,v)=>db.set(k,v),deleteItemAsync:async k=>db.delete(k)};
 const old=await load(store,valid);
 assert.deepEqual(old,{saved:['losartan','amlodipin'],schedule:{losartan:['morning'],amlodipin:['night']}});
 await assert.rejects(commit({...store,setItemAsync:async()=>{throw Error('full')}},[],{},valid));
 assert.deepEqual(await load(store,valid),old);
 const p=await commit(store,['amlodipin'],old.schedule,valid);
 assert.deepEqual(p.schedule,{amlodipin:['night']});
 await commit(store,old.saved,p.schedule,valid);
 assert.deepEqual((await load(store,valid)).schedule,p.schedule);
 assert.equal(db.size,1);
 await commit(store,[],old.schedule,valid);
 assert.deepEqual(await load(store,valid),{saved:[],schedule:{}});
 const max=await commit(store,[...valid],Object.fromEntries([...valid].map(id=>[id,['morning','noon','evening','night']])),valid);
 assert(Buffer.byteLength(JSON.stringify(max))<2048);
 assert.deepEqual(await load(store,valid),max);
 console.log('PASS migration, order, removal, clear, failed writes, 25 schedules')
}
run().catch(e=>{console.error(e);process.exitCode=1});
