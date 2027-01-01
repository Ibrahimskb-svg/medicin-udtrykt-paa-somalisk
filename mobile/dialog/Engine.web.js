// I browseren regner motoren i en baggrundstråd, så skærmen ikke fryser. Modellerne hentes én gang og gemmes i browseren.
import {forwardRef,useEffect,useImperativeHandle,useRef} from 'react';
import code,{somali} from './engine-html';
// Somalisk styrer sin egen baggrundstråd og skal derfor startes fra selve siden.
let router=null;
const getRoute=()=>router||=(async()=>{const url=URL.createObjectURL(new Blob([somali+'\nexport {route}'],{type:'text/javascript'}));try{return (await Function('u','return import(u)')(url)).route}finally{URL.revokeObjectURL(url)}})().catch(e=>{router=null;throw e});
const tail=`
let line=Promise.resolve();
self.onmessage=({data:m})=>{line=line.then(async()=>{let last=0;try{const value=await ops[m.op](m,(a,b)=>{const now=Date.now();if(now-last>250||a===b){last=now;postMessage({id:m.id,part:a,total:b})}});postMessage({id:m.id,value})}catch(e){postMessage({id:m.id,error:String(e?.message||e).slice(0,200)})}})};`;
export default forwardRef(function Engine(p,ref){
 const worker=useRef(null),jobs=useRef(new Map()),next=useRef(1);
 const stop=why=>{worker.current?.terminate();worker.current=null;for(const j of jobs.current.values())j.no(Error(why));jobs.current.clear()};
 useEffect(()=>()=>stop('closed'),[]);
 function start(){
  if(worker.current)return worker.current;
  const url=URL.createObjectURL(new Blob([code+tail],{type:'text/javascript'})),w=new Worker(url,{type:'module'});URL.revokeObjectURL&&setTimeout(()=>URL.revokeObjectURL(url),10000);
  w.onerror=()=>stop('memory');
  w.onmessage=({data:m})=>{const j=jobs.current.get(m.id);if(!j)return;if('part' in m)return j.onPart?.(m.part,m.total);jobs.current.delete(m.id);clearTimeout(j.timer);m.error?j.no(Error(m.error)):j.ok(m.value)};
  return worker.current=w
 }
 const call=useRef(null);call.current=(op,data={},onPart,limit=180000)=>new Promise((ok,no)=>{
  const w=start(),id=next.current++;jobs.current.set(id,{ok,no,onPart,timer:limit&&setTimeout(()=>stop('timeout'),limit)});w.postMessage({...data,id,op})
 });
 useImperativeHandle(ref,()=>({reset:()=>stop('restart'),async call(op,data={},onPart,limit){return (await getRoute())(op,data,(o,d,part)=>call.current(o,d,part,limit),onPart)}}),[]);
 return null
});
