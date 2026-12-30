const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),{spawn,execFileSync}=require('node:child_process');
const root=path.join(os.homedir(),'SomaliMed-Expo-GitHub');
const api='https://api.github.com/repos/Ibrahimskb-svg/medicin-udtrykt-paa-somalisk/git/';
const raw='https://raw.githubusercontent.com/Ibrahimskb-svg/medicin-udtrykt-paa-somalisk/';
const skip=['README.md','.gitignore','SomaliMed-start.cjs','build-content.cjs','eas.json'];
const hash=b=>crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
async function get(url){
 const r=await fetch(api+url,{signal:AbortSignal.timeout(45000)});
 if(!r.ok)throw Error('GitHub '+r.status);
 return r.json();
}
let latest='';
async function sync(live=false){
 const commit=(await get('ref/heads/app/somalimed-expo')).object.sha;
 if(live&&commit===latest)return;
 const t=await get('trees/'+commit+':mobile?recursive=1');
 // Alle filer i mobile/ hentes, så nye skærme og billeder altid kommer med.
 const next=Object.fromEntries(t.tree.filter(x=>x.type==='blob'&&!skip.includes(x.path)&&/^[\w-][\w.-]*(\/[\w-][\w.-]*)*$/.test(x.path)).map(x=>[x.path,x.sha]));
 const files=Object.keys(next);
 if(t.truncated||['package.json','package-lock.json','app.json','index.js','App.js'].some(f=>!next[f]))throw Error('Ufuldstændig version på GitHub');
 const previous=fs.existsSync('.sync.json')?JSON.parse(fs.readFileSync('.sync.json')):{};
 const changed=files.filter(f=>previous[f]!==next[f]);
 if(!changed.length&&live){latest=commit;return}
 function protect(){
 for(const f of files)if(fs.existsSync(f)&&hash(fs.readFileSync(f))!==previous[f]&&hash(fs.readFileSync(f))!==next[f])throw Error('Lokale ændringer bevaret i '+f);
 }
 protect();
 if(live&&changed.some(f=>['package.json','package-lock.json','app.json'].includes(f)))throw Error('Ny opsætning kræver genstart af startfilen');
 const pending=files.filter(f=>!fs.existsSync(f)||hash(fs.readFileSync(f))!==next[f]);
 const data={};
 for(let i=0;i<pending.length;i+=4)await Promise.all(pending.slice(i,i+4).map(async f=>{
 const r=await fetch(raw+commit+'/mobile/'+f,{signal:AbortSignal.timeout(60000)});
 if(!r.ok)throw Error('GitHub '+r.status+' '+f);
 const b=Buffer.from(await r.arrayBuffer());
 if(hash(b)!==next[f])throw Error('Ufuldstændig fil '+f);
 data[f]=b;
 }));
 protect();
 for(const f of pending){fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f+'.new',data[f],{flag:'wx'});fs.renameSync(f+'.new',f)}
 fs.writeFileSync('.sync.json',JSON.stringify(next));latest=commit;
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
