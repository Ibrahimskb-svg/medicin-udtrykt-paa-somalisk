const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{spawn,execFileSync}=require('node:child_process');
const root=path.join(os.homedir(),'SomaliMed-Expo-GitHub');
const api='https://api.github.com/repos/Ibrahimskb-svg/medicin-udtrykt-paa-somalisk/git/';
const files=['package.json','package-lock.json','app.json','assets/icon.png','assets/skranke.png','index.js','Player.js','search.js','med.json','test.js','App.js'];
const hash=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
async function get(url){
 const r=await fetch(api+url,{signal:AbortSignal.timeout(45000)});
 if(!r.ok)throw Error('GitHub '+r.status);
 return r.json();
}
async function sync(live=false){
 const t=await get('trees/app/somalimed-expo:mobile?recursive=1');
 const next=Object.fromEntries(files.map(f=>[f,t.tree.find(x=>x.type==='blob'&&x.path===f)?.sha]));
 if(files.some(f=>!next[f]))throw Error('Ufuldstændig version på GitHub');
 const previous=fs.existsSync('.sync.json')?JSON.parse(fs.readFileSync('.sync.json')):{};
 const changed=files.filter(f=>previous[f]!==next[f]);
 if(!changed.length&&live)return;
 function protect(){
 for(const f of files)if(fs.existsSync(f)&&hash(fs.readFileSync(f))!==previous[f]&&hash(fs.readFileSync(f))!==next[f])throw Error('Lokale ændringer bevaret i '+f);
 }
 protect();
 if(live&&changed.some(f=>['package.json','package-lock.json','app.json'].includes(f)))throw Error('Ny opsætning kræver genstart af startfilen');
 const pending=files.filter(f=>!fs.existsSync(f)||hash(fs.readFileSync(f))!==next[f]);
 const data={};
 for(let i=0;i<pending.length;i+=4)await Promise.all(pending.slice(i,i+4).map(async f=>{
 const b=Buffer.from((await get('blobs/'+next[f])).content,'base64');
 if(hash(b)!==next[f])throw Error('Ufuldstændig fil '+f);
 data[f]=b;
 }));
 protect();
 for(const f of pending){fs.writeFileSync(f+'.new',data[f],{flag:'wx'});fs.renameSync(f+'.new',f)}
 fs.writeFileSync('.sync.json',JSON.stringify(next));
 if(pending.length)console.log('SomaliMed opdateret fra GitHub',pending.join(', '));
}
async function main(){
 if(!fs.existsSync(root))fs.mkdirSync(root);
 process.chdir(root);
 fs.mkdirSync('assets',{recursive:true});
 console.log('Henter SomaliMed fra GitHub…');
 await sync();
 if(process.argv.includes('--check'))return;
 if(!fs.existsSync('.installed')||fs.readFileSync('.installed','utf8')!==hash(fs.readFileSync('package-lock.json'))||!fs.existsSync('node_modules/.bin/expo')){
 execFileSync('npm',['ci','--ignore-scripts','--no-fund','--no-audit'],{stdio:'inherit'});
 fs.writeFileSync('.installed',hash(fs.readFileSync('package-lock.json')));
 }
 execFileSync(process.execPath,['test.js'],{stdio:'inherit'});
 const child=spawn('node_modules/.bin/expo',['start','--go','--port','8082'],{stdio:'inherit'});
 child.on('exit',code=>process.exit(code||0));
 async function poll(){try{await sync(true)}catch(e){console.warn('Synkronisering afventer:',e.message)}setTimeout(poll,90000)}
 setTimeout(poll,90000);
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
