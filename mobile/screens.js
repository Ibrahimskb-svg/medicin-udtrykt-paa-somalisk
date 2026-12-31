// Undersiderne. Farver, ikoner og opbygning følger vinduerne på hjemmesiden.
import React,{useState} from 'react';
import {View,TextInput,Image,Keyboard,Share,Alert} from 'react-native';
import * as Store from 'expo-secure-store';
import data from './med.json';
import site from './site.json';
import search from './search';
import {normalizeSearch} from './site-search';
import Camera from './Camera';
import {print,h,ul} from './Print';
import {DANISH_CITIES,RAMADAN_DAYS,addDays,danishToday,getFastingDays} from './prayer-times';
import {Text,Button,Glyph,Picker,green,ink,muted,row,box,bold} from './ui';
import {local,Emergency,Reminders,Icon,fastingPlan,clearFasting,setFasting} from './parts';

const accent='#0a5a4a',soft='#ffe9df',softLine='#ffcfb9',pageBg='#f8fafc',dark='#0f172a',slate='#56657a',tint='#e8f1ee';
const web='https://www.somalimed.dk/',mail='Ibrahim_skb@live.dk';
const langs=[['so','Af-Soomaali'],['da','Dansk'],['en','English'],['ar','العربية']];
const misc={
 da:{back:'Tilbage',none:'Ingen resultater. Tjek navnet på pakken.',clear:'Ryd søgning',link:'Kunne ikke åbne linket',privacy:'Persondatapolitik',language:'Vælg sprog',zoom:'Tekststørrelse',more:'Mere',what:'Hvad tager du medicin for?',add:'Tilføj medicin'},
 en:{back:'Back',none:'No results. Check the name on the pack.',clear:'Clear search',link:'Unable to open link',privacy:'Privacy Policy',language:'Choose language',zoom:'Text size',more:'More',what:'What do you take medicine for?',add:'Add medicine'},
 so:{back:'Dib u noqo',none:'Waxba lama helin. Hubi magaca daawada.',clear:'Tirtir',link:'Lama furi karo xiriirka',privacy:'Siyaasadda Xogta Shakhsiga',language:'Dooro luqadda',zoom:'Cabbirka qoraalka',more:'Wax kale',what:'Maxaad daawada u qaadataa?',add:'Ku dar daawo'},
 ar:{back:'رجوع',none:'لا توجد نتائج. تحقق من الاسم على العبوة.',clear:'مسح البحث',link:'تعذر فتح الرابط',privacy:'سياسة الخصوصية',language:'اختر اللغة',zoom:'حجم النص',more:'المزيد',what:'لماذا تتناول الدواء؟',add:'أضف دواء'}
};
const cap=v=>v.charAt(0).toUpperCase()+v.slice(1),plain=v=>String(v).replace(/<[^>]+>/g,'');
const norm=normalizeSearch;
const emergency=site.emergencyTerms.map(norm);
const level={red:{bg:'#fef2f2',line:'#fecaca',text:'#991b1b',ring:'#dc2626'},orange:{bg:'#fff7ed',line:'#fed7aa',text:'#9a3412',ring:'#ea580c'},green:{bg:'#f0fdf4',line:'#bbf7d0',text:'#166534',ring:'#16a34a'}};
const Badge=({n='red',size=34})=><View style={{width:size,height:size,borderRadius:size/2,backgroundColor:level[n].ring,alignItems:'center',justifyContent:'center'}}><Glyph name={n==='green'?'check':'warn'} size={size*.56} color="white"/></View>;
const card={backgroundColor:'white',borderWidth:1.5,borderColor:'#e2e8f0',borderRadius:18,padding:16,marginBottom:10};
const field={backgroundColor:'white',borderWidth:1.5,borderColor:'#e2e8f0',borderRadius:14,paddingHorizontal:14,minHeight:52,fontSize:16,color:dark,fontFamily:'Figtree400',marginBottom:10};
const Label=({children,align})=><Text style={{...align,fontWeight:'700',fontSize:14,letterSpacing:.4,color:slate,marginTop:8,marginBottom:10}}>{children}</Text>;
const Intro=({children,align})=><Text style={{...align,color:slate,fontSize:16,lineHeight:25,marginBottom:14}}>{children}</Text>;
const Pill=({on,children,onPress})=><Button accessibilityState={{selected:!!on}} onPress={onPress} style={{minHeight:44,justifyContent:'center',paddingHorizontal:17,borderRadius:22,borderWidth:1.5,borderColor:on?accent:'#e2e8f0',backgroundColor:on?accent:'white'}}><Text style={{fontWeight:'600',color:on?'white':'#475569'}}>{children}</Text></Button>;
const Letter=({children})=><View style={{width:38,height:38,borderRadius:11,backgroundColor:soft,borderWidth:1.5,borderColor:softLine,alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'700',color:accent}}>{children.trim().charAt(0).toUpperCase()}</Text></View>;
function SearchField({align,...p}){return <View style={{...field,...row,paddingVertical:0}}><Glyph name="search" size={18} color={slate}/><TextInput {...p} placeholderTextColor={slate} autoCorrect={false} style={{flex:1,minWidth:0,minHeight:50,fontSize:16,color:dark,fontFamily:align.writingDirection==='rtl'?undefined:'Figtree400',...align}}/></View>}
function Header({title,icon,close,label,align,edge,color=ink}){
 return <View style={{...row,gap:12,backgroundColor:color,marginHorizontal:-edge,marginTop:-10,marginBottom:18,paddingHorizontal:edge,minHeight:76}}><Glyph name={icon} size={24} color="white"/><Text accessibilityRole="header" style={{...align,flex:1,color:'white',fontWeight:'700',fontSize:20,lineHeight:26}}>{title}</Text>
  <Button accessibilityLabel={label} onPress={close} style={{width:44,height:44,borderRadius:22,backgroundColor:'#ffffff33',borderWidth:1.5,borderColor:'#ffffff66',alignItems:'center',justifyContent:'center'}}><Glyph name="close" size={18} color="white"/></Button></View>
}
function Fold({title,children,align,start=false,flat}){
 const [on,set]=useState(start);
 return <View style={flat?{borderBottomWidth:1.5,borderColor:'#0b3b3330'}:{...card,padding:0}}><Button accessibilityState={{expanded:on}} onPress={()=>set(!on)} style={{...row,paddingVertical:16,paddingHorizontal:flat?0:16,minHeight:flat?66:56}}><Text style={{...align,flex:1,fontWeight:flat?'600':'700',fontSize:flat?18:16,lineHeight:flat?25:22,color:flat?'#17252b':ink}}>{title}</Text><View style={on&&{transform:[{rotate:'180deg'}]}}><Glyph name="down" color={green}/></View></Button>{on&&<View style={{paddingHorizontal:flat?0:16,paddingBottom:16,gap:9}}>{children}</View>}</View>
}
const Bullet=({children,align,color=green})=><View style={{...row,alignItems:'flex-start'}}><View style={{width:7,height:7,borderRadius:4,backgroundColor:color,marginTop:9}}/><Text style={{...align,flex:1,fontSize:16,lineHeight:25,color:'#20413a'}}>{plain(children)}</Text></View>;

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
  <Text style={{...align,color:slate,lineHeight:23,marginBottom:12}}>{only?t.introScoped.replace('{n}',data.find(m=>m.slug===only).names[lang]):t.intro}</Text>
  {(danger||!key)&&alarm}
  <SearchField value={q} onChangeText={set} placeholder={t.placeholder} accessibilityLabel={t.placeholder} align={align}/>
  {hits.map(({m,red,warn,side})=><View key={m.slug} style={card}><View style={row}><Icon slug={m.slug} size={34}/><Text style={{...bold,...align,flex:1}}>{m.names[lang]}</Text></View>{group(red,'red',t.redLabel)}{group(warn,'orange',t.warnLabel)}{group(side,'green',t.sideLabel)}</View>)}
  {!!key&&!hits.length&&!danger&&<View style={{...card,backgroundColor:level.orange.bg}}><Text style={{...align,lineHeight:23,color:level.orange.text}}>{t.noMatch}</Text></View>}
  <Text style={{...align,fontSize:13,lineHeight:20,color:slate,marginBottom:18}}>{t.disclaimer}</Text>
  <Emergency c={local[lang]} align={align} open={open}/>
 </View>
}


const slots=[['morning','sunrise','#B45309','#FEF3C7'],['noon','sun','#C2410C','#FFEDD5'],['evening','sunset','#BE185D','#FCE7F3'],['night','moon','#4338CA','#E0E7FF']];
const Outline=({icon,children,onPress})=><Button onPress={onPress} style={{...row,justifyContent:'center',borderWidth:1.5,borderColor:accent,backgroundColor:'white',borderRadius:14,minHeight:50,marginBottom:14}}><Glyph name={icon} size={18} color={accent}/><Text style={{color:accent,fontWeight:'700',fontSize:16}}>{children}</Text></Button>;
function MyList({lang,align,list,pick,open}){
 const t=site.list[lang],c=local[lang],[saved,write,status,schedule]=list,[q,set]=useState('');
 const found=q.trim()?search(data,q):data,[all,more]=useState(false),shown=q.trim()||all?found:found.slice(0,5);
 const pairs=saved.flatMap((a,i)=>saved.slice(i+1).map(b=>{const p=site.pairs[[a,b].sort().join('|')];return p&&{...p,a,b}})).filter(Boolean).sort((a,b)=>['red','orange','green'].indexOf(a.level)-['red','orange','green'].indexOf(b.level));
 const name=s=>data.find(m=>m.slug===s).names[lang],labels={red:t.levelRed,orange:t.levelOrange,green:t.levelGreen};
 const toggle=s=>write(saved.includes(s)?saved.filter(x=>x!==s):[...saved,s]);
 const clear=()=>Alert.alert(c[14]+'?',undefined,[{text:c[3],style:'cancel'},{text:c[14],style:'destructive',onPress:()=>write([])}]);
 const d=site.dose[lang],time=site.times[lang];
 const keep=next=>write(saved,next);
 const slot=(m,k)=>{const cur=schedule[m]||[],next={...schedule,[m]:cur.includes(k)?cur.filter(x=>x!==k):[...cur,k]};for(const key of Object.keys(next))if(!saved.includes(key)||!next[key].length)delete next[key];keep(next)};
 const timed=saved.filter(m=>schedule[m]?.length);
 const printList=()=>print(lang,t.title,ul(saved.map(name))+(pairs.length?h('h2',t.pairCheckTitle)+pairs.map(p=>{const x=site.pairText[p.text][lang];return '<div class="box">'+h('b',name(p.a)+' + '+name(p.b)+': '+labels[p.level])+h('p',x.what)+h('p',t.whatToDo+': '+x.action)+'</div>'}).join(''):''),t.disclaimer);
 const printPlan=()=>print(lang,d.title,'<table><tr>'+h('th',t.title)+slots.map(([k])=>h('th',time[k])).join('')+'</tr>'+timed.map(m=>'<tr>'+h('td',name(m))+slots.map(([k])=>h('td',schedule[m].includes(k)?'✓':'')).join('')+'</tr>').join('')+'</table>',d.disclaimer);
 const found1=s=>{
  const share=site.share[lang];
  if(saved.includes(s))return Alert.alert(name(s),share.onList);
  Alert.alert(name(s),share.addToList+'?',[
   {text:c[3],style:'cancel'},
   {text:c[7],onPress:async()=>{if(await write([...saved,s]))Alert.alert(name(s)+' '+site.batch[lang].foundSuffix)}}
  ])
 };
 const scan={
  da:['Scan en æske','Kontrollér navnet, før du tilføjer medicinen.'],
  en:['Scan a pack','Check the name before adding the medicine.'],
  so:['Sawir baakadka','Hubi magaca ka hor intaadan daawada ku darin liiska.'],
  ar:['امسح عبوة الدواء','تحقق من الاسم قبل إضافة الدواء إلى القائمة.']
 }[lang];
 return <View><Intro align={align}>{t.intro}</Intro>
  {status==='ready'&&<Camera lang={lang} ui={site.ui[lang]} align={align} title={scan[0]} intro={scan[1]} onFound={found1}/>}
  {status==='error'&&<Text style={{...align,color:'#a42330',marginBottom:12}}>{c[1]}</Text>}
  <SearchField align={align} value={q} onChangeText={set} placeholder={t.searchPlaceholder} accessibilityLabel={t.searchPlaceholder}/>
  {!found.length&&<Text style={{...align,color:slate,marginBottom:12}}>{misc[lang].none}</Text>}
  {shown.map(m=>{const on=saved.includes(m.slug);return <Button key={m.slug} disabled={status!=='ready'} accessibilityRole="checkbox" accessibilityState={{checked:on}} onPress={()=>{Keyboard.dismiss();toggle(m.slug)}} style={{...card,...row,padding:10,marginBottom:8,borderRadius:15,...(on?{backgroundColor:soft,borderColor:softLine}:{})}}><Letter>{m.names[lang]}</Letter><Text style={{...align,flex:1,fontWeight:'600',fontSize:16,color:dark}}>{m.names[lang]}</Text><View style={{width:26,height:26,borderRadius:8,borderWidth:1.5,borderColor:on?accent:'#cbd5e1',backgroundColor:on?accent:'white',alignItems:'center',justifyContent:'center'}}>{on&&<Glyph name="check" size={16} color="white"/>}</View></Button>})}
  {shown.length<found.length&&<Button onPress={()=>more(true)} style={{minHeight:46,justifyContent:'center'}}><Text style={{...align,fontWeight:'700',color:accent}}>{site.front[lang].showAll.replace('{n}',found.length)}</Text></Button>}
  <View style={{height:1,backgroundColor:'#e2e8f0',marginVertical:12}}/>
  <Label align={align}>{t.yourListTitle} ({saved.length})</Label>
  {!saved.length&&<View style={card}><Text style={{...align,color:slate,lineHeight:22}}>{t.empty}</Text></View>}
  {saved.map(s=><View key={s} style={{...card,...row,padding:10,marginBottom:8,borderRadius:15,backgroundColor:soft,borderColor:softLine}}><Button onPress={()=>pick(s)} style={{...row,flex:1,minHeight:44}}><Letter>{name(s)}</Letter><Text style={{...align,flex:1,fontWeight:'600',fontSize:16,color:dark}}>{name(s)}</Text></Button><Button accessibilityLabel={t.remove+' '+name(s)} onPress={()=>toggle(s)} style={{width:44,height:44,borderRadius:12,backgroundColor:'white',borderWidth:1,borderColor:'#fecaca',alignItems:'center',justifyContent:'center'}}><Glyph name="trash" size={18} color="#b91c1c"/></Button></View>)}
  {!!pairs.length&&<Text accessibilityRole="header" style={{...bold,...align,color:dark,marginVertical:12}}>{t.pairCheckTitle}</Text>}
  {pairs.map(p=>{const l=level[p.level],x=site.pairText[p.text][lang];return <View key={p.a+p.b} style={{...card,borderStartWidth:5,borderStartColor:p.level==='red'?'#991b1b':l.ring,gap:9}}>
   <View style={{...row,gap:12}}><View style={{width:40,height:40,borderRadius:20,backgroundColor:l.bg,alignItems:'center',justifyContent:'center'}}><Glyph name={p.level==='red'?'ban':p.level==='orange'?'warn':'check'} color={l.ring}/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:16,lineHeight:22,color:dark}}>{name(p.a)} + {name(p.b)}</Text><Text style={{...align,fontWeight:'700',fontSize:15,color:l.text}}>{labels[p.level]}</Text></View></View>
   <Text style={{...align,lineHeight:23,color:dark}}>{x.what}</Text><Text style={{...align,lineHeight:23,color:dark}}><Text style={{fontWeight:'700'}}>{t.whatToDo}: </Text>{x.action}</Text>
   <Text style={{...align,fontSize:13,color:slate}}>{t.pairSourceLabel}: {p.sourceName}</Text><Text accessibilityRole="link" onPress={()=>open(p.sourceUrl)} style={{...align,fontWeight:'600',color:accent,textDecorationLine:'underline',paddingVertical:6}}>{t.pairViewSource}</Text></View>})}
  {!!saved.length&&<View style={{...card,backgroundColor:soft,borderColor:softLine}}><Text style={{...align,fontWeight:'700',fontSize:16,color:dark}}>{t.adviceTitle}</Text><Text style={{...align,color:'#475569',lineHeight:23,marginTop:6}}>{t.adviceText}</Text></View>}
  {!!saved.length&&<Button onPress={()=>Share.share({message:t.title+'\n\n'+saved.map(name).join('\n')+'\n\n'+t.disclaimer}).catch(()=>{})} style={{...row,justifyContent:'center',backgroundColor:accent,borderRadius:14,minHeight:52,marginBottom:14}}><Glyph name="share" size={18} color="white"/><Text style={{color:'white',fontWeight:'700',fontSize:16}}>{t.shareBtn}</Text></Button>}
  {!!saved.length&&<Outline icon="print" onPress={printList}>{t.printBtn}</Outline>}
  {!!saved.length&&<View style={{...card,gap:12}}><Text accessibilityRole="header" style={{...bold,...align,color:dark}}>{d.title}</Text><Text style={{...align,color:slate,lineHeight:22}}>{d.intro}</Text>
   {saved.map(m=><View key={m} style={{borderTopWidth:1,borderColor:'#e2e8f0',paddingTop:12,gap:10}}><Text style={{...align,fontWeight:'700',fontSize:16,color:dark}}>{name(m)}</Text><View style={{flexDirection:'row',gap:7}}>{slots.map(([k,icon,color,bg])=>{const on=!!schedule[m]?.includes(k);return <Button key={k} accessibilityRole="checkbox" accessibilityLabel={name(m)+', '+time[k]} accessibilityState={{checked:on}} disabled={status!=='ready'} onPress={()=>slot(m,k)} style={{flex:1,alignItems:'center',justifyContent:'center',gap:4,minHeight:62,borderRadius:13,borderWidth:1.5,borderColor:color,backgroundColor:on?color:bg}}><Glyph name={icon} size={19} color={on?'white':color}/><Text numberOfLines={1} adjustsFontSizeToFit style={{fontWeight:'700',fontSize:12,color:on?'white':color}}>{time[k]}</Text></Button>})}</View></View>)}
   {timed.length?<Outline icon="print" onPress={printPlan}>{d.printBtn}</Outline>:<Text style={{...align,color:slate,lineHeight:22}}>{d.empty}</Text>}<Text style={{...align,fontSize:13,lineHeight:20,color:slate}}>{d.disclaimer}</Text></View>}
  <Text style={{...align,fontSize:13,lineHeight:20,color:slate,marginBottom:18}}>{t.disclaimer}</Text>
  <Reminders c={c} align={align}/>
  {!!saved.length&&<Button onPress={clear} style={{...row,justifyContent:'center',minHeight:50,marginTop:4}}><Glyph name="trash" size={17} color="#b91c1c"/><Text style={{fontWeight:'700',color:'#b91c1c'}}>{c[14]}</Text></Button>}
 </View>
}

function Pharmacies({lang,align,open}){
 const t=site.pharmacyText[lang],[q,set]=useState(''),[speaks,choose]=useState(''),key=norm(q);
 const list=site.pharmacies.filter(p=>(!speaks||p.contacts.some(c=>c.speaks===speaks))&&(!key||norm([p.name,p.city,p.postalCode].join(' ')).includes(key)));
 const kinds=['',...new Set(site.pharmacies.flatMap(p=>p.contacts.map(c=>c.speaks)))];
 return <View><Intro align={align}>{t.intro}</Intro>
  <SearchField align={align} value={q} onChangeText={set} placeholder={t.searchPlaceholder} accessibilityLabel={t.searchPlaceholder}/>
  <View style={{...row,flexWrap:'wrap',marginBottom:14}}>{kinds.map(k=><Pill key={k} on={speaks===k} disabled={state==='sending'} onPress={()=>{choose(k);mark('')}}>{k?t.langLabels[k]:t.filterAll}</Pill>)}</View>
  {!list.length&&<Text style={{...align,color:slate}}>{t.empty}</Text>}
  {list.map(p=><View key={p.name} style={{...card,borderColor:softLine,borderStartWidth:5,borderStartColor:accent,gap:10}}><Text style={{...bold,...align,color:dark}}>{p.name}</Text><View style={{...row,gap:6}}><Glyph name="pin" size={15} color={slate}/><Text style={{...align,color:slate}}>{p.city}, {p.postalCode}</Text></View>
   <Button onPress={()=>open('tel:'+p.phone.replace(/\s/g,''))} style={{...row,justifyContent:'center',backgroundColor:accent,borderRadius:13,minHeight:50}}><Glyph name="phone" size={17} color="white"/><Text style={{color:'white',fontWeight:'700',fontSize:16}}>{t.call}:</Text><Text style={{color:'white',fontWeight:'700',fontSize:16,writingDirection:'ltr'}}>{p.phone}</Text></Button>
   {p.contacts.map((c,i)=><View key={i} style={{...row,flexWrap:'wrap',backgroundColor:soft,borderWidth:1.5,borderColor:softLine,borderRadius:12,padding:9}}><View style={{backgroundColor:accent,borderRadius:14,paddingHorizontal:11,paddingVertical:5}}><Text style={{color:'white',fontWeight:'700',fontSize:13}}>{t.langLabels[c.speaks]}</Text></View><Text style={{...align,color:dark,flexShrink:1,lineHeight:21}}>{t.askFor}: {c.names[lang].join(', ')}</Text></View>)}</View>)}
 </View>
}
function Contact({lang,align,open,story,startChat,go}){
 const t=site.contact[lang],f=site.feedback[lang],s=site.wall[lang];
 const [type,choose]=useState(story?'testimonial':'praise'),[v,set]=useState({name:'',city:'',email:'',phone:'',msg:''}),[state,mark]=useState('');
 const put=k=>x=>{set({...v,[k]:x});if(state!=='sending')mark('')};
 const invalidEmail=!!v.email.trim()&&!/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(v.email.trim());
 const missing=!v.name.trim()||!v.city.trim()||!v.msg.trim()||(story&&!v.email.trim());
 async function send(){
  if(state==='sending')return;
  if(missing)return mark('missing');
  if(invalidEmail)return mark('email');
  mark('sending');Keyboard.dismiss();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),35000);
  try{
   const r=await fetch(web+'api/contact',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json',Origin:web.slice(0,-1)},body:JSON.stringify({...v,email:v.email.trim(),type,language:lang})});
   if(!r.ok||!(await r.json()).ok)throw Error();
   mark('sent');set({name:'',city:'',email:'',phone:'',msg:''})
  }catch{mark('failed')}finally{clearTimeout(timer)}
 }
 const input=(k,label,more)=><TextInput editable={state!=='sending'} value={v[k]} onChangeText={put(k)} placeholder={label} accessibilityLabel={label} placeholderTextColor={muted} style={{...field,...align,...(more?.multiline?{minHeight:130,paddingTop:14,textAlignVertical:'top'}:{})}} {...more}/>;
 return <View><Text style={{...align,color:slate,lineHeight:23,marginBottom:12}}>{story?s.formIntro:t.intro}</Text>
  {!story&&<><Button onPress={startChat} style={{...card,...row,gap:14,backgroundColor:soft,borderColor:softLine}}><View style={{backgroundColor:accent,borderRadius:12,padding:13}}><Glyph name="chat" color="white"/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:17,color:accent}}>{t.chatTitle}</Text><Text style={{...align,fontSize:14,lineHeight:20,color:slate,marginTop:3}}>{t.emailNote}</Text></View><Glyph name="next" size={18} color={accent} flip={align.writingDirection==='rtl'}/></Button>
  <Label align={align}>{t.emailLabel}</Label>
  <Button onPress={()=>open('mailto:'+mail)} style={{...card,...row,gap:14,borderColor:softLine}}><View style={{backgroundColor:accent,borderRadius:12,padding:11}}><Glyph name="mail" color="white"/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:16,color:green}}>{mail}</Text><Text style={{...align,fontSize:13,color:slate,marginTop:3}}>{t.emailNote}</Text></View></Button>
  <Text style={{...align,fontWeight:'700',color:dark,marginTop:8,marginBottom:10}}>{t.responseTitle}</Text>{t.topics.map(v=><View key={v} style={{...card,...row,paddingVertical:13,marginBottom:8,borderRadius:14}}><View style={{width:8,height:8,borderRadius:4,backgroundColor:accent}}/><Text style={{...align,flex:1,color:dark,fontSize:16}}>{v}</Text></View>)}
  <View style={{height:1,backgroundColor:'#e2e8f0',marginVertical:16}}/><Text accessibilityRole="header" style={{...bold,...align,color:dark}}>{f.formTitle}</Text><Text style={{...align,color:slate,lineHeight:22,marginVertical:8}}>{f.subtitle}</Text>
  <View style={{...row,flexWrap:'wrap',marginBottom:12}}>{['praise','criticism','suggestion'].map(k=><Pill key={k} on={type===k} disabled={state==='sending'} onPress={()=>{choose(k);mark('')}}>{f[k]}</Pill>)}</View></>}
  {input('name',f.nameLabel+' *',{maxLength:80})}{input('city',f.cityLabel+' *',{maxLength:80})}{input('email',story?s.emailLabel+' *':f.emailLabel,{keyboardType:'email-address',autoCapitalize:'none',maxLength:120})}{!story&&input('phone',f.phoneLabel,{keyboardType:'phone-pad',maxLength:30})}{input('msg',(story?s.messagePlaceholder:f.placeholder)+' *',{multiline:true,maxLength:1200})}
  {story&&<Text style={{...align,fontSize:13,lineHeight:20,color:slate,marginBottom:12}}>{s.consentNote}</Text>}
  {!!state&&state!=='sending'&&<Text accessibilityLiveRegion="polite" style={{...align,lineHeight:22,marginBottom:10,fontWeight:'600',color:state==='sent'?green:'#a42330'}}>{state==='sent'?(story?s.sentTitle+'. '+s.sentBody:f.accepted):state==='email'?({da:'Tjek din e-mailadresse',en:'Check your email address',so:'Hubi cinwaanka iimaylkaaga',ar:'تحقق من بريدك الإلكتروني'})[lang]:state==='missing'?(story?s.requiredHint:f.requiredHint):f.failed}</Text>}
  <Button disabled={state==='sending'} onPress={send} style={{backgroundColor:accent,borderRadius:14,minHeight:54,alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'700',fontSize:17}}>{state==='sending'?'…':story?s.sendBtn:f.direct}</Text></Button>
  <Text accessibilityRole="link" onPress={()=>go('privacy')} style={{...align,color:green,textDecorationLine:'underline',paddingVertical:16}}>{misc[lang].privacy}</Text>
 </View>
}


const Fact=({icon,children,align})=><View style={{...card,...row,alignItems:'flex-start',gap:14}}><View style={{width:44,height:44,borderRadius:13,backgroundColor:tint,alignItems:'center',justifyContent:'center'}}><Glyph name={icon} size={22} color={accent}/></View><Text style={{...align,flex:1,fontSize:16,lineHeight:26,color:'#1e293b'}}>{children}</Text></View>;
function About({lang,align,open}){
 const m=site.meMeta[lang],idh=site.idh[lang],icons=['graduation','stethoscope','book','heart'];
 return <View>
  <View style={{...card,padding:0,borderColor:softLine,overflow:'hidden'}}><View style={{...row,gap:16,padding:16}}><View style={{borderRadius:44,padding:3,backgroundColor:'#38bdf8',experimental_backgroundImage:'linear-gradient(135deg,#14b8a6,#38bdf8,#818cf8)'}}><Image source={require('./assets/profil.jpg')} accessible={false} style={{width:78,height:78,borderRadius:39,borderWidth:4,borderColor:'white'}}/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:19,lineHeight:25,color:dark}}>{m.name}</Text><Text style={{...align,fontWeight:'600',color:accent,lineHeight:21,marginTop:4}}>{m.title}</Text></View></View>
   <View style={{...row,gap:14,borderTopWidth:1.5,borderColor:softLine,padding:16}}><Text style={{...align,flex:1,color:slate,lineHeight:21}}>{site.linkedin[lang]}</Text><Button accessibilityRole="link" onPress={()=>open('https://www.linkedin.com/in/ibrahim-dahir-hanaf-44137044a/')} style={{...row,gap:7,backgroundColor:accent,borderRadius:24,minHeight:46,paddingHorizontal:18}}><Glyph name="link" size={15} color="white"/><Text style={{color:'white',fontWeight:'700'}}>LinkedIn</Text></Button></View></View>
  <View style={card}><View style={{...row,alignItems:'flex-start',gap:13}}><Image source={require('./assets/links/idh-logo.png')} accessible={false} style={{width:52,height:52}}/><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:17,color:dark}}>{idh.heading}</Text><Text style={{...align,color:slate,lineHeight:23,marginTop:6}}>{idh.text}</Text></View></View><Button accessibilityRole="link" onPress={()=>open('https://ibrahimdh.dk/')} style={{alignSelf:'flex-start',backgroundColor:'#1E3046',borderRadius:24,minHeight:46,justifyContent:'center',paddingHorizontal:20,marginTop:14}}><Text style={{color:'white',fontWeight:'700'}}>{idh.button}</Text></Button></View>
  {site.meBullets[lang].map((b,i)=><Fact key={i} icon={icons[i%4]} align={align}>{b.text}</Fact>)}
 </View>
}
const legal=['#d12424','#7C3AED','#a35905','#0270a9','#0a766d','#7d53dd'];
const appPrivacy=require('./app-privacy.json');
const Privacy=({lang,align})=>[...appPrivacy[lang],...site.privacy[lang].map(x=>({...x,title:'SomaliMed.dk · '+x.title}))].map((s,i)=>{const color=legal[i%6];return <View key={s.title} style={{...card,padding:18}}><View style={{...row,gap:12,marginBottom:10}}><View style={{width:32,height:32,borderRadius:16,backgroundColor:color,alignItems:'center',justifyContent:'center'}}><Text style={{color:'white',fontWeight:'700'}}>{i+1}</Text></View><Text accessibilityRole="header" style={{...align,flex:1,fontWeight:'700',fontSize:18,lineHeight:24,color}}>{s.title}</Text></View><View style={{gap:9}}>{s.items.length>1?s.items.map(v=><Bullet key={v} align={align} color={color}>{v}</Bullet>):<Text style={{...align,fontSize:16,lineHeight:26,color:'#334155'}}>{s.items[0]}</Text>}</View></View>});
function AboutSite({lang,align}){
 const icons=['pill','languages','badge','refresh'];
 return <View><View style={{...card,backgroundColor:soft,borderColor:softLine}}><Text style={{...align,fontWeight:'700',fontSize:17,color:accent}}>{site.siteTagline[lang]}</Text></View>{site.siteBullets[lang].map((b,i)=><Fact key={i} icon={icons[i%4]} align={align}>{b.text}</Fact>)}</View>
}
function Question({n,v,align}){
 const [on,set]=useState(false);
 return <View style={{...card,padding:0,...(on?{borderColor:softLine}:{})}}><Button accessibilityState={{expanded:on}} onPress={()=>set(!on)} style={{...row,gap:12,padding:14,minHeight:62}}><View style={{width:30,height:30,borderRadius:15,backgroundColor:on?accent:tint,alignItems:'center',justifyContent:'center'}}><Text style={{fontWeight:'700',fontSize:13,color:on?'white':accent}}>{n}</Text></View><Text style={{...align,flex:1,fontWeight:'700',fontSize:16,lineHeight:22,color:dark}}>{v.q}</Text><View style={{width:30,height:30,borderRadius:15,backgroundColor:tint,alignItems:'center',justifyContent:'center'}}><Glyph name={on?'close':'plus'} size={15} color={accent}/></View></Button>
  {on&&<View style={{paddingHorizontal:16,paddingBottom:16,gap:9}}>{v.bullets.map(b=><Bullet key={b} align={align} color={accent}>{b}</Bullet>)}</View>}</View>
}
const Faq=({lang,align})=>site.faq[lang].items.map((v,i)=><Question key={lang+i} n={i+1} v={v} align={align}/>);

const cardTone={rose:['#FFF1F2','#BE123C','#FECDD3','shield'],sky:['#F0F9FF','#0369A1','#BAE6FD','clock'],amber:['#FFFBEB','#B45309','#FDE68A','warn']};
function Cards({lang,align,rtl,only}){
 const t=site.cardsText[lang],[cat,choose]=useState(()=>only?site.cards.findIndex(c=>c.id==='dosering'):null),[to,show]=useState(lang==='so'?'da':'so'),[on,flip]=useState(null);
 if(cat===null)return <View><Intro align={align}>{t.intro}</Intro>{site.cards.map((c,i)=>{const [bg,color,line,icon]=cardTone[c.color];return <Button key={c.id} onPress={()=>choose(i)} style={{...card,...row,gap:14,backgroundColor:bg,borderColor:line}}><View style={{width:50,height:50,borderRadius:25,backgroundColor:color,alignItems:'center',justifyContent:'center'}}><Glyph name={icon} size={24} color="white"/></View><View style={{flex:1}}><Text style={{...align,fontWeight:'700',fontSize:18,color}}>{c.label[lang]}</Text><Text style={{...align,color:slate,marginTop:2}}>{c.phrases.length}</Text></View><Glyph name="next" color={color} flip={rtl}/></Button>})}</View>;
 const c=site.cards[cat],[bg,color,line,icon]=cardTone[c.color];
 return <View><Button onPress={()=>{choose(null);flip(null)}} style={{...row,gap:6,alignSelf:'flex-start',minHeight:46}}><Glyph name="back" color={color} flip={rtl}/><Text style={{fontWeight:'700',color}}>{t.back}</Text></Button>
  <View style={{...row,gap:12,marginBottom:14}}><View style={{width:42,height:42,borderRadius:21,backgroundColor:color,alignItems:'center',justifyContent:'center'}}><Glyph name={icon} color="white"/></View><Text style={{...align,flex:1,fontWeight:'700',fontSize:20,color}}>{c.label[lang]}</Text></View>
  {!!only&&<View style={{...card,backgroundColor:soft,borderColor:softLine}}><Text style={{...align,fontWeight:'700',fontSize:16,color:accent}}>{t.forMedicine} {data.find(m=>m.slug===only).names[lang]}</Text>{!!site.chips[only]?.[lang]&&<Text style={{...align,color:'#475569',lineHeight:22,marginTop:5}}>{t.usualDosing}: {site.chips[only][lang].map(v=>v.text).join(', ')}</Text>}</View>}
  <Label align={align}>{t.showLanguage}</Label><View style={{...row,flexWrap:'wrap',marginBottom:14}}>{langs.filter(([k])=>k!==lang).map(([k,v])=><Pill key={k} on={to===k} onPress={()=>show(k)}>{v}</Pill>)}</View>
  {c.phrases.map((p,i)=>{const flipped=on===i;return <Button key={i} onPress={()=>flip(flipped?null:i)} style={{...card,backgroundColor:flipped?color:bg,borderColor:flipped?color:line,minHeight:flipped?160:76,justifyContent:'center',gap:8}}><Text style={{...(flipped?{textAlign:'center',writingDirection:to==='ar'?'rtl':'ltr'}:align),fontWeight:'700',fontSize:flipped?27:18,lineHeight:flipped?37:25,color:flipped?'white':dark}}>{flipped?p[to]:p[lang]}</Text><Text style={{...(flipped?{textAlign:'center'}:align),fontSize:14,color:flipped?'#ffffffdd':color}}>{flipped?p[lang]:t.tapToReveal}</Text></Button>})}
 </View>
}

const wordColors=['#DC2626','#7C3AED','#0369A1','#B45309','#0F766E','#BE185D'];
function Glossary({lang,align,rtl}){
 const [q,set]=useState(''),[mode,tab]=useState('list'),[n,go]=useState(0),[on,flip]=useState(false),key=norm(q),T=site.tabs[lang];
 const list=site.glossary.filter(g=>!key||norm(g.term[lang]+' '+g.term.da+' '+g.explanation[lang]).includes(key)),g=site.glossary[n];
 const step=d=>{flip(false);go((n+d+site.glossary.length)%site.glossary.length)};
 return <View><Intro align={align}>{site.glossarySub[lang]}</Intro>
  <View style={{flexDirection:'row',gap:6,backgroundColor:'#f0fdfa',borderWidth:1.5,borderColor:'#99f6e4',borderRadius:16,padding:5,marginBottom:16}}>{[['list','list',T.list],['cards','cards',T.cards]].map(([k,icon,label])=><Button key={k} accessibilityState={{selected:mode===k}} onPress={()=>tab(k)} style={{...row,gap:7,flex:1,justifyContent:'center',minHeight:46,borderRadius:12,backgroundColor:mode===k?'#0b7f86':'transparent',...(mode===k?{experimental_backgroundImage:'linear-gradient(135deg,#0D9488,#0369a1)'}:{})}}><Glyph name={icon} size={17} color={mode===k?'white':'#0f766e'}/><Text style={{fontWeight:'700',color:mode===k?'white':'#0f766e'}}>{label}</Text></Button>)}</View>
  {mode==='list'?<><SearchField align={align} value={q} onChangeText={set} placeholder={site.wordSearch[lang]} accessibilityLabel={site.wordSearch[lang]}/>{!list.length&&<Text style={{...align,color:slate}}>{site.noWord[lang]}</Text>}
   {list.map((v,i)=>{const color=wordColors[i%6];return <View key={v.id} style={{...card,borderStartWidth:5,borderStartColor:color}}><Text style={{...align,fontWeight:'700',fontSize:18,color,marginBottom:6}}>{v.term[lang]}</Text><Text style={{...align,fontSize:16,lineHeight:25,color:'#334155'}}>{v.explanation[lang]}</Text></View>})}</>
  :<><Button onPress={()=>flip(!on)} style={{minHeight:270,borderRadius:26,padding:24,alignItems:'center',justifyContent:'center',backgroundColor:on?'white':wordColors[n%6],borderWidth:2,borderColor:wordColors[n%6]}}><Text style={{textAlign:'center',writingDirection:align.writingDirection,fontWeight:on?'400':'700',fontSize:on?18:30,lineHeight:on?28:40,color:on?'#334155':'white'}}>{on?g.explanation[lang]:g.term[lang]}</Text></Button>
   <View style={{...row,justifyContent:'space-between',marginVertical:16}}><Button accessibilityLabel="−" onPress={()=>step(-1)} style={{width:54,height:54,borderRadius:27,backgroundColor:accent,alignItems:'center',justifyContent:'center'}}><Glyph name="back" color="white" flip={rtl}/></Button><Text style={{fontWeight:'700',color:slate,writingDirection:'ltr'}}>{n+1} / {site.glossary.length}</Text><Button accessibilityLabel="+" onPress={()=>step(1)} style={{width:54,height:54,borderRadius:27,backgroundColor:accent,alignItems:'center',justifyContent:'center'}}><Glyph name="next" color="white" flip={rtl}/></Button></View></>}
 </View>
}

function Fasting({lang,align,pick,rtl}){
 const t=site.prayer[lang],c=local[lang],[today]=useState(()=>danishToday());
 const ramadan=site.ramadan.find(d=>addDays(d,RAMADAN_DAYS-1)>=today)||null;
 const [cityId,setCity]=useState(DANISH_CITIES[0].id),[menu,setMenu]=useState(false),[when,setWhen]=useState(null),[start,setStart]=useState(ramadan&&ramadan>today?ramadan:today),[plan,setPlan]=useState([]),[busy,wait]=useState(false);
 React.useEffect(()=>{Store.getItemAsync('somalimed.city').then(v=>{if(DANISH_CITIES.some(x=>x.id===v))setCity(v)}).catch(()=>{});fastingPlan().then(setPlan).catch(()=>{})},[]);
 const city=DANISH_CITIES.find(x=>x.id===cityId),end=ramadan&&addDays(ramadan,RAMADAN_DAYS-1),underway=ramadan&&ramadan<=today&&ramadan<start&&start<=end;
 const count=underway?Math.round((Date.parse(end)-Date.parse(start))/86400000)+1:RAMADAN_DAYS,days=getFastingDays(start,count,city),first=days[0],last=days[days.length-1],date=d=>d.split('-').reverse().join('.');
 async function save(){
  if(!when||busy)return;wait(true);
  try{
   const now=new Date(),entries=days.flatMap(d=>[...(when!=='iftar'?[{date:d.date,at:d.suhoorReminder,period:'suhoor'}]:[]),...(when!=='suhoor'?[{date:d.date,at:d.iftarReminder,period:'iftar'}]:[])]).filter(e=>e.at>now);
   Store.setItemAsync('somalimed.city',cityId).catch(()=>{});
   if(!await setFasting(entries,{suhoor:'SomaliMed: '+c[16],iftar:'SomaliMed: '+c[17]},c[12]))Alert.alert(c[10]);
   setPlan(await fastingPlan())
  }catch{Alert.alert(c[11])}finally{wait(false)}
 }
 async function stop(){wait(true);try{await clearFasting();setPlan([])}catch{Alert.alert(c[11])}finally{wait(false)}}
 const box2=(bg,line,color,title,desc,a,b)=><View style={{...card,backgroundColor:bg,borderColor:line}}><Text style={{...align,fontWeight:'700',fontSize:17,color}}>{title}</Text><Text style={{...align,color,lineHeight:21,marginTop:3}}>{desc}</Text><View style={{flexDirection:'row',gap:14,marginTop:12}}>{[[t.firstDay,a],[t.lastDay,b]].map(([l,v])=><View key={l} style={{flex:1}}><Text style={{...align,fontWeight:'600',fontSize:13,color}}>{l}</Text><Text style={{...align,fontWeight:'700',fontSize:25,color}}>{v}</Text></View>)}</View></View>;
 return <View><Intro align={align}>{t.subtitle}</Intro>
  <Label align={align}>{t.cityLabel}</Label><Button onPress={()=>setMenu(true)} style={{...field,...row}}><Text style={{...align,flex:1,fontWeight:'600',fontSize:16,color:dark}}>{city.name}</Text><Glyph name="down" size={18} color={slate}/></Button>
  <Label align={align}>{t.startLabel}</Label><View style={{...field,...row,justifyContent:'space-between',paddingHorizontal:5}}><Button disabled={start<=today} accessibilityLabel="−1" onPress={()=>setStart(addDays(start,-1))} style={{width:44,height:42,alignItems:'center',justifyContent:'center',opacity:start<=today?.3:1}}><Glyph name="back" color={accent} flip={rtl}/></Button><Text style={{fontWeight:'700',fontSize:18,color:dark,writingDirection:'ltr'}}>{date(start)}</Text><Button accessibilityLabel="+1" onPress={()=>setStart(addDays(start,1))} style={{width:44,height:42,alignItems:'center',justifyContent:'center'}}><Glyph name="next" color={accent} flip={rtl}/></Button></View>
  <Text style={{...align,fontSize:14,lineHeight:21,color:slate,marginBottom:14}}>{t.startNote}</Text>
  <Text style={{...align,fontWeight:'700',fontSize:16,color:dark,marginBottom:10}}>{t.period}: {date(first.date)} – {date(last.date)}</Text>
  {box2('#f0fdf4','#bbf7d0','#166534',t.suhoorLabel,t.suhoorDesc,first.fajr,last.fajr)}{box2('#fff7ed','#fed7aa','#9a3412',t.iftarLabel,t.iftarDesc,first.maghrib,last.maghrib)}
  <Text style={{...align,color:slate,lineHeight:22,marginVertical:8}}>{t.planNote}</Text>
  <Text accessibilityRole="header" style={{...bold,...align,color:dark,marginTop:12,marginBottom:10}}>{t.whenTitle}</Text>
  {[['suhoor',t.onlySuhoor],['iftar',t.onlyIftar],['both',t.both]].map(([k,l])=><Button key={k} accessibilityRole="radio" accessibilityState={{checked:when===k}} onPress={()=>setWhen(k)} style={{...card,...row,marginBottom:8,minHeight:54,...(when===k?{backgroundColor:'#f0fdf4',borderColor:'#16a34a'}:{})}}><View style={{width:22,height:22,borderRadius:11,borderWidth:when===k?7:2,borderColor:when===k?'#16a34a':'#cbd5e1'}}/><Text style={{...align,flex:1,fontWeight:'600',fontSize:16,color:dark}}>{l}</Text></Button>)}
  <Text style={{...align,color:slate,lineHeight:22,marginTop:8}}>{t.whenNote}</Text><View style={{...row,alignItems:'flex-start',backgroundColor:'#fffbeb',borderWidth:1.5,borderColor:'#fde68a',borderRadius:14,padding:13,marginVertical:14}}><Glyph name="warn" color="#b45309"/><Text style={{...align,flex:1,color:'#78350f',lineHeight:22,fontWeight:'600'}}>{t.insulinNote}</Text></View>
  <Button disabled={!when||busy} onPress={save} style={{backgroundColor:'#166534',borderRadius:14,minHeight:54,alignItems:'center',justifyContent:'center',opacity:!when||busy?.45:1}}><Text style={{color:'white',fontWeight:'700',fontSize:17}}>{t.confirm}</Text></Button>
  {!!plan.length&&<View accessibilityLiveRegion="polite" style={{...card,...row,marginTop:12,backgroundColor:'#f0fdf4',borderColor:'#bbf7d0'}}><Glyph name="check" color="#166534"/><Text style={{...align,flex:1,fontWeight:'700',lineHeight:22,color:'#166534'}}>{t.period}: {date(plan[0].slice(0,10))} – {date(plan[plan.length-1].slice(0,10))}</Text><Button disabled={busy} onPress={stop} style={{minHeight:44,justifyContent:'center',paddingHorizontal:8}}><Text style={{fontWeight:'700',color:'#b91c1c'}}>{c[8]}</Text></Button></View>}
  <Text style={{...align,fontSize:13,lineHeight:20,color:slate,marginVertical:16}}>{t.disclaimer}</Text>
  <Picker open={menu} close={()=>setMenu(false)} items={DANISH_CITIES.map(x=>[x.id,x.name])} value={cityId} onPick={setCity} rtl={rtl}/>
 </View>
}
export {Privacy,web,langs,misc,cap,plain,Fold,Bullet,Header,Severity,MyList,Pharmacies,Contact,About,AboutSite,Faq,Cards,Glossary,Fasting,pageBg,soft,softLine};
