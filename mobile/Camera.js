// Kameraet i søgefeltet: tag et billede af æsken, og find medicinen. Billedet gemmes ikke og sendes ingen steder hen.
import React,{useEffect,useRef,useState} from 'react';
import {View,ActivityIndicator,Alert,Linking} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {WebView} from 'react-native-webview';
import {matchMedicineFromText} from './medicine-photo-match';
import {base,html} from './ocr-page';
import {Button,Glyph,green} from './ui';
const words={
 da:['Giv SomaliMed adgang til kameraet i Indstillinger','Åbn Indstillinger','Annuller'],
 en:['Allow SomaliMed to use the camera in Settings','Open Settings','Cancel'],
 so:['Dejimaha ka oggolow SomaliMed inay isticmaasho kamaradda','Fur dejimaha','Ka noqo'],
 ar:['اسمح لتطبيق SomaliMed باستخدام الكاميرا من الإعدادات','فتح الإعدادات','إلغاء']
};
// Stort I og lille l ligner hinanden på æsker, så "lpren" prøves også som "Ipren".
export const find=text=>matchMedicineFromText(text)||matchMedicineFromText(text.replace(/(^|[^\p{L}])[l1|](?=\p{L})/gu,'$1I'));
export default function Camera({lang,ui,onFound}){
 const [photo,setPhoto]=useState(null),busy=!!photo,view=useRef(null),sent=useRef(false),lock=useRef(false);
 const fail=()=>{setPhoto(null);Alert.alert(ui.photoErrorGeneric)};
 useEffect(()=>{if(!photo)return;const id=setTimeout(fail,60000);return ()=>clearTimeout(id)},[photo]);
 async function shoot(){
  if(busy||lock.current)return;
  lock.current=true;
  try{
   const w=words[lang];
   if(!(await ImagePicker.requestCameraPermissionsAsync()).granted)return Alert.alert(w[0],undefined,[{text:w[2],style:'cancel'},{text:w[1],onPress:()=>Linking.openSettings()}]);
   const r=await ImagePicker.launchCameraAsync({mediaTypes:['images'],quality:.5,base64:true,exif:false});
   const b=!r.canceled&&r.assets?.[0]?.base64;
   if(b){sent.current=false;setPhoto(b)}
  }catch{Alert.alert(ui.photoErrorGeneric)}finally{lock.current=false}
 }
 function message(e){
  let m;try{m=JSON.parse(e.nativeEvent.data)}catch{return}
  if(m.error)return fail();
  if(m.ready){if(sent.current)return;sent.current=true;view.current?.injectJavaScript('readBox('+JSON.stringify('data:image/jpeg;base64,'+photo)+');true;');return}
  if(typeof m.text!=='string')return;
  setPhoto(null);
  const hit=find(m.text);
  if(hit)onFound(hit.slug);else Alert.alert(ui.photoNotFoundTitle,ui.photoNotFoundBody)
 }
 return <><Button accessibilityLabel={busy?ui.photoProcessing:ui.photoLabel} accessibilityState={{busy}} disabled={busy} onPress={shoot} style={{width:48,height:48,borderRadius:14,backgroundColor:busy?green:'#f1f7f4',alignItems:'center',justifyContent:'center'}}>{busy?<ActivityIndicator color="white"/>:<Glyph name="camera" color={green}/>}</Button>
  {busy&&<View pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{position:'absolute',width:1,height:1,opacity:.01,overflow:'hidden'}}><WebView ref={view} source={{html,baseUrl:base}} onMessage={message} onError={fail}/></View>}</>
}
