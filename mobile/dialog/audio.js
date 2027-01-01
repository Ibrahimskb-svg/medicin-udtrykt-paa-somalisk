// Lyden ligger kun i hukommelsen og gemmes aldrig som fil. 16 kHz mono, som talemodellen skal have.
export function createClip(){
 let parts=[],n=0;
 return {
  add({data,sampleRate,channels}){
   const x=new Float32Array(data),frames=Math.floor(x.length/channels),step=sampleRate/16000,size=Math.floor(frames/step),y=new Int16Array(size);let power=0;
   for(let i=0;i<size;i++){
    const a=Math.floor(i*step),b=Math.max(a+1,Math.min(frames,Math.floor((i+1)*step)));let v=0;
    for(let j=a;j<b;j++)v+=x[j*channels];v=Math.max(-1,Math.min(1,v/(b-a)));power+=v*v;y[i]=Math.round(v*32767);
   }
   parts.push(y);n+=size;return size?Math.sqrt(power/size):0
  },
  get seconds(){return n/16000},
  base64(){
   const all=new Uint8Array(n*2);let at=0;for(const p of parts){all.set(new Uint8Array(p.buffer,p.byteOffset,p.byteLength),at);at+=p.byteLength}
   let s='';for(let i=0;i<all.length;i+=8190)s+=String.fromCharCode(...all.subarray(i,i+8190));return btoa(s)
  },
  clear(){parts.forEach(p=>p.fill(0));parts=[];n=0}
 }
}
