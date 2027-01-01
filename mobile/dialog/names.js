// Finder lægemiddelnavne i fri tale og tekst, også når de er stavet efter udtale (Atorfastatiin) eller med arabiske bogstaver.
// Giver kun forslag. Teksten ændres først, når brugeren siger ja.
const arabic=/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufeff]/;
const letters={ا:'a',أ:'a',إ:'i',آ:'a',ب:'b',پ:'b',ت:'t',ث:'t',ج:'k',چ:'k',ح:'h',خ:'k',د:'d',ذ:'d',ر:'r',ز:'s',س:'s',ش:'s',ص:'s',ض:'d',ط:'t',ظ:'d',ع:'a',غ:'k',ف:'f',ڤ:'f',ق:'k',ك:'k',گ:'k',ل:'l',م:'m',ن:'n',ه:'h',و:'u',ي:'i',ى:'a',ئ:'i',ؤ:'u',ة:'a',ء:''};
// Samme lyd får samme tegn: p/b, v/f/w, c/k/g/q, z/s, y/i, dobbelte bogstaver.
function sound(s){
 s=s.normalize('NFKC').toLowerCase();
 if(arabic.test(s))s=[...s.replace(/[\u064b-\u0652\u0640]/g,'').replace(/^ال(?=.{5})/,'')].map(c=>letters[c]??'').join('');
 else s=s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'e').replace(/ph/g,'f').replace(/th/g,'t').replace(/ch|ck|qu|kw/g,'k').replace(/c(?=[eiy])/g,'s').replace(/x/g,'ks').replace(/[cgqj]/g,'k').replace(/[vw]/g,'f').replace(/p/g,'b').replace(/z/g,'s').replace(/y/g,'i').replace(/[^a-z]/g,'');
 return s.replace(/(.)\1+/g,'$1').replace(/(?<=.{4})e$/,'');
}
const bones=s=>s[0]+s.slice(1).replace(/[aeiou]/g,'');
function distance(a,b,max){
 if(Math.abs(a.length-b.length)>max)return max+1;
 let old=Array.from({length:b.length+1},(_,i)=>i),older=null;
 for(let i=1;i<=a.length;i++){
  const now=[i];let low=i;
  for(let j=1;j<=b.length;j++){
   let v=Math.min(old[j]+1,now[j-1]+1,old[j-1]+(a[i-1]===b[j-1]?0:/[aeiou]/.test(a[i-1])&&/[aeiou]/.test(b[j-1])?.5:1));
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,older[j-2]+1);
   now[j]=v;if(v<low)low=v;
  }
  if(low>max)return max+1;
  older=old;old=now;
 }
 return old[b.length];
}
const pairs=s=>{const t='^'+s+'$',r=new Set();for(let i=0;i<t.length-1;i++)r.add(t.slice(i,i+2));return r};
const plain=s=>s.normalize('NFKC').toLowerCase().replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا');
// items: [{id,names:[...]}]. Indekset slår op i bogstavpar, så tiden næsten ikke vokser med antallet af navne.
function createIndex(items){
 const forms=[],exact=new Map(),grams=new Map();
 for(const {id,names} of items)for(const name of new Set(names)){
  const key=sound(name),p=plain(name);if(!key)continue;
  if(!exact.has(p))exact.set(p,new Set());exact.get(p).add(id);
  const n=forms.push({id,name,key,bone:bones(key),size:key.length})-1;
  for(const g of pairs(key)){if(!grams.has(g))grams.set(g,[]);grams.get(g).push(n)}
 }
 function near(word){
  const key=sound(word);if(key.length<5)return [];
  const votes=new Map(),mine=pairs(key);
  for(const g of mine)for(const n of grams.get(g)||[])votes.set(n,(votes.get(n)||0)+1);
  const best=new Map(),bone=bones(key);
  for(const [n,v] of votes){
   const f=forms[n];if(v<mine.size*.3||f.size<5||Math.abs(f.size-key.length)>3)continue;
   const limit=Math.max(1,Math.floor(Math.min(f.size,key.length)/4)),d=distance(key,f.key,limit);
   const db=distance(bone,f.bone,2);
   // Korte navne ligner almindelige ord (calool og Calpol). Her må kun vokaler være forskellige.
   if(d>limit||(f.size<7&&d>.5)||db>(f.size>=9?2:1))continue;
   const score=1-(d+db*.5)/Math.max(f.size,key.length);
   if(score>=.74&&score>(best.get(f.id)?.score||0))best.set(f.id,{id:f.id,name:f.name,score});
  }
  return [...best.values()].sort((a,b)=>b.score-a.score);
 }
 const pick=list=>{const l=list.filter(x=>x.score>=list[0].score-.12).slice(0,3);return {options:l.map(x=>x.id),names:l.map(x=>x.name)}};
 // Gennemgår sætningen i stykker på op til tre ord, så "amlo dibin" også findes.
 function scan(text){
  const words=[...text.matchAll(/[\p{L}\p{M}'’-]+/gu)].map(m=>({t:m[0],at:m.index,end:m.index+m[0].length})),hits=[];
  for(let size=3;size>0;size--)for(let i=0;i+size<=words.length;i++){
   const at=words[i].at,end=words[i+size-1].end;
   if(hits.some(h=>at<h.end&&end>h.at))continue;
   const part=text.slice(at,end);if(size>1&&/[.,;:!?؟،\d]/.test(part))continue;
   const same=exact.get(plain(part))||(size===1&&arabic.test(part)?exact.get(plain(part).replace(/^(?:و|ف)?(?:ال|ل|ب)?/,'')):null);
   if(same){hits.push({at,end,heard:part,sure:same.size===1,options:[...same],names:[]});continue}
   if(size>1&&words.slice(i,i+size).some(w=>exact.has(plain(w.t))))continue;
   const list=near(part);if(!list.length)continue;
   if(size>1&&(list[0].score<.85||words.slice(i,i+size).some(w=>near(w.t)[0]?.score>=list[0].score)))continue;
   hits.push({at,end,heard:part,sure:false,...pick(list)});
  }
  return hits.sort((a,b)=>a.at-b.at);
 }
 return {scan,near,size:forms.length};
}
module.exports={createIndex,sound,distance};
