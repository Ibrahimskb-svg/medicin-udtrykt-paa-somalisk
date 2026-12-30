// Chatboblen fra hjemmesiden: Ibrahims billede svæver ind efter 3 sekunder og skifter farve med sproget.
import React,{useEffect,useRef,useState} from 'react';
import {View,Image,Animated,AccessibilityInfo} from 'react-native';
import * as Store from 'expo-secure-store';
import site from './site.json';
import {Text,Button,Glyph} from './ui';
const key='somalimed.bubble',day=86400000;
const names={so:'Ibraahim',da:'Ibrahim',en:'Ibrahim',ar:'إبراهيم'};
const colors={so:['#0D9488','#0F766E'],da:['#2563EB','#1D4ED8'],en:['#92400E','#B45309'],ar:['#D97706','#B45309']};
const fill=c=>({backgroundColor:c[1],experimental_backgroundImage:`linear-gradient(135deg, ${c[0]}, ${c[1]})`});
const shade=color=>({shadowColor:color,shadowOpacity:.45,shadowRadius:14,shadowOffset:{width:0,height:7},elevation:8});
export default function ChatBubble({lang,rtl,align,bottom,paused,openLabel,closeLabel,open}){
 const [shown,show]=useState(false),[look,setLook]=useState(lang),pop=useRef(new Animated.Value(0)).current,timer=useRef(null),ready=useRef(false),until=useRef(null),calm=useRef(false),c=colors[look];
 const hide=()=>{clearTimeout(timer.current);Animated.timing(pop,{toValue:0,duration:180,useNativeDriver:true}).start(({finished})=>{if(finished)show(false)})};
 const enter=()=>{
  if(Date.now()<until.current)return;
  clearTimeout(timer.current);setLook(lang);show(true);pop.setValue(0);
  (calm.current?Animated.timing(pop,{toValue:1,duration:1,useNativeDriver:true}):Animated.spring(pop,{toValue:1,friction:6,tension:70,useNativeDriver:true})).start();
  timer.current=setTimeout(hide,12000)
 };
 const latest=useRef(enter);latest.current=enter;
 useEffect(()=>{
  let alive=true;
  AccessibilityInfo.isReduceMotionEnabled().then(v=>{calm.current=v}).catch(()=>{});
  Store.getItemAsync(key).then(v=>{until.current=Number(v)||0}).catch(()=>{until.current=0});
  const id=setTimeout(()=>{if(alive){ready.current=true;latest.current()}},3000);
  return ()=>{alive=false;clearTimeout(id);clearTimeout(timer.current);pop.stopAnimation()}
 },[]);
 // Skifter man sprog, svæver boblen ind igen i sprogets farve.
 useEffect(()=>{if(ready.current)latest.current();else setLook(lang)},[lang]);
 useEffect(()=>{if(paused)hide()},[paused]);
 // Lukker man den selv, bliver den væk i 14 dage. Den runde knap er der stadig.
 const dismiss=()=>{until.current=Date.now()+14*day;Store.setItemAsync(key,String(until.current)).catch(()=>{});hide()};
 const side=rtl?{left:14}:{right:14};
 return <>
  {shown&&<Animated.View style={{position:'absolute',bottom:bottom+70,...side,maxWidth:250,opacity:pop.interpolate({inputRange:[0,.6,1],outputRange:[0,1,1],extrapolate:'clamp'}),transform:[{translateY:pop.interpolate({inputRange:[0,1],outputRange:[34,0]})},{scale:pop.interpolate({inputRange:[0,1],outputRange:[.6,1]})}]}}>
   <Button accessibilityLabel={names[look]+': '+site.bubble[look]} onPress={open} style={{...fill(c),...shade(c[0]),flexDirection:'row',gap:11,paddingVertical:12,paddingStart:12,paddingEnd:18,borderRadius:20,...(rtl?{borderBottomLeftRadius:5}:{borderBottomRightRadius:5})}}>
    <Image source={require('./assets/profil.jpg')} accessible={false} style={{width:42,height:42,borderRadius:21,borderWidth:2,borderColor:'#ffffff80'}}/>
    <View style={{flexShrink:1}}><Text style={{...align,color:'#ffffffdd',fontWeight:'700',fontSize:13}}>{names[look]}</Text><Text style={{...align,color:'white',fontWeight:'600',fontSize:15,lineHeight:21,marginTop:1}}>{site.bubble[look]}</Text></View></Button>
   <View pointerEvents="none" style={{position:'absolute',bottom:-8,...(rtl?{left:20}:{right:20}),width:0,height:0,borderTopWidth:9,borderTopColor:c[1],borderLeftWidth:rtl?0:9,borderRightWidth:rtl?9:0,borderLeftColor:'transparent',borderRightColor:'transparent'}}/>
   <Button accessibilityLabel={closeLabel} hitSlop={12} onPress={dismiss} style={{position:'absolute',top:-9,...(rtl?{left:-7}:{right:-7}),width:26,height:26,borderRadius:13,backgroundColor:'#475569',borderWidth:2,borderColor:'white',alignItems:'center',justifyContent:'center'}}><Glyph name="close" size={12} color="white"/></Button>
  </Animated.View>}
  <Button accessibilityLabel={openLabel} onPress={open} style={{position:'absolute',bottom,...side,width:56,height:56,borderRadius:28,...fill(['#3B8BFF','#1565E8']),...shade('#1565E8'),alignItems:'center',justifyContent:'center'}}><Glyph name="chat" size={26} color="white"/></Button>
 </>
}
