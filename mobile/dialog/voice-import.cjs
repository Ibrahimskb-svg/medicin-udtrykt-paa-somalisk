// node dialog/voice-import.cjs somalimed-stemme.zip
// Klipper stilhed af, gør alle lige høje, gemmer som mp3 og opdaterer voice.json.
const fs=require('fs'),path=require('path'),os=require('os'),{execFileSync:run}=require('child_process');
const zip=process.argv[2],out=path.join(__dirname,'../public/voice'),list=path.join(__dirname,'voice.json'),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'stemme-'));
run('unzip',['-q','-o',zip,'-d',tmp]);fs.mkdirSync(out,{recursive:true});
const site=require('../site.json'),{lines}=require('./voices'),all=new Map(lines(site.cards,require('./own.json'),require('./draft.json')).map(x=>[x.id,x])),have=new Set(JSON.parse(fs.readFileSync(list)));
const quiet='silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08';
for(const x of JSON.parse(fs.readFileSync(path.join(tmp,'liste.json')))){
 if(!/^[a-z0-9]+$/.test(x.id)||!all.has(x.id)){console.log('springer over, teksten er ændret:',x.text);continue}
 const to=path.join(out,x.id+'.mp3');
 run('ffmpeg',['-y','-v','error','-i',path.join(tmp,path.basename(x.file)),'-af',`highpass=f=70,${quiet},areverse,${quiet},areverse,loudnorm=I=-17:TP=-1.5:LRA=7,apad=pad_dur=0.15`,'-ac','1','-ar','44100','-b:a','80k',to]);
 const sec=+run('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',to]).toString();
 if(sec<.45){console.log('for kort, optag igen:',x.text);fs.unlinkSync(to);continue}
 have.add(x.id);
}
fs.writeFileSync(list,JSON.stringify([...have].filter(i=>all.has(i)).sort())+'\n');fs.rmSync(tmp,{recursive:true});
console.log(JSON.parse(fs.readFileSync(list)).length,'af',all.size,'sætninger har stemme');
