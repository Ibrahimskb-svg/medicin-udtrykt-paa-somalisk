import React,{useState} from 'react';
import {View,Text,TextInput,ScrollView,Pressable,Image,Linking,Alert,Platform,StatusBar} from 'react-native';
import data from './med.json';
import search from './search';
const langs={so:'Af-Soomaali',da:'Dansk',en:'English',ar:'العربية'};
const copy={
 da:['Find din medicin','Søg på navn eller emne','Lægemidler','Ingen resultater. Tjek navnet på pakken.','Tilbage','Lyt i browseren','Kun til test\nAfventer faglig gennemgang','Kunne ikke åbne linket'],
 so:['Raadi daawadaada','Qor magaca ama mawduuca','Daawooyinka','Waxba lama helin. Hubi magaca daawada.','Dib u noqo','Ka dhegayso biraawsarka','Kani waa nooc tijaabo ah\nWeli lama hubin macluumaadka caafimaadka','Lama furi karo xiriirka'],
 en:['Find your medicine','Search by name or topic','Medicines','No results. Check the name on the pack.','Back','Listen in browser','Test only\nClinical review pending','Unable to open link'],
 ar:['ابحث عن دوائك','ابحث بالاسم أو الموضوع','الأدوية','لا توجد نتائج. تحقق من الاسم على العبوة.','رجوع','استمع في المتصفح','نسخة تجريبية بانتظار المراجعة الطبية','تعذر فتح الرابط']};
const filters=[
 {key:'',so:'Dhammaan',da:'Alle',en:'All',ar:'الكل'},
 {key:'blodtryk',so:'Dhiig-karka',da:'Blodtryk',en:'Blood pressure',ar:'ضغط الدم'},
 {key:'diabetes',so:'Sonkorow',da:'Diabetes',en:'Diabetes',ar:'السكري'},
 {key:'smerte',so:'Xanuun',da:'Smerter',en:'Pain',ar:'الألم'},
 {key:'astma',so:'Neefta',da:'Astma',en:'Asthma',ar:'الربو'},
 {key:'kolesterol',so:'Kolestarool',da:'Kolesterol',en:'Cholesterol',ar:'الكوليسترول'}
];
const founder={
 da:'Farmakonom og stifter af SomaliMed',
 so:'Farmakonom iyo aasaasaha SomaliMed',
 en:'Pharmacy technician and founder of SomaliMed',
 ar:'فني صيدلة ومؤسس SomaliMed'
};
const green='#09594c', ink='#103d35',muted='#526965';
const row={flexDirection:'row',alignItems:'center',gap:10};
const box={backgroundColor:'white',borderRadius:18,padding:16,marginBottom:10};
const bold={color:ink,fontSize:18,fontWeight:'700'};
const press=({pressed})=>({...box,opacity:pressed ? 0.66 : 1});
export default function App(){
 const [lang,setLang]=useState('so'),[q,setQ]=useState(''),[id,pick]=useState(null);
 const [topic,setTopic]=useState('');
 const rtl=lang==='ar',align={textAlign:rtl?'right':'left'},c=copy[lang],list=search(data,q).filter(m=>m.sub.da.includes(topic));
 const med=data.find(d=>d.slug===id),t=med?.translations[lang];
 const open=url=>Linking.openURL(url).catch(()=>Alert.alert(c[7]));
 const button={backgroundColor:green,borderRadius:14,padding:14};
 return <View style={{flex:1,backgroundColor:'#f2f7f5',paddingTop:Platform.OS==='ios'?62:(StatusBar.currentHeight||24)+8}}>
 <StatusBar barStyle="dark-content"/>
 <View style={{width:'100%',maxWidth:720,alignSelf:'center',paddingHorizontal:16,flex:1}}>
 <View style={[row,{marginBottom:12}]}><Image source={require('./assets/icon.png')} style={{width:36,height:36,borderRadius:11}}/><Text style={{...bold,fontSize:24}}>Somali<Text style={{color:'#117861'}}>Med</Text></Text></View>
 <View style={{...row,gap:3,flexWrap:'wrap',marginBottom:12}}>{Object.entries(langs).map(([k,v])=><Pressable accessibilityRole="button" accessibilityState={{selected:k===lang}} key={k} onPress={()=>setLang(k)} style={{paddingHorizontal:7,minHeight:44,justifyContent:'center',alignItems:'center',flexGrow:1,backgroundColor:k===lang?green:'white',borderRadius:13}}><Text style={{fontWeight:'600',color:k===lang?'white':green}}>{v}</Text></Pressable>)}</View>
 <ScrollView key={id||'home'} keyboardShouldPersistTaps="handled" contentContainerStyle={{direction:rtl?'rtl':'ltr',paddingBottom:50}}>
 {med&&<Pressable onPress={()=>pick(null)} accessibilityRole="button" style={{minHeight:44}}><Text style={[bold,align]}>{rtl?'→ ':'← '}{c[4]}</Text></Pressable>}
 <View style={{...box,backgroundColor:'#ffd3be',padding:16,borderRadius:22}}>
 <Text style={{...bold,...align,fontSize:27,letterSpacing:rtl?0:-.7}}>{t?med.names[lang]:c[0]}{t?<Text style={{fontSize:16}}>{"\n"}{t.drugForm}</Text>:null}</Text>
 {!t&&<View style={{...row,backgroundColor:'white',borderRadius:15,paddingHorizontal:12,marginTop:10}}>
 <TextInput value={q} onChangeText={v=>{setTopic('');setQ(v)}} placeholder={c[1]} accessibilityLabel={c[1]} placeholderTextColor={muted} autoCorrect={false} style={{flex:1,minHeight:52,fontSize:16,color:ink,...align}}/>
 {!!q&&<Pressable onPress={()=>setQ('')} style={{padding:10}}><Text style={bold}>×</Text></Pressable>}</View>}
 <Text style={{...align,color:'#654435',fontSize:13,marginTop:12}}>{c[6]}</Text>
 </View>
 {!med && !topic && !q.trim() && <View style={{...row,backgroundColor:ink,borderRadius:20,padding:10,gap:14}}>
   <Image source={require('./assets/skranke.png')} resizeMode="contain" accessible={false}
     style={{width:'43%',maxWidth:210,aspectRatio:4/3,borderRadius:13}}/>
   <View style={{flex:1,paddingEnd:5}}>
     <Text style={{...bold,...align,color:'white'}}>{lang==='so'?'Ibraahim Dahir Xanaf':'Ibrahim Dahir Hanaf'}</Text>
     <Text style={{...align,color:'#d4eee5',marginTop:5,fontSize:14,lineHeight:20}}>{founder[lang]}</Text>
   </View>
 </View>}
 {!t?<><Text style={{...bold,...align,marginVertical:14}}>{c[2]} ({list.length})</Text>
 {!q.trim()&&<ScrollView horizontal key={rtl?'rtl':'ltr'} keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7,paddingBottom:12}}>
 {filters.map(f=><Pressable key={f.key} accessibilityRole="button" accessibilityState={{selected:topic===f.key}} onPress={()=>setTopic(f.key)}
 style={{borderRadius:22,paddingHorizontal:15,minHeight:44,justifyContent:'center',borderWidth:1,borderColor:topic===f.key?green:'#c3ddd4',backgroundColor:topic===f.key?green:'white'}}>
 <Text style={{fontWeight:'600',color:topic===f.key?'white':green}}>{f[lang]}</Text></Pressable>)}
 </ScrollView>}
 {!list.length&&<Text style={[bold,align]}>{c[3]}</Text>}
 {list.map(m=><Pressable key={m.slug} accessibilityRole="button" onPress={()=>pick(m.slug)} style={press}><View style={row}>
 <View style={{width:5,height:42,borderRadius:5,backgroundColor:'#88cab3'}}/>
 <View style={{flex:1}}><Text style={{color:muted,...align}}>{m.sub[lang]}</Text><Text style={{...bold,...align,marginTop:4}}>{m.names[lang]}</Text></View><Text style={bold}>{rtl?'‹':'›'}</Text></View></Pressable>)}</>:<>
 {!!med.audio[lang]&&<Pressable style={button} onPress={()=>open('https://www.somalimed.dk/'+encodeURI(med.audio[lang]))}><Text style={{...bold,color:'white',textAlign:'center'}}>▶ {c[5]}</Text></Pressable>}
 <Text style={{...align,fontSize:17,lineHeight:26,color:ink,marginVertical:15}}>{t.introBox}</Text>
 {['ibrahim','use','dose','warn','side','interact','ramadan','food','store','sources'].map(k=><View key={k} style={box}><Text style={[bold,align]}>{t[k+'Title']}</Text>
 {!!t[k+'Text']&&<Text style={{...align,color:ink,lineHeight:24,fontSize:16,marginTop:8}}>{t[k+'Text']}</Text>}
 {t[k+'List']?.map((v,i)=>typeof v==='string'?<Text key={i} style={{...align,color:ink,fontSize:16,lineHeight:24,marginTop:10}}>{v}</Text>:<Text key={i} accessibilityRole="link" onPress={()=>open(v.href)} style={{...align,color:green,textDecorationLine:'underline',paddingVertical:12}}>{v.text}</Text>)}</View>)}
 <Text style={{...align,color:muted}}>{t.footerNote}</Text></>}
 </ScrollView></View></View>
}
