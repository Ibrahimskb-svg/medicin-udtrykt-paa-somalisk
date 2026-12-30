import React,{useEffect,useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {useAudioPlayer,useAudioPlayerStatus,setAudioModeAsync} from 'expo-audio';
const labels={
 so:['Dhageyso','Hakad geli','Sug…','Codka lama heli karo','Mar kale isku day','Ka fur biraawsarka','Dib u celi 10 ilbiriqsi','Xawaaraha'],
 ar:['استمع','إيقاف مؤقت','جارٍ التحميل…','تعذّر تشغيل الصوت','إعادة المحاولة','افتح في المتصفح','ارجع عشر ثوانٍ','السرعة']
};
function clock(n){n=Math.floor(n||0);return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
export default function Player({url,lang,open}){
 const [attempt,set]=useState(0);
 return <Track key={attempt} url={url} c={labels[lang]} retry={()=>set(attempt+1)} fallback={()=>open(url)}/>
}
function Track({url,c,retry,fallback}){
 const [failed,fail]=useState(false),[rate,speed]=useState(1);
 const player=useAudioPlayer(url),s=useAudioPlayerStatus(player);
 useEffect(()=>{
   if(s.isLoaded&&!s.isBuffering)return;
   const id=setTimeout(()=>fail(true),18000);
   return ()=>clearTimeout(id);
 },[s.isLoaded,s.isBuffering]);
 useEffect(()=>{if(failed||s.error)player.pause()},[failed,s.error,player]);
 async function toggle(){
   if(s.playing)return player.pause();
   await setAudioModeAsync({playsInSilentMode:true});
   if(s.didJustFinish||s.currentTime>=s.duration-0.05)await player.seekTo(0);
   player.play();
 }
 function tap(title,action,label=title,disabled=false){
  return <Pressable accessibilityRole="button" accessibilityLabel={label} disabled={disabled}
   style={({pressed})=>({paddingHorizontal:13,minHeight:44,backgroundColor:'#eef9f4',opacity:pressed||disabled?0.65:1,borderRadius:14,justifyContent:'center'})}
   onPress={()=>Promise.resolve().then(action).catch(()=>fail(true))}><Text style={{color:'#09493e',fontWeight:'700'}}>{title}</Text></Pressable>
 }
 const row={flexDirection:'row',flexWrap:'wrap',gap:9,alignItems:'center'};
 return <View style={{backgroundColor:'#09594c',padding:14,borderRadius:18,gap:12}}>
 {failed||s.error?<><Text style={{color:'white'}}>{c[3]}</Text><View style={row}>{tap(c[4],retry)}{tap(c[5],fallback)}</View></>:<>
 <View style={row}>
 {tap(!s.isLoaded?c[2]:s.playing?c[1]:c[0],toggle,undefined,!s.isLoaded)}
 {tap('−10 s',()=>player.seekTo(Math.max(0,s.currentTime-10)),c[6],!s.isLoaded)}
 {tap(rate+'×',()=>{const r=rate===1?1.25:rate===1.25?1.5:rate===1.5?0.75:1;player.setPlaybackRate(r);speed(r)},c[7]+' '+rate,!s.isLoaded)}
 <Text style={{color:'white',writingDirection:'ltr'}}>{clock(s.currentTime)} / {clock(s.duration)}</Text></View>
 <View style={{height:5,borderRadius:4,backgroundColor:'#40796f',direction:'ltr'}}><View style={{height:5,borderRadius:4,backgroundColor:'#ffd3be',width:(s.duration?Math.min(100,100*s.currentTime/s.duration):0)+'%'}}/></View>
 </>}
 </View>
}
