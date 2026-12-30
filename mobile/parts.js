// Dele, som flere skærme bruger: lokal medicinliste, påmindelser, akutnumre og oplæsning.
import React,{useState} from 'react';
import {View,TextInput,Alert,Platform,Keyboard,Image} from 'react-native';
import * as Store from 'expo-secure-store';
import * as Notifications from 'expo-notifications';
import * as Speech from 'expo-speech';
import data from './med.json';
import {Text,Button,ink,mint,muted,green,row,box,bold} from './ui';
const toolsCopy={
 da:['Akut hjælp','Min medicinliste','Ramadan og faste','Ved akut fare for liv i Danmark skal du ringe 112','Læs om 112','Listen gælder kun, mens appen er åben. Åbn et lægemiddel for at tilføje det','Tilføj til min liste','Fjern fra min liste','Vælg medicin for at læse afsnittet om faste','Mere på SomaliMed.dk','Find apotek','Ordliste','Skrankekort','Spørgsmål og svar','Om mig','Om SomaliMed','Kontakt og feedback','Tal med lægen, før du træffer beslutninger om din behandling'],
 so:['Gargaar degdeg ah','Liiska daawooyinkayga','Ramadaanka iyo soonka','Haddii naftu khatar degdeg ah ku jirto gudaha Danmark, wac 112','Akhri wax ku saabsan 112','Liisku wuu kuu muuqdaa inta abku furan yahay. Fur daawo si aad ugu darto','Ku dar liiskayga','Ka saar liiskayga','Dooro daawo si aad u akhrido qaybta soonka','Wax badan ka akhri SomaliMed.dk','Raadi farmashiye','Qaamuus','Kaararka farmashiyaha','Su’aalo iyo jawaabo','Ku saabsan aniga','Ku saabsan SomaliMed','Xiriir iyo talooyin','La tasho dhakhtarka ka hor intaadan go’aan ka gaarin daaweyntaada'],
 en:['Urgent help','My medicine list','Ramadan and fasting','In a life-threatening emergency in Denmark, call 112','About 112','This list lasts for this session only. Open a medicine to add it','Add to my list','Remove from my list','Choose a medicine to read its fasting guidance','More on SomaliMed.dk','Find a pharmacy','Glossary','Pharmacy cards','Questions and answers','About me','About SomaliMed','Contact and feedback','Consult your doctor before making treatment decisions'],
 ar:['مساعدة عاجلة','قائمة أدويتي','رمضان والصيام','عند وجود خطر فوري على الحياة في الدنمارك، اتصل بالرقم 112','معلومات عن 112','القائمة مؤقتة لهذه الجلسة فقط. افتح الدواء لإضافته','أضف إلى قائمتي','احذف من قائمتي','اختر الدواء لقراءة قسم الصيام','المزيد على SomaliMed.dk','البحث عن صيدلية','قاموس المصطلحات','بطاقات الصيدلية','أسئلة وأجوبة','من أنا','عن SomaliMed','التواصل والملاحظات','استشر طبيبك قبل اتخاذ أي قرار بشأن علاجك']
};
const voiceCopy={
 da:['Stemmesøgning','Tryk på mikrofonen på tastaturet og sig medicinens navn. Tjek stavningen','Lyt til'],
 so:['Cod ku raadi','Taabo makarafoonka kiiboodhka oo sheeg magaca daawada. Hubi sida loo qoray','Dhageyso'],
 en:['Voice search','Tap the keyboard microphone and say the medicine name. Check the spelling','Listen to'],
 ar:['بحث صوتي','اضغط على ميكروفون لوحة المفاتيح وقل اسم الدواء ثم تحقق من الكتابة','استمع إلى']
};
function sections(t){
 return t.sec0?['ibrahim',...Array.from({length:9},(_,i)=>'sec'+i),'sources']:['ibrahim','use','dose','side','interact','warn','ramadan','food','store','sources'];
}
const local={
 da:['Listen gemmes på denne enhed. Tilføj medicin fra den enkelte medicinside','Kunne ikke åbne eller gemme listen','Ring','Annuller','Mistanke om forgiftning? Giftlinjen har døgnåbent','Hvis det ikke kan vente, og egen læge har lukket, vælg det område i Danmark, hvor du er nu','Daglige påmindelser','Tilføj','Fjern','Vælg et tidspunkt fra 00:00 til 23:59','Giv adgang til notifikationer i Indstillinger','Påmindelsen kunne ikke ændres','Se din plan','Brug kun som supplement. Tidspunkterne er faste og følger ikke solens tider','Ryd listen','Find medicin','Suhoor','Iftar','Medicin'],
 en:['Saved on this device. Add medicines from their detail pages','Could not open or save the list','Call','Cancel','Suspected poisoning? The poison helpline is open 24 hours','If it cannot wait and your GP is closed, choose your current area in Denmark','Daily reminders','Add','Remove','Choose a time from 00:00 to 23:59','Allow notifications in Settings','Could not change reminder','Check your plan','Use as a supplement only. Times are fixed and do not adjust to sunrise or sunset','Clear list','Find medicine','Suhoor','Iftar','Medicine'],
 so:['Liisku wuxuu ku kaydsan yahay qalabkan. Daawo ku dar boggeeda','Liiska lama furi karo ama lama kaydin karo','Wac','Ka noqo','Ma ka shakisan tahay sumow? Giftlinjen way furan tahay habeen iyo maalin','Haddii aan la sugi karin oo rugta dhakhtarkaagu xiran tahay, dooro meesha aad Danmark ka joogto','Xasuusin maalinle ah','Ku dar','Ka saar','Dooro wakhti u dhexeeya 00:00 iyo 23:59','Oggolow ogeysiisyada adigoo furaya dejimaha','Xasuusinta lama beddeli karo','Eeg qorshahaaga','U isticmaal kaabis ahaan oo keliya. Waqtiyadu ma raacaan qorrax soo baxa iyo dhaca','Tirtir liiska','Raadi daawo','Suxuur','Afur','Daawo'],
 ar:['تُحفظ القائمة على هذا الجهاز. أضف الدواء من صفحته','تعذر فتح القائمة أو حفظها','اتصل','إلغاء','هل تشتبه بتسمم؟ مركز السموم متاح طوال اليوم','إذا تعذر الانتظار وكانت عيادة طبيبك مغلقة فاختر منطقتك الحالية في الدنمارك','تذكيرات يومية','إضافة','حذف','اختر وقتًا من 00:00 إلى 23:59','اسمح بالإشعارات في الإعدادات','تعذر تعديل التذكير','راجع خطتك','للمساعدة فقط. الأوقات ثابتة ولا تتغير حسب الشروق والغروب','مسح القائمة','ابحث عن دواء','السحور','الإفطار','الدواء']
};
const listKey='somalimed.meds.v1';
function useList(c){
 const [saved,set]=useState([]),[status,mark]=useState('loading');
 const lock=React.useRef(false);
 React.useEffect(()=>{let alive=true;Store.getItemAsync(listKey).then(raw=>{
  const items=JSON.parse(raw||'[]');if(!Array.isArray(items))throw Error();
  if(alive){set(data.filter(m=>items.includes(m.slug)).map(m=>m.slug));mark('ready')}
 }).catch(()=>{if(alive)mark('error')});return ()=>{alive=false}},[]);
 async function write(next){
  if(status!=='ready'||lock.current)return;
  lock.current=true;
  try{
   if(next.length)await Store.setItemAsync(listKey,JSON.stringify(next),{keychainAccessible:Store.WHEN_UNLOCKED_THIS_DEVICE_ONLY});
   else await Store.deleteItemAsync(listKey);
   set(next)
  }catch{Alert.alert(c[1])}finally{lock.current=false}
 }
 return [saved,write,status]
}
function Emergency({c,align,open}){
 function call(label,number,color){
  const n=number.replaceAll(' ','');
  return <Button key={n} onPress={()=>Alert.alert(label,number,[{text:c[3],style:'cancel'},{text:c[2],onPress:()=>open('tel:'+n)}])} style={{...row,...box,backgroundColor:color||'#ecf6f1',flexWrap:'wrap'}}>
    <Text style={{...bold,...align,fontSize:16,flexGrow:1,color:color?'white':ink}}>{label}</Text>
    <Text style={{...bold,color:color?'white':ink,writingDirection:'ltr'}}>{number}</Text>
  </Button>
 }
 return <>{call(c[2],'112','#a42330')}
 <Text style={{...align,color:ink,fontSize:16,marginVertical:12}}>{c[4]}</Text>
 {call('Giftlinjen','82 12 12 12')}
 <Text style={{...align,color:ink,fontSize:16,lineHeight:23,marginVertical:12}}>{c[5]}</Text>
 {Object.entries({Hovedstaden:'1813','Sjælland':'1818',Midtjylland:'70 11 31 31',Nordjylland:'70 15 03 00',Syddanmark:'70 11 07 07'}).map(([k,v])=>call(k,v))}
 </>
}
Notifications.setNotificationHandler({handleNotification:async()=>({shouldPlaySound:true,shouldSetBadge:false,shouldShowBanner:true,shouldShowList:true})});
function Reminders({c,align}){
 const [items,set]=useState([]),[time,input]=useState(''),[busy,wait]=useState(false),type=18;
 const lock=React.useRef(false);
 async function refresh(){
  const all=await Notifications.getAllScheduledNotificationsAsync();
  set(all.filter(v=>v.identifier.startsWith('somalimed-v1-')).sort((a,b)=>a.identifier.localeCompare(b.identifier)))
 }
 React.useEffect(()=>{refresh().catch(()=>Alert.alert(c[11]))},[]);
 async function change(remove){
  if(lock.current)return;
  lock.current=true;wait(true);
  try{
   if(remove)await Notifications.cancelScheduledNotificationAsync(remove);
   else{
    const stamp=time.replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(':','');
    if(!/^([01]\d|2[0-3])[0-5]\d$/.test(stamp))return Alert.alert(c[9]);
    const identifier='somalimed-v1-'+stamp+'-'+type;
    if(items.some(v=>v.identifier===identifier))return;
    if(Platform.OS==='android')await Notifications.setNotificationChannelAsync('plan',{name:'SomaliMed',importance:Notifications.AndroidImportance.DEFAULT});
    if(!(await Notifications.requestPermissionsAsync()).granted)return Alert.alert(c[10]);
    await Notifications.scheduleNotificationAsync({identifier,content:{title:'SomaliMed',body:c[12],sound:'default'},trigger:{type:Notifications.SchedulableTriggerInputTypes.DAILY,hour:Number(stamp.slice(0,2)),minute:Number(stamp.slice(2)),...(Platform.OS==='android'?{channelId:'plan'}:{})}});
    input('')
   }
   await refresh()
  }catch{Alert.alert(c[11])}finally{wait(false);lock.current=false}
 }
 return <View style={{...box,backgroundColor:'#ffe9df',borderWidth:1.5,borderColor:'#ffcfb9',gap:12}}>
 <Text style={[bold,align]}>{c[6]}</Text>
 <View style={row}><TextInput keyboardType="number-pad" accessibilityLabel={c[9]} value={time} onChangeText={v=>{const d=v.replace(/[^0-9٠-٩]/g,'').slice(0,4);input(d.length>2?d.slice(0,2)+':'+d.slice(2):d)}} placeholder="08:30" placeholderTextColor={muted} style={{flex:1,minWidth:0,padding:12,fontSize:19,backgroundColor:'white',color:ink,borderRadius:12,writingDirection:'ltr'}}/>
 <Button disabled={busy} onPress={()=>{Keyboard.dismiss();change()}} style={{padding:14,backgroundColor:green,borderRadius:12}}><Text style={{color:'white',fontWeight:'700'}}>{c[7]}</Text></Button></View>
 {items.map(({identifier})=>{const [, ,v,k]=identifier.split('-');return <View key={identifier} style={row}><Text style={{...bold,flex:1}}>{c[k]} {v.slice(0,2)}:{v.slice(2)}</Text><Button disabled={busy} onPress={()=>change(identifier)} style={{padding:12}}><Text style={{color:'#98272a'}}>{c[8]}</Text></Button></View>})}
 <Text style={[{color:muted,lineHeight:20},align]}>{c[13]}</Text></View>
}
function Reader({lang,t,name}){
 const [active,set]=useState(false);
 const token=React.useRef(0);
 const da=lang==='da';
 React.useEffect(()=>()=>{token.current++;Speech.stop().catch(()=>{})},[]);
 function toggle(){
  const rev=++token.current;
  if(active){Speech.stop().catch(()=>{});set(false);return}
  const lines=[name,t.drugForm,t.introBox,...sections(t).filter(k=>k!=='sources').flatMap(k=>[t[k+'Title'],t[k+'Text'],...(t[k+'List']||t[k]||[])]),t.footerNote].filter(v=>typeof v==='string'&&v.trim());
  set(true);
  function next(){
   if(rev!==token.current)return;
   if(!lines.length)return set(false);
   Speech.speak(lines.shift(),{language:da?'da-DK':'en-GB',rate:.92,onDone:next,onStopped:()=>{if(rev===token.current)set(false)},onError:()=>{if(rev===token.current){set(false);Alert.alert(da?'Kunne ikke læse op':'Speech unavailable')}}})
  }
  next()
 }
 return <Button onPress={toggle} style={{...box,backgroundColor:ink}}><Text style={{...bold,color:'white',textAlign:'center'}}>{active?'Stop':da?'Læs op med telefonens stemme':'Read aloud with device voice'}</Text></Button>
}

const iconMap={"enalapril": "blood-pressure", "losartan": "blood-pressure", "metoprolol": "blood-pressure", "eliquis": "line", "marevan": "line", "xarelto": "line", "hjertemagnyl": "line", "atorvastatin": "cholesterol", "metformin": "blood-test", "insulin": "blood-test", "ventoline": "lungs", "symbicort": "lungs", "sertralin": "mental-health", "quetiapin": "mental-health", "lamotrigin": "brain", "melatonin": "nighttime", "zopiclon": "nighttime", "paracetamol": "download", "ibuprofen": "download", "diclofenac": "download", "naproxen": "download", "morfin_tablet": "download", "morfin_injektion": "download", "pantoprazol": "stomach", "amlodipin": "blood-pressure"};
const icons={'blood-pressure':require('./assets/icons/blood-pressure.png'),'line':require('./assets/icons/line.png'),'cholesterol':require('./assets/icons/cholesterol.png'),'blood-test':require('./assets/icons/blood-test.png'),'lungs':require('./assets/icons/lungs.png'),'mental-health':require('./assets/icons/mental-health.png'),'brain':require('./assets/icons/brain.png'),'nighttime':require('./assets/icons/nighttime.png'),'download':require('./assets/icons/download.png'),'stomach':require('./assets/icons/stomach.png')};
function Icon({slug,name,size}){return <Image accessible={false} resizeMode="contain" source={icons[name||iconMap[slug]]} style={{width:size,height:size}}/>}
const fastPrefix='somalimed-fast-';
async function fastingPlan(){return (await Notifications.getAllScheduledNotificationsAsync()).filter(v=>v.identifier.startsWith(fastPrefix)).map(v=>v.identifier.slice(fastPrefix.length)).sort()}
async function clearFasting(){for(const id of await fastingPlan())await Notifications.cancelScheduledNotificationAsync(fastPrefix+id)}
// iPhone husker højst 64 kommende påmindelser pr. app, så vi planlægger de første og viser den rigtige periode.
async function setFasting(entries,titles,body){
 if(Platform.OS==='android')await Notifications.setNotificationChannelAsync('plan',{name:'SomaliMed',importance:Notifications.AndroidImportance.DEFAULT});
 if(!(await Notifications.requestPermissionsAsync()).granted)return false;
 await clearFasting();
 const other=(await Notifications.getAllScheduledNotificationsAsync()).length;
 for(const e of entries.slice(0,Math.max(0,62-other)))await Notifications.scheduleNotificationAsync({identifier:fastPrefix+e.date+'-'+e.period,content:{title:titles[e.period],body,sound:'default'},trigger:{type:Notifications.SchedulableTriggerInputTypes.DATE,date:e.at,...(Platform.OS==='android'?{channelId:'plan'}:{})}});
 return true
}
export {fastingPlan,clearFasting,setFasting,toolsCopy,voiceCopy,sections,local,useList,Emergency,Reminders,Reader,Icon,iconMap};
