export const read=async k=>{try{return localStorage.getItem(k)}catch{return null}};
export const save=async(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
// Holder skærmen tændt, mens der hentes. Lukker man selv siden undervejs, er det ikke en fejl.
export async function hold(onLeave){
 let lock=null,done=false;
 try{navigator.storage?.persist?.()?.catch(()=>{})}catch{}
 const ask=async()=>{if(document.visibilityState==='visible'&&!done)try{lock=await navigator.wakeLock?.request('screen');if(done)lock?.release()}catch{}};
 document.addEventListener('visibilitychange',ask);window.addEventListener('pagehide',onLeave);ask();
 return ()=>{done=true;document.removeEventListener('visibilitychange',ask);window.removeEventListener('pagehide',onLeave);lock?.release().catch(()=>{})}
}
