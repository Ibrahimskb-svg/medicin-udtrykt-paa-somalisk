// Optagelse af de somaliske sætninger. Åbnes med ?optag. Alt bliver i browseren, indtil filen hentes.
import {useEffect,useRef,useState} from 'react';
import {ScrollView,View} from 'react-native';
import {useFonts} from 'expo-font';
import {Button,Glyph,Text,TextMode,green,ink,mint,muted} from '../ui';
import site from '../site.json';
import common from './draft.json';
import mine from './own.json';
import {lines} from './voices';
const cream='#ffe1d3';
const all=lines(site.cards,mine,common);
let db;const open=()=>db||=new Promise((ok,no)=>{const r=indexedDB.open('somalimed-optag',1);r.onupgradeneeded=()=>r.result.createObjectStore('lyd');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const run=async(mode,act)=>{const d=await open();return new Promise((ok,no)=>{const r=act(d.transaction('lyd',mode).objectStore('lyd'));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})};
const table=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=table[(c^x)&255]^(c>>>8);return ~c>>>0};
// Zip uden komprimering. Lyden er allerede komprimeret.
function zip(files){
 const parts=[],end=[];let at=0;
 for(const {name,data} of files){
  const n=new TextEncoder().encode(name),h=new DataView(new ArrayBuffer(30)),c=new DataView(new ArrayBuffer(46)),sum=crc(data);
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint16(12,33,true);h.setUint32(14,sum,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,n.length,true);
  c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x800,true);c.setUint16(14,33,true);c.setUint32(16,sum,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,n.length,true);c.setUint32(42,at,true);
  parts.push(h,n,data);end.push(c,n);at+=30+n.length+data.length;
 }
 const size=end.reduce((s,x)=>s+x.byteLength,0),e=new DataView(new ArrayBuffer(22));
 e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);
 return new Blob([...parts,...end,e],{type:'application/zip'});
}
const big={minHeight:56,borderRadius:28,paddingHorizontal:20,flexDirection:'row',gap:10,alignItems:'center',justifyContent:'center'};
export default function Studio(){
 const [fonts]=useFonts({Figtree400:require('../assets/fonts/Figtree_400Regular.ttf'),Figtree600:require('../assets/fonts/Figtree_600SemiBold.ttf'),Figtree700:require('../assets/fonts/Figtree_700Bold.ttf')}),[done,setDone]=useState({}),[n,setN]=useState(0),[state,setState]=useState('idle'),[error,setError]=useState('');
 const rec=useRef(null),player=useRef(null),line=all[n],count=all.filter(x=>done[x.id]).length;
 useEffect(()=>{run('readonly',s=>s.getAllKeys()).then(k=>{const d=Object.fromEntries(k.map(x=>[x,true]));setDone(d);const next=all.findIndex(x=>!d[x.id]);setN(next<0?0:next)}).catch(()=>setError('Browseren kan ikke gemme lyd. Slå privat browsing fra.'))},[]);
 async function start(){
  setError('');player.current?.pause();
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:true}});
   const r=new MediaRecorder(stream,{audioBitsPerSecond:128000}),parts=[],id=line.id;rec.current=r;
   r.ondataavailable=e=>parts.push(e.data);
   r.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());const blob=new Blob(parts,{type:r.mimeType});
    try{if(blob.size<1500)throw Error('Optagelsen var tom. Prøv igen.');await run('readwrite',s=>s.put({type:r.mimeType,data:blob},id));setDone(d=>({...d,[id]:true}));hear(id)}catch(e){setError(e.message);setState('idle')}};
   r.start();setState('rec');
  }catch{setError('Mikrofonen er ikke tilladt. Giv adgang i browseren, og prøv igen.');setState('idle')}
 }
 const stop=()=>{setState('idle');setTimeout(()=>rec.current?.state==='recording'&&rec.current.stop(),250)};
 async function hear(id=line.id){const x=await run('readonly',s=>s.get(id));if(!x)return;const a=player.current||=new Audio();a.src=URL.createObjectURL(x.data);a.onended=()=>setState('idle');setState('play');a.play().catch(()=>setState('idle'))}
 const go=k=>{player.current?.pause();setState('idle');setError('');setN(Math.max(0,Math.min(all.length-1,k)))};
 async function save(){
  const files=[],index=[];
  for(const x of all){const r=await run('readonly',s=>s.get(x.id));if(!r)continue;const name=x.id+(/mp4|aac/.test(r.type)?'.m4a':/ogg/.test(r.type)?'.ogg':'.webm');files.push({name,data:new Uint8Array(await r.data.arrayBuffer())});index.push({...x,file:name})}
  files.push({name:'liste.json',data:new TextEncoder().encode(JSON.stringify(index,null,1))});
  const blob=zip(files),file=new File([blob],'somalimed-stemme.zip',{type:'application/zip'}),touch=navigator.maxTouchPoints>1;
  if(touch&&navigator.canShare?.({files:[file]})){try{return await navigator.share({files:[file]})}catch(e){if(e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();
 }
 if(!fonts)return null;
 return <TextMode.Provider value={{arabic:false,scale:1}}><ScrollView style={{flex:1,backgroundColor:'#f7faf9'}} contentContainerStyle={{padding:20,paddingTop:28,maxWidth:620,width:'100%',alignSelf:'center',gap:16}}>
  <View style={{gap:4}}><Text accessibilityRole="header" style={{fontSize:24,lineHeight:31,fontWeight:'700',color:ink}}>Din stemme i SomaliMed</Text><Text style={{fontSize:16,lineHeight:23,color:muted}}>{count} af {all.length} er optaget</Text></View>
  <View style={{height:8,borderRadius:4,backgroundColor:'#dcebe5',overflow:'hidden'}}><View style={{height:8,width:100*count/all.length+'%',backgroundColor:green}}/></View>
  <View style={{backgroundColor:cream,borderRadius:24,padding:24,gap:10,minHeight:190,justifyContent:'center'}}>
   <Text style={{fontSize:28,lineHeight:38,fontWeight:'700',color:ink,textAlign:'center'}}>{line.text}</Text><Text style={{fontSize:16,lineHeight:23,color:muted,textAlign:'center'}}>{line.da}</Text>
   {!!done[line.id]&&<Text style={{fontSize:15,fontWeight:'600',color:green,textAlign:'center'}}>Optaget</Text>}
  </View>
  {!!error&&<Text accessibilityRole="alert" style={{fontSize:16,color:'#8f2f1b'}}>{error}</Text>}
  <Button accessibilityLabel={state==='rec'?'Stop':'Optag'} onPress={state==='rec'?stop:start} style={{...big,minHeight:72,borderRadius:36,backgroundColor:state==='rec'?'#a33a22':ink}}><Glyph name={state==='rec'?'stop':'mic'} size={24} color="white"/><Text style={{fontSize:20,fontWeight:'700',color:'white'}}>{state==='rec'?'Stop':done[line.id]?'Optag igen':'Optag'}</Text></Button>
  <View style={{flexDirection:'row',gap:10}}>
   <Button disabled={!n||state==='rec'} onPress={()=>go(n-1)} style={{...big,flex:1,backgroundColor:mint,opacity:n?1:.4}}><Text style={{fontWeight:'700',color:ink}}>Forrige</Text></Button>
   <Button disabled={!done[line.id]||state==='rec'} onPress={()=>hear()} style={{...big,flex:1,backgroundColor:mint,opacity:done[line.id]?1:.4}}><Text style={{fontWeight:'700',color:ink}}>Hør</Text></Button>
   <Button disabled={n===all.length-1||state==='rec'} onPress={()=>go(n+1)} style={{...big,flex:1,backgroundColor:mint,opacity:n<all.length-1?1:.4}}><Text style={{fontWeight:'700',color:ink}}>Næste</Text></Button>
  </View>
  {count>0&&<Button disabled={state==='rec'} onPress={save} style={{...big,backgroundColor:green}}><Text style={{fontWeight:'700',color:'white'}}>Hent filen med {count} {count===1?'optagelse':'optagelser'}</Text></Button>}
  <Text style={{fontSize:15,lineHeight:23,color:muted}}>Sid et stille sted, og hold telefonen en håndsbredde fra munden. Tal roligt og tydeligt. Optagelserne gemmes i denne browser, så du kan holde pause og fortsætte senere.</Text>
 </ScrollView></TextMode.Provider>;
}
