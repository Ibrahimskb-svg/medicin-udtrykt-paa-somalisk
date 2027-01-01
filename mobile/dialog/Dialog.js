import React,{useEffect,useRef,useState} from 'react'
import {View,Text,ScrollView,TextInput,Pressable,Alert,Image,AppState,Linking,Keyboard} from 'react-native'
import * as Speech from 'expo-speech'
import {requestRecordingPermissionsAsync,RecordingPresets,setAudioModeAsync,useAudioRecorder,useAudioRecorderState} from 'expo-audio'
import {File} from 'expo-file-system'
import {Icon} from '../parts'
import meds from '../med.json'
import {stock,stockMatch,suggestion,wrongScript,translateSafe,review,languages,phrases,names,locales,local,caution} from './core'
const host=process.env.EXPO_PUBLIC_VOICE_URL,key=process.env.EXPO_PUBLIC_VOICE_SESSION
const green='#093e35',mint='#d8f1e7',cream='#ffdfce'
const row={flexDirection:'row',alignItems:'center',gap:8,flexWrap:'wrap'}
const card={padding:14,borderRadius:22,gap:12}
const type=i=>({color:green,fontSize:17,writingDirection:i===1?'rtl':'ltr',textAlign:i===1?'right':'left'})
const label=(m,i)=>m.slug==='hjertemagnyl'?'Hjertemagnyl':m.names[languages[i]]
const wav={...RecordingPresets.HIGH_QUALITY,isMeteringEnabled:true,extension:'.wav',sampleRate:16000,numberOfChannels:1,bitRate:256000,ios:{...RecordingPresets.HIGH_QUALITY.ios,outputFormat:'lpcm'}}
function Btn({children,onPress,dark,disabled,access}){
 return <Pressable accessibilityLabel={access} accessibilityRole="button" disabled={disabled} onPress={onPress} style={({pressed})=>({opacity:pressed||disabled?0.55:1,backgroundColor:access==='Stop'?'#94273B':dark?green:'#fff',minHeight:44,justifyContent:'center',paddingHorizontal:12,paddingVertical:8,borderRadius:15})}>
 {typeof children==='string'?<Text style={{color:dark?'white':green,fontSize:16,fontWeight:'600'}}>{children}</Text>:children}</Pressable>
}
const say=async(text,i)=>{
 await Speech.stop()
 await setAudioModeAsync({allowsRecording:false,playsInSilentMode:true})
 const voice=(await Speech.getAvailableVoicesAsync()).find(v=>v.language.startsWith(languages[i]))
 if(!voice)return Alert.alert('Ingen installeret stemme til '+names[i])
 Speech.speak(text,{voice:voice.identifier,language:voice.language})
}
const link=url=>Linking.openURL(url).catch(()=>Alert.alert(url))
export default function Dialog(){
 const [langs,L]=useState([0,2]),[fields,F]=useState(['','']),[original,H]=useState(['','']),[panel,P]=useState(''),[turn,T]=useState(0),[chosen,C]=useState(null),[result,R]=useState(''),[state,S]=useState(''),[query,Q]=useState('')
 const rec=useAudioRecorder(wav),timer=useRef(),generation=useRef(0),lock=useRef(false),controller=useRef(),scroll=useRef()
 const live=useAudioRecorderState(rec,150)
 const searchBox=useRef(null)
 const [candidate,D]=useState(null)
 const [status,Status]=useState('Tjekker mikrofonforbindelsen …'),[error,E]=useState('')
 async function ping(){
  if(!host||!key)return false
  const c=new AbortController(),t=setTimeout(()=>c.abort(),3500)
  try{
   const r=await fetch(host+'/ready',{signal:c.signal,headers:{Authorization:'Bearer '+key}})
   return r.ok&&(await r.json()).ready===true
  }catch{return false}finally{clearTimeout(t)}
 }
 useEffect(()=>{
  let active=true
  async function check(){const ok=await ping();if(active)Status(ok?'Talemodel klar på Mac':'Ingen forbindelse til talemodellen. Se Terminal på Mac’en.')}
  check();const id=setInterval(check,8000)
  return ()=>{active=false;clearInterval(id)}
 },[])
 const a=langs[turn],b=langs[1-turn],input=fields[turn],busy=!!state
 const exactStock=stockMatch(input,a,meds)
 const checked=review(wrongScript(input,a)?'':input,meds)
 const single=suggestion(input,meds)
 const blocked=checked.blocked&&!exactStock
 const suggestions=chosen||candidate||exactStock||blocked?[]:single?[single]:checked.suggestions
 function askStock(m,i){
  const source=stock(m,langs[i])
  edit(i,source);P('');H(old=>update(old,i,''));Keyboard.dismiss()
  R(stock(m,langs[1-i]))
 }
 const update=(pair,i,value)=>pair.map((v,j)=>i===j?value:v)
 function edit(i,text,heard=false){
  Speech.stop();P('');D(null);E('');T(i);C(null);R('');F(old=>update(old,i,text))
  if(heard||!text)H(old=>update(old,i,text))
 }
 async function cleanup(){
  clearTimeout(timer.current)
  try{if(rec.isRecording)await rec.stop()}catch{}
  try{if(rec.uri){const f=new File(rec.uri);if(f.exists)f.delete()}}catch{}
  try{await setAudioModeAsync({allowsRecording:false})}catch{}
 }
 function reset(){
  D(null);E('');generation.current++;controller.current?.abort();Speech.stop();F(['','']);H(['','']);C(null);R('');P('');Q('');Keyboard.dismiss()
  if(lock.current)cleanup().finally(()=>{lock.current=false;S('')})
 }
 useEffect(()=>{
  const sub=AppState.addEventListener('change',s=>{if(s==='background')reset()})
  return ()=>{sub.remove();generation.current++;controller.current?.abort();Speech.stop();cleanup()}
 },[])
 async function start(i){
  if(lock.current)return
  if(!host||!key)return Alert.alert('Start Dialog med den nye testfil på Mac’en.')
  const n=generation.current
  lock.current=true;D(null);E('');S('connect');T(i);Keyboard.dismiss();Speech.stop();C(null);R('');P('')
  try{
   if(!await ping())throw Error('Mac’en svarer ikke. Vent på “Mikrofon klar” i Terminal. Kontrollér samme wi-fi og adgang til lokalt netværk i Expo Go.')
   if(n!==generation.current)return
   S('permission')
   if(!(await requestRecordingPermissionsAsync()).granted)throw Error('Tillad mikrofonen i iPhone-indstillingerne for Expo Go.')
   if(n!==generation.current)return
   await setAudioModeAsync({allowsRecording:true,playsInSilentMode:true})
   await rec.prepareToRecordAsync()
   if(n!==generation.current){await cleanup();return}
   rec.record({forDuration:16});S('rec')
   timer.current=setTimeout(()=>stop(i,n),15000)
  }catch(e){await cleanup();lock.current=false;S('');E(e.message)}
 }
 async function stop(i,n){
  if(!timer.current||n!==generation.current)return
  clearTimeout(timer.current);timer.current=null;S('wait')
  const ctrl=new AbortController();controller.current=ctrl
  const limit=setTimeout(()=>ctrl.abort(),60000)
  try{
   await rec.stop()
   const audio=await new File(rec.uri).base64()
   if(n!==generation.current)return
   const response=await fetch(host+'/turn',{method:'POST',signal:ctrl.signal,headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({a:langs[i],audio})})
   const {result,reason,candidate:slug,heard}=await response.json()
   if(n!==generation.current)return
   if(slug){
    const med=meds.find(m=>m.slug===slug)
    if(med&&heard&&suggestion(heard,meds)?.slug===slug){
     if(!wrongScript(heard,langs[i]))edit(i,heard,true)
     D({med,heard,i});return
    }
   }
   if(!response.ok||!result)throw Error(({script:'Jeg kunne ikke genkende navnet. Skriv de første bogstaver i søgefeltet.',silence:'Ingen tydelig lyd. Tal tættere på mikrofonen.',empty:'Ingen ord genkendt. Prøv igen.',format:'Lydformatet kunne ikke læses. Optag mindst ét sekund.',wav:'Ukendt optageformat.',model:'Talemodellen kunne ikke genkende talen.'})[reason]||'Ingen tekst modtaget.')
   if(wrongScript(result,langs[i])&&suggestion(result,meds)){
    D({med:suggestion(result,meds),heard:result,i});return
   }
   if(wrongScript(result,langs[i]))throw Error('Jeg kunne ikke genkende navnet.')
   if(n===generation.current){
    edit(i,result,true)
    const translated=translateSafe(result,langs[i],langs[1-i],meds)
    R(translated||'unknown')
   }
  }catch(e){if(n===generation.current)E(e.name==='AbortError'?'Mac’en svarede ikke inden 60 sekunder.':e.message)}
  finally{clearTimeout(limit);await cleanup();if(n===generation.current){lock.current=false;S('')}}
 }
 const show=(m,i)=>{if(i!==turn)R('');D(null);T(i);C(m);P('');Keyboard.dismiss()}
 const help=['Fadlan ma ii sharxi kartaa daawadan?','هل يمكنك أن تشرح لي هذا الدواء؟','Vil du forklare mig denne medicin?','Could you explain this medicine to me?']
 const list=meds.filter(m=>[m.slug,...Object.values(m.names),...Object.values(m.sub||{})].some(s=>s.toLowerCase().includes(query.trim().toLowerCase())))
 return <ScrollView ref={scroll} automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" style={{backgroundColor:'#f6faf8'}} contentContainerStyle={{paddingHorizontal:14,paddingTop:62,paddingBottom:60,gap:12}}>
 <View style={{...row,justifyContent:'space-between'}}>
 <Pressable accessibilityRole="link" onPress={()=>link('https://www.somalimed.dk/')} style={row}>
 <Image source={require('../assets/icon.png')} style={{width:44,height:44,borderRadius:13}}/>
 <View><Text style={{fontWeight:'800',fontSize:21,color:green}}>Somali<Text style={{color:'#117e63'}}>Med</Text> Dialog</Text>
 <Text style={{color:'#166e5b'}}>somalimed.dk ↗</Text></View></Pressable>
 <Btn onPress={reset}>Ryd</Btn></View>
 <Text style={{color:green,fontWeight:'700'}}>{names[langs[0]]}  ⇄  {names[langs[1]]}</Text>
 <Text accessibilityLiveRegion="polite" style={{color:green}}>{status}</Text>
 <Text style={{color:'#664536'}}>Demo · Kun opdigtede eksempler. Lyd går til din Mac via lokalt wi-fi. Ingen patientdata.</Text>
 {[0,1].map(i=>{
 const l=langs[i],recording=turn===i&&state==='rec'
 return <View key={i} style={{...card,backgroundColor:i?mint:cream,borderWidth:2,borderColor:recording?'#963548':turn===i?green:'transparent'}}>
 <View style={{...row,justifyContent:'space-between'}}>
 <Text style={{...type(l),fontWeight:'700'}}>{(i?['Farmashiyaha','الصيدلية','Apotek','Pharmacy']:['Macmiil','العميل','Kunde','Customer'])[l]}</Text>
 <Btn disabled={busy} onPress={()=>P(panel==='lang'+i?'':'lang'+i)}>{names[l]+'  ▾'}</Btn></View>
 {panel==='lang'+i&&<View style={row}>{names.map((name,j)=><Btn key={name} dark={j===l} onPress={()=>{reset();L(j===langs[1-i]?[langs[1],langs[0]]:update(langs,i,j))}}>{name}</Btn>)}</View>}
 <View style={{...row,flexWrap:'nowrap',padding:7,borderRadius:16,backgroundColor:'white'}}>
 <TextInput multiline autoCorrect={false} spellCheck={false} autoCapitalize="none" placeholderTextColor="#51665f" selectionColor={green} maxLength={400} accessibilityLabel={names[l]} editable={!busy} value={fields[i]} onChangeText={v=>edit(i,v)} style={{...type(l),flex:1,minHeight:76,maxHeight:210,padding:9,fontSize:19,textAlignVertical:"top"}} placeholder={['Hadal ama qor','تحدّث أو اكتب','Tal eller skriv','Speak or type'][l]}/>
 <Btn dark disabled={busy&&!recording} access={recording?'Stop':'Mikrofon '+names[l]} onPress={()=>recording?stop(i,generation.current):start(i)}>
 {recording?'Stop':<View style={{width:24,height:31,alignItems:'center'}}><View style={{width:12,height:19,borderRadius:8,borderWidth:2,borderColor:'white'}}/><View style={{width:22,height:13,borderWidth:2,borderTopWidth:0,borderBottomLeftRadius:14,borderBottomRightRadius:14,borderColor:'white',marginTop:-8}}/><View style={{height:6,width:2,backgroundColor:'white'}}/></View>}</Btn></View>
 {candidate?.i===i&&!busy&&<View style={{...card,backgroundColor:'white'}}>
 <Text style={type(l)}>{['Ma daawadan ayaad raadinaysaa?','هل هذا هو الدواء؟','Mener du dette lægemiddel?','Is this the medicine?'][l]}</Text>
 <Text style={{...type(l),fontWeight:'700',fontSize:22}}>{label(candidate.med,l)}</Text>
 <Text>{['Waxaan maqlay','سمعت','Jeg hørte','I heard'][l]}  “{candidate.heard}”</Text>
 <View style={row}><Btn dark onPress={()=>{edit(i,label(candidate.med,l));show(candidate.med,i);R(label(candidate.med,langs[1-i]))}}>{['Haa','نعم','Ja','Yes'][l]}</Btn>
 <Btn onPress={()=>{D(null);if(fields[i]===candidate.heard)edit(i,'')}}>{['Maya','لا','Nej','No'][l]}</Btn></View></View>}
 {original[i]&&original[i]!==fields[i]?<Text style={type(l)}>“{original[i]}”</Text>:null}
 {turn===i&&error!==''&&<View style={{...card,backgroundColor:'white'}}><Text accessibilityRole="alert" style={type(l)}>{error}</Text><Btn dark onPress={()=>{Q('');searchBox.current?.focus()}}>Vis medicinlisten ↓</Btn></View>}
 {wrongScript(fields[i],l)&&<Text style={{color:'#8c1818'}}>Skift tastatur med globussen på din iPhone. Brug latinske bogstaver til {names[l]}.</Text>}
 {turn===i&&busy&&<View accessibilityLiveRegion="polite" style={{padding:12,borderRadius:14,backgroundColor:recording?'#8f2132':green}}>
 <Text style={{fontWeight:'700',color:'white'}}>{recording?(live.isRecording?'● '+['Waa la duubayaa','جارٍ التسجيل','Optager','Recording'][l]+'  '+names[l]+'   '+Math.floor(live.durationMillis/1000)+' / 15 sek.':'Venter på mikrofon …'):state==='connect'?'Forbinder til Mac …':state==='permission'?'Åbner mikrofon …':['Hadalka ayaa la qorayaa…','جارٍ تحويل الكلام إلى نص…','Omsætter tale til tekst …','Transcribing …'][l]}</Text>
 {recording&&<View style={{marginTop:8,height:8,backgroundColor:'#632034'}}><View style={{height:8,backgroundColor:'#ffdfce',width:Math.max(0,Math.min(100,((live.metering??-60)+60)*2))+'%'}}/></View>}
 </View>}
 <View style={row}><Btn disabled={busy} onPress={()=>{D(null);T(i);C(null);R('');P(panel==='phrase'+i?'':'phrase'+i)}}>{['Weedho','عبارات','Sætninger','Phrases'][l]}</Btn>
 <Btn dark disabled={busy||!fields[i].trim()||wrongScript(fields[i],l)} onPress={()=>{Keyboard.dismiss();D(null);T(i);C(null);P('');R(translateSafe(fields[i],l,langs[1-i],meds)||'unknown')}}>{['Turjun','ترجم','Oversæt','Translate'][l]}</Btn></View>
 <Btn disabled={busy} onPress={()=>{Keyboard.dismiss();D(null);T(i);R('');C(null);Q('');P(panel==='stock'+i?'':'stock'+i)}}>{['Ma haysaan daawadan?','هل يتوفر هذا الدواء؟','Spørg om lagerstatus','Ask about availability'][l]}</Btn>
 {panel==='stock'+i&&<>
 <TextInput autoCorrect={false} accessibilityLabel={names[l]+' · Atorvastatin'} value={query} onChangeText={Q} placeholder="Atorvastatin, Metformin …" placeholderTextColor="#51665f" style={{...type(l),padding:12,borderRadius:14,backgroundColor:'white'}}/>
 {!list.length?<Text style={type(l)}>{['Lama helin','لا توجد نتائج','Ingen resultater','No matches'][l]}</Text>:list.map(m=><Btn key={m.slug} onPress={()=>askStock(m,i)}>{label(m,l)}</Btn>)}
 </>}
 {panel==='phrase'+i&&phrases.map(p=><Btn key={p[2]} onPress={()=>{edit(i,p[l]);P('');R(p[langs[1-i]])}}>{p[l]}</Btn>)}
 {turn===i&&!busy&&<>
 {result&&result!=='unknown'&&!blocked?<View style={{...card,backgroundColor:green}}><Text style={{color:mint,fontWeight:"700"}}>{names[b]}</Text><Text selectable style={{...type(b),color:'white',fontSize:20}}>{result}</Text><Btn onPress={()=>say(result,b)}>{['Dhageyso','استمع','Læs op','Listen'][b]}</Btn></View>:null}
 {blocked?<Text style={type(l)}>{['Hubi baakadka.','تحقّق من العبوة.','Tjek navnet på pakningen med personalet.','Check the package with staff.'][l]}</Text>:suggestions.map(m=><View key={m.slug} style={{...card,backgroundColor:'white'}}>
 <Text style={type(l)}>{['Ma daawadan ayaad raadinaysaa?','هل هذا هو الدواء الذي تبحث عنه؟','Mener du dette lægemiddel?','Is this the medicine you mean?'][l]}</Text>
 <View style={row}><Icon slug={m.slug} size={36}/><Text style={{...type(l),fontWeight:'700',flexShrink:1}}>{label(m,l)}</Text></View>
 <View style={row}><Btn dark onPress={()=>show(m,i)}>{['Haa','نعم','Ja, vis','Yes, show'][l]}</Btn><Btn onPress={()=>edit(i,'')}>{['Maya','لا','Nej','No'][l]}</Btn></View></View>)}
 {chosen&&<View style={{...card,backgroundColor:'white'}}><Text style={{...type(b),fontWeight:'700'}}>{label(chosen,b)}</Text>
 <Text style={type(l)}>{label(chosen,l)}</Text>
 <Btn dark onPress={()=>askStock(chosen,i)}>{stock(chosen,l)}</Btn>
 <Text style={type(l)}>{chosen.translations[languages[l]].useTitle}</Text>
 <Text style={type(l)}>{(chosen.translations[languages[l]].useList||[chosen.translations[languages[l]].introBox]).join('\n')}</Text>
 <Btn dark onPress={()=>say((chosen.translations[languages[l]].useList||[chosen.translations[languages[l]].introBox]).join(' '),l)}>{['Dhageyso','استمع','Læs op','Listen'][l]}</Btn>
 <Btn onPress={()=>show(chosen,1-i)}>{names[b]+' ↔'}</Btn></View>}
 {result==='unknown'&&!blocked&&!suggestions.length&&!chosen&&<><Text style={type(l)}>{['Tarjumaad lama helin.','لا توجد ترجمة متاحة.','Ingen sikker oversættelse. Vis teksten eller vælg en sætning.','No translation available.'][l]}</Text>
 <Btn onPress={()=>{edit(i,help[l]);R(help[b])}}>{['Weydiiso sharaxaad','اطلب شرحًا','Bed om en forklaring','Ask for an explanation'][l]}</Btn>
 <Btn onPress={()=>link('https://www.indlaegsseddel.dk/')}>Indlaegsseddel.dk ↗</Btn></>}

 </>}
 </View>})}
 {!panel.startsWith('stock')&&<>
 <Text style={{...type(a),fontWeight:'800',fontSize:21}}>{['Daawooyinka','الأدوية','Lægemidler','Medicines'][a]} ({list.length})</Text>
 <TextInput ref={searchBox} editable={!busy} value={query} onChangeText={Q} placeholder="Atorvastatin, Metformin …" style={{...type(a),backgroundColor:'white',padding:14,borderRadius:16}}/>
 {!list.length&&<Btn onPress={()=>link('https://www.indlaegsseddel.dk/')}>Indlaegsseddel.dk ↗</Btn>}
 {list.map(m=><Btn key={m.slug} disabled={busy} onPress={()=>{edit(turn,label(m,a));show(m,turn);scroll.current?.scrollTo({y:0})}}><View style={{...row,paddingVertical:8,flexWrap:'nowrap'}}><Icon slug={m.slug} size={37}/><View style={{flex:1}}><Text style={{...type(a),fontWeight:'700'}}>{label(m,a)}</Text><Text style={type(b)}>{label(m,b)}</Text></View><Text>›</Text></View></Btn>)}
 </>}
 </ScrollView>
}
