import media from './offline';
// Videoguiden afspilles inde i appen.
import React,{useEffect,useRef,useState} from 'react';
import {View,ActivityIndicator} from 'react-native';
import {useVideoPlayer,VideoView} from 'expo-video';
import {setAudioModeAsync} from 'expo-audio';
import {useEvent} from 'expo';
import {Text,Button,Glyph,ink} from './ui';
const ratio=16/9;
const labels={
 da:['Videoen kunne ikke hentes. Tjek dit internet.','Prøv igen'],
 en:['The video could not be loaded. Check your internet.','Try again'],
 so:['Muuqaalka lama soo dejin karo. Hubi internetkaaga.','Mar kale isku day'],
 ar:['تعذّر تحميل الفيديو. تحقق من اتصالك بالإنترنت.','إعادة المحاولة']
};
const frame={width:'100%',aspectRatio:ratio,borderRadius:16,overflow:'hidden',backgroundColor:'#0a0f1c',alignItems:'center',justifyContent:'center'};
function Playing({url,lang,retry}){
 const player=useVideoPlayer(url,p=>{p.play()});
 const {status}=useEvent(player,'statusChange',{status:player.status});
 const started=useRef(false);
 // Lyd også på lydløs, og start af sig selv, når videoen er klar.
 useEffect(()=>{setAudioModeAsync({playsInSilentMode:true}).catch(()=>{})},[]);
 useEffect(()=>{if(status==='readyToPlay'&&!started.current){started.current=true;player.play()}},[status,player]);
 const t=labels[lang];
 if(status==='error')return <View style={{...frame,padding:16,gap:12}}><Text style={{color:'white',textAlign:'center',lineHeight:21}}>{t[0]}</Text><Button onPress={retry} style={{backgroundColor:ink,borderRadius:12,minHeight:44,justifyContent:'center',paddingHorizontal:18}}><Text style={{color:'white',fontWeight:'700'}}>{t[1]}</Text></Button></View>;
 return <View style={frame}><VideoView player={player} nativeControls contentFit="contain" style={{width:'100%',height:'100%'}}/>{status==='loading'&&<View pointerEvents="none" style={{position:'absolute'}}><ActivityIndicator size="large" color="white"/></View>}</View>
}
export default function Video({url,lang,label}){
 const [on,play]=useState(false),[attempt,set]=useState(0);
 if(on)return <Playing key={attempt} url={media[url.split('/').pop()]??url} lang={lang} retry={()=>set(attempt+1)}/>;
 return <Button accessibilityLabel={label} onPress={()=>play(true)} style={frame}><View style={{width:72,height:72,borderRadius:36,backgroundColor:ink,alignItems:'center',justifyContent:'center'}}><Glyph name="play" size={28} color="white"/></View></Button>
}
