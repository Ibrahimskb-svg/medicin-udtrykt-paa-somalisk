// Simulerede svar fra Microsoft. Ingen netværk.
const assert=require('node:assert/strict');
const {turn,locked}=require('./server'),{createDialog}=require('./turn');
const env={DIALOG_CODE:'prove-kode-123',SPEECH_KEY:'s',TRANSLATOR_KEY:'t',AZURE_REGION:'northeurope'},code=env.DIALOG_CODE;
const json=(v,status=200)=>new Response(JSON.stringify(v),{status});
const fails=(b,c,e=env,s=()=>{throw Error('netværk brugt')})=>assert.rejects(turn(b,e,s),x=>x.code===c,c);
(async()=>{
 await fails({op:'ready',code:'x'},'code');await fails({op:'ready'},'code');await fails(null,'code');
 await fails({op:'ready',code},'setup',{...env,DIALOG_CODE:''});await fails({op:'ready',code},'setup',{...env,AZURE_REGION:'eastus'});
 assert.deepEqual(await turn({op:'ready',code},env),{value:true});
 await fails({op:'x',code},'input');await fails({op:'translate',code,a:'da',b:'da',text:'hej'},'input');await fails({op:'translate',code,a:'da',b:'xx',text:'hej'},'input');await fails({op:'translate',code,a:'da',b:'so',text:'a'.repeat(401)},'input');await fails({op:'hear',code,lang:'so',audio:'AAAA'},'input');
 let seen;const audio=Buffer.alloc(32000).toString('base64');
 let r=await turn({op:'hear',code,lang:'so',audio},env,async(u,i)=>{seen=[u,i];return json({RecognitionStatus:'Success',NBest:[{Display:'Waan ku salaamayaa.',Confidence:.9}]})});
 assert.deepEqual(r.value,{text:'Waan ku salaamayaa.',confidence:.9});assert.match(seen[0],/northeurope.*language=so-SO/);assert.equal(seen[1].body.length,32044);assert.equal(seen[1].body.toString('ascii',0,4),'RIFF');
 assert.equal((await turn({op:'hear',code,lang:'da',audio},env,async()=>json({RecognitionStatus:'NoMatch'}))).value.text,'');
 await fails({op:'hear',code,lang:'da',audio},'quota',env,async()=>json({},429));await fails({op:'hear',code,lang:'da',audio},'service',env,async()=>json({},500));
 const med=createDialog({meds:require('../med.json'),cards:require('../site.json').cards,aliases:require('./aliases.json')});
 const engine={translate:async(text,a,b,terms)=>(await turn({op:'translate',code,a,b,text,terms},env,async(u,i)=>{seen=[u,JSON.parse(i.body)[0].Text];return json([{translations:[{text:seen[1].replace('Jeg tager',"Waxaan qaataa").replace('hver dag','maalin kasta')}]}])})).value};
 let x=await med.translate('Jeg tager Eliquis hver dag',2,0,engine);
 assert.match(seen[1],/<mstrans:dictionary translation="Eliquis">Eliquis<\/mstrans:dictionary>/);assert.equal(x.result,'Waxaan qaataa Eliquis maalin kasta');assert.equal(x.level,'machine');
 await med.translate('Jeg tager Eliquis hver dag',2,1,engine);assert.match(seen[1],/translation="[\u0600-\u06ff ]+">Eliquis/);
 assert.equal(locked('a < b & "c"',[]),'a &lt; b &amp; &quot;c&quot;');
 r=await turn({op:'translate',code,a:'da',b:'en',text:'1 < 2 & 3'},env,async(u,i)=>json([{translations:[{text:JSON.parse(i.body)[0].Text}]}]));assert.equal(r.value,'1 < 2 & 3');
 r=await turn({op:'speak',code,lang:'so',text:'Haa <b>'},env,async(u,i)=>{seen=[u,i.body];return new Response(Buffer.from('mp3'))});assert.equal(Buffer.from(r.value,'base64').toString(),'mp3');assert.match(seen[1],/so-SO-UbaxNeural/);assert.match(seen[1],/Haa &lt;b&gt;/);
 console.log('PASS server: kode, grænser, tale, låste medicinnavne, stemme og fejl');
})().catch(e=>{console.error(e);process.exitCode=1});
