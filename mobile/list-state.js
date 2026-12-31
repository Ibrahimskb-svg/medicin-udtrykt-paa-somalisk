// One SecureStore write commits both the list and the selected time slots.
// Import previous split records only on first read. Keep a tombstone until
// old keys are cleared, so a failed cleanup cannot resurrect removed items.
const key='somalimed.plan.v2', oldList='somalimed.meds.v1', oldTimes='somalimed.dose.v1';
const slots=['morning','noon','evening','night'];
function plan(items,times,valid){
 if(!Array.isArray(items)||!times||typeof times!=='object'||Array.isArray(times))throw Error('Invalid plan');
 const saved=[...new Set(items.filter(id=>valid.has(id)))];
 const schedule={};
 for(const id of saved){
  const values=times[id];
  if(values===undefined)continue;
  if(!Array.isArray(values)||values.some(v=>!slots.includes(v)))throw Error('Invalid time slots');
  if(values.length)schedule[id]=[...new Set(values)];
 }
 return {saved,schedule};
}
async function load(store,valid){
 const raw=await store.getItemAsync(key);
 if(raw!==null){const p=JSON.parse(raw);return plan(p.saved,p.schedule,valid)}
 const [items,times]=await Promise.all([store.getItemAsync(oldList),store.getItemAsync(oldTimes)]);
 return plan(JSON.parse(items??'[]'),JSON.parse(times??'{}'),valid);
}
async function commit(store,items,times,valid){
 const next=plan(items,times,valid);
 await store.setItemAsync(key,JSON.stringify(next),{keychainAccessible:store.WHEN_UNLOCKED_THIS_DEVICE_ONLY});
 await Promise.allSettled([oldList,oldTimes].map(async k=>store.deleteItemAsync(k)));
 return next;
}
module.exports={load,commit};
