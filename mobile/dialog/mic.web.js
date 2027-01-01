// Mikrofon i browseren. Lyden ligger kun i hukommelsen.
import {useRef} from 'react';
let media=null;
export async function allowed(){try{media=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true,autoGainControl:true}});return true}catch{return false}}
export const mode=async()=>{};
export function useMic(onBuffer){
 const cb=useRef(onBuffer),me=useRef(null);cb.current=onBuffer;
 if(!me.current){let ctx=null,node=null;me.current={
  async start(){
   const C=window.AudioContext||window.webkitAudioContext;ctx=new C();await ctx.resume();
   const rate=ctx.sampleRate,src=ctx.createMediaStreamSource(media);node=ctx.createScriptProcessor(4096,1,1);
   node.onaudioprocess=e=>cb.current({data:e.inputBuffer.getChannelData(0).slice().buffer,sampleRate:rate,channels:1});
   src.connect(node);node.connect(ctx.destination)
  },
  stop(){if(node){node.onaudioprocess=null;node.disconnect();node=null}media?.getTracks().forEach(t=>t.stop());media=null;ctx?.close();ctx=null}
 }}
 return me.current
}
