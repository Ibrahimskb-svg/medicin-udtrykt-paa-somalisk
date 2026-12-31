import React,{useEffect,useRef,useState} from 'react'
import {View,Text,ScrollView,TextInput,Pressable,Alert,StatusBar,AppState} from 'react-native'
import * as Speech from 'expo-speech'
import {requestRecordingPermissionsAsync,RecordingPresets,setAudioModeAsync,useAudioRecorder} from 'expo-audio'
import {File} from 'expo-file-system'
import {Icon} from '../parts'
import meds from '../med.json'
import {review,languages,phrases,names,locales,local,matches,caution} from './core'
const host=process.env.EXPO_PUBLIC_DIALOG_ORIGIN
const enabled=/^https:\/\/[a-z0-9.-]+$/.test(host)
const label=(m,i)=>m.slug==='hjertemagnyl'?'Hjertemagnyl':m.names[languages[i]]
const green='#093e35',mint='#d8f1e7',cream='#fff0e6'
const card={padding:16,borderRadius:22,gap:12}
const type=i=>({color:green,fontSize:19,writingDirection:i===1?'rtl':'ltr',textAlign:i===1?'right':'left'})
function Key({children,onPress,active,disabled}){
 return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
 style={({pressed})=>({opacity:pressed||disabled ? 0.55 : 1,backgroundColor:active?green:'white',minHeight:46,justifyContent:'center',paddingHorizontal:13,paddingVertical:9,borderRadius:15})}>
 <Text style={{color:active?'white':green,fontSize:16,fontWeight:'600'}}>{children}</Text></Pressable>
}
export default function Dialog(){
 const [a,A]=useState(2),[b,B]=useState(0),[input,I]=useState(''),[out,O]=useState(''),[token,T]=useState(''),[state,S]=useState('idle')
 const [chosen,select]=useState(null)
 const {blocked,suggestions}=review(input,meds)
 const [heard,H]=useState('')
 const field=useRef(null)
 const rec=useAudioRecorder(RecordingPresets.HIGH_QUALITY)
 const timer=useRef(),generation=useRef(0),locked=useRef(false),cancel=useRef()
 const busy=state!=='idle',online=enabled&&token.length>=32
 function reset(){
  generation.current++;cancel.current?.abort();Speech.stop();select(null);H('');I('');O('')
 }
 async function cleanup(){
  clearTimeout(timer.current)
  try{if(rec.isRecording)await rec.stop()}catch{}
  try{if(rec.uri){const f=new File(rec.uri);if(f.exists)f.delete()}}catch{}
  try{await setAudioModeAsync({allowsRecording:false})}catch{}
 }
 useEffect(()=>{
  const sub=AppState.addEventListener('change',s=>{if(s==='background'){reset();T('');cleanup().finally(()=>{locked.current=false;S('idle')})}})
  return ()=>{sub.remove();generation.current++;cancel.current?.abort();Speech.stop();cleanup()}
 },[])
 async function request(payload){
  const controller=new AbortController();cancel.current=controller
  const t=setTimeout(()=>controller.abort(),25000)
  try{
   const r=await fetch(host+'/turn',{method:'POST',signal:controller.signal,headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({a,b,...payload})})
   if(!r.ok)throw Error()
   const {result}=await r.json()
   if(!result?.trim())throw Error()
   return result
  }finally{clearTimeout(t)}
 }
 async function run(fn){
  if(locked.current)return
  locked.current=true;S('busy');const n=generation.current
  try{await fn(n)}catch{if(generation.current===n)Alert.alert('Kunne ikke gennemføre. Prøv igen eller vælg en sætning.')}
  finally{if(generation.current===n){locked.current=false;S('idle')}}
 }
 async function start(){
  if(locked.current||!online)return
  const n=generation.current
  locked.current=true;S('busy');Speech.stop();select(null);H('');I('');O('')
  try{
   if(!(await requestRecordingPermissionsAsync()).granted)throw Error()
   await setAudioModeAsync({allowsRecording:true,playsInSilentMode:true})
   await rec.prepareToRecordAsync()
   if(generation.current!==n){await cleanup();return}
   rec.record({forDuration:16});S('recording');locked.current=false
   timer.current=setTimeout(stop,15000)
  }catch{await cleanup();locked.current=false;S('idle');Alert.alert('Kontrollér mikrofonadgang')}
 }
 function stop(){
  clearTimeout(timer.current)
  run(async n=>{
   try{
    await rec.stop()
    const audio=await new File(rec.uri).base64()
    if(n!==generation.current)return
    const text=await request({audio})
    if(n===generation.current){H(text);I(text)}
   }finally{await cleanup()}
  })
 }
 const known=local(input,a,b)
 function translate(){
  if(known)return O(known)
  if(caution(input)||matches(input,meds).length)return Alert.alert('Muligt lægemiddel eller dosis. Kontrollér pakningen og brug en tolk.')
  if(!online)return Alert.alert('Vælg en fast sætning. Fri oversættelse kræver testserveren.')
  run(async n=>{
   const text=await request({text:input})
   if(n!==generation.current)return
   if(caution(text)||matches(text,meds).length)return Alert.alert('Muligt lægemiddel eller dosis i svaret. Brug en tolk.')
   O(text)
  })
 }
 function read(){
  run(async n=>{
   const voices=await Speech.getAvailableVoicesAsync()
   const voice=voices.find(v=>v.language===locales[b])||voices.find(v=>v.language.split('-')[0]===locales[b].split('-')[0])
   if(!voice)throw Error()
   await Speech.stop()
   if(n===generation.current)Speech.speak(out,{voice:voice.identifier,language:voice.language,onError:()=>Alert.alert('Stemmen er ikke tilgængelig')})
  })
 }
 function picker(i,change){
  return <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{names.map((name,j)=><Key key={name} disabled={busy} active={i===j} onPress={()=>{reset();change(j)}}>{name}</Key>)}</View>
 }
 const scroll=useRef(null)
 return <ScrollView ref={scroll} automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" style={{backgroundColor:'#f6faf8'}} contentContainerStyle={{paddingHorizontal:16,paddingTop:64,paddingBottom:60,gap:14}}>
 <StatusBar barStyle="dark-content"/>
 <Text style={{fontWeight:'800',fontSize:30,color:green}}>Somali<Text style={{color:'#117e63'}}>Med</Text> Dialog</Text>
 <Text style={{color:green,fontSize:16}}>Intern demo med fiktive eksempler. Ingen patientdata. Oversættelser kan være forkerte.</Text>
 {<Text style={type(a)}>{['Tijaabo keliya. Ha gelin xogta bukaanka.','للتجربة فقط. لا تُدخل بيانات المرضى.','Kun til test. Undlad patientdata.','Test only. Do not enter patient data.'][a]}</Text>}
 {enabled&&<TextInput secureTextEntry editable={!busy} placeholder="Midlertidig testkode" value={token} onChangeText={T}/>}
 <View style={{...card,backgroundColor:mint}}>
 <Text style={{...type(2),fontWeight:'700'}}>{names[a]}  →  {names[b]}</Text>{picker(a,j=>{if(j===b)B(a);A(j)})}
 {heard!==''&&heard!==input&&<Text style={type(a)}>Original · {heard}</Text>}
 <TextInput ref={field} accessibilityLabel={names[a]} multiline editable={!busy} value={input} onChangeText={v=>{Speech.stop();select(null);I(v);O('')}} style={{...type(a),minHeight:88,backgroundColor:'white',padding:14,borderRadius:15}} placeholder={['Halkan ku qor','اكتب هنا','Skriv her','Type here'][a]}/>
 {online?<Key disabled={state==='busy'} onPress={()=>state==='recording'?stop():Alert.alert('Kun opdigtede eksempler','Op til 15 sekunders lyd sendes via testserveren til Azure. Fri tekst sendes ved oversættelse.',[{text:'Annuller'},{text:'Start',onPress:start}])}>{state==='recording'?'Stop og vis tekst':'Optag tale'}</Key>:<Key onPress={()=>field.current?.focus()}>{['Qor ama isticmaal makarafoonka kiiboodhka','اكتب أو استخدم ميكروفون لوحة المفاتيح','Skriv eller brug tastaturets mikrofon','Type or use the keyboard microphone'][a]}</Key>}
 {blocked&&<View style={{...card,backgroundColor:cream}}><Text style={type(a)}>{['Hubi magaca ku qoran baakadka. Weydii shaqaalaha farmashiyaha.','تحقّق من الاسم على العبوة واسأل الصيدلي.','Navnet kan ikke bekræftes sikkert. Tjek pakningen sammen med apotekspersonalet.','Check the name on the package with pharmacy staff.'][a]}</Text><Key onPress={reset}>Ryd ↺</Key></View>}
 {suggestions.length>0&&<View style={{gap:10}}>
 <Text style={type(a)}>{['Ma daawadan ayaad raadinaysaa?','هل هذا هو الدواء الذي تبحث عنه؟','Er det dette lægemiddel, du leder efter?','Is this the medicine you are looking for?'][a]}</Text>
 <Text style={type(a)}>“{input}”</Text>
 {suggestions.map(m=><View key={m.slug} style={{...card,backgroundColor:'white'}}>
 <Icon slug={m.slug} size={44}/>
 <Text style={type(a)}>{label(m,a)}</Text>
 <Text style={type(b)}>{label(m,b)}</Text>
 <Key active disabled={busy} onPress={()=>{O('');select(m.slug)}}>{['Haa, kan','نعم، هذا هو','Ja, vis navnet','Yes, show the name'][a]}</Key>
 </View>)}
 <Key disabled={busy} onPress={reset}>{['Maya, isku day mar kale','لا، حاول مرة أخرى','Nej, prøv igen','No, try again'][a]}</Key>
 {chosen&&<View style={{...card,backgroundColor:green}}>
 <Text style={{...type(b),color:'white',fontSize:24}}>{label(meds.find(m=>m.slug===chosen),b)}</Text>
 <Text style={{...type(b),color:'white'}}>{['Magaca keliya. Hubi baakadka.','الاسم فقط. تحقّق من العبوة.','Kun valgt navn. Kontrollér pakningen.','Selected name only. Check the package.'][b]}</Text></View>}
 </View>}
 {!blocked&&(suggestions.length===0||known)&&<Key active disabled={busy||!input.trim()||(suggestions.length>0&&!chosen)} onPress={translate}>{state==='busy'?'Vent…':'Tjek teksten og oversæt'}</Key>}
 </View>
 <View style={{...card,backgroundColor:cream}}>
 <Text style={{...type(2),fontWeight:'700'}}>Til</Text>{picker(b,j=>{if(j===a)A(b);B(j)})}
 {out?<><Text style={{...type(b),fontSize:25}}>{out}</Text><Text>{known?'Fast sætning under afprøvning':'Maskinoversat udkast. Kontrollér betydningen med en tolk.'}</Text>
 <Key disabled={busy} onPress={read}>Læs op</Key></>:null}
 <Key active disabled={busy} onPress={()=>{reset();A(b);B(a)}}>Skift taler ↔</Key>
 </View>
 <Key disabled={busy} onPress={()=>{reset();T('')}}>Afslut og ryd</Key>
 <Text style={type(2)}>Faste sætninger</Text>
 {phrases.map(p=><Key key={p[2]} disabled={busy} onPress={()=>{reset();I(p[a]);scroll.current?.scrollTo({y:0})}}>{p[a]}</Key>)}
 </ScrollView>
}
