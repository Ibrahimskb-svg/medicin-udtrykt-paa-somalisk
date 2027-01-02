// Safari kræver, at afspilleren er startet af et tryk. Derfor genbruges den samme.
const a=typeof Audio==='undefined'?null:new Audio();
let turn=0;
export function quiet(){turn++;a?.pause()}
export async function play(mp3){quiet();a.src='data:audio/mpeg;base64,'+mp3;await a.play()}
// Egne optagelser efter hinanden. Et nyt tryk, eller når der tales igen, afbryder rækken.
export async function playFiles(ids){
 quiet();const mine=turn;
 for(const id of ids){if(mine!==turn)return;a.src='/voice/'+id+'.mp3';const over=new Promise(ok=>{a.onended=a.onpause=a.onerror=ok});await a.play();await over}
}
