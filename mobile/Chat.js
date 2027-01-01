// Chat med Ibrahim inde i appen. Crisp hentes først, når man selv har trykket på Start.
import React,{useEffect,useState} from 'react';
import {Modal,View,ActivityIndicator,KeyboardAvoidingView,Platform,StatusBar,useWindowDimensions} from 'react-native';
import * as Store from 'expo-secure-store';
import {WebView} from 'react-native-webview';
import {Text,TextMode,Button,Glyph,ink} from './ui';
const key='somalimed.chat',id='7e751734-efef-40ed-9087-aaca70200a7e';
const words={
 da:['Skriv til mig om medicin eller appen. Jeg svarer, så snart jeg kan.','Chatten kører hos Crisp, som gemmer beskederne i op til 1 år. Skriv ikke dit CPR-nummer.','Start chat','Er det akut, så ring 112','Chatten kunne ikke åbnes. Tjek dit internet.','Prøv igen'],
 en:['Write to me about medicine or the app. I reply as soon as I can.','The chat runs on Crisp, which keeps messages for up to 1 year. Do not write your CPR number.','Start chat','In an emergency, call 112','The chat could not be opened. Check your internet.','Try again'],
 so:['Wax iiga weydii daawada ama app-ka. Sida ugu dhaqsaha badan ayaan kuugu soo jawaabayaa.','Chat-ka waxaa maamusha Crisp, oo fariimaha kaydisa ilaa 1 sano. Ha qorin lambarkaaga CPR.','Bilow chat-ka','Haddii ay degdeg tahay, wac 112','Chat-ka lama furi karo. Hubi internetkaaga.','Mar kale isku day'],
 ar:['اكتب لي عن الأدوية أو التطبيق. سأرد في أقرب وقت ممكن.','تعمل الدردشة عبر Crisp التي تحتفظ بالرسائل لمدة تصل إلى سنة. لا تكتب رقم CPR الخاص بك.','ابدأ الدردشة','في الحالات الطارئة اتصل بالرقم 112','تعذّر فتح الدردشة. تحقق من اتصالك بالإنترنت.','إعادة المحاولة']
};
export default function Chat({visible,close,lang,align,rtl,title,closeLabel,privacy,onPrivacy,open}){
 const w=words[lang],{height,width}=useWindowDimensions(),[ok,setOk]=useState(false),[failed,fail]=useState(false),[attempt,again]=useState(0);
 useEffect(()=>{Store.getItemAsync(key).then(v=>setOk(v==='1')).catch(()=>{})},[]);
 useEffect(()=>{if(!visible)fail(false)},[visible]);
 if(!visible)return null;
 const start=()=>{setOk(true);Store.setItemAsync(key,'1').catch(()=>{})};
 const top=Platform.OS==='ios'?(width>height?8:height>=780?54:24):(StatusBar.currentHeight||24);
 const url='https://go.crisp.chat/chat/embed/?website_id='+id+(lang==='so'?'':'&locale='+lang);
 // Links i chatten åbnes i telefonens browser, så man ikke sidder fast.
 const guard=r=>{if(r.isTopFrame===false||/^(about:|blob:|data:)/.test(r.url)||/^https:\/\/([\w-]+\.)*crisp\.chat\/(?!en\/)/.test(r.url))return true;if(/^(https:|mailto:|tel:)/.test(r.url))open(r.url);return false};
 const big=(label,act)=><Button onPress={act} style={{backgroundColor:'#0a5a4a',borderRadius:14,minHeight:54,alignItems:'center',justifyContent:'center',alignSelf:'stretch'}}><Text style={{color:'white',fontWeight:'700',fontSize:17}}>{label}</Text></Button>;
 return <Modal visible={visible} animationType="slide" onRequestClose={close}><TextMode.Provider value={{arabic:rtl,scale:1}}><KeyboardAvoidingView behavior={Platform.OS==='android'?'height':undefined} style={{flex:1,backgroundColor:'white',direction:rtl?'rtl':'ltr'}}>
  <View style={{backgroundColor:ink,paddingTop:top,paddingBottom:12,paddingHorizontal:16,flexDirection:'row',alignItems:'center',gap:12}}><Glyph name="chat" size={24} color="white"/><Text accessibilityRole="header" style={{...align,flex:1,color:'white',fontWeight:'700',fontSize:19}}>{title}</Text><Button accessibilityLabel={closeLabel} onPress={close} style={{width:44,height:44,borderRadius:22,backgroundColor:'#ffffff33',borderWidth:1.5,borderColor:'#ffffff66',alignItems:'center',justifyContent:'center'}}><Glyph name="close" size={18} color="white"/></Button></View>
  {!ok?<View style={{flex:1,backgroundColor:'#f8fafc',padding:22,justifyContent:'center',gap:18}}><View style={{alignSelf:'center',width:84,height:84,borderRadius:42,backgroundColor:'#ffe9df',borderWidth:1.5,borderColor:'#ffcfb9',alignItems:'center',justifyContent:'center'}}><Glyph name="chat" size={38} color="#0a5a4a"/></View><Text style={{textAlign:'center',fontWeight:'600',fontSize:18,lineHeight:27,color:'#0f172a'}}>{w[0]}</Text><Text style={{textAlign:'center',lineHeight:23,color:'#56657a'}}>{w[1]}</Text>{big(w[2],start)}<Button accessibilityRole="link" onPress={onPrivacy} style={{minHeight:44,alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'600',color:'#0a5a4a',textDecorationLine:'underline'}}>{privacy}</Text></Button><Text style={{textAlign:'center',fontWeight:'700',color:'#991b1b'}}>{w[3]}</Text></View>
  :failed?<View style={{flex:1,padding:22,justifyContent:'center',gap:18}}><Text style={{textAlign:'center',fontSize:17,lineHeight:25,color:'#0f172a'}}>{w[4]}</Text>{big(w[5],()=>{fail(false);again(attempt+1)})}</View>
  :<WebView key={lang+attempt} source={{uri:url}} originWhitelist={['*']} onShouldStartLoadWithRequest={guard} setSupportMultipleWindows={false} onError={()=>fail(true)} onHttpError={e=>{if(e.nativeEvent.url===url&&e.nativeEvent.statusCode>=400)fail(true)}} startInLoadingState renderLoading={()=><View style={{position:'absolute',top:0,left:0,right:0,bottom:0,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}><ActivityIndicator size="large" color="#0a5a4a"/></View>} style={{flex:1}}/>}
  {Platform.OS==='ios'&&height>=780&&<View style={{height:18,backgroundColor:'white'}}/>}
 </KeyboardAvoidingView></TextMode.Provider></Modal>
}
