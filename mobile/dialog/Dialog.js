// SomaliMed Dialog: samtale mellem kunde og apotek på fire sprog.
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {View,ScrollView,TextInput,Image,Modal,Linking,AppState,Keyboard,KeyboardAvoidingView,Platform,StatusBar,ActivityIndicator,LayoutAnimation,useWindowDimensions,AccessibilityInfo} from 'react-native';
import {useFonts} from 'expo-font';
import * as Speech from 'expo-speech';
import {hold,read,save} from './keep';
import common from './draft.json';
// Findes sætningen allerede på hjemmesiden, vises kun hjemmesidens tekst.
const tidy=t=>t.trim().toLowerCase().replace(/[.?!]+$/,''),own=new Set([...phrases.map(p=>p[2]),...site.cards.flatMap(g=>g.phrases.map(p=>p.da))].map(tidy)),extra=common.filter(p=>!p.da.some(d=>own.has(tidy(d))));
import {Text,TextMode,Button,Glyph,Picker,green,ink,mint,muted,brown} from '../ui';
import {Icon} from '../parts';
import meds from '../med.json';
import site from '../site.json';
import aliases from './aliases.json';
import words from './words';
import Engine from './Engine';
import Cloud,{address} from './Cloud';
import {allowed,mode,useMic} from './mic';
import {play,quiet,playFiles} from './play';
import {createClip} from './audio';
import {createDialog} from './turn';
import {decide,listFor} from './heard';
import mine from './own.json';
import recorded from './voice.json';
import {pieces} from './voices';
import {languages,names,stock,phrases,wrongScript} from './core';
const book=createDialog({meds,cards:site.cards,aliases});
const cream='#ffe1d3',line='#e0e9e6',short=['SO','AR','DA','EN'],longest=30;
const t=(k,i,n)=>words[k][i].replace('{n}',n??'');
const dir=i=>({textAlign:i===1?'right':'left',writingDirection:i===1?'rtl':'ltr'});
// Hvert sprog får sin egen skrift, også når begge sprog står i samme boble.
const Say=({l,children,...p})=><TextMode.Provider value={{arabic:l===1,scale:1}}><Text {...p} style={{...dir(l),...p.style}}>{children}</Text></TextMode.Provider>;
const pill={flexDirection:'row',alignItems:'center',justifyContent:'center',gap:7,minHeight:44,borderRadius:22,paddingHorizontal:14};
const packKey=(a,b)=>'somalimed.dialog.'+[a,b].sort().join('');
const pressLabel=(l,key)=>t(key,l)+', '+names[l];
export default function Dialog(){
 const [fonts,fontError]=useFonts({Figtree400:require('../assets/fonts/Figtree_400Regular.ttf'),Figtree600:require('../assets/fonts/Figtree_600SemiBold.ttf'),Figtree700:require('../assets/fonts/Figtree_700Bold.ttf')});
 const [langs,setLangs]=useState([0,2]),[turns,setTurns]=useState([]),[draft,setDraft]=useState(null),[menu,setMenu]=useState(null),[sheet,setSheet]=useState(null),[big,setBig]=useState(null),[turned,setTurned]=useState(false),[find,setFind]=useState('');
 const [mic,setMic]=useState(null),[bars,setBars]=useState([]),[heard,setHeard]=useState(''),[note,setNote]=useState(null);
 const [pack,setPack]=useState({state:'none',part:0,total:0}),[voices,setVoices]=useState([]),[code,setCode]=useState(''),[busy,setBusy]=useState(null),[voicePart,setVoicePart]=useState(null),[guess,setGuess]=useState(null),[cloud,setCloud]=useState(address?null:false);
 const Motor=cloud?Cloud:Engine;
 const {height,width}=useWindowDimensions(),wide=width>=740;
 const engine=useRef(null),clip=useRef(createClip()),list=useRef(null),seq=useRef(1),session=useRef(0),phase=useRef(''),side=useRef(0),peak=useRef(0),beat=useRef(0),partial=useRef({busy:false,at:0}),langsNow=useRef(langs),calm=useRef(false),opened=useRef(false),pending=useRef(false);
 langsNow.current=langs;
 const top=Platform.OS==='ios'?(width>height?8:height>=780?54:24):(StatusBar.currentHeight||24),ready=pack.state==='ready';
 const stream=useMic(b=>{
  if(phase.current!=='rec'&&phase.current!=='wait')return;
  const level=clip.current.add(b);peak.current=Math.max(peak.current,level);
  const now=Date.now();if(now-beat.current>90){beat.current=now;setBars(old=>[...old.slice(-27),Math.min(1,Math.sqrt(level)*2.4)])}
  if(phase.current==='wait')return;
  if(clip.current.seconds>=longest)return finish();
  if(!cloud&&clip.current.seconds-partial.current.at>2.5)preview();
 });
 const move=()=>{if(!calm.current)LayoutAnimation.configureNext(LayoutAnimation.create(180,'easeInEaseOut','opacity'))};
 // Uden nøgler på serveren bruges de gratis modeller på selve enheden.
 useEffect(()=>{let live=true;if(address)fetch(address).then(r=>r.json()).then(v=>{if(live)setCloud(!!v.open)}).catch(()=>{if(live)setCloud(false)});return ()=>{live=false}},[]);
 useEffect(()=>{
  Speech.getAvailableVoicesAsync().then(setVoices).catch(()=>{});
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{calm.current=v}).catch(()=>{});
  const sub=AppState.addEventListener('change',s=>{if(s==='background')clear()});
  return ()=>{sub.remove();session.current++;phase.current='';try{stream.stop()}catch{}clip.current.clear();Speech.stop();quiet()}
 },[]);
 // Er sprogene hentet før, gøres de klar igen uden at spørge.
 useEffect(()=>{let live=true;if(cloud===null)return;setPack({state:'none',part:0,total:0});if(cloud){if(opened.current)setPack({state:'ready',part:0,total:0});return}read(packKey(...langs)).then(v=>{if(!live)return;if(v==='1')fetchPack();else if(v==='try'){save(packKey(...langs),'0');setPack({state:'failed',why:'memory',part:0,total:0})}}).catch(()=>{});return ()=>{live=false}},[langs[0],langs[1],cloud]);
 useEffect(()=>{const id=setTimeout(()=>list.current?.scrollToEnd({animated:true}),90);return ()=>clearTimeout(id)},[turns,mic,draft,heard]);
 const same=pair=>pair[0]===langsNow.current[0]&&pair[1]===langsNow.current[1];
 // Nettet kan svigte et øjeblik. Derfor prøves der tre gange, før der vises en fejl. Mangler der hukommelse, prøves der ikke igen.
 async function steady(pair,job){
  for(let i=1;;i++)try{return await job()}catch(e){const busy=/429/.test(e.message);if(i>(busy?5:2)||e.message==='memory'||!same(pair))throw e;engine.current?.reset?.();await wait(busy?i*10000:i*1500)}
 }
 async function fetchPack(){
  const pair=langsNow.current,part=(a,b)=>{if(same(pair))setPack({state:'loading',part:a,total:b})};
  setPack({state:'loading',part:0,total:0});
  // Går siden ned, mens modellerne åbnes, står der 'try' næste gang. Så prøves der ikke i ring.
  const awake=await hold(()=>{if(!cloud&&pending.current)save(packKey(...pair),'0').catch(()=>{})});
  const retry=async job=>{for(let i=1;;i++)try{return await job()}catch(e){const busy=/429/.test(e.message);if(i>(busy?5:2))throw e;await wait(busy?i*10000:i*1500)}};
  pending.current=true;
  if(!cloud)await save(packKey(...pair),'try').catch(()=>{});
  try{
   await wait(50);
   if(cloud)await engine.current.call('speech',{},part,0);
   await steady(pair,()=>engine.current.call('words',{a:languages[pair[0]],b:languages[pair[1]]},part,0));
   // Skrift virker nu. Talen hentes bagefter, så man ikke skal vente på den.
   if(!cloud){setVoicePart({part:0,total:0});retry(()=>engine.current.call('speech',{},(a,b)=>setVoicePart({part:a,total:b}),0)).catch(()=>{}).finally(()=>{setVoicePart(null);awake()})}
   pending.current=false;
   if(cloud){opened.current=true;awake()}else save(packKey(...pair),'1').catch(()=>{});
   if(same(pair))setPack({state:'ready',part:0,total:0})
  }catch(e){pending.current=false;awake();if(!cloud)save(packKey(...pair),'0').catch(()=>{});if(same(pair))setPack({state:'failed',why:e.message,part:0,total:0})}
 }
 function clear(){
  session.current++;phase.current='';try{stream.stop()}catch{}
  clip.current.clear();Speech.stop();quiet();setMic(null);setHeard('');setNote(null);setGuess(null);setDraft(null);setTurns([]);setBig(null);setSheet(null);Keyboard.dismiss()
 }
 const change=pair=>{clear();setLangs(pair)};
 const patch=(id,v)=>{move();setTurns(old=>old.map(x=>x.id===id?{...x,...v}:x))};
 // Replikken bliver stående som spørgsmål, indtil usikre medicinnavne er bekræftet eller afvist.
 async function submit(s,text,{id=seq.current++,skip=[],weak=false}={}){
  text=text.trim();if(!text)return;
  const n=session.current,a=langsNow.current[s],b=langsNow.current[1-s],ask=wrongScript(text,a)?null:book.question(text,skip);
  const base={id,side:s,a,b,text,skip,weak,ask,result:'',why:[],ids:[],level:ask?'ask':'work'};
  move();setTurns(old=>old.some(x=>x.id===id)?old.map(x=>x.id===id?base:x):[...old,base]);
  if(ask)return;
  try{
   const r=await book.translate(text,a,b,ready?{translate:(text,a,b,terms)=>engine.current.call('translate',{text,a,b,terms})}:null,skip);
   if(n!==session.current)return;
   const why=weak&&r.level!=='none'?[...r.why,'speech']:r.why;
   patch(id,{...r,why,level:why.length&&(r.level==='machine'||weak&&r.level==='approved')?'check':r.level})
  }catch(e){if(n===session.current)patch(id,{level:'failed',limit:e.message==='quota'})}
 }
 const answer=(x,k)=>k<0?submit(x.side,x.text,{id:x.id,weak:x.weak,skip:[...x.skip,x.ask.heard.toLowerCase()]}):submit(x.side,book.replace(x.text,x.ask,k,x.a),{id:x.id,weak:x.weak,skip:x.skip});
 async function preview(){
  const p=partial.current;if(p.busy||p.slow||!ready)return;
  p.busy=true;p.at=clip.current.seconds;const n=session.current;
  try{const began=Date.now(),r=await engine.current.call('hear',{audio:clip.current.base64(),lang:langsNow.current[side.current],quick:true});if(Date.now()-began>1200)p.slow=true;if(n===session.current&&phase.current==='rec')setHeard(r.text)}catch{}finally{p.busy=false}
 }
 async function begin(s){
  if(phase.current)return;
  setNote(null);setGuess(null);if(!ready)return setNote({side:s,key:'pack'});
  phase.current='open';side.current=s;const n=session.current;Speech.stop();Keyboard.dismiss();setDraft(null);
  try{
   if(!await allowed()){phase.current='';return setNote({side:s,key:'mic'})}
   await mode(true);
   if(n!==session.current)return stream.stop();
   clip.current.clear();peak.current=0;partial.current={busy:false,at:0,slow:partial.current.slow};setBars([]);setHeard('');phase.current='rec';move();setMic({side:s,state:'rec'});
   await stream.start()
  }catch{try{stream.stop()}catch{}if(n===session.current){phase.current='';setMic(null);setNote({side:s,key:'failed'})}}
 }
 async function finish(){
  if(phase.current!=='rec')return;
  phase.current='wait';const s=side.current,n=session.current;setMic({side:s,state:'wait'});
  let problem='failed';
  try{
   await wait(250); // Det sidste ord skal med.
   stream.stop();await mode(false);
   if(clip.current.seconds<.4||peak.current<.006){problem='silence';throw Error()}
   const audio=clip.current.base64();clip.current.clear();
   const list=cloud?[]:listFor(langsNow.current[s],{cards:site.cards,draft:common,own:mine,book,meds}),r=await engine.current.call('hear',{audio,lang:langsNow.current[s],...(cloud?{}:{known:list.map(x=>x.say)})});
   if(n!==session.current)return;
   if(!r.text){problem='silence';throw Error()}
   const a=langsNow.current[s],foreign=wrongScript(r.text,a)||(a===1&&!/[\u0600-\u06ff]/.test(r.text));
   // Et medicinnavn må gerne være hørt med det andet alfabet. Det bliver stadig bekræftet af brugeren.
   const only=foreign&&book.index.scan(r.text)[0],whole=only&&only.at===0&&only.end>=r.text.replace(/[.؟?!\s]+$/,'').length;
   if(foreign&&!whole){problem='other';throw Error()}
   // Uklar tale oversættes ikke. Teksten vises, så den kan rettes eller siges igen.
   if(!cloud&&!whole){
    const d=decide(r,list);
    if(d.kind==='known')return submit(s,d.text);
    if(d.kind==='ask')return setGuess({side:s,text:r.text.slice(0,400),options:d.options,meds:d.meds});
    if(d.kind==='unclear'){write(s,r.text.slice(0,400));setNote({side:s,key:'unclear'});return}
   }
   submit(s,whole?book.label(only.options[0],a):r.text,{weak:!!whole||r.confidence<(cloud?.6:.8)})
  }catch(e){if(n===session.current)setNote({side:s,key:e.message==='quota'?'quota':problem})}
  finally{clip.current.clear();if(n===session.current){phase.current='';move();setMic(null);setHeard('')}}
 }
 const voice=i=>voices.find(v=>v.language?.toLowerCase().startsWith(languages[i]));
 const human=(text,i)=>i===0?pieces(text,recorded):null;
 const speaks=(i,text='')=>!!voice(i)||cloud&&ready||!!human(text,i);
 // Somalisk stemme findes ikke på telefonen og hentes derfor fra serveren.
 const speak=async(text,i)=>{const own=human(text,i);if(own){Speech.stop();try{await playFiles(own)}catch{setNote({side:langsNow.current.indexOf(i),key:'failed'})}return}const v=voice(i);if(!v){if(!cloud||busy)return;setBusy(text);const n=session.current;try{const mp3=await engine.current.call('speak',{text:text.slice(0,400),lang:i});if(n===session.current)await play(mp3)}catch(e){if(n===session.current)setNote({side:langsNow.current.indexOf(i),key:e.message==='quota'?'quota':'failed'})}finally{setBusy(null)}return}quiet();await Speech.stop();Speech.speak(text,{voice:v.identifier,language:v.language,rate:.92})};
 const write=(s,text='',id)=>{setNote(null);setGuess(null);setDraft({side:s,text,id})};
 const sendDraft=()=>{const d=draft;if(!d?.text.trim())return;Keyboard.dismiss();setDraft(null);submit(d.side,d.text,{id:d.id})};
 const use=(s,text)=>{setSheet(null);setGuess(null);setFind('');submit(s,text)};
 if(!fonts&&!fontError)return <View style={{flex:1,backgroundColor:'white'}}/>;

 const small=(key,l,glyph,act,light)=><Button key={key} accessibilityLabel={t(key,l)} onPress={act} style={{...pill,minHeight:40,paddingHorizontal:12,backgroundColor:light?'#ffffff26':'#f1f7f4'}}><Glyph name={glyph} size={16} color={light?'white':green}/><Say l={l} style={{fontWeight:'600',fontSize:14,color:light?'white':green}}>{t(key,l)}</Say></Button>;
 const bubble=x=>{
  const mine=x.side===1,ok=x.level==='approved'||x.level==='machine'||x.level==='check';
  return <View key={x.id} style={{alignSelf:mine?'flex-end':'flex-start',width:wide?'72%':'90%',marginBottom:14}}>
   <View style={{backgroundColor:mine?mint:cream,borderRadius:22,borderBottomRightRadius:mine?6:22,borderBottomLeftRadius:mine?22:6,padding:16}}>
    <Say l={x.a} selectable style={{fontSize:17,lineHeight:25,color:ink}}>{x.text}</Say>
    {x.level==='work'&&<View style={{flexDirection:'row',alignItems:'center',gap:9,marginTop:12}}><ActivityIndicator color={green}/><Say l={x.a} style={{color:muted}}>{t('working',x.a)}</Say></View>}
    {x.level==='ask'&&<View style={{backgroundColor:'white',borderRadius:16,padding:14,marginTop:12}}>
     {x.ask.options.length===1?<View style={{flexDirection:x.a===1?'row-reverse':'row',alignItems:'center',gap:11}}>{!!book.med(x.ask.options[0])&&<Icon slug={x.ask.options[0]} size={38}/>}<Say l={x.a} style={{flex:1,fontWeight:'700',fontSize:18,lineHeight:25,color:ink}}>{t('mean',x.a,book.offer(x.ask,0,x.a))}</Say></View>
      :<Say l={x.a} style={{fontWeight:'700',fontSize:18,lineHeight:25,color:ink}}>{t('which',x.a)}</Say>}
     <View style={{flexDirection:x.a===1?'row-reverse':'row',flexWrap:'wrap',gap:8,marginTop:12}}>
      {x.ask.options.map((id,k)=>{const m=book.med(id),label=x.ask.options.length===1?t('yes',x.a):m?m.names[languages[x.a]]:book.offer(x.ask,k,x.a);return <Button key={id} onPress={()=>answer(x,k)} style={{...pill,minHeight:46,paddingHorizontal:22,backgroundColor:ink}}><Say l={x.a} style={{color:'white',fontWeight:'700',fontSize:16}}>{label}</Say></Button>})}
      <Button onPress={()=>answer(x,-1)} style={{...pill,minHeight:46,paddingHorizontal:22,backgroundColor:'#f1f7f4'}}><Say l={x.a} style={{color:green,fontWeight:'700',fontSize:16}}>{t('no',x.a)}</Say></Button></View></View>}
    {ok&&<View style={{borderTopWidth:1,borderColor:'#0b3b3322',marginTop:12,paddingTop:12}}><Say l={x.b} selectable accessibilityLiveRegion="polite" style={{fontSize:21,lineHeight:30,fontWeight:'700',color:ink}}>{x.result}</Say></View>}
    {x.level==='check'&&<View accessibilityRole="alert" style={{backgroundColor:'#fff4d6',borderRadius:14,padding:12,marginTop:12,gap:3}}>{[x.a,x.b].map(l=><View key={l} style={{flexDirection:l===1?'row-reverse':'row',gap:8}}><Glyph name="warn" size={17} color="#8a5a00"/><Say l={l} style={{flex:1,fontSize:14,lineHeight:20,color:'#6b4700'}}><Say l={l} style={{fontWeight:'700'}}>{t('unsure',l)}. </Say>{[...new Set(x.why.map(w=>words[w]?w==='script'?'meaning':w:'meaning'))].map(w=>t(w,l)).join(' ')}</Say></View>)}</View>}
    {x.level==='machine'&&<Say l={x.a} style={{fontSize:13,lineHeight:19,color:'#45615a',marginTop:10}}>{t('auto',x.a)}</Say>}
    {x.level==='none'&&<Say l={x.a} style={{fontSize:15,lineHeight:22,color:'#8f2f1b',marginTop:10}}>{t(x.why.includes('engine')?cloud?'needCloud':'need':x.a===1?'failed':'script',x.a)}</Say>}
    {x.level==='failed'&&<Say l={x.a} style={{fontSize:15,lineHeight:22,color:'#8f2f1b',marginTop:10}}>{t(x.limit?'quota':'failed',x.a)}</Say>}
    {x.ids.length>0&&ok&&<View style={{flexDirection:'row',flexWrap:'wrap',gap:7,marginTop:12}}>{x.ids.filter(id=>book.med(id)).map(id=><Button key={id} onPress={()=>setSheet({kind:'med',id,side:x.side})} style={{...pill,gap:8,minHeight:42,paddingHorizontal:10,backgroundColor:'white'}}><Icon slug={id} size={25}/><Say l={x.b} style={{fontWeight:'700',fontSize:14,color:ink}}>{book.label(id,x.b)}</Say></Button>)}</View>}
   </View>
   {x.level!=='work'&&x.level!=='ask'&&<View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:mine?'flex-end':'flex-start',gap:7,marginTop:7}}>
    {ok&&speaks(x.b,x.result)&&small('listen',x.a,'play',()=>speak(x.result,x.b))}
    {ok&&small('show',x.a,'expand',()=>{setTurned(!mine?false:true);setBig(x)})}
    {(x.level==='failed'||x.level==='none'&&x.why.includes('engine')&&ready)&&small('again',x.a,'refresh',()=>submit(x.side,x.text,{id:x.id,skip:x.skip,weak:x.weak}))}
    {small('edit',x.a,'edit',()=>write(x.side,x.text,x.id))}</View>}
  </View>
 };
 const panel=s=>{
  const l=langs[s],rec=mic?.side===s,blocked=mic&&!rec,color=s?green:brown;
  return <View key={s} style={{flex:1,backgroundColor:s?mint:cream,borderRadius:24,padding:12,alignItems:'center',gap:10,opacity:blocked?.45:1}}>
   <Button accessibilityLabel={t(s?'staff':'customer',l)+'. '+t('language',l)+': '+names[l]} disabled={!!mic} onPress={()=>setMenu(s)} style={{...pill,alignSelf:'stretch',backgroundColor:'#ffffffb0',paddingHorizontal:10}}><View style={{flex:1}}><Say l={l} style={{fontSize:12,color:'#45615a'}}>{t(s?'staff':'customer',l)}</Say><Say l={l} numberOfLines={1} adjustsFontSizeToFit style={{fontSize:16,fontWeight:'700',color:ink}}>{names[l]}</Say></View><Glyph name="down" size={15} color={ink}/></Button>
   <Button accessibilityLabel={pressLabel(l,rec&&mic.state==='rec'?'stop':'speak')} disabled={blocked||mic?.state==='wait'||!!voicePart} onPress={()=>rec?finish():begin(s)} style={{width:72,height:72,borderRadius:36,backgroundColor:rec?'#b3261e':color,alignItems:'center',justifyContent:'center',opacity:voicePart?.4:1,shadowColor:color,shadowOpacity:.3,shadowRadius:10,shadowOffset:{width:0,height:5},elevation:4}}>{rec?mic.state==='wait'?<ActivityIndicator color="white"/>:<View style={{width:24,height:24,borderRadius:6,backgroundColor:'white'}}/>:<Glyph name="mic" size={32} color="white"/>}</Button>
   <View style={{flexDirection:'row',gap:6,alignSelf:'stretch'}}>
    <Button accessibilityLabel={pressLabel(l,'write')} disabled={!!mic} onPress={()=>write(s)} style={{...pill,flex:1,paddingHorizontal:8,backgroundColor:'white'}}><Say l={l} numberOfLines={1} style={{fontWeight:'700',fontSize:15,color:ink}}>{t('write',l)}</Say></Button>
    <Button accessibilityLabel={pressLabel(l,'phrases')} disabled={!!mic} onPress={()=>{setFind('');setSheet({kind:'phrases',side:s})}} style={{...pill,width:44,paddingHorizontal:0,backgroundColor:'white'}}><Glyph name="cards" size={19} color={ink}/></Button>
    <Button accessibilityLabel={pressLabel(l,'medicines')} disabled={!!mic} onPress={()=>{setFind('');setSheet({kind:'meds',side:s})}} style={{...pill,width:44,paddingHorizontal:0,backgroundColor:'white'}}><Glyph name="pill" size={19} color={ink}/></Button></View>
  </View>
 };
 const guessView=guess&&(()=>{
  const l=langs[guess.side],o=langs[1-guess.side],row=(key,act,a,b,left)=><Button key={key} onPress={act} style={{flexDirection:l===1?'row-reverse':'row',alignItems:'center',gap:12,backgroundColor:'white',borderWidth:1.5,borderColor:'#bcd6cd',borderRadius:16,padding:14,minHeight:56}}>{left}<View style={{flex:1,gap:3}}><Say l={l} style={{fontSize:18,lineHeight:25,fontWeight:'700',color:ink}}>{a}</Say>{!!b&&<Say l={o} style={{fontSize:14,lineHeight:20,color:muted,textAlign:l===1?'right':'left'}}>{b}</Say>}</View><Glyph name="next" size={17} color={green} flip={l===1}/></Button>;
  const other=text=>{const p=[...phrases.map(x=>Object.fromEntries(languages.map((k,i)=>[k,x[i]]))),...site.cards.flatMap(g=>g.phrases),...[...mine,...common].map(x=>Object.fromEntries(languages.map(k=>[k,x[k]?.[0]])))].find(x=>x[languages[l]]===text);return p?.[languages[o]]||''};
  return <View accessibilityLiveRegion="polite" style={{backgroundColor:guess.side===1?mint:cream,borderRadius:22,padding:16,gap:10,marginBottom:12}}>
   <Say l={l} accessibilityRole="header" style={{fontSize:20,lineHeight:27,fontWeight:'700',color:ink}}>{t('meant',l)}</Say>
   {guess.options.map(x=>row(x,()=>{setGuess(null);submit(guess.side,x)},x,other(x)))}
   {guess.meds.map(id=>row(id,()=>{setSheet({kind:'med',id,side:guess.side});setGuess(null)},book.label(id,l),'',<Icon slug={id} size={34}/>))}
   <View style={{flexDirection:l===1?'row-reverse':'row',gap:8}}><Button onPress={()=>{const s=guess.side;setGuess(null);begin(s)}} style={{...pill,flex:1,minHeight:48,backgroundColor:ink}}><Say l={l} style={{color:'white',fontWeight:'700'}}>{t('sayAgain',l)}</Say></Button><Button onPress={()=>write(guess.side,guess.text)} style={{...pill,flex:1,minHeight:48,backgroundColor:'#ffffffb0'}}><Say l={l} style={{color:ink,fontWeight:'700'}}>{t('noneOf',l)}</Say></Button></View>
  </View>})();
 const notice=note&&(()=>{const l=langs[note.side];return <View accessibilityRole="alert" style={{backgroundColor:'#fff4d6',borderRadius:18,padding:14,gap:10,marginBottom:10}}><Say l={l} style={{fontSize:16,lineHeight:23,color:'#5c3d00'}}>{t(note.key==='pack'?cloud?'needCloud':'packText':note.key,l)}</Say>{note.key==='mic'&&<Button onPress={()=>Linking.openSettings()} style={{...pill,backgroundColor:ink}}><Say l={l} style={{color:'white',fontWeight:'700'}}>{t('settings',l)}</Say></Button>}</View>})();
 const mb=n=>Math.round(n/1e6),staff=langs[1];
 const packBar=!ready&&<View style={{backgroundColor:'white',borderWidth:1,borderColor:line,borderRadius:20,padding:16,marginBottom:14,gap:12}}>
  <Say l={staff} style={{fontWeight:'700',fontSize:18,color:ink}}>{t('pack',staff)}</Say><Say l={staff} style={{fontSize:15,lineHeight:22,color:muted}}>{t('packText',staff)}</Say>
  {pack.state==='loading'?<View accessibilityLiveRegion="polite" style={{gap:7}}><View style={{height:8,borderRadius:4,backgroundColor:'#e3ece8',overflow:'hidden'}}><View style={{height:8,borderRadius:4,backgroundColor:green,width:(pack.total?Math.max(3,pack.part/pack.total*100):3)+'%'}}/></View><Say l={staff} style={{fontSize:14,color:muted}}>{t('loading',staff)}{pack.total?'  '+mb(pack.part)+' / '+mb(pack.total)+' MB':''}</Say></View>
  :<>{pack.state==='failed'&&<Say l={staff} style={{color:'#8f2f1b'}}>{t(pack.why==='memory'?'memory':/429/.test(pack.why)?'busy':'failed',staff)}{Platform.OS==='web'&&window.location.search==='?test'?' '+pack.why:''}</Say>}<Button onPress={fetchPack} style={{...pill,minHeight:50,backgroundColor:ink}}><Say l={staff} style={{color:'white',fontWeight:'700',fontSize:16}}>{t(pack.state==='failed'?'again':'pack',staff)}{langs.includes(0)?' (1,2\u00a0GB)':langs.includes(1)?' (800\u00a0MB)':' (580\u00a0MB)'}</Say></Button></>}
 </View>;
 const gate=cloud&&!ready&&<View style={{backgroundColor:'white',borderWidth:1,borderColor:line,borderRadius:20,padding:16,marginBottom:14,gap:12}}>
  <Say l={staff} style={{fontSize:15,lineHeight:22,color:muted}}>{t('cloudText',staff)}</Say>
  <View style={{flexDirection:staff===1?'row-reverse':'row',gap:8}}><TextInput value={code} onChangeText={setCode} onSubmitEditing={()=>code.trim()&&fetchPack()} placeholder={t('code',staff)} accessibilityLabel={t('code',staff)} placeholderTextColor={muted} secureTextEntry autoCapitalize="none" autoCorrect={false} style={{...dir(staff),flex:1,minWidth:0,minHeight:50,borderRadius:14,borderWidth:1,borderColor:'#bcd6cd',paddingHorizontal:14,fontSize:17,color:ink}}/><Button disabled={!code.trim()||pack.state==='loading'} onPress={fetchPack} style={{...pill,minHeight:50,paddingHorizontal:22,backgroundColor:ink,opacity:code.trim()?1:.5}}>{pack.state==='loading'?<ActivityIndicator color="white"/>:<Say l={staff} style={{color:'white',fontWeight:'700',fontSize:16}}>{t('begin',staff)}</Say>}</Button></View>
  {pack.state==='failed'&&<Say l={staff} accessibilityRole="alert" style={{color:'#8f2f1b'}}>{t(pack.why==='code'?'codeWrong':'failed',staff)}</Say>}</View>;
 const head=(title,l,close)=><View style={{flexDirection:l===1?'row-reverse':'row',alignItems:'center',gap:12,paddingTop:Platform.OS==='ios'?18:top,paddingBottom:14,paddingHorizontal:18,backgroundColor:ink}}><Say l={l} accessibilityRole="header" style={{flex:1,color:'white',fontWeight:'700',fontSize:20}}>{title}</Say><Button accessibilityLabel={t('close',l)} onPress={close} style={{width:44,height:44,borderRadius:22,backgroundColor:'#ffffff2b',alignItems:'center',justifyContent:'center'}}><Glyph name="close" size={18} color="white"/></Button></View>;
 const sheetView=sheet&&(()=>{
  const s=sheet.side,l=langs[s],o=langs[1-s],item=(a,b,key,act,left)=><Button key={key} onPress={act} style={{flexDirection:l===1?'row-reverse':'row',alignItems:'center',gap:12,backgroundColor:'white',borderWidth:1,borderColor:line,borderRadius:16,padding:14,marginBottom:8}}>{left}<View style={{flex:1,gap:3}}><Say l={l} style={{fontSize:17,lineHeight:24,fontWeight:'600',color:ink}}>{a}</Say><Say l={o} style={{fontSize:14,lineHeight:20,color:muted,textAlign:l===1?'right':'left'}}>{b}</Say></View></Button>;
  const searchBox=k=><View style={{padding:16,paddingBottom:4}}><TextInput value={find} onChangeText={setFind} placeholder={t(k,l)} accessibilityLabel={t(k,l)} placeholderTextColor={muted} autoCorrect={false} style={{...dir(l),minHeight:50,borderRadius:14,borderWidth:1,borderColor:'#bcd6cd',backgroundColor:'white',paddingHorizontal:14,fontSize:17,color:ink,fontFamily:l===1?undefined:'Figtree400'}}/></View>;
  if(sheet.kind==='phrases'){
   // Der søges i alle fire sprog og i de regionale varianter.
   const q=tidy(find).split(/\s+/).filter(Boolean),hit=(...x)=>{const all=x.flat(2).join(' ').toLowerCase();return q.every(w=>all.includes(w))};
   const a=phrases.filter(p=>hit(p)),b=extra.filter(p=>hit(Object.values(p))),c=site.cards.map(g=>({...g,phrases:g.phrases.filter(p=>hit(Object.values(p)))})).filter(g=>g.phrases.length);
   return <>{head(t('phrases',l),l,()=>setSheet(null))}{searchBox('searchPhrase')}<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:16,paddingBottom:40}}>{!a.length&&!b.length&&!c.length&&<Say l={l} style={{fontSize:16,color:muted}}>{t('none',l)}</Say>}{a.map(p=>item(p[l],p[o],p[2],()=>use(s,p[l])))}{b.map(p=>item(p[languages[l]][0],p[languages[o]][0],p.da[0],()=>use(s,p[languages[l]][0])))}{c.map(g=><View key={g.id}><Say l={l} accessibilityRole="header" style={{fontWeight:'700',fontSize:18,color:ink,marginTop:14,marginBottom:10}}>{g.label[languages[l]]}</Say>{g.phrases.map(p=>item(p[languages[l]],p[languages[o]],p.da,()=>use(s,p[languages[l]])))}</View>)}</ScrollView></>}
  if(sheet.kind==='meds'){
   const q=find.trim(),low=q.toLowerCase(),near=q?book.index.scan(q).flatMap(h=>h.options):[],shown=meds.filter(m=>!q||near.includes(m.slug)||Object.values(m.names).some(n=>n.toLowerCase().includes(low))||(aliases[m.slug]||[]).some(n=>n.toLowerCase().includes(low)));
   return <>{head(t('medicines',l),l,()=>setSheet(null))}{searchBox('search')}<ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:16,paddingBottom:40}}>{!shown.length&&<Say l={l} style={{fontSize:16,color:muted}}>{t('none',l)}</Say>}{shown.map(m=>item(m.names[languages[l]],m.sub[languages[l]],m.slug,()=>setSheet({kind:'med',id:m.slug,side:s}),<Icon slug={m.slug} size={38}/>))}</ScrollView></>}
  const m=book.med(sheet.id),tell=i=>{const v=m.translations[languages[i]],rows=v.useList||[v.introBox];return <View key={i} style={{backgroundColor:i===langs[0]?cream:mint,borderRadius:20,padding:16,marginBottom:12,gap:9}}><Say l={i} style={{fontWeight:'700',fontSize:20,color:ink}}>{m.names[languages[i]]}</Say><Say l={i} style={{fontWeight:'700',color:green}}>{v.useTitle}</Say>{rows.map(r=><Say key={r} l={i} style={{fontSize:16,lineHeight:24,color:ink}}>{r}</Say>)}{speaks(i)&&<View style={{alignSelf:i===1?'flex-end':'flex-start'}}>{small('listen',i,'play',()=>speak(rows.join(' '),i))}</View>}</View>};
  return <>{head(book.label(m.slug,l),l,()=>setSheet(null))}<ScrollView contentContainerStyle={{padding:16,paddingBottom:40}}>{item(stock(m,l),stock(m,o),'stock',()=>use(s,stock(m,l)),<Glyph name="store" size={24} color={green}/>)}{[l,o].map(tell)}</ScrollView></>
 })();
 return <TextMode.Provider value={{arabic:false,scale:1}}><View style={{flex:1,backgroundColor:'#f7faf9',paddingTop:top}}><StatusBar barStyle="dark-content"/>
  <Motor ref={engine} on code={code.trim()}/>
  <View style={{flexDirection:'row',alignItems:'center',gap:10,paddingHorizontal:16,paddingVertical:8,borderBottomWidth:1,borderColor:'#e7eeeb',backgroundColor:'#f7faf9'}}>
   <Image source={require('../assets/icon.png')} accessible={false} style={{width:36,height:36,borderRadius:10}}/><View accessible accessibilityRole="header" accessibilityLabel="SomaliMed Dialog" style={{flex:1}}><Text style={{fontWeight:'700',fontSize:19,lineHeight:23,letterSpacing:-.4,color:'#17252b'}}>Somali<Text style={{fontWeight:'700',color:green}}>Med</Text></Text><Text style={{fontWeight:'600',fontSize:13,lineHeight:17,color:muted}}>Dialog</Text></View>
   <Button accessibilityLabel={t('swap',staff)} disabled={!!mic} onPress={()=>change([langs[1],langs[0]])} style={{...pill,borderWidth:1,borderColor:'#bcd6cd',paddingHorizontal:12}}><Text style={{fontWeight:'700',color:green,fontSize:14}}>{short[langs[0]]}</Text><Glyph name="repeat" size={16} color={green}/><Text style={{fontWeight:'700',color:green,fontSize:14}}>{short[langs[1]]}</Text></Button>
   <Button accessibilityLabel={t('clear',staff)} disabled={!turns.length} onPress={clear} style={{width:44,height:44,borderRadius:22,borderWidth:1,borderColor:'#bcd6cd',alignItems:'center',justifyContent:'center',opacity:turns.length?1:.4}}><Glyph name="trash" size={18} color={green}/></Button></View>
  <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':undefined} keyboardVerticalOffset={top} style={{flex:1,width:'100%',maxWidth:900,alignSelf:'center'}}>
   <ScrollView ref={list} style={{flex:1}} keyboardShouldPersistTaps="handled" contentContainerStyle={{padding:16,flexGrow:1}}>
    {cloud===null?null:cloud?gate:packBar}
    {ready&&!!voicePart&&<View style={{flexDirection:'row',alignItems:'center',gap:9,marginBottom:14}}><ActivityIndicator color={green}/><Say l={staff} style={{flex:1,fontSize:14,color:muted}}>{t('voicePack',staff)}{voicePart.total?'  '+mb(voicePart.part)+' / '+mb(voicePart.total)+' MB':''}</Say></View>}
    {!turns.length&&!mic&&!guess&&<View style={{flex:1,justifyContent:'center',gap:18,paddingVertical:22}}>{langs.map(l=><View key={l} style={{gap:4}}><Say l={l} style={{textAlign:'center',fontWeight:'700',fontSize:26,lineHeight:34,color:ink}}>{t('welcome',l)}</Say><Say l={l} style={{textAlign:'center',fontSize:16,lineHeight:23,color:muted}}>{t('start',l)}</Say></View>)}</View>}
    {turns.map(bubble)}
    {mic&&<View accessibilityLiveRegion="polite" style={{alignSelf:mic.side?'flex-end':'flex-start',width:wide?'72%':'90%',backgroundColor:'white',borderWidth:2,borderColor:mic.side?green:brown,borderRadius:22,padding:16,gap:12}}>
     <Say l={langs[mic.side]} style={{fontWeight:'700',color:mic.side?green:brown}}>{t(mic.state==='rec'?'listening':'reading',langs[mic.side])}</Say>
     {!!heard&&<Say l={langs[mic.side]} style={{fontSize:18,lineHeight:26,color:ink}}>{heard}</Say>}
     {mic.state==='rec'&&<View accessible={false} style={{height:38,flexDirection:'row',alignItems:'center',gap:4}}>{Array.from({length:28},(_,i)=>{const v=bars[bars.length-28+i]||0;return <View key={i} style={{flex:1,borderRadius:3,height:Math.max(4,v*38),backgroundColor:mic.side?green:brown,opacity:.35+v*.65}}/>})}</View>}</View>}
   </ScrollView>
   <View style={{paddingHorizontal:12,paddingTop:10,paddingBottom:Platform.OS==='ios'&&height>=780&&!draft?28:12,borderTopWidth:1,borderColor:'#e3ebe8',backgroundColor:'white'}}>
    {notice}{guessView}
    {draft?<View style={{backgroundColor:draft.side?mint:cream,borderRadius:22,padding:12,gap:10}}><View style={{flexDirection:'row',alignItems:'center'}}><Say l={langs[draft.side]} style={{flex:1,fontWeight:'700',color:ink}}>{names[langs[draft.side]]}</Say></View>
     <TextInput autoFocus multiline maxLength={400} value={draft.text} onChangeText={text=>setDraft(d=>({...d,text}))} placeholder={t('type',langs[draft.side])} accessibilityLabel={t('type',langs[draft.side])} placeholderTextColor={muted} autoCorrect={false} spellCheck={false} style={{...dir(langs[draft.side]),minHeight:76,maxHeight:170,backgroundColor:'white',borderRadius:14,padding:12,fontSize:18,lineHeight:25,color:ink,textAlignVertical:'top',fontFamily:langs[draft.side]===1?undefined:'Figtree400'}}/>
     {wrongScript(draft.text,langs[draft.side])&&<Say l={langs[draft.side]} style={{color:'#8f2f1b'}}>{t('script',langs[draft.side])}</Say>}
     <View style={{flexDirection:'row',gap:8}}><Button onPress={()=>{Keyboard.dismiss();setDraft(null)}} style={{...pill,flex:1,minHeight:48,backgroundColor:'#ffffffb0'}}><Say l={langs[draft.side]} style={{fontWeight:'700',color:ink}}>{t('cancel',langs[draft.side])}</Say></Button><Button disabled={!draft.text.trim()||wrongScript(draft.text,langs[draft.side])} onPress={sendDraft} style={{...pill,flex:1,minHeight:48,backgroundColor:ink,opacity:draft.text.trim()?1:.5}}><Say l={langs[draft.side]} style={{fontWeight:'700',color:'white'}}>{t('translate',langs[draft.side])}</Say></Button></View></View>
    :<View style={{flexDirection:'row',gap:10}}>{[0,1].map(panel)}</View>}
   </View></KeyboardAvoidingView>
  <Picker open={menu!==null} close={()=>setMenu(null)} items={names.map((n,i)=>[i,n])} value={langs[menu??0]} onPick={i=>{if(i!==langs[menu])change(i===langs[1-menu]?[langs[1],langs[0]]:langs.map((v,k)=>k===menu?i:v))}}/>
  <Modal visible={!!sheet} animationType="slide" presentationStyle="pageSheet" onRequestClose={()=>setSheet(null)}><TextMode.Provider value={{arabic:false,scale:1}}><View style={{flex:1,backgroundColor:'#f7faf9'}}>{sheetView}</View></TextMode.Provider></Modal>
  <Modal visible={!!big} animationType="fade" onRequestClose={()=>setBig(null)}>{!!big&&<TextMode.Provider value={{arabic:false,scale:1}}><View style={{flex:1,backgroundColor:ink,transform:[{rotate:turned?'180deg':'0deg'}],paddingTop:top,paddingBottom:30,paddingHorizontal:24}}><ScrollView contentContainerStyle={{flexGrow:1,justifyContent:'center'}}><Say l={big.b} style={{color:'white',fontWeight:'700',fontSize:big.result.length>90?30:40,lineHeight:big.result.length>90?42:54}}>{big.result}</Say>{big.level!=='approved'&&<Say l={big.b} style={{color:'#ffdc73',fontSize:16,lineHeight:23,marginTop:20}}>{t(big.level==='check'?'unsure':'auto',big.b)}</Say>}</ScrollView><View style={{flexDirection:'row',justifyContent:'center',gap:10,marginTop:14}}>{speaks(big.b,big.result)&&small('listen',big.b,'play',()=>speak(big.result,big.b),true)}{small('turn',big.b,'repeat',()=>setTurned(v=>!v),true)}{small('close',big.b,'close',()=>setBig(null),true)}</View></View></TextMode.Provider>}</Modal>
 </View></TextMode.Provider>
}
function wait(ms){return new Promise(r=>setTimeout(r,ms))}
