import React,{useState} from 'react';
import {View,TextInput,ScrollView,Image,Linking,Alert,Platform,StatusBar,useWindowDimensions,Keyboard,Share} from 'react-native';
import {useFonts} from 'expo-font';
import * as Store from 'expo-secure-store';
import Player from './Player';
import data from './med.json';
import site from './site.json';
import search from './search';
import {Text,TextMode,Button,Glyph,Picker,green,ink,mint,muted,blue,brown,row,box,bold} from './ui';
import Footer from './Footer';
import {toolsCopy,voiceCopy,sections,local,useList,Emergency,Reminders,Reader,Icon} from './parts';

const web='https://www.somalimed.dk/',mail='Ibrahim_skb@live.dk';
const langs=[['so','Af-Soomaali'],['da','Dansk'],['en','English'],['ar','العربية']];
const misc={
 da:{back:'Tilbage',none:'Ingen resultater. Tjek navnet på pakken.',clear:'Ryd søgning',link:'Kunne ikke åbne linket',privacy:'Persondatapolitik',language:'Vælg sprog',zoom:'Tekststørrelse',more:'Mere',what:'Hvad tager du medicin for?',add:'Tilføj medicin'},
 en:{back:'Back',none:'No results. Check the name on the pack.',clear:'Clear search',link:'Unable to open link',privacy:'Privacy Policy',language:'Choose language',zoom:'Text size',more:'More',what:'What do you take medicine for?',add:'Add medicine'},
 so:{back:'Dib u noqo',none:'Waxba lama helin. Hubi magaca daawada.',clear:'Tirtir',link:'Lama furi karo xiriirka',privacy:'Siyaasadda Xogta Shakhsiga',language:'Dooro luqadda',zoom:'Cabbirka qoraalka',more:'Wax kale',what:'Maxaad daawada u qaadataa?',add:'Ku dar daawo'},
 ar:{back:'رجوع',none:'لا توجد نتائج. تحقق من الاسم على العبوة.',clear:'مسح البحث',link:'تعذر فتح الرابط',privacy:'سياسة الخصوصية',language:'اختر اللغة',zoom:'حجم النص',more:'المزيد',what:'لماذا تتناول الدواء؟',add:'أضف دواء'}
};
const cap=v=>v.charAt(0).toUpperCase()+v.slice(1),plain=v=>String(v).replace(/<[^>]+>/g,'');
const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/ø/g,'o').replace(/æ/g,'ae').replace(/[’']/g,'').replace(/\s+/g,' ').trim();
const emergency=site.emergencyTerms.map(norm);
const topics=[...new Set(data.map(m=>m.sub.da))];
const hero=(from,to)=>({backgroundColor:to,experimental_backgroundImage:`linear-gradient(135deg, ${from}, ${to})`});
const level={red:{bg:'#fef2f2',line:'#fecaca',text:'#991b1b',ring:'#dc2626'},orange:{bg:'#fff7ed',line:'#fed7aa',text:'#9a3412',ring:'#ea580c'},green:{bg:'#f0fdf4',line:'#bbf7d0',text:'#166534',ring:'#16a34a'}};
const Badge=({n='red',size=34})=><View style={{width:size,height:size,borderRadius:size/2,backgroundColor:level[n].ring,alignItems:'center',justifyContent:'center'}}><Glyph name={n==='green'?'check':'warn'} size={size*.56} color="white"/></View>;
const field={backgroundColor:'white',borderWidth:1,borderColor:'#d5e2dd',borderRadius:14,paddingHorizontal:14,minHeight:50,fontSize:16,color:ink,fontFamily:'Figtree400',marginBottom:10};
const card={backgroundColor:'white',borderWidth:1,borderColor:'#e0e9e6',borderRadius:18,padding:16,marginBottom:10};

function Severity({lang,align,only,open}){
 const t=site.severity[lang],[q,set]=useState(''),key=norm(q);
 const danger=key.length>2&&emergency.some(w=>key.includes(w));
 const hits=!key?[]:data.filter(m=>!only||m.slug===only).map(m=>{
  const get=kind=>site.lines[m.slug][kind].map(([k,i,urgent])=>({text:plain((m.translations[lang][k]||[])[i]||''),urgent})).filter(v=>v.text&&norm(v.text).includes(key));
  const warn=get('warn'),side=get('side');
  return {m,red:[...warn,...side].filter(v=>v.urgent),warn:warn.filter(v=>!v.urgent),side:side.filter(v=>!v.urgent)}
 }).filter(v=>v.red.length+v.warn.length+v.side.length).sort((a,b)=>b.red.length-a.red.length||b.warn.length-a.warn.length);
 const call=(label,n,solid)=><Button onPress={()=>open('tel:'+n)} style={{minHeight:46,justifyContent:'center',paddingHorizontal:16,borderRadius:12,backgroundColor:solid?'#b91c1c':'white',borderWidth:1.5,borderColor:'#b91c1c'}}><Text style={{...align,fontWeight:'700',color:solid?'white':'#991b1b'}}>{label}</Text></Button>;
 const alarm=<View style={{...box,backgroundColor:'#fef2f2',borderWidth:1,borderColor:'#fecaca',gap:9}}>
  <Text style={{...align,fontWeight:'700',fontSize:17,color:'#991b1b'}}>{t.emergencyTitle}</Text>
  {t.emergencyItems.map(v=><View key={v} style={{...row,alignItems:'flex-start'}}><View style={{width:7,height:7,borderRadius:4,backgroundColor:'#b91c1c',marginTop:8}}/><Text style={{...align,flex:1,color:'#7f1d1d',lineHeight:23}}>{v}</Text></View>)}
  {call(t.call112,'112',true)}{call(t.call1813,'1813')}<Text style={{...align,fontSize:13,lineHeight:19,color:'#7f1d1d'}}>{t.otherRegions}</Text></View>;
 const group=(list,n,label)=>!!list.length&&<View style={{...row,alignItems:'flex-start',backgroundColor:level[n].bg,borderRadius:14,padding:12,marginTop:10}}><Badge n={n} size={28}/><View style={{flex:1,gap:6}}><Text style={{...align,fontWeight:'700',fontSize:14,lineHeight:20,color:level[n].text}}>{label}</Text>{list.map(v=><Text key={v.text} style={{...align,color:ink,lineHeight:22}}>{v.text}</Text>)}</View></View>;
 return <View>
  <Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{t.intro}</Text>
  <TextInput value={q} onChangeText={set} placeholder={t.placeholder} accessibilityLabel={t.placeholder} placeholderTextColor={muted} style={{...field,...align}}/>
  {(danger||!key)&&alarm}
  {hits.map(({m,red,warn,side})=><View key={m.slug} style={card}><View style={row}><Icon slug={m.slug} size={34}/><Text style={{...bold,...align,flex:1}}>{m.names[lang]}</Text></View>{group(red,'red',t.redLabel)}{group(warn,'orange',t.warnLabel)}{group(side,'green',t.sideLabel)}</View>)}
  {!!key&&!hits.length&&!danger&&<View style={{...card,backgroundColor:level.orange.bg}}><Text style={{...align,lineHeight:23,color:level.orange.text}}>{t.noMatch}</Text></View>}
  <Text style={{...align,fontSize:13,lineHeight:20,color:muted,marginBottom:18}}>{t.disclaimer}</Text>
  <Emergency c={local[lang]} align={align} open={open}/>
 </View>
}

function MyList({lang,align,list,pick,open,rtl}){
 const t=site.list[lang],c=local[lang],[saved,write,status]=list,[q,set]=useState('');
 const found=q.trim()?search(data,q).filter(m=>!saved.includes(m.slug)):[];
 const pairs=saved.flatMap((a,i)=>saved.slice(i+1).map(b=>{const p=site.pairs[[a,b].sort().join('|')];return p&&{...p,a,b}})).filter(Boolean).sort((a,b)=>['red','orange','green'].indexOf(a.level)-['red','orange','green'].indexOf(b.level));
 const name=s=>data.find(m=>m.slug===s).names[lang];
 const labels={red:t.levelRed,orange:t.levelOrange,green:t.levelGreen};
 return <View>
  <Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{t.intro}</Text>
  {status==='error'&&<Text style={{...align,color:'#a42330',marginBottom:12}}>{c[1]}</Text>}
  <TextInput value={q} onChangeText={set} placeholder={t.searchPlaceholder} accessibilityLabel={t.searchPlaceholder} placeholderTextColor={muted} autoCorrect={false} style={{...field,...align}}/>
  {found.map(m=><Button key={m.slug} disabled={status!=='ready'} accessibilityLabel={misc[lang].add+' '+m.names[lang]} onPress={()=>{write([...saved,m.slug]);set('');Keyboard.dismiss()}} style={{...card,...row,padding:12}}><Icon slug={m.slug} size={32}/><Text style={{...align,flex:1,fontWeight:'600',fontSize:16,color:ink}}>{m.names[lang]}</Text><Glyph name="plus" color={green}/></Button>)}
  <Text accessibilityRole="header" style={{...bold,...align,marginVertical:12}}>{t.yourListTitle}</Text>
  {!saved.length&&<View style={{...card,backgroundColor:'#f4f9f7'}}><Text style={{...align,color:muted}}>{t.empty}</Text></View>}
  {saved.map(s=><View key={s} style={{...card,...row,padding:12}}><Button onPress={()=>pick(s)} style={{...row,flex:1,minHeight:44}}><Icon slug={s} size={34}/><Text style={{...align,flex:1,fontWeight:'700',fontSize:16,color:ink}}>{name(s)}</Text></Button><Button onPress={()=>write(saved.filter(x=>x!==s))} style={{minHeight:44,justifyContent:'center',paddingHorizontal:8}}><Text style={{color:'#a42330',fontWeight:'600'}}>{t.remove}</Text></Button></View>)}
  {!!saved.length&&<Button onPress={()=>Share.share({message:t.title+'\n\n'+saved.map(name).join('\n')+'\n\n'+t.disclaimer}).catch(()=>{})} style={{backgroundColor:ink,borderRadius:14,minHeight:50,alignItems:'center',justifyContent:'center',marginBottom:18}}><Text style={{color:'white',fontWeight:'700',fontSize:16}}>{t.shareBtn}</Text></Button>}
  {!!pairs.length&&<Text accessibilityRole="header" style={{...bold,...align,marginBottom:12}}>{t.pairCheckTitle}</Text>}
  {pairs.map(p=>{const l=level[p.level],x=site.pairText[p.text][lang];return <View key={p.a+p.b} style={{...box,backgroundColor:l.bg,borderWidth:1,borderColor:l.line,gap:8}}>
   <View style={row}><Badge n={p.level}/><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:16,color:ink}}>{name(p.a)} + {name(p.b)}</Text><Text style={{...align,fontWeight:'700',fontSize:14,color:l.text}}>{labels[p.level]}</Text></View></View>
   <Text style={{...align,lineHeight:23,color:ink}}>{x.what}</Text><Text style={{...align,fontWeight:'700',color:ink}}>{t.whatToDo}</Text><Text style={{...align,lineHeight:23,color:ink}}>{x.action}</Text>
   <Text accessibilityRole="link" onPress={()=>open(p.sourceUrl)} style={{...align,fontSize:13,color:green,textDecorationLine:'underline',paddingVertical:8}}>{t.pairSourceLabel}: {p.sourceName}</Text></View>})}
  {saved.length>1&&<View style={{...box,backgroundColor:mint}}><Text style={{...bold,...align,fontSize:16}}>{t.adviceTitle}</Text><Text style={{...align,color:ink,lineHeight:23,marginTop:6}}>{t.adviceText}</Text></View>}
  <Text style={{...align,fontSize:13,lineHeight:20,color:muted,marginBottom:18}}>{t.disclaimer}</Text>
  <Reminders c={c} align={align} fast={false}/>
 </View>
}

function Pharmacies({lang,align,open}){
 const t=site.pharmacyText[lang],[q,set]=useState(''),[speaks,choose]=useState(''),key=norm(q);
 const list=site.pharmacies.filter(p=>(!speaks||p.contacts.some(c=>c.speaks===speaks))&&(!key||norm([p.name,p.city,p.postalCode].join(' ')).includes(key)));
 const kinds=['',...new Set(site.pharmacies.flatMap(p=>p.contacts.map(c=>c.speaks)))];
 return <View><Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{t.intro}</Text>
  <TextInput value={q} onChangeText={set} placeholder={t.searchPlaceholder} accessibilityLabel={t.searchPlaceholder} placeholderTextColor={muted} style={{...field,...align}}/>
  <View style={{...row,flexWrap:'wrap',marginBottom:14}}>{kinds.map(k=><Pill key={k} on={speaks===k} onPress={()=>choose(k)}>{k?t.langLabels[k]:t.filterAll}</Pill>)}</View>
  {!list.length&&<Text style={{...align,color:muted}}>{t.empty}</Text>}
  {list.map(p=><View key={p.name} style={{...card,gap:8}}><Text style={{...bold,...align}}>{p.name}</Text><Text style={{...align,color:muted}}>{p.postalCode} {p.city}</Text>
   {p.contacts.map((c,i)=><Text key={i} style={{...align,color:ink,lineHeight:22}}><Text style={{fontWeight:'700'}}>{t.langLabels[c.speaks]}</Text>  {t.askFor} {c.names[lang].join(', ')}</Text>)}
   <Button onPress={()=>open('tel:'+p.phone.replace(/\s/g,''))} style={{...row,justifyContent:'center',backgroundColor:ink,borderRadius:14,minHeight:48,marginTop:4}}><Glyph name="phone" size={18} color="white"/><Text style={{color:'white',fontWeight:'700'}}>{t.call} </Text><Text style={{color:'white',fontWeight:'700',writingDirection:'ltr'}}>{p.phone}</Text></Button></View>)}
 </View>
}
const Pill=({on,children,onPress})=><Button accessibilityState={{selected:!!on}} onPress={onPress} style={{minHeight:44,justifyContent:'center',paddingHorizontal:16,borderRadius:14,borderWidth:1,borderColor:on?ink:'#d5e2dd',backgroundColor:on?ink:'white'}}><Text style={{fontWeight:'600',color:on?'white':ink}}>{children}</Text></Button>;

function Fold({title,children,align,start=false,flat}){
 const [on,set]=useState(start);
 return <View style={flat?{borderBottomWidth:1.5,borderColor:'#0b3b3330'}:{...card,padding:0}}><Button accessibilityState={{expanded:on}} onPress={()=>set(!on)} style={{...row,paddingVertical:16,paddingHorizontal:flat?0:16,minHeight:flat?66:56}}><Text style={{...align,flex:1,fontWeight:flat?'600':'700',fontSize:flat?18:16,lineHeight:flat?25:22,color:flat?'#17252b':ink}}>{title}</Text><View style={on&&{transform:[{rotate:'180deg'}]}}><Glyph name="down" color={green}/></View></Button>{on&&<View style={{paddingHorizontal:flat?0:16,paddingBottom:16,gap:9}}>{children}</View>}</View>
}
const Bullet=({children,align,color=green})=><View style={{...row,alignItems:'flex-start'}}><View style={{width:7,height:7,borderRadius:4,backgroundColor:color,marginTop:9}}/><Text style={{...align,flex:1,fontSize:16,lineHeight:25,color:'#20413a'}}>{plain(children)}</Text></View>;

function Contact({lang,align,open,story}){
 const t=site.contact[lang],f=site.feedback[lang],s=site.wall[lang];
 const [type,choose]=useState(story?'testimonial':'praise'),[v,set]=useState({name:'',city:'',email:'',phone:'',msg:''}),[state,mark]=useState('');
 const put=k=>x=>{set({...v,[k]:x});if(state!=='sending')mark('')};
 const missing=!v.name.trim()||!v.city.trim()||!v.msg.trim()||(story&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()));
 async function send(){
  if(state==='sending')return;
  if(missing)return mark('missing');
  mark('sending');Keyboard.dismiss();
  try{
   const r=await fetch(web+'api/contact',{method:'POST',headers:{'Content-Type':'application/json',Origin:web.slice(0,-1)},body:JSON.stringify({...v,email:v.email.trim(),type,language:lang})});
   if(!r.ok||!(await r.json()).ok)throw Error();
   mark('sent');set({name:'',city:'',email:'',phone:'',msg:''})
  }catch{mark('failed')}
 }
 const input=(k,label,more)=><TextInput value={v[k]} onChangeText={put(k)} placeholder={label} accessibilityLabel={label} placeholderTextColor={muted} style={{...field,...align,...(more?.multiline?{minHeight:130,paddingTop:14,textAlignVertical:'top'}:{})}} {...more}/>;
 return <View><Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{story?s.formIntro:t.intro}</Text>
  {!story&&<><Button onPress={()=>open('mailto:'+mail)} style={{...card,...row}}><View style={{backgroundColor:ink,borderRadius:12,padding:11}}><Glyph name="mail" color="white"/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:16,color:green}}>{mail}</Text><Text style={{...align,fontSize:13,color:muted,marginTop:3}}>{t.emailNote}</Text></View></Button>
  <Text accessibilityRole="header" style={{...bold,...align,marginTop:14}}>{f.formTitle}</Text><Text style={{...align,color:muted,lineHeight:22,marginVertical:8}}>{f.subtitle}</Text>
  <View style={{...row,flexWrap:'wrap',marginBottom:12}}>{['praise','criticism','suggestion'].map(k=><Pill key={k} on={type===k} onPress={()=>choose(k)}>{f[k]}</Pill>)}</View></>}
  {input('name',f.nameLabel+' *',{maxLength:80})}{input('city',f.cityLabel+' *',{maxLength:80})}{input('email',story?s.emailLabel+' *':f.emailLabel,{keyboardType:'email-address',autoCapitalize:'none',maxLength:120})}{!story&&input('phone',f.phoneLabel,{keyboardType:'phone-pad',maxLength:30})}{input('msg',(story?s.messagePlaceholder:f.placeholder)+' *',{multiline:true,maxLength:1200})}
  {story&&<Text style={{...align,fontSize:13,lineHeight:20,color:muted,marginBottom:12}}>{s.consentNote}</Text>}
  {!!state&&state!=='sending'&&<Text accessibilityLiveRegion="polite" style={{...align,lineHeight:22,marginBottom:10,fontWeight:'600',color:state==='sent'?green:'#a42330'}}>{state==='sent'?(story?s.sentTitle+'. '+s.sentBody:f.accepted):state==='missing'?(story?s.requiredHint:f.requiredHint):f.failed}</Text>}
  <Button disabled={state==='sending'} onPress={send} style={{backgroundColor:ink,borderRadius:14,minHeight:54,alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'700',fontSize:17}}>{state==='sending'?'…':story?s.sendBtn:f.direct}</Text></Button>
  <Text accessibilityRole="link" onPress={()=>open(web+'persondatapolitik?lang='+lang)} style={{...align,color:green,textDecorationLine:'underline',paddingVertical:16}}>{misc[lang].privacy}</Text>
 </View>
}

function About({lang,align,open}){
 const m=site.meMeta[lang],idh=site.idh[lang];
 return <View>
  <View style={{...box,...row,gap:16,backgroundColor:mint}}><Image source={require('./assets/profil.jpg')} accessible={false} style={{width:92,height:92,borderRadius:46,borderWidth:3,borderColor:'white'}}/><View style={{flex:1}}><Text style={{...bold,...align,fontSize:20}}>{m.name}</Text><Text style={{...align,color:ink,lineHeight:21,marginTop:4}}>{m.title.split(' | ').join('\n')}</Text></View></View>
  {site.meBullets[lang].map(b=><View key={b.icon} style={card}><Text style={{...align,fontSize:16,lineHeight:25,color:'#20413a'}}>{b.text}</Text></View>)}
  <Button onPress={()=>open('https://www.linkedin.com/in/ibrahim-dahir-hanaf-44137044a/')} style={{...card,...row}}><Text style={{...align,flex:1,lineHeight:22,fontWeight:'600',color:green}}>{site.linkedin[lang]}</Text><Glyph name="link" color={green}/></Button>
  <View style={{...box,backgroundColor:'#0a2236',gap:10}}><Text style={{...bold,...align,color:'white'}}>{idh.heading}</Text><Text style={{...align,color:'#e3eaf0',lineHeight:23}}>{idh.text}</Text><Button onPress={()=>open('https://ibrahimdh.dk/')} style={{backgroundColor:'#caa45d',borderRadius:12,minHeight:46,justifyContent:'center',alignItems:'center'}}><Text style={{fontWeight:'700',color:'#0a2236'}}>{idh.button}</Text></Button></View>
 </View>
}

function Cards({lang,align}){
 const t=site.cardsText[lang],[cat,choose]=useState(0),[to,show]=useState(lang==='so'?'da':'so'),[on,flip]=useState(null);
 const target=to===lang?(lang==='so'?'da':'so'):to,colors=['#BE123C','#0369A1','#B45309'];
 return <View><Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{t.intro}</Text>
  <Text style={{...align,fontWeight:'700',color:ink,marginBottom:8}}>{t.showLanguage}</Text>
  <View style={{...row,flexWrap:'wrap',marginBottom:14}}>{langs.filter(([k])=>k!==lang).map(([k,v])=><Pill key={k} on={target===k} onPress={()=>show(k)}>{v}</Pill>)}</View>
  <View style={{...row,flexWrap:'wrap',marginBottom:14}}>{site.cards.map((c,i)=><Pill key={c.id} on={cat===i} onPress={()=>{choose(i);flip(null)}}>{c.label[lang]}</Pill>)}</View>
  {site.cards[cat].phrases.map((p,i)=>{const open=on===i;return <Button key={i} onPress={()=>flip(open?null:i)} style={{...card,backgroundColor:open?ink:'white',minHeight:open?150:70,justifyContent:'center',gap:8}}><Text style={{...(open?{textAlign:'center',writingDirection:target==='ar'?'rtl':'ltr'}:align),fontWeight:'700',fontSize:open?26:17,lineHeight:open?36:24,color:open?'white':ink}}>{open?p[target]:p[lang]}</Text><Text style={{...(open?{textAlign:'center'}:align),fontSize:13,color:open?'#cfe5dc':colors[cat%3]}}>{open?p[lang]:t.tapToReveal}</Text></Button>})}
 </View>
}

function Glossary({lang,align}){
 const [q,set]=useState(''),key=norm(q);
 return <View><Text style={{...align,color:muted,lineHeight:23,marginBottom:12}}>{site.glossarySub[lang]}</Text>
  <TextInput value={q} onChangeText={set} placeholder={site.front[lang].find} accessibilityLabel={site.front[lang].find} placeholderTextColor={muted} style={{...field,...align}}/>
  {site.glossary.filter(g=>!key||norm(g.term[lang]+' '+g.term.da+' '+g.explanation[lang]).includes(key)).map(g=><Fold key={g.id} title={g.term[lang]} align={align}><Text style={{...align,fontSize:16,lineHeight:25,color:'#20413a'}}>{g.explanation[lang]}</Text></Fold>)}
 </View>
}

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
 const top=()=>scroll.current?.scrollTo({y:0,animated:false});
 const go=s=>{Keyboard.dismiss();setVoice(false);setId(null);setScreen(s);top()};
 const pick=s=>{Keyboard.dismiss();setVoice(false);jump.current={};setId(s);top()};
 const home=()=>{setQ('');setTopic('');setAll(false);go('')};
 const language=k=>{setLang(k);Store.setItemAsync('somalimed.lang',k).catch(()=>{})};
 const zoom=()=>{const n=scale===1?1.15:scale===1.15?1.3:1;setScale(n);Store.setItemAsync('somalimed.scale',String(n)).catch(()=>{})};
 const results=search(data,q).filter(m=>!topic||m.sub.da===topic),shown=all||q.trim()||topic?results:results.slice(0,8);
 const topicLabel=k=>k?cap(data.find(m=>m.sub.da===k).sub[lang]):ui.allCategories;
 const submit=()=>{Keyboard.dismiss();setVoice(false);if(q.trim()&&results.length===1)pick(results[0].slug);else scroll.current?.scrollTo({y:resultY.current,animated:true})};
 const med=data.find(d=>d.slug===id),t=med?.translations[lang],accent=med&&site.accent[id];
 if(!ready||(!fonts&&!fontError))return <View style={{flex:1,backgroundColor:'white'}}/>;

 const titles={mylist:site.listTitle[lang],pharmacy:nav.findPharmacy,faq:site.faqTitle[lang],contact:nav.contact,story:site.wall[lang].formTitle,me:nav.aboutMe,site:nav.aboutSite,urgent:site.severity[lang].title,fast:site.fast[lang].label,glossary:site.glossaryLink[lang].label,cards:site.cardsLink[lang].label};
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
  {!results.length&&<Text style={{...bold,...align}}>{w.none}</Text>}
  <View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:wide?'flex-start':'space-between',gap:10}}>{shown.map(m=><Button key={m.slug} onPress={()=>pick(m.slug)} style={{width:wide?'23.9%':scale>1.2?'100%':(Math.min(width,1140)-42)/2,backgroundColor:'white',borderWidth:1,borderColor:'#e0e6ea',borderStartWidth:4,borderStartColor:site.accent[m.slug],borderRadius:20,padding:14,minHeight:130}}>
   <Icon slug={m.slug} size={42}/><Text style={{...align,fontSize:13,lineHeight:18,color:muted,marginTop:10}}>{cap(m.sub[lang])}</Text><Text style={{...align,fontWeight:'700',fontSize:16,lineHeight:21,color:'#17252b',marginTop:2}}>{m.names[lang]}</Text></Button>)}</View>
  {shown.length<results.length&&<Button onPress={()=>setAll(true)} style={{alignSelf:'center',backgroundColor:ink,borderRadius:14,minHeight:52,paddingHorizontal:26,justifyContent:'center',marginTop:24}}><Text style={{color:'white',fontWeight:'700',fontSize:16}}>{f.showAll.replace('{n}',results.length)}</Text></Button>}
  {!q.trim()&&!topic&&<>
   <View style={{backgroundColor:ink,borderRadius:28,padding:22,marginTop:34}}><Text accessibilityRole="header" style={{...align,color:'white',fontWeight:'700',fontSize:27,lineHeight:33,marginBottom:14}}>{f.tools}</Text>
    {[['pharmacy',nav.findPharmacy,f.pharmacy],['glossary',site.glossaryLink[lang].label,site.glossaryLink[lang].desc],['cards',site.cardsLink[lang].label,site.cardsLink[lang].desc]].map(([k,a,b])=><Button key={k} onPress={()=>go(k)} style={{...row,borderTopWidth:1,borderColor:'#386459',paddingVertical:18}}><View style={{flex:1}}><Text style={{...align,color:'white',fontWeight:'700',fontSize:19}}>{a}</Text><Text style={{...align,color:'#dcebe5',lineHeight:23,marginTop:5}}>{b}</Text></View><Glyph name="arrow" color="white" flip={rtl}/></Button>)}</View>
   <View style={{backgroundColor:'#ffe9df',borderRadius:28,padding:20,paddingBottom:30,marginTop:12}}><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:28,lineHeight:34,letterSpacing:-.6,color:'#17252b',marginTop:12}}>{f.faq}</Text>
    <Button onPress={()=>go('faq')} style={{alignSelf:'flex-start',backgroundColor:ink,borderRadius:14,minHeight:52,justifyContent:'center',paddingHorizontal:26,marginVertical:20}}><Text style={{fontWeight:'600',color:'white',fontSize:17}}>{f.allFaq}</Text></Button>
    {site.faq[lang].items.slice(0,5).map(v=><Fold flat key={v.q} title={v.q} align={align}>{v.bullets.map(b=><Bullet key={b} align={align}>{b}</Bullet>)}</Fold>)}</View>
   <View style={{...card,borderRadius:24,padding:20,marginTop:32,marginBottom:0,gap:6}}><Text style={{...align,fontSize:13,fontWeight:'600',color:muted}}>{ui.videoEyebrow}</Text><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:20,lineHeight:26,color:'#17252b'}}>{ui.videoTitle}</Text><Text style={{...align,color:muted,lineHeight:21}}>{ui.videoSubtitle}</Text>
    <View style={{flexDirection:'row',flexWrap:'wrap',backgroundColor:'#f2f6f4',borderRadius:16,padding:4,marginVertical:10}}>{langs.map(([k,v])=><Button key={k} accessibilityState={{selected:video===k}} onPress={()=>setVideo(k)} style={{width:'50%',minHeight:44,alignItems:'center',justifyContent:'center',borderRadius:13,backgroundColor:video===k?ink:'transparent'}}><Text style={{fontWeight:'600',color:video===k?'white':muted}}>{v}</Text></Button>)}</View>
    <Button accessibilityLabel={ui.videoTitle} onPress={()=>open(web+'guide-'+video+'.mp4')} style={{height:180,borderRadius:16,backgroundColor:'#0a0f1c',alignItems:'center',justifyContent:'center'}}><View style={{width:72,height:72,borderRadius:36,backgroundColor:ink,alignItems:'center',justifyContent:'center'}}><Glyph name="play" size={28} color="white"/></View></Button></View>
   <View style={{backgroundColor:'#fff6f1',borderWidth:1,borderColor:'#ffcfb9',borderRadius:24,padding:20,marginTop:32}}><View style={{...row,gap:7,alignSelf:'flex-start',backgroundColor:ink,borderRadius:20,paddingHorizontal:13,paddingVertical:7}}><Glyph name="quote" size={13} color="white"/><Text style={{color:'white',fontWeight:'700',fontSize:13}}>{wall.eyebrow}</Text></View>
    <Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:20,lineHeight:26,color:'#17252b',marginTop:12}}>{wall.title}</Text><Text style={{...align,color:muted,lineHeight:23,marginTop:6}}>{wall.subtitle}</Text>
    <Button onPress={()=>go('story')} style={{alignSelf:'flex-start',backgroundColor:ink,borderRadius:22,minHeight:44,justifyContent:'center',paddingHorizontal:20,marginVertical:16}}><Text style={{color:'white',fontWeight:'700'}}>{wall.writeBtn}</Text></Button>
    <View style={{borderWidth:2,borderStyle:'dashed',borderColor:'#ffc2a6',backgroundColor:'#ffe9df',borderRadius:20,padding:24,alignItems:'center',gap:8}}><View style={{width:44,height:44,borderRadius:22,backgroundColor:ink,alignItems:'center',justifyContent:'center'}}><Glyph name="quote" size={18} color="white"/></View><Text style={{textAlign:'center',fontWeight:'700',fontSize:16,lineHeight:22,color:'#17252b'}}>{wall.emptyTitle}</Text><Text style={{textAlign:'center',color:muted,lineHeight:21}}>{wall.emptyBody}</Text></View></View></>}
 </>;

 const back=<Button onPress={()=>id?(setId(null),top()):go('')} style={{...row,gap:6,alignSelf:'flex-start',minHeight:46}}><Glyph name="back" flip={rtl} color={id?'white':ink}/><Text style={{fontWeight:'700',color:id?'white':ink}}>{w.back}</Text></Button>;
 const screenView=screen&&!id&&<View>{back}<Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:28,lineHeight:34,letterSpacing:-.5,color:'#17252b',marginTop:4,marginBottom:12}}>{titles[screen]}</Text>
  {screen==='urgent'&&<Severity lang={lang} align={align} open={open}/>}
  {screen==='mylist'&&<MyList lang={lang} align={align} list={list} pick={pick} open={open} rtl={rtl}/>}
  {screen==='pharmacy'&&<Pharmacies lang={lang} align={align} open={open}/>}
  {screen==='story'&&<Contact lang={lang} align={align} open={open} story/>}
  {screen==='contact'&&<Contact lang={lang} align={align} open={open}/>}
  {screen==='me'&&<About lang={lang} align={align} open={open}/>}
  {screen==='glossary'&&<Glossary lang={lang} align={align}/>}
  {screen==='cards'&&<Cards key={lang} lang={lang} align={align}/>}
  {screen==='faq'&&site.faq[lang].items.map(v=><Fold key={v.q} title={v.q} align={align}>{v.bullets.map(b=><Bullet key={b} align={align}>{b}</Bullet>)}</Fold>)}
  {screen==='site'&&<><Text style={{...align,fontSize:17,color:muted,marginBottom:14}}>{site.siteTagline[lang]}</Text>{site.siteBullets[lang].map(b=><View key={b.icon} style={card}><Text style={{...align,fontSize:16,lineHeight:25,color:'#20413a'}}>{b.text}</Text></View>)}</>}
  {screen==='fast'&&<><Reminders c={local[lang]} align={align} fast/><Text style={{...bold,...align,marginVertical:12}}>{u[8]}</Text>{data.map(m=><Button key={m.slug} onPress={()=>pick(m.slug)} style={{...card,...row,padding:12}}><Icon slug={m.slug} size={34}/><Text style={{...align,flex:1,fontWeight:'700',fontSize:16,color:ink}}>{m.names[lang]}</Text><Glyph name="arrow" size={18} color={green} flip={rtl}/></Button>)}</>}
 </View>;

 const order=med&&sections(t);
 if(med&&screen==='fast')order.sort((a,b)=>Number(['ramadan','sec7'].includes(b))-Number(['ramadan','sec7'].includes(a)));
 const medView=med&&<View>
  <View style={{backgroundColor:ink,marginHorizontal:-16,paddingHorizontal:18,paddingTop:10,paddingBottom:26}}>{back}
   <View style={{...row,gap:15,marginTop:8}}><View style={{width:66,height:66,borderRadius:33,backgroundColor:'white',alignItems:'center',justifyContent:'center'}}><Icon slug={id} size={44}/></View><View style={{flex:1}}><Text accessibilityRole="header" style={{...align,color:'white',fontWeight:'700',fontSize:28,lineHeight:34,letterSpacing:-.5}}>{t.drugName}</Text><Text style={{...align,color:'#dcebe5',fontSize:16,marginTop:4}}>{t.drugForm}</Text></View></View>
   <Text style={{...align,color:'#eef7f4',fontSize:16,lineHeight:26,marginTop:16}}>{plain(t.introBox)}</Text></View>
  <View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginVertical:18}}>{order.map(k=><Button key={k} onPress={()=>scroll.current?.scrollTo({y:Math.max(0,(jump.current.base||0)+(jump.current[k]||0)-8),animated:true})} style={{backgroundColor:'white',borderWidth:1,borderColor:'#dbe5e1',borderRadius:16,minHeight:44,justifyContent:'center',paddingHorizontal:13}}><Text style={{fontWeight:'600',color:ink}}>{plain(t[k+'Title'])}</Text></Button>)}</View>
  <Button disabled={status!=='ready'} onPress={()=>write(saved.includes(id)?saved.filter(x=>x!==id):[...saved,id])} style={{...box,...row,justifyContent:'center',backgroundColor:mint}}><Glyph name={saved.includes(id)?'check':'plus'} color={green}/><Text style={{color:ink,fontWeight:'700',fontSize:16}}>{status==='error'?local[lang][1]:saved.includes(id)?u[7]:u[6]}</Text></Button>
  {['da','en'].includes(lang)&&<Reader key={id+lang} name={med.names[lang]} t={t} lang={lang}/>}
  {!!med.audio[lang]&&<View style={{marginBottom:6}}><Player key={id+lang} lang={lang} open={open} url={web+encodeURI(med.audio[lang])}/></View>}
  <View onLayout={e=>{jump.current.base=e.nativeEvent.layout.y}}>{order.map(k=>{const warn=k==='warn'||(t.sec0&&k==='sec4'),mine=k==='ibrahim',c=warn?'#dc2626':mine?green:accent;return <View key={k} onLayout={e=>{jump.current[k]=e.nativeEvent.layout.y}} style={{...card,borderStartWidth:4,borderStartColor:c,backgroundColor:warn?'#fff5f3':mine?'#eaf6f1':'white',gap:10}}><Text accessibilityRole="header" style={{...align,fontWeight:'700',fontSize:19,lineHeight:25,color:warn?'#991b1b':ink}}>{plain(t[k+'Title'])}</Text>
   {!!t[k+'Text']&&<Text style={{...align,fontSize:16,lineHeight:25,color:'#20413a'}}>{plain(t[k+'Text'])}</Text>}
   {(t[k+'List']||t[k])?.map?.((v,i)=>typeof v==='string'?<Bullet key={i} align={align} color={c}>{v}</Bullet>:<Text key={i} accessibilityRole="link" onPress={()=>open(v.href)} style={{...align,color:green,textDecorationLine:'underline',paddingVertical:10}}>{v.text}</Text>)}</View>})}</View>
  <Text style={{...align,color:muted,fontSize:13,lineHeight:20,marginTop:8}}>{t.footerNote}</Text></View>;

 return <TextMode.Provider value={{arabic:rtl,scale}}><View style={{flex:1,backgroundColor:'white',direction:rtl?'rtl':'ltr',paddingTop:Platform.OS==='ios'?(width>height?8:notch?56:24):Platform.OS==='android'?(StatusBar.currentHeight||24):0}}>
  <StatusBar barStyle="dark-content"/>
  <TextMode.Provider value={{arabic:rtl,scale:1}}>
  <View style={{borderBottomWidth:1,borderColor:'#e7eeeb'}}><View style={{...row,gap:8,width:'100%',maxWidth:1140,alignSelf:'center',paddingHorizontal:14,paddingVertical:7}}>
   <Button onPress={home} accessibilityLabel="SomaliMed" style={{...row,flex:1,gap:9,minHeight:44,direction:'ltr',justifyContent:rtl?'flex-end':'flex-start'}}><Image source={require('./assets/icon.png')} accessible={false} style={{width:34,height:34,borderRadius:10}}/><Text style={{fontWeight:'700',fontSize:21,letterSpacing:-.5,color:'#17252b'}}>Somali<Text style={{fontWeight:'700',color:green}}>Med</Text></Text></Button>
   <Button accessibilityLabel={w.zoom} onPress={zoom} style={{width:44,height:44,borderRadius:22,borderWidth:1,borderColor:'#bcd6cd',alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'700',color:green,fontSize:16}}>Aa</Text></Button>
   <Button accessibilityLabel={w.language} onPress={()=>setMenu('lang')} style={{...row,gap:6,height:44,borderRadius:22,borderWidth:1,borderColor:'#bcd6cd',paddingHorizontal:12}}><Glyph name="globe" size={17} color={green}/><Text style={{fontWeight:'700',fontSize:14,color:green}}>{langs.find(([k])=>k===lang)[1]}</Text><Glyph name="down" size={14} color={green}/></Button>
  </View></View></TextMode.Provider>
  <ScrollView ref={scroll} style={{flex:1}} keyboardDismissMode="on-drag" automaticallyAdjustKeyboardInsets keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{width:'100%',maxWidth:1140,alignSelf:'center',paddingHorizontal:16,paddingTop:med?0:10,flexGrow:1}}><View style={{flexGrow:1,paddingBottom:32}}>{medView||screenView||homeView}</View>
   <Footer lang={lang} rtl={rtl} align={align} open={open} go={go} home={home} pickLanguage={()=>setMenu('lang')} language={langs.find(([k])=>k===lang)[1]} up={()=>scroll.current?.scrollTo({y:0,animated:true})} privacy={w.privacy} search={()=>{home();setTimeout(()=>input.current?.focus(),350)}} topics={topics.map(k=>[k,topicLabel(k)])} onTopic={k=>{setQ('');setTopic(k);go('');setTimeout(()=>scroll.current?.scrollTo({y:resultY.current,animated:true}),350)}}/></ScrollView>
  <TextMode.Provider value={{arabic:rtl,scale:1}}><View accessibilityRole="tablist" style={{flexDirection:'row',borderTopWidth:1,borderColor:'#e3ebe8',backgroundColor:'white',paddingTop:7,paddingBottom:Platform.OS==='ios'&&notch?24:9}}>{tabs.map(([k,g,label])=>{const on=screen===k;return <Button key={k} accessibilityRole="tab" accessibilityState={{selected:on}} onPress={()=>go(k)} style={{flex:1,alignItems:'center',justifyContent:'center',minHeight:48,gap:3}}><Glyph name={g} size={22} color={on?green:'#3f5670'}/><Text numberOfLines={1} style={{fontSize:12,fontWeight:on?'700':'600',color:on?green:'#3f5670'}}>{label}</Text></Button>})}</View></TextMode.Provider>
  <Picker open={menu==='lang'} close={()=>setMenu('')} items={langs} value={lang} onPick={language}/>
  <Picker open={menu==='topic'} close={()=>setMenu('')} items={[['',ui.allCategories],...topics.map(k=>[k,topicLabel(k)])]} value={topic} onPick={setTopic} rtl={rtl}/>
 </View></TextMode.Provider>
}
