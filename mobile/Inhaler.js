// Sådan bruger du din inhalator, trin for trin. Teksterne er hjemmesidens.
import React,{useState} from 'react';
import {View} from 'react-native';
import {WebView} from 'react-native-webview';
import site from './site.json';
import scenes from './inhaler-scenes.json';
import {Text,Button,Glyph} from './ui';
// Hjemmesidens egne tegninger. De ligger i appen og virker uden internet.
const page=svg=>'<!doctype html><meta name="viewport" content="width=310"><style>html,body{margin:0;background:#f8fafc;overflow:hidden;-webkit-user-select:none}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style><body>'+svg;
const Scene=({html,label})=><View accessible accessibilityRole="image" accessibilityLabel={label} style={{width:'100%',maxWidth:420,alignSelf:'center',aspectRatio:310/369,overflow:'hidden',borderRadius:14,borderWidth:1.5,borderColor:'#e2e8f0',backgroundColor:'#f8fafc',marginBottom:16}}><WebView pointerEvents="none" originWhitelist={['about:blank']} source={{html:page(html)}} scrollEnabled={false} javaScriptEnabled={false} showsVerticalScrollIndicator={false} style={{flex:1,backgroundColor:'transparent',opacity:.99}}/></View>;
export default function Inhaler({slug,lang,align,rtl}){
 const [n,set]=useState(0),g=site.inhaler,steps=g.steps[slug][lang],step=steps[n],last=n===steps.length-1;
 const [main,bg,line]=slug==='ventoline'?['#0270a9','#EFF6FF','#bae6fd']:['#bb460a','#FFF7ED','#fed7aa'];
 const nav=(label,act,off,solid,icon,first)=><Button disabled={off} onPress={act} style={{flex:1,flexDirection:'row',gap:6,minHeight:50,borderRadius:12,alignItems:'center',justifyContent:'center',borderWidth:1.5,borderColor:off?'#e2e8f0':main,backgroundColor:off?'#e2e8f0':solid?main:'white'}}>{first&&<Glyph name="back" size={17} flip={rtl} color={off?'#64748b':main}/>}<Text style={{fontWeight:'700',color:off?'#64748b':solid?'white':main}}>{label}</Text>{!first&&<Glyph name="next" size={17} flip={rtl} color={off?'#64748b':'white'}/>}</Button>;
 return <View style={{borderRadius:18,borderWidth:1.5,borderColor:line,backgroundColor:'white',overflow:'hidden',marginBottom:14}}>
  <View style={{flexDirection:'row',alignItems:'center',gap:12,backgroundColor:bg,borderBottomWidth:2,borderColor:line,padding:18}}><Glyph name="wind" size={26} color={main}/><View style={{flex:1}}><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:18,lineHeight:24,color:main}}>{g.title[lang]}</Text><Text style={{...align,fontWeight:'600',fontSize:13,color:'#556173',marginTop:3}}>{g.sub[slug][lang]}</Text></View></View>
  <View style={{flexDirection:'row',gap:10,backgroundColor:'#fef2f2',borderBottomWidth:1.5,borderColor:'#fecaca',padding:14}}><Glyph name="warn" color="#b91c1c"/><Text style={{...align,flex:1,color:'#991b1b',lineHeight:22}}>{g.warning[slug][lang]}</Text></View>
  <View style={{padding:18}}><View style={{flexDirection:'row',gap:6,marginBottom:18}}>{steps.map((_,i)=><Button key={i} accessibilityLabel={g.step[lang]+' '+(i+1)} accessibilityState={{selected:i===n}} hitSlop={8} onPress={()=>set(i)} style={{flex:1,height:8,borderRadius:4,backgroundColor:i<=n?main:'#e2e8f0'}}/>)}</View>
   <Scene html={scenes[slug][lang][n]} label={step.title}/>
   <View style={{flexDirection:'row',gap:14,alignItems:'flex-start',minHeight:150}}><View style={{width:50,height:50,borderRadius:25,backgroundColor:main,alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'700',fontSize:22}}>{n+1}</Text></View><View accessibilityLiveRegion="polite" style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:13,color:main}}>{g.step[lang]} {n+1} {g.of[lang]} {steps.length}</Text><Text style={{...align,fontWeight:'700',fontSize:19,lineHeight:25,color:'#0f172a',marginTop:3}}>{step.title}</Text><Text style={{...align,fontSize:16,lineHeight:25,color:'#334155',marginTop:6}}>{step.body}</Text></View></View>
   <View style={{flexDirection:'row',gap:10,marginTop:16}}>{nav(g.prev[lang],()=>set(n-1),n===0,false,null,true)}{nav(g.next[lang],()=>set(n+1),last,true)}</View></View></View>
}
