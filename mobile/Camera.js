// Kameraet i søgefeltet: tag et billede af æsken, og find medicinen. Billedet gemmes ikke og sendes ingen steder hen.
import React,{useEffect,useRef,useState} from 'react';
import {View,ActivityIndicator,Alert,Linking} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {WebView} from 'react-native-webview';
import {matchMedicineFromText} from './medicine-photo-match';
import {base,html} from './ocr-page';
import {Text,Button,Glyph,green} from './ui';
import {File,Paths} from 'expo-file-system';
const network={da:'Tjek internetforbindelsen, eller skriv navnet i søgefeltet.',so:'Hubi internetka ama qor magaca daawada.',ar:'تحقق من اتصال الإنترنت أو اكتب اسم الدواء.',en:'Check your connection or type the medicine name.'};
const words={
 da:['Giv SomaliMed adgang til kameraet i Indstillinger','Åbn Indstillinger','Annuller'],
 en:['Allow SomaliMed to use the camera in Settings','Open Settings','Cancel'],
 so:['Dejimaha ka oggolow SomaliMed inay isticmaasho kamaradda','Fur dejimaha','Ka noqo'],
 ar:['اسمح لتطبيق SomaliMed باستخدام الكاميرا من الإعدادات','فتح الإعدادات','إلغاء']
};
export default function Camera({lang,ui,onFound,title,intro,align}){
 const [photo,setPhoto]=useState(null),busy=!!photo,view=useRef(null),sent=useRef(false),lock=useRef(false);
 const fail=()=>{setPhoto(null);Alert.alert(ui.photoErrorGeneric,network[lang])};
 useEffect(()=>{if(!photo)return;const id=setTimeout(fail,60000);return ()=>clearTimeout(id)},[photo]);
 async function shoot(){
  if(busy||lock.current)return;
  lock.current=true;
  try{
   const w=words[lang];
   if(!(await ImagePicker.requestCameraPermissionsAsync()).granted)return Alert.alert(w[0],undefined,[{text:w[2],style:'cancel'},{text:w[1],onPress:()=>Linking.openSettings()}]);
   const r=await ImagePicker.launchCameraAsync({mediaTypes:['images'],quality:.5,base64:true,exif:false});
   const b=!r.canceled&&r.assets?.[0]?.base64;
   const uri=r.assets?.[0]?.uri;
   if(uri?.startsWith(Paths.cache.uri+'/')||uri?.startsWith(Paths.cache.uri.replace(/\/$/,'')+'/')){
    try{new File(uri).delete()}catch{}
   }
   if(!r.canceled&&!b)return fail();
   if(b){sent.current=false;setPhoto(b)}
  }catch{Alert.alert(ui.photoErrorGeneric)}finally{lock.current=false}
 }
 function message(e){
  let m;try{m=JSON.parse(e.nativeEvent.data)}catch{return}
  if(m.error)return fail();
  if(m.ready){if(sent.current)return;sent.current=true;view.current?.injectJavaScript('readBox('+JSON.stringify('data:image/jpeg;base64,'+photo)+');true;');return}
  if(typeof m.text!=='string')return;
  setPhoto(null);
  const hit=matchMedicineFromText(m.text);
  if(hit)onFound(hit.slug);else Alert.alert(ui.photoNotFoundTitle,ui.photoNotFoundBody)
 }
 const spin=<ActivityIndicator color={title?green:'white'}/>;
 return <>{title?<Button disabled={busy} accessibilityState={{busy}} onPress={shoot} style={{flexDirection:'row',alignItems:'center',gap:14,borderWidth:1.5,borderStyle:'dashed',borderColor:'#8fb3a8',borderRadius:18,backgroundColor:'white',padding:16,marginBottom:12}}>{busy?spin:<Glyph name="camera" size={26} color={green}/>}<View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:16,color:'#0f172a'}}>{busy?ui.photoProcessing:title}</Text><Text style={{...align,fontSize:14,lineHeight:20,color:'#56657a',marginTop:3}}>{intro}</Text></View></Button>:<Button accessibilityLabel={busy?ui.photoProcessing:ui.photoLabel} accessibilityState={{busy}} disabled={busy} onPress={shoot} style={{width:48,height:48,borderRadius:14,backgroundColor:busy?green:'#f1f7f4',alignItems:'center',justifyContent:'center'}}>{busy?spin:<Glyph name="camera" color={green}/>}</Button>}
  {busy&&<View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{position:'absolute',width:1,height:1,opacity:.01,overflow:'hidden'}}><WebView ref={view} source={{html,baseUrl:base}} onMessage={message} onError={fail}/></View>}</>
}
