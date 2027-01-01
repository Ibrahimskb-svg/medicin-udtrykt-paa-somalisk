// Samme greb som Engine.js, men tale, oversættelse og stemme sker på serveren.
import {forwardRef,useImperativeHandle,useRef} from 'react';
import {languages} from './core';
export const address=process.env.EXPO_PUBLIC_DIALOG_API||'';
export default forwardRef(function Cloud({code},ref){
 const now=useRef(code);now.current=code;
 useImperativeHandle(ref,()=>({
  async call(op,data={}){
   if(op==='speech')op='ready';else if(op==='words')return true;
   const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),30000);
   try{
    const r=await fetch(address,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,op,code:now.current,...(typeof data.lang==='number'?{lang:languages[data.lang]}:{})}),signal:stop.signal});
    const v=await r.json().catch(()=>({}));if(!r.ok)throw Error(v.error||'service');return v.value
   }finally{clearTimeout(timer)}
  }
 }),[]);
 return null
});
