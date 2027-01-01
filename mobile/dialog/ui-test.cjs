const assert=require('node:assert/strict')
const code=require('@babel/core').transformFileSync(__dirname+'/Dialog.js',{babelrc:false,configFile:false,plugins:['@babel/plugin-transform-react-jsx','@babel/plugin-transform-modules-commonjs']}).code
const states=[]
let cursor,tree,answer='Waxaan raadinayaa Metformin.',ready=true,allowed=true
const React={createElement:(type,p,...children)=>({type,p:{...p,children:children.length===1?children[0]:children}}),useState(x){const i=cursor++;if(!(i in states))states[i]=x;return [states[i],v=>states[i]=typeof v==='function'?v(states[i]):v]},useRef(x){const i=cursor++;return states[i]??={current:x}},useEffect(){}}
const stub={react:React,'react-native':{TextInput:'input',Keyboard:{dismiss(){}},Alert:{alert(){}}},'expo-speech':{stop(){}},'expo-file-system':{File:class{base64(){return 'abc'}}},'expo-audio':{RecordingPresets:{HIGH_QUALITY:{}},useAudioRecorder:()=>({record(){},stop(){},prepareToRecordAsync(){}}),useAudioRecorderState:()=>({durationMillis:2100,isRecording:true,metering:-22}),setAudioModeAsync(){},requestRecordingPermissionsAsync:()=>({granted:allowed})},'../parts':{},'../assets/icon.png':1}
const mod={}
new Function('require','exports','process','fetch',code)(k=>stub[k]||require(k),mod,{env:{EXPO_PUBLIC_VOICE_URL:'mock',EXPO_PUBLIC_VOICE_SESSION:'test'}},async url=>({ok:true,json:async()=>url.endsWith('ready')?{ready}:typeof answer==='string'?{result:answer}:answer}))
function render(){
 cursor=0;tree=[]
 function visit(v){
 if(Array.isArray(v))return v.forEach(visit)
 if(v==null||typeof v==='boolean')return
 tree.push(v);if(v.p)visit(v.p.children)
 }
 visit(mod.default())
}
const field=i=>tree.filter(n=>n.type==='input')[i].p
const press=async name=>{const btn=tree.find(n=>n.p&&(n.p.access===name||n.p.children===name)&&n.p.onPress);assert.ok(btn,name);assert.ok(!btn.p.disabled);await btn.p.onPress();render()}
;(async()=>{
 render();assert.equal(field(0).accessibilityLabel,'Af-Soomaali')
 assert.equal(field(1).accessibilityLabel,'Dansk')
 await press('Ma haysaan daawadan?');await press('Atorvastatin');assert.equal(field(0).value,'Ma haysaan Atorvastatin?');assert.ok(tree.includes('Har I Atorvastatin på lager?'))
 await press('Ryd');field(0).onChangeText('amlo dibin');render();assert.ok(tree.includes('Amlodipin'));assert.equal(field(0).value,'amlo dibin');await press('Haa');assert.equal(field(0).value,'amlo dibin');await press('Ryd')
 field(0).onChangeText(answer);render();await press('Turjun')
 assert.equal(field(0).value,answer);assert.ok(tree.includes('Jeg leder efter Metformin.'))
 await press('Haa');assert.ok(tree.includes('Jeg leder efter Metformin.'))
 await press('Ryd');await press('Mikrofon Af-Soomaali')
 assert.ok(tree.some(x=>typeof x==='string'&&x.includes('2 / 15')))
 await press('Stop');assert.equal(field(0).value,answer)
 await press('Ryd');answer='Amlodipin';await press('Mikrofon Af-Soomaali');await press('Stop');assert.equal(field(0).value,answer);assert.ok(tree.includes('Dansk'));assert.ok(tree.includes('Amlodipin'))
 await press('Ryd');answer='دواء';await press('Mikrofon Af-Soomaali');await press('Stop')
 assert.equal(field(0).value,'');assert.ok(tree.includes('Jeg kunne ikke genkende navnet.'))
 await press('Ryd');answer={candidate:'atorvastatin',heard:'أتورفاستاتين'};await press('Mikrofon Af-Soomaali');await press('Stop')
 assert.equal(field(0).value,'');assert.ok(tree.includes('Atorvastatin'));await press('Haa');assert.equal(field(0).value,'Atorvastatin')
 await press('Ryd');ready=false;await press('Mikrofon Dansk')
 assert.ok(tree.some(t=>typeof t==='string'&&t.includes('svarer ikke')))
 ready=true;allowed=false;await press('Mikrofon Dansk')
 assert.ok(tree.some(t=>typeof t==='string'&&t.includes('Tillad mikrofonen')))
 console.log('Mock screen: language, manual text, translation retained, timer, stop, script, offline, permission passed')
})()
