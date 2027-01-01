// Broen mellem appen og talemotoren, der kører i en skjult webside på telefonen.
import React,{forwardRef,useEffect,useImperativeHandle,useRef,useState} from 'react';
import {View} from 'react-native';
import {WebView} from 'react-native-webview';
import code,{somali} from './engine-html';
// Én opgave ad gangen, så to modeller aldrig regner samtidig.
const html=`<!doctype html><meta charset="utf-8"><script type="module">${code}
${somali}
const send=v=>window.ReactNativeWebView.postMessage(JSON.stringify(v));let line=Promise.resolve();
window.somalimedCall=m=>{line=line.then(async()=>{let last=0;try{const value=await route(m.op,m,(op,d,part)=>ops[op](d,part),(a,b)=>{const now=Date.now();if(now-last>250||a===b){last=now;send({id:m.id,part:a,total:b})}});send({id:m.id,value})}catch(e){send({id:m.id,error:String(e?.message||e).slice(0,200)})}})};
send({ready:true});
</script>`;
export default forwardRef(function Engine({on},ref){
 const view=useRef(null),jobs=useRef(new Map()),next=useRef(1),ready=useRef(null),open=useRef(null),[attempt,again]=useState(0);
 if(!ready.current)ready.current=new Promise(ok=>{open.current=ok});
 const stop=why=>{for(const j of jobs.current.values())j.no(Error(why));jobs.current.clear()};
 const restart=()=>{stop('memory');ready.current=new Promise(ok=>{open.current=ok});again(n=>n+1)};
 useEffect(()=>()=>stop('closed'),[]);
 useImperativeHandle(ref,()=>({
  async call(op,data={},onPart,limit=180000){
   let t;const wait=new Promise((_,no)=>{t=setTimeout(()=>no(Error('timeout')),25000)});
   try{await Promise.race([ready.current,wait])}finally{clearTimeout(t)}
   return new Promise((ok,no)=>{
    const id=next.current++,timer=limit&&setTimeout(()=>{jobs.current.delete(id);no(Error('timeout'));restart()},limit);
    const end=f=>v=>{clearTimeout(timer);f(v)};
    jobs.current.set(id,{ok:end(ok),no:end(no),onPart});
    view.current?.injectJavaScript('window.somalimedCall('+JSON.stringify({id,op,...data}).replace(/\u2028|\u2029/g,' ')+');true;');
   })
  }
 }),[]);
 function message(e){
  let m;try{m=JSON.parse(e.nativeEvent.data)}catch{return}
  if(m.ready)return open.current();
  const job=jobs.current.get(m.id);if(!job)return;
  if('part' in m)return job.onPart?.(m.part,m.total);
  jobs.current.delete(m.id);
  if(m.error)job.no(Error(m.error));else job.ok(m.value)
 }
 if(!on)return null;
 return <View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{position:'absolute',width:1,height:1,opacity:.01,overflow:'hidden'}}>
  <WebView key={attempt} ref={view} source={{html,baseUrl:'https://www.somalimed.dk/'}} originWhitelist={['*']} onMessage={message} onContentProcessDidTerminate={restart} onRenderProcessGone={restart}/></View>
});
