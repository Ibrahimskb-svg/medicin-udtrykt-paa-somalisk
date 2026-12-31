const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
process.chdir(__dirname);
const manifest=require('./media-manifest.json');
const wanted=require('./med.json').flatMap(m=>[m.audio.so,m.audio.ar]).concat(['so','ar','da','en'].map(l=>'guide-'+l+'.mp4'));
const check=(data,sha)=>crypto.createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex')===sha;
async function prepare(){
 if(new Set(wanted).size!==54||wanted.some(n=>!manifest.files[n]))throw Error('Refresh media manifest before publishing');
 fs.mkdirSync('assets/bundled',{recursive:true});
 const lines=[];
 for(let i=0;i<wanted.length;i+=5)await Promise.all(wanted.slice(i,i+5).map(async name=>{
  const key=path.basename(name),dest='assets/bundled/'+key,sha=manifest.files[name];
  for(let n=0;n<3;n++)try{
   const src=[dest,'../public/'+name].find(f=>fs.existsSync(f)&&check(fs.readFileSync(f),sha));
   if(src!==dest){
    let data;
    if(src)data=fs.readFileSync(src);
    else{
     const res=await fetch('https://raw.githubusercontent.com/Ibrahimskb-svg/medicin-udtrykt-paa-somalisk/'+manifest.commit+'/public/'+name,{signal:AbortSignal.timeout(90000)});
     if(!res.ok)throw Error(key+' '+res.status);
     data=Buffer.from(await res.arrayBuffer());
    }
    if(!check(data,sha))throw Error('Invalid media '+name);
    fs.writeFileSync(dest,data);
   }
   lines.push(JSON.stringify(key)+':require('+JSON.stringify('./'+dest)+')');
   break;
  }catch(e){if(n===2)throw e;await new Promise(r=>setTimeout(r,1500))}
 }));
 fs.writeFileSync('offline.js','export default {\n'+lines.sort().join(',\n')+'\n};\n');
 console.log('Verified and bundled',lines.length,'media files');
}
prepare().catch(e=>{console.error(e);process.exitCode=1});
