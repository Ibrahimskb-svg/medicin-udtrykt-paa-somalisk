import {confirmScan} from './scan-confirm';
import React,{useState} from 'react';
import {View,TextInput,ScrollView,Image,Linking,Alert,Platform,StatusBar,useWindowDimensions,Keyboard,BackHandler} from 'react-native';
import {useFonts} from 'expo-font';
import * as Store from 'expo-secure-store';
import Player from './Player';
import data from './med.json';
import site from './site.json';
import {lookup} from './search';
import Inhaler from './Inhaler';
import Chat from './Chat';
import ChatBubble from './ChatBubble';
import {print,h,ul} from './Print';
import {Text,TextMode,Button,Glyph,Picker,green,ink,mint,muted,blue,brown,row,box,bold} from './ui';
import Footer from './Footer';
import Video from './Video';
import Camera from './Camera';
import {toolsCopy,voiceCopy,local,useList,Reader,Icon,Reminders} from './parts';

import {web,langs,misc,cap,plain,Fold,Bullet,Header,Privacy,Severity,MyList,Pharmacies,Contact,About,AboutSite,Faq,Cards,Glossary,Fasting,pageBg,soft,softLine} from './screens';
const topics=[...new Set(data.map(m=>m.sub.da))];
const card={backgroundColor:'white',borderWidth:1,borderColor:'#e0e9e6',borderRadius:18,padding:16,marginBottom:10};
const Badge=({size=34})=><View style={{width:size,height:size,borderRadius:size/2,backgroundColor:'#dc2626',alignItems:'center',justifyContent:'center'}}><Glyph name="alert" size={size*.62} color="white"/></View>;
const hero=(from,to)=>({backgroundColor:to,experimental_backgroundImage:`linear-gradient(135deg, ${from}, ${to})`});
const tone={use:['pill','#bbf7d0','#16a34a','#065f46','#ecfdf5'],dose:['clock','#bae6fd','#0284c7','#0369a1','#f0f9ff'],side:['warn','#fde68a','#d97706','#92400e','#fffbeb'],interact:['repeat','#ddd6fe','#7c3aed','#5b21b6','#f5f3ff'],warn:['alert','#fecaca','#dc2626','#991b1b','#fff1f2'],ramadan:['moon','#e9d5ff','#9333ea','#6b21a8','#fdf4ff'],food:['food','#bbf7d0','#16a34a','#166534','#f0fdf4'],store:['store','#cbd5e1','#475569','#1e293b','#f1f5f9']};
const chip={amount:['pill','#dcfce7','#166534','#16a34a'],frequency:['clock','#dbeafe','#1e40af','#3b82f6'],morning:['sun','#fef3c7','#92400e','#f59e0b'],evening:['moon','#ede9fe','#5b21b6','#8b5cf6'],food:['food','#ffedd5','#9a3412','#f97316'],repeat:['repeat','#e0e7ff','#3730a3','#6366f1'],warn:['alert','#fee2e2','#991b1b','#ef4444'],injection:['syringe','#ccfbf1','#0f766e','#14b8a6'],trending:['trending','#fce7f3','#9d174d','#ec4899']};

// Samme tekst som på hjemmesidens forside. Åbner i telefonens browser.
const dialogText={"so": ["SomaliMed Dialog (tijaabo)", "Hadal ama qor, oo hel turjumaad: Soomaali, Deenish, Ingiriis iyo Carabi. Khaladaad ayaa dhici kara, ee ha u isticmaalin qiyaasta daawada."], "da": ["SomaliMed Dialog (test)", "Tal eller skriv, og få det oversat mellem somalisk, dansk, engelsk og arabisk. Der kan være fejl, så brug den ikke til dosis."], "en": ["SomaliMed Dialog (test)", "Speak or type and get it translated between Somali, Danish, English and Arabic. Mistakes happen, so don't use it for doses."], "ar": ["SomaliMed Dialog (نسخة تجريبية)", "تحدث أو اكتب واحصل على ترجمة بين الصومالية والدنماركية والإنجليزية والعربية. قد تحدث أخطاء، فلا تستخدمها لمعرفة الجرعة."]};
export default function App(){
 const [fonts,fontError]=useFonts({Figtree400:require('./assets/fonts/Figtree_400Regular.ttf'),Figtree600:require('./assets/fonts/Figtree_600SemiBold.ttf'),Figtree700:require('./assets/fonts/Figtree_700Bold.ttf')});
 const [lang,setLang]=useState('so'),[scale,setScale]=useState(1),[ready,setReady]=useState(false);
 const [screen,setScreen]=useState(''),[id,setId]=useState(null),[q,setQ]=useState(''),[topic,setTopic]=useState(''),[all,setAll]=useState(false),[menu,setMenu]=useState(''),[voice,setVoice]=useState(false),[video,setVideo]=useState('so');
 React.useEffect(()=>setVideo(lang),[lang]);
 const list=useList(local[lang]),[saved,write,status]=list;
 const {width,height}=useWindowDimensions(),wide=width>=740,notch=height>=780;
 const scroll=React.useRef(null),input=React.useRef(null),resultY=React.useRef(0),jump=React.useRef({});
 React.useEffect(()=>{Promise.all([Store.getItemAsync('somalimed.lang'),Store.getItemAsync('somalimed.scale')]).then(([l,s])=>{if(langs.some(([k])=>k===l))setLang(l);if(['1','1.15','1.3'].includes(s))setScale(Number(s))}).catch(()=>{}).finally(()=>setReady(true))},[]);
 const rtl=lang==='ar',align={textAlign:rtl?'right':'left',writingDirection:rtl?'rtl':'ltr'};
 const f=site.front[lang],ui=site.ui[lang],w=misc[lang],u=toolsCopy[lang],nav=site.nav[lang],short=site.navShort[lang],wall=site.wall[lang];
 const open=url=>Linking.openURL(url).catch(()=>Alert.alert(w.link));
 const place=React.useRef(0),kept=React.useRef(0),[scope,setScope]=useState(null),[chat,setChat]=useState(false);
 const top=()=>scroll.current?.scrollTo({y:0,animated:false});
 const go=(s,only)=>{Keyboard.dismiss();setVoice(false);setId(null);setScope(typeof only==='string'?only:null);setScreen(s);top()};
 const pick=s=>{Keyboard.dismiss();setVoice(false);jump.current={};if(!id)kept.current=place.current;setId(s);top()};
 // Tilbage til samme sted på siden, som man kom fra.
 const leave=()=>{if(id){setId(null);const y=kept.current;setTimeout(()=>scroll.current?.scrollTo({y,animated:false}),60)}else if(scope){setScreen('');pick(scope);setScope(null)}else go('')};
 const leaving=React.useRef(leave);leaving.current=(id||screen)?leave:null;
 React.useEffect(()=>{const s=BackHandler.addEventListener('hardwareBackPress',()=>{if(!leaving.current)return false;leaving.current();return true});return ()=>s.remove()},[]);
 const home=()=>{setQ('');setTopic('');setAll(false);go('')};
 const language=k=>{setLang(k);Store.setItemAsync('somalimed.lang',k).catch(()=>{})};
 const zoom=()=>{const n=scale===1?1.15:scale===1.15?1.3:1;setScale(n);Store.setItemAsync('somalimed.scale',String(n)).catch(()=>{})};
 const hits=lookup(data,q),results=hits.list.filter(m=>!topic||m.sub.da===topic),shown=all||q.trim()||topic?results:results.slice(0,8);
 const topicLabel=k=>k?cap(data.find(m=>m.sub.da===k).sub[lang]):ui.allCategories;
 const submit=()=>{Keyboard.dismiss();setVoice(false);if(q.trim()&&results.length===1)pick(results[0].slug);else scroll.current?.scrollTo({y:resultY.current,animated:true})};
 const med=data.find(d=>d.slug===id),t=med?.translations[lang],accent=med&&site.accent[id];
 if(!ready||(!fonts&&!fontError))return <View style={{flex:1,backgroundColor:'white'}}/>;

 const titles={mylist:site.listTitle[lang],pharmacy:nav.findPharmacy,faq:site.faqTitle[lang],contact:nav.contact,privacy:w.privacy,story:site.wall[lang].formTitle,me:nav.aboutMe,site:nav.aboutSite,urgent:site.severity[lang].title,fast:site.prayer[lang].title,remind:local[lang][6],glossary:site.glossaryLink[lang].label,cards:site.cardsLink[lang].label};
 const tabs=[['mylist','pill',short.mylist],['pharmacy','pin',short.findPharmacy],['faq','faq',short.faq],['contact','mail',short.contact],['me','user',short.me]];
 const tool=(key,colors,light,icon,title,desc)=><Button key={key} onPress={()=>go(key)} style={{...hero(...colors),...row,alignItems:'flex-start',gap:15,borderRadius:28,padding:18,...(wide?{flex:1}:{})}}>
  <View style={{width:50,height:50,borderRadius:25,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}>{icon}</View>
  <View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:21,lineHeight:27,color:light?ink:'white'}}>{title}</Text><Text style={{...align,fontSize:16,lineHeight:24,marginTop:3,color:light?'#24483f':'#eef7f4'}}>{desc}</Text></View></Button>;

 const homeView=<>
  <View style={{flexDirection:wide?'row':'column',gap:10}}>
   <View style={{...hero('#ffdccb','#ffc7ae'),borderRadius:28,padding:20,justifyContent:'center',...(wide?{flex:1.7}:{})}}>
    <Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:wide?40:30,lineHeight:wide?47:35,letterSpacing:-.8,color:ink}}>{f.h1} <Text style={{fontWeight:'700',color:brown}}>{f.em}</Text></Text>
    <Text style={{...align,fontSize:16,lineHeight:24,color:'#24483f',marginTop:8}}>{f.lead}</Text>
    <View style={{backgroundColor:'white',borderRadius:18,padding:7,marginTop:16}}>
     <View style={row}><TextInput ref={input} value={q} onChangeText={v=>{setVoice(false);setTopic('');setQ(v)}} returnKeyType="search" onSubmitEditing={submit} placeholder={f.placeholder} accessibilityLabel={f.placeholder} placeholderTextColor={muted} autoCorrect={false} style={{flex:1,minHeight:48,paddingHorizontal:10,fontSize:17,fontFamily:rtl?undefined:'Figtree400',color:ink,...align}}/>
     {!!q&&<Button accessibilityLabel={w.clear} onPress={()=>setQ('')} style={{padding:12}}><Glyph name="close"/></Button>}</View>
     <View style={{...row,gap:7}}><Button accessibilityLabel={voiceCopy[lang][0]} onPress={()=>{input.current?.focus();setVoice(true)}} style={{width:48,height:48,borderRadius:14,backgroundColor:'#f1f7f4',alignItems:'center',justifyContent:'center'}}><Glyph name="mic" color={green}/></Button>
     <Camera lang={lang} ui={ui} onFound={slug=>confirmScan(data,slug,lang,Alert.alert,pick)}/>
     <Button onPress={submit} style={{...row,flex:1,justifyContent:'center',backgroundColor:ink,borderRadius:14,minHeight:48}}><Glyph name="search" size={18} color="white"/><Text style={{color:'white',fontWeight:'700',fontSize:17}}>{f.find}</Text></Button></View>
    </View>
    {voice&&<Text accessibilityLiveRegion="polite" style={{...align,color:ink,marginTop:12,lineHeight:21}}>{voiceCopy[lang][1]}</Text>}
    <View style={{...row,gap:7,flexWrap:'wrap',marginTop:12}}>{topics.slice(0,3).map(k=><Button key={k} onPress={()=>{Keyboard.dismiss();setQ('');setTopic(k);setTimeout(()=>scroll.current?.scrollTo({y:resultY.current,animated:true}),80)}} style={{borderWidth:1,borderColor:'#a45a45',borderRadius:22,minHeight:40,paddingHorizontal:12,justifyContent:'center',backgroundColor:'#ffffff80'}}><Text style={{fontSize:14,fontWeight:'600',color:ink}}>{topicLabel(k)}</Text></Button>)}</View>
   </View>
   {!q.trim()&&<Button accessibilityLabel={f.name+'. '+f.about} onPress={()=>go('me')} style={{borderRadius:28,overflow:'hidden',backgroundColor:mint,...(wide?{flex:1}:{})}}>
    <Image source={require('./assets/skranke.jpg')} resizeMode="cover" accessible={false} style={{width:'100%',height:wide?300:(width-32)/1.35}}/>
    <View style={{...row,padding:17}}><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:19,color:ink}}>{f.name}</Text><Text style={{...align,color:'#315048',marginTop:3,lineHeight:21}}>{f.role}</Text><Text style={{...align,fontWeight:'700',color:green,marginTop:5}}>{f.about}</Text></View>
    <View style={{width:42,height:42,borderRadius:21,backgroundColor:green,alignItems:'center',justifyContent:'center'}}><Glyph name="arrow" color="white" flip={rtl}/></View></View></Button>}
  </View>
  {!q.trim()&&<View style={{flexDirection:wide?'row':'column',gap:10,marginTop:10}}>
   {tool('urgent',[ink,ink],false,<Badge size={40}/>,site.severityCard[lang].label,f.severity)}
   {tool('mylist',['#d0ebdf','#ecf8f3'],true,<Icon name="download" size={36}/>,site.listTitle[lang]+(saved.length?' ('+saved.length+')':''),f.mylist)}
   {tool('fast',[blue,'#146b7c'],false,<Icon name="nighttime" size={36}/>,site.fast[lang].label,f.ramadan)}</View>}
  <View onLayout={e=>{resultY.current=e.nativeEvent.layout.y}} style={{...row,alignItems:'flex-end',marginTop:26,marginBottom:14}}><Text accessibilityRole="header" style={{...align,flex:1,fontWeight:'700',fontSize:28,letterSpacing:-.6,color:'#17252b'}}>{f.list}</Text><Text accessibilityLiveRegion="polite" style={{color:muted,fontSize:14,marginBottom:4}}>{results.length} {ui.medicinesStat}</Text></View>
  {!q.trim()&&<View style={{backgroundColor:ink,borderRadius:28,padding:20,marginBottom:16}}><Text style={{...align,color:'white',fontWeight:'700',fontSize:21,marginBottom:14}}>{w.what}</Text>
   <Button onPress={()=>setMenu('topic')} style={{...row,backgroundColor:'#ffdc73',borderRadius:14,minHeight:50,paddingHorizontal:15}}><Text style={{...align,flex:1,fontSize:16,fontWeight:'600',color:ink}}>{topicLabel(topic)}</Text><Glyph name="down" size={18}/></Button></View>}
  {!!q.trim()&&results.length===1&&!!results[0].audio[lang]&&<View style={{gap:8,marginBottom:15}}><Text style={{...bold,...align}}>{voiceCopy[lang][2]} {results[0].names[lang]}</Text><Player key={lang+results[0].slug} lang={lang} open={open} url={web+encodeURI(results[0].audio[lang])}/></View>}
  {hits.approximate&&!!results.length&&<Text style={{...align,color:muted,lineHeight:22,marginBottom:12}}>{ui.didYouMean}</Text>}
  {!results.length&&<Text style={{...bold,...align}}>{w.none}</Text>}
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:wide?'flex-start':'space-between',gap:10}}>{shown.map(m=><Button key={m.slug} onPress={()=>pick(m.slug)} style={{width:wide?'23.9%':scale>1.2?'100%':(Math.min(width,1140)-42)/2,backgroundColor:'white',borderWidth:1,borderColor:'#e0e6ea',borderStartWidth:4,borderStartColor:site.accent[m.slug],borderRadius:20,padding:14,minHeight:130}}>
   <Icon slug={m.slug} size={42}/><Text style={{...align,fontSize:13,lineHeight:18,color:muted,marginTop:10}}>{cap(m.sub[lang])}</Text><Text style={{...align,fontWeight:'700',fontSize:16,lineHeight:21,color:'#17252b',marginTop:2}}>{m.names[lang]}</Text></Button>)}</View>
  {shown.length<results.length&&<Button onPress={()=>setAll(true)} style={{alignSelf:'center',backgroundColor:ink,borderRadius:14,minHeight:52,paddingHorizontal:26,justifyContent:'center',marginTop:24}}><Text style={{color:'white',fontWeight:'700',fontSize:16}}>{f.showAll.replace('{n}',results.length)}</Text></Button>}
  {!q.trim()&&!topic&&<>
   <View style={{backgroundColor:ink,borderRadius:28,padding:22,marginTop:34}}><Text accessibilityRole="header" style={{...align,color:'white',fontWeight:'700',fontSize:27,lineHeight:33,marginBottom:14}}>{f.tools}</Text>
    {[['pharmacy',nav.findPharmacy,f.pharmacy],['dialog',...dialogText[lang]],['glossary',site.glossaryLink[lang].label,site.glossaryLink[lang].desc],['cards',site.cardsLink[lang].label,site.cardsLink[lang].desc]].map(([k,a,b])=><Button key={k} onPress={()=>k==='dialog'?open('https://dialog.somalimed.dk/'):go(k)} style={{...row,borderTopWidth:1,borderColor:'#386459',paddingVertical:18}}><View style={{flex:1}}><Text style={{...align,color:'white',fontWeight:'700',fontSize:19}}>{a}</Text><Text style={{...align,color:'#dcebe5',lineHeight:23,marginTop:5}}>{b}</Text></View><Glyph name="arrow" color="white" flip={rtl}/></Button>)}</View>
   <View style={{backgroundColor:'#ffe9df',borderRadius:28,padding:20,paddingBottom:30,marginTop:12}}><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:28,lineHeight:34,letterSpacing:-.6,color:'#17252b',marginTop:12}}>{f.faq}</Text>
    <Button onPress={()=>go('faq')} style={{alignSelf:'flex-start',backgroundColor:ink,borderRadius:14,minHeight:52,justifyContent:'center',paddingHorizontal:26,marginVertical:20}}><Text style={{fontWeight:'600',color:'white',fontSize:17}}>{f.allFaq}</Text></Button>
    {site.faq[lang].items.slice(0,5).map(v=><Fold flat key={v.q} title={v.q} align={align}>{v.bullets.map(b=><Bullet key={b} align={align}>{b}</Bullet>)}</Fold>)}</View>
   <View style={{...card,borderRadius:24,padding:20,marginTop:32,marginBottom:0,gap:6}}><Text style={{...align,fontSize:13,fontWeight:'600',color:muted}}>{ui.videoEyebrow}</Text><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:20,lineHeight:26,color:'#17252b'}}>{ui.videoTitle}</Text><Text style={{...align,color:muted,lineHeight:21}}>{ui.videoSubtitle}</Text>
    <View style={{flexDirection:'row',flexWrap:'wrap',backgroundColor:'#f2f6f4',borderRadius:16,padding:4,marginVertical:10}}>{langs.map(([k,v])=><Button key={k} accessibilityState={{selected:video===k}} onPress={()=>setVideo(k)} style={{width:'50%',minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:13,backgroundColor:video===k?ink:'transparent'}}><Text style={{fontWeight:'600',color:video===k?'white':muted}}>{v}</Text></Button>)}</View>
    <Video key={video} lang={lang} label={ui.videoTitle} url={web+'guide-'+video+'.mp4'}/></View>
   <View style={{backgroundColor:'#fff6f1',borderWidth:1,borderColor:'#ffcfb9',borderRadius:24,padding:20,marginTop:32}}><View style={{...row,gap:7,alignSelf:'flex-start',backgroundColor:ink,borderRadius:20,paddingHorizontal:13,paddingVertical:7}}><Glyph name="quote" size={13} color="white"/><Text style={{color:'white',fontWeight:'700',fontSize:13}}>{wall.eyebrow}</Text></View>
    <Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:20,lineHeight:26,color:'#17252b',marginTop:12}}>{wall.title}</Text><Text style={{...align,color:muted,lineHeight:23,marginTop:6}}>{wall.subtitle}</Text>
    <Button onPress={()=>go('story')} style={{alignSelf:'flex-start',backgroundColor:ink,borderRadius:22,minHeight:44,justifyContent:'center',paddingHorizontal:20,marginVertical:16}}><Text style={{color:'white',fontWeight:'700'}}>{wall.writeBtn}</Text></Button>
    <View style={{borderWidth:2,borderStyle:'dashed',borderColor:'#ffc2a6',backgroundColor:'#ffe9df',borderRadius:20,padding:24,alignItems:'center',gap:8}}><View style={{width:44,height:44,borderRadius:22,backgroundColor:ink,alignItems:'center',justifyContent:'center'}}><Glyph name="quote" size={18} color="white"/></View><Text style={{textAlign:'center',fontWeight:'700',fontSize:16,lineHeight:22,color:'#17252b'}}>{wall.emptyTitle}</Text><Text style={{textAlign:'center',color:muted,lineHeight:21}}>{wall.emptyBody}</Text></View></View></>}
 </>;

 const back=<Button onPress={leave} style={{...row,gap:6,alignSelf:'flex-start',minHeight:46}}><Glyph name="back" flip={rtl} color={id?'white':ink}/><Text style={{fontWeight:'700',color:id?'white':ink}}>{w.back}</Text></Button>;
 const icons={mylist:'list',pharmacy:'pin',faq:'faq',contact:'mail',privacy:'shield',story:'quote',me:'user',site:'pulse',urgent:'alert',fast:'moon',remind:'bell',glossary:'book',cards:'chat'},edge=Math.max(16,(width-1140)/2+16),props={lang,align,rtl,open,pick,startChat:()=>setChat(true),go};
 const screenView=screen&&!id&&<View><Header title={titles[screen]} icon={icons[screen]} color={screen==='fast'?'#166534':undefined} close={leave} label={nav.close} align={align} edge={edge}/>
  {screen==='urgent'&&<Severity {...props} only={scope}/>}
  {screen==='remind'&&<><Reminders c={local[lang]} align={align}/><Button onPress={()=>go('fast')} style={{...card,...row,gap:14}}><Icon name="nighttime" size={34}/><Text style={{...align,flex:1,fontWeight:'700',fontSize:16,color:ink}}>{site.fast[lang].label}</Text><Glyph name="next" size={18} color={green} flip={rtl}/></Button></>}
  {screen==='mylist'&&<MyList {...props} list={list}/>}
  {screen==='pharmacy'&&<Pharmacies {...props}/>}
  {screen==='story'&&<Contact key="story" {...props} story/>}
  {screen==='contact'&&<Contact key="contact" {...props}/>}
  {screen==='privacy'&&<Privacy {...props}/>}
  {screen==='me'&&<About {...props}/>}
  {screen==='site'&&<AboutSite {...props}/>}
  {screen==='faq'&&<Faq {...props}/>}
  {screen==='glossary'&&<Glossary {...props}/>}
  {screen==='cards'&&<Cards key={lang+scope} {...props} only={scope}/>}
  {screen==='fast'&&<><Fasting {...props}/><Text style={{...bold,...align,marginVertical:12}}>{u[8]}</Text>{data.map(m=><Button key={m.slug} onPress={()=>pick(m.slug)} style={{...row,backgroundColor:'white',borderWidth:1.5,borderColor:'#e2e8f0',borderRadius:16,padding:12,marginBottom:8}}><Icon slug={m.slug} size={34}/><Text style={{...align,flex:1,fontWeight:'700',fontSize:16,color:ink}}>{m.names[lang]}</Text><Glyph name="next" size={18} color={green} flip={rtl}/></Button>)}</>}
 </View>;

 const parts=med?[...site.sections[id]]:[];
 if(screen==='fast')parts.sort((a,b)=>Number(b[0]==='ramadan')-Number(a[0]==='ramadan'));
 const jumps=med?[...(t.ibrahimText?[['ibrahim',t.ibrahimTitle]]:[]),...parts.map(([,k,title])=>[k,t[title]]),['sources',t.sourcesTitle]]:[];
 const medView=med&&<View>
  <View style={{backgroundColor:ink,marginHorizontal:-16,paddingHorizontal:18,paddingTop:10,paddingBottom:26}}>{back}
   <View style={{...row,gap:15,marginTop:8}}><View style={{width:66,height:66,borderRadius:33,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}><Icon slug={id} size={44}/></View><View style={{flex:1}}><Text accessibilityRole="header" style={{...align,color:'white',fontWeight:'700',fontSize:28,lineHeight:34,letterSpacing:-.5}}>{t.drugName}</Text><Text style={{...align,color:'#dcebe5',fontSize:16,marginTop:4}}>{t.drugForm}</Text></View></View></View>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginVertical:18}}>{jumps.map(([k,label])=><Button key={k} onPress={()=>scroll.current?.scrollTo({y:Math.max(0,(jump.current.base||0)+(jump.current[k]||0)-8),animated:true})} style={{backgroundColor:'white',borderWidth:1,borderColor:'#dbe5e1',borderRadius:16,minHeight:44,justifyContent:'center',paddingHorizontal:13}}><Text style={{fontWeight:'600',color:ink}}>{plain(label)}</Text></Button>)}</View>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:16}}>{[['share',site.share[lang].whatsapp,()=>open('https://wa.me/?text='+encodeURIComponent(t.drugName+' | Somalimed\n'+web+id+'?lang='+lang)),true],[saved.includes(id)?'check':'list',status==='error'?local[lang][1]:saved.includes(id)?site.share[lang].onList:site.share[lang].addToList,()=>status==='ready'&&write(saved.includes(id)?saved.filter(x=>x!==id):[...saved,id])],['bell',site.share[lang].remind,()=>go('remind',id)],['chat',site.share[lang].counterCards,()=>go('cards',id)],['print',site.share[lang].pdf,()=>print(lang,t.drugName,h('p',t.drugForm)+h('p',t.introBox)+(t.ibrahimText?h('h2',t.ibrahimTitle)+h('p',t.ibrahimText):'')+site.sections[id].map(([,k,title])=>h('h2',t[title])+ul(t[k])).join(''),t.footerNote)]].map(([g,label,act,wa])=><Button key={g+label} onPress={act} style={{...row,gap:7,minHeight:44,borderRadius:12,paddingHorizontal:14,backgroundColor:wa?'#15803d':g==='check'?mint:'white',borderWidth:1,borderColor:wa?'#15803d':'#dbe3e8'}}><Glyph name={g} size={16} color={wa?'white':ink}/><Text style={{fontWeight:'600',color:wa?'white':'#17252b'}}>{label}</Text></Button>)}</View>
  {['da','en'].includes(lang)&&<Reader key={id+lang} name={med.names[lang]} t={t} lang={lang}/>}
  {!!med.audio[lang]&&<View style={{marginBottom:6}}><Player key={id+lang} lang={lang} open={open} url={web+encodeURI(med.audio[lang])}/></View>}
  <View onLayout={e=>{jump.current.base=e.nativeEvent.layout.y}}>
   <View style={{borderRadius:18,borderWidth:1.5,borderColor:softLine,backgroundColor:soft,padding:20,marginBottom:14}}><Text style={{...align,fontWeight:'700',fontSize:13,letterSpacing:.6,color:muted,marginBottom:8}}>{site.overview[lang]}</Text><Text style={{...align,fontSize:16,lineHeight:27,color:'#17252b'}}>{plain(t.introBox)}</Text></View>
   {!!t.ibrahimText&&<View onLayout={e=>{jump.current.ibrahim=e.nativeEvent.layout.y}} style={{borderRadius:18,borderWidth:1.5,borderColor:'#E8C96A',backgroundColor:'#FFFBF0',padding:20,marginBottom:14}}><Text style={{...align,fontWeight:'700',fontSize:13,letterSpacing:.6,color:'#92671B',marginBottom:8}}>{t.ibrahimTitle}</Text><Text style={{...align,fontSize:16,lineHeight:27,color:'#5C3D0A'}}>{plain(t.ibrahimText)}</Text></View>}
   {['ventoline','symbicort'].includes(id)&&<Inhaler key={id} slug={id} lang={lang} align={align} rtl={rtl}/>}
   {parts.map(([kind,k,title])=>{const [g,bg,ring,color,page]=tone[kind];return <View key={k} onLayout={e=>{jump.current[k]=e.nativeEvent.layout.y}} style={{borderRadius:18,backgroundColor:page,padding:20,marginBottom:14,gap:12}}><View style={{...row,gap:15,marginBottom:4}}><View style={{width:52,height:52,borderRadius:26,backgroundColor:bg,borderWidth:2,borderColor:ring,alignItems:'center',justifyContent:'center'}}><Glyph name={g} size={25} color={color}/></View><Text accessibilityRole="header" style={{...align,flex:1,fontWeight:'700',fontSize:19,lineHeight:25,color:'#17252b'}}>{plain(t[title])}</Text></View>
    {kind==='dose'&&!!site.chips[id]?.[lang]&&<View style={{alignItems:'flex-start',gap:8}}>{site.chips[id][lang].map(v=>{const [g2,b2,c2,r2]=chip[v.type];return <View key={v.text} style={{...row,gap:9,backgroundColor:b2,borderWidth:2,borderColor:r2,borderRadius:24,paddingVertical:5,paddingStart:6,paddingEnd:15}}><View style={{width:28,height:28,borderRadius:14,backgroundColor:r2,alignItems:'center',justifyContent:'center'}}><Glyph name={g2} size={16} color="white"/></View><Text style={{...align,fontWeight:'700',color:c2,flexShrink:1}}>{v.text}</Text></View>})}</View>}
    {(t[k]||[]).map((v,i)=><Bullet key={i} align={align} color={ring}>{v}</Bullet>)}</View>})}
   <Button onPress={()=>go('urgent',id)} style={{...row,gap:15,backgroundColor:'#fef2f2',borderWidth:1.5,borderColor:'#fecaca',borderRadius:18,padding:18,marginBottom:14}}><View style={{width:48,height:48,borderRadius:24,backgroundColor:'#dc2626',alignItems:'center',justifyContent:'center'}}><Glyph name="alert" size={26} color="white"/></View><Text style={{...align,flex:1,fontWeight:'700',fontSize:18,color:'#991b1b'}}>{site.severityCard[lang].label}</Text><Glyph name="next" color="#991b1b" flip={rtl}/></Button>
   <View onLayout={e=>{jump.current.sources=e.nativeEvent.layout.y}} style={{borderRadius:18,backgroundColor:'white',borderWidth:1.5,borderColor:'#e2e8f0',padding:20,marginBottom:14}}><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:19,color:'#17252b',marginBottom:6}}>{plain(t.sourcesTitle)}</Text>{!!t.sourcesText&&<Text style={{...align,lineHeight:24,color:muted}}>{plain(t.sourcesText)}</Text>}{t.sourcesList.map((v,i)=>typeof v==='string'?<Bullet key={i} align={align}>{v}</Bullet>:<Text key={i} accessibilityRole="link" onPress={()=>open(v.href)} style={{...align,color:green,fontWeight:'600',textDecorationLine:'underline',paddingVertical:10}}>{v.text}</Text>)}</View></View>
  <Text style={{...align,color:muted,fontSize:13,lineHeight:20,marginTop:8}}>{t.footerNote}</Text></View>;

 return <TextMode.Provider value={{arabic:rtl,scale}}><View style={{flex:1,backgroundColor:'white',direction:rtl?'rtl':'ltr',paddingTop:Platform.OS==='ios'?(width>height?8:notch?56:24):Platform.OS==='android'?(StatusBar.currentHeight||24):0}}>
  <StatusBar barStyle="dark-content"/>
  <TextMode.Provider value={{arabic:rtl,scale:1}}>
  <View style={{borderBottomWidth:1,borderColor:'#e7eeeb'}}><View style={{...row,gap:8,width:'100%',maxWidth:1140,alignSelf:'center',paddingHorizontal:14,paddingVertical:7}}>
   <Button onPress={home} accessibilityLabel="SomaliMed" style={{...row,flex:1,gap:9,minHeight:44,direction:'ltr',justifyContent:rtl?'flex-end':'flex-start'}}><Image source={require('./assets/icon.png')} accessible={false} style={{width:34,height:34,borderRadius:10}}/><Text numberOfLines={1} adjustsFontSizeToFit style={{flexShrink:1,fontWeight:'700',fontSize:21,letterSpacing:-.5,color:'#17252b'}}>Somali<Text style={{fontWeight:'700',color:green}}>Med</Text></Text></Button>
   <Button accessibilityLabel={w.zoom} accessibilityValue={{text:Math.round(scale*100)+'%'}} onPress={zoom} style={{width:44,height:44,borderRadius:22,borderWidth:1,borderColor:'#bcd6cd',alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'700',color:green,fontSize:16}}>Aa</Text></Button>
   <Button accessibilityLabel={w.language} accessibilityValue={{text:langs.find(([k])=>k===lang)[1]}} onPress={()=>setMenu('lang')} style={{...row,gap:6,height:44,borderRadius:22,borderWidth:1,borderColor:'#bcd6cd',paddingHorizontal:12}}><Glyph name="globe" size={17} color={green}/><Text style={{fontWeight:'700',fontSize:14,color:green}}>{langs.find(([k])=>k===lang)[1]}</Text><Glyph name="down" size={14} color={green}/></Button>
  </View></View></TextMode.Provider>
  <ScrollView ref={scroll} scrollEventThrottle={64} onScroll={e=>{place.current=e.nativeEvent.contentOffset.y}} style={{flex:1,backgroundColor:screen||med?pageBg:'white'}} keyboardDismissMode="on-drag" automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{width:'100%',maxWidth:1140,alignSelf:'center',paddingHorizontal:16,paddingTop:med?0:10,flexGrow:1}}><View style={{flexGrow:1,paddingBottom:32}}>{medView||screenView||homeView}</View>
   <Footer lang={lang} rtl={rtl} align={align} open={open} go={go} home={home} pickLanguage={()=>setMenu('lang')} language={langs.find(([k])=>k===lang)[1]} up={()=>scroll.current?.scrollTo({y:0,animated:true})} privacy={w.privacy} search={()=>{home();setTimeout(()=>input.current?.focus(),350)}} topics={topics.map(k=>[k,topicLabel(k)])} onTopic={k=>{setQ('');setTopic(k);go('');setTimeout(()=>scroll.current?.scrollTo({y:resultY.current,animated:true}),350)}}/></ScrollView>
  <TextMode.Provider value={{arabic:rtl,scale:1}}><View accessibilityRole="tablist" style={{flexDirection:'row',borderTopWidth:1,borderColor:'#e3ebe8',backgroundColor:'white',paddingTop:7,paddingBottom:Platform.OS==='ios'&&notch?24:9}}>{tabs.map(([k,g,label])=>{const on=screen===k;return <Button key={k} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{selected:on}} onPress={()=>go(k)} style={{flex:1,alignItems:'center',justifyContent:'center',minHeight:48,gap:3}}><Glyph name={g} size={22} color={on?green:'#3f5670'}/><Text numberOfLines={2} style={{textAlign:'center',fontSize:12,fontWeight:on?'700':'600',color:on?green:'#3f5670'}}>{label}</Text></Button>})}</View></TextMode.Provider>
  {!screen&&!id&&<ChatBubble lang={lang} rtl={rtl} align={align} paused={chat} bottom={Platform.OS==='ios'&&notch?92:78} openLabel={site.contact[lang].chatTitle} closeLabel={nav.close} open={()=>setChat(true)}/>}
  <Chat visible={chat} close={()=>setChat(false)} lang={lang} align={align} rtl={rtl} title={site.contact[lang].chatTitle} closeLabel={nav.close} privacy={w.privacy} onPrivacy={()=>{setChat(false);go('privacy')}} open={open}/>
  <Picker open={menu==='lang'} close={()=>setMenu('')} items={langs} value={lang} onPick={language}/>
  <Picker open={menu==='topic'} close={()=>setMenu('')} items={[['',ui.allCategories],...topics.map(k=>[k,topicLabel(k)])]} value={topic} onPick={setTopic} rtl={rtl}/>
 </View></TextMode.Provider>
}
