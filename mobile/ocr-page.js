// Skjult side, der læser teksten på et foto med samme trin som src/lib/medicine-ocr.js på hjemmesiden.
// Alt regnes ud på telefonen. Billedet sendes ingen steder hen.
export const base='https://www.somalimed.dk/';
export const html=`<!doctype html><meta charset="utf-8">
<script src="https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js" integrity="sha384-2BQ3U3OdKOb0Uczxqr41I9UvZkzr4V9Hv8uSzMMZAlmhsFClvdZX5wi5fDCzG+tM" crossorigin="anonymous"></script>
<script>
function send(v){if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(v));else window.lastResult=v}
async function readBox(url){try{
 const img=await new Promise((ok,no)=>{const el=new Image();el.onload=()=>ok(el);el.onerror=()=>no(new Error("image"));el.src=url});
 const scale=Math.min(1,1600/Math.max(img.width,img.height)),w=Math.round(img.width*scale),h=Math.round(img.height*scale);
 const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0,w,h);
 const data=ctx.getImageData(0,0,w,h),px=data.data;let min=255,max=0;
 for(let i=0;i<px.length;i+=4){const g=Math.round(.299*px[i]+.587*px[i+1]+.114*px[i+2]);px[i]=g;if(g<min)min=g;if(g>max)max=g}
 const range=max-min||1;for(let i=0;i<px.length;i+=4)px[i]=px[i+1]=px[i+2]=(px[i]-min)/range*255;
 ctx.putImageData(data,0,0);
 const r=await Tesseract.recognize(canvas.toDataURL("image/png"),"eng",{workerPath:"${base}tesseract/worker.min.js",corePath:"${base}tesseract/tesseract-core-simd-lstm.wasm.js"});
 send({text:r.data.text||""})
}catch(e){send({error:true})}}
window.addEventListener("load",()=>send(window.Tesseract?{ready:true}:{error:true}));
</script>`;
