import React,{createContext,useContext} from 'react';
import {Text as RNText,Pressable,StyleSheet,Image,Modal,View,ScrollView} from 'react-native';
export const green='#09594c',ink='#0b3b33',mint='#d6efe5',muted='#526965',blue='#0f5f7c',brown='#923f29';
export const row={flexDirection:'row',alignItems:'center',gap:10};
export const box={backgroundColor:'white',borderRadius:18,padding:16,marginBottom:10};
export const bold={color:ink,fontSize:18,fontWeight:'700'};
export const TextMode=createContext({arabic:false,scale:1});
const Parent=createContext(null);
// Figtree som på hjemmesiden. Arabisk bruger telefonens egen skrift.
export function Text({style,...rest}){
 const {arabic,scale}=useContext(TextMode),parent=useContext(Parent),s=StyleSheet.flatten(style)||{};
 const weight=Number(s.fontWeight)||parent||400,font={};
 if(s.fontSize||!parent)font.fontSize=(s.fontSize||15)*scale;
 if(s.lineHeight)font.lineHeight=s.lineHeight*scale;
 if(arabic){font.fontWeight=weight>=700?'700':weight>=600?'600':'400';font.letterSpacing=0}
 else{font.fontFamily=weight>=700?'Figtree700':weight>=600?'Figtree600':'Figtree400';font.fontWeight='normal'}
 return <Parent.Provider value={weight}><RNText {...rest} maxFontSizeMultiplier={1.5} style={[s,font]}/></Parent.Provider>
}
export function Button({style,children,...rest}){
 return <Pressable accessibilityRole="button" {...rest} style={({pressed})=>[style,pressed&&{opacity:.72,transform:[{scale:.985}]}]}>{children}</Pressable>
}
const glyphs={pill:require('./assets/nav/pill.png'),pin:require('./assets/nav/pin.png'),faq:require('./assets/nav/faq.png'),mail:require('./assets/nav/mail.png'),user:require('./assets/nav/user.png'),globe:require('./assets/nav/globe.png'),down:require('./assets/nav/down.png'),mic:require('./assets/nav/mic.png'),search:require('./assets/nav/search.png'),arrow:require('./assets/nav/arrow.png'),back:require('./assets/nav/back.png'),phone:require('./assets/nav/phone.png'),check:require('./assets/nav/check.png'),close:require('./assets/nav/close.png'),link:require('./assets/nav/link.png'),warn:require('./assets/nav/warn.png'),plus:require('./assets/nav/plus.png'),play:require('./assets/nav/play.png'),quote:require('./assets/nav/quote.png'),cards:require('./assets/nav/cards.png'),instagram:require('./assets/nav/instagram.png'),facebook:require('./assets/nav/facebook.png'),tiktok:require('./assets/nav/tiktok.png'),youtube:require('./assets/nav/youtube.png')};
export function Glyph({name,size=20,color=ink,flip}){
 return <Image accessible={false} source={glyphs[name]} style={{width:size,height:size,tintColor:color,...(flip?{transform:[{scaleX:-1}]}:{})}}/>
}
export function Picker({open,close,items,value,onPick,rtl}){
 return <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
  <Pressable onPress={close} style={{flex:1,backgroundColor:'#0b3b3380',justifyContent:'center',padding:24}}>
   <View style={{backgroundColor:'white',borderRadius:24,padding:8,maxHeight:'78%',width:'100%',maxWidth:420,alignSelf:'center'}}><ScrollView>
    {items.map(([k,label])=><Button key={k} accessibilityState={{selected:k===value}} onPress={()=>{onPick(k);close()}} style={{flexDirection:rtl?'row-reverse':'row',alignItems:'center',justifyContent:'space-between',minHeight:52,paddingHorizontal:16,borderRadius:16,backgroundColor:k===value?mint:'white'}}>
     <Text style={{fontSize:17,fontWeight:k===value?'700':'600',color:ink,flexShrink:1}}>{label}</Text>{k===value&&<Glyph name="check" color={green}/>}</Button>)}
   </ScrollView></View></Pressable></Modal>
}
