// Sidefoden fra hjemmesiden: samme farver, tekster, genveje og links.
import React,{useState} from 'react';
import {View,Image,useWindowDimensions} from 'react-native';
import site from './site.json';
import {Text,Button,Glyph,ink,row} from './ui';
const peach='#ffc2a6',line='#2c5d52',soft='#d0e3e7';
const img={idh:require('./assets/links/idh-logo.png'),hoyga:require('./assets/links/hoyga-logo.png'),
 'idh-web':require('./assets/links/idh-qr-web.png'),'idh-facebook':require('./assets/links/idh-qr-facebook.png'),'idh-youtube':require('./assets/links/idh-qr-youtube.png'),'idh-instagram':require('./assets/links/idh-qr-instagram.png'),'idh-tiktok':require('./assets/links/idh-qr-tiktok.png'),
 'hoyga-web':require('./assets/links/hoyga-qr-web.png'),'hoyga-instagram':require('./assets/links/hoyga-qr-instagram.png'),'hoyga-tiktok':require('./assets/links/hoyga-qr-tiktok.png'),'hoyga-facebook':require('./assets/links/hoyga-qr-facebook.png')};
const idh=[['web','https://ibrahimdh.dk/','Ibrahimdh.dk','#0a2236'],['facebook','https://www.facebook.com/IDH.side','IDH.side','#0866ff'],['youtube','https://www.youtube.com/@LaerMedIbrahim','@LaerMedIbrahim','#ff0033'],['instagram','https://www.instagram.com/laermedibrahim/','@laermedibrahim','#DD2A7B'],['tiktok','https://www.tiktok.com/@laermedibrahim','@laermedibrahim','#111111']];
const hoyga=[['web','https://www.hoygaafka.com/','hoygaafka.com','#7a1f2b'],['instagram','https://www.instagram.com/hoyga_afka/','@hoyga_afka','#DD2A7B'],['tiktok','https://www.tiktok.com/@hoyga_afka','@hoyga_afka','#111111'],['facebook','https://www.facebook.com/HoygaAfka/','Hoyga Afka','#1877F2']];
const names={facebook:'Facebook',youtube:'YouTube',instagram:'Instagram',tiktok:'TikTok'};

function Links({brand,list,website,open,border,color}){
 return <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:12,marginTop:18}}>{list.map(([k,url,handle,bg],i)=><Button key={k} accessibilityRole="link" accessibilityLabel={(names[k]||website)+' '+handle} onPress={()=>open(url)} style={{width:brand==='idh'&&i===0?'100%':'48%',backgroundColor:'white',borderWidth:1.5,borderColor:border,borderRadius:16,alignItems:'center',paddingVertical:14,paddingHorizontal:6,gap:8}}>
  <View style={{width:38,height:38,borderRadius:19,backgroundColor:bg,alignItems:'center',justifyContent:'center',overflow:'hidden'}}>{k==='web'?(brand==='idh'?<Image source={img.idh} style={{width:38,height:38}} accessible={false}/>:<Glyph name="globe" color="white"/>):<Glyph name={k} color="white"/>}</View>
  <Image source={img[brand+'-'+k]} resizeMode="contain" accessible={false} style={{width:82,height:82}}/>
  <Text style={{fontWeight:'700',fontSize:14,color}}>{names[k]||website}</Text><Text numberOfLines={1} style={{fontSize:12,color:'#455260',writingDirection:'ltr'}}>{handle}</Text></Button>)}</View>
}
function Drop({title,align,children}){
 const [on,set]=useState(false);
 return <View style={{borderTopWidth:1,borderColor:line}}><Button accessibilityState={{expanded:on}} onPress={()=>set(!on)} style={{...row,minHeight:52}}><View style={on&&{transform:[{rotate:'180deg'}]}}><Glyph name="down" size={18} color={peach}/></View><Text style={{...align,flex:1,color:peach,fontWeight:'600',fontSize:16}}>{title}</Text></Button>{on&&children}</View>
}
export default function Footer({lang,rtl,align,open,go,search,topics,onTopic,pickLanguage,language,up,privacy}){
 const nav=site.nav[lang],ui=site.ui[lang],[strong,about,rights]=site.foot[lang],help=site.help[lang],i=site.idhFooter[lang],h=site.hoyga[lang];
 const {width}=useWindowDimensions(),edge=Math.max(16,(width-1140)/2+16);
 const head={...align,color:peach,fontWeight:'700',fontSize:17,marginBottom:6};
 const link=(label,act)=><Button key={label} accessibilityRole="link" onPress={act} style={{minHeight:44,justifyContent:'center',paddingVertical:6}}><Text style={{...align,color:'white',fontSize:16,lineHeight:22}}>{label}</Text></Button>;
 const a=(label,url)=><Text accessibilityRole="link" onPress={()=>open(url)} style={{color:'white',textDecorationLine:'underline'}}>{label}</Text>;
 return <View style={{backgroundColor:ink,marginHorizontal:-edge,paddingHorizontal:edge+4,borderTopWidth:4,borderTopColor:peach,paddingTop:34,paddingBottom:28}}>
  {/* Grønt helt ned, også når man trækker siden forbi bunden */}
  <View pointerEvents="none" style={{position:'absolute',left:0,right:0,bottom:-700,height:700,backgroundColor:ink}}/>
  <View style={{...row,gap:10,direction:'ltr',alignSelf:rtl?'flex-end':'flex-start',marginBottom:16}}><Image source={require('./assets/icon.png')} accessible={false} style={{width:40,height:40,borderRadius:11}}/><Text style={{color:'white',fontWeight:'700',fontSize:31,letterSpacing:-1}}>Somali<Text style={{color:peach,fontWeight:'700'}}>Med</Text></Text></View>
  <Text style={{...align,color:'white',fontWeight:'700',fontSize:16}}>{strong}</Text><Text style={{...align,color:soft,fontSize:16,lineHeight:27,marginTop:8}}>{about}</Text>
  <View style={{flexDirection:'row',gap:20,marginTop:28,marginBottom:22}}>
   <View style={{flex:1}}><Text style={head}>{ui.libraryEyebrow}</Text>{link(ui.searchLabel,search)}{link(site.listTitle[lang],()=>go('mylist'))}{link(nav.findPharmacy,()=>go('pharmacy'))}{link(site.glossaryLink[lang].label,()=>go('glossary'))}</View>
   <View style={{flex:1}}><Text style={head}>SomaliMed</Text>{link(nav.aboutSite,()=>go('site'))}{link(nav.aboutMe,()=>go('me'))}{link(nav.faq,()=>go('faq'))}{link(nav.contact,()=>go('contact'))}</View></View>
  <View style={{borderTopWidth:1,borderColor:line,paddingTop:20,paddingBottom:26}}><Text style={{...head,marginBottom:12}}>{ui.categoryLabel}</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:10}}>{topics.map(([k,label])=><Button key={k} onPress={()=>onTopic(k)} style={{borderWidth:1,borderColor:'#5d8f83',borderRadius:22,minHeight:44,paddingHorizontal:16,justifyContent:'center'}}><Text style={{color:'white',fontSize:15}}>{label}</Text></Button>)}</View></View>
  <View style={{gap:12}}>{[['112','112',help[0]],['1813','1813',help[1]],['Giftlinjen 82 12 12 12','+4582121212',help[2]]].map(([n,tel,label])=><Button key={n} onPress={()=>open('tel:'+tel)} style={{backgroundColor:'#154a40',borderRadius:14,paddingVertical:14,paddingHorizontal:18,gap:4}}><Text style={{textAlign:align.textAlign,writingDirection:'ltr',color:peach,fontWeight:'700',fontSize:19}}>{n}</Text><Text style={{...align,color:'white',lineHeight:21}}>{label}</Text></Button>)}</View>
  <View style={{...row,justifyContent:'space-between',marginVertical:20}}><Button accessibilityLabel={help[4]} onPress={pickLanguage} style={{...row,gap:12,borderWidth:1,borderColor:'#5d8f83',borderRadius:10,minHeight:44,paddingHorizontal:16}}><Text style={{color:'white',fontSize:16}}>{language}</Text><Glyph name="down" size={16} color="white"/></Button><Button onPress={up} style={{borderWidth:1,borderColor:'#5d8f83',borderRadius:10,minHeight:44,paddingHorizontal:14,justifyContent:'center'}}><Text style={{color:'white',fontSize:16}}>{help[3]} ↑</Text></Button></View>
  <View style={{borderTopWidth:1,borderBottomWidth:1,borderColor:line}}><Text style={{...align,color:soft,fontSize:14,lineHeight:24,marginVertical:16}}>{site.founded[0][lang]} {a('Ibrahimdh.dk','https://ibrahimdh.dk/')}. {site.founded[1][lang]} {a('Hoyga Afka','https://hoygaafka.com/')}.</Text>
   <Drop title="IDH Academy (Ibrahimdh.dk)" align={align}><View style={{backgroundColor:'#fbf7ee',borderWidth:1.5,borderColor:'#e3cfa4',borderRadius:28,padding:18,marginBottom:14}}><View style={row}><Image source={img.idh} accessible={false} style={{width:60,height:60}}/><View style={{backgroundColor:'#f1e4c8',borderRadius:16,paddingHorizontal:12,paddingVertical:6}}><Text style={{color:'#5f4510',fontWeight:'700',fontSize:13}}>{i.eyebrow}</Text></View></View>
    <Text style={{...align,fontWeight:'700',fontSize:23,lineHeight:30,color:'#0a2236',marginTop:14}}>{i.heading}</Text><Text style={{...align,color:'#33475a',lineHeight:25,marginTop:8}}>{i.body}</Text><Links brand="idh" list={idh} website={i.website} open={open} border="#e3cfa4" color="#0a2236"/></View></Drop>
   <Drop title="Hoyga Afka" align={align}><View style={{backgroundColor:'#fffafa',borderWidth:1.5,borderColor:'#f3c9cf',borderRadius:28,padding:18,marginBottom:14}}><View style={row}><View style={{width:58,height:58,borderRadius:16,borderWidth:1,borderColor:'#f3c9cf',backgroundColor:'white',alignItems:'center',justifyContent:'center'}}><Image source={img.hoyga} resizeMode="contain" accessible={false} style={{width:46,height:46}}/></View><View style={{backgroundColor:'#fbdde1',borderRadius:16,paddingHorizontal:12,paddingVertical:6}}><Text style={{color:'#7a1f2b',fontWeight:'700',fontSize:13}}>{h.eyebrow}</Text></View></View>
    <Text style={{...align,fontWeight:'700',fontSize:20,lineHeight:27,color:'#5c1520',marginTop:14}}>{h.heading}</Text><Text style={{...align,color:'#5b3a40',lineHeight:25,marginTop:8}}>{h.body}</Text><Links brand="hoyga" list={hoyga} website={i.website} open={open} border="#f3c9cf" color="#5c1520"/></View></Drop></View>
  <Text style={{...align,color:soft,fontSize:14,marginTop:18}}>© {new Date().getFullYear()} SomaliMed{rights?'. '+rights:''}</Text>
  <Text accessibilityRole="link" onPress={()=>open('https://www.somalimed.dk/persondatapolitik?lang='+lang)} style={{...align,color:'white',fontSize:14,textDecorationLine:'underline',paddingVertical:14}}>{privacy}</Text>
  <Text style={{...align,color:soft,fontSize:13,lineHeight:20}}>{site.quality[lang]}</Text>
 </View>
}
