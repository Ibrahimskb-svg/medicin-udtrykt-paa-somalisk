import {createAudioPlayer} from 'expo-audio';
import {File,Paths} from 'expo-file-system';
let player=null,file=null,turn=0;
export function quiet(){turn++;try{player?.remove()}catch{}player=null;try{file?.delete()}catch{}file=null}
export async function play(mp3){quiet();file=new File(Paths.cache,'svar-'+Date.now()+'.mp3');file.write(Uint8Array.from(atob(mp3),c=>c.charCodeAt(0)));player=createAudioPlayer(file.uri);player.addListener('playbackStatusUpdate',s=>{if(s.didJustFinish)quiet()});player.play()}
const host='https://dialog.somalimed.dk/voice/';
// Egne optagelser efter hinanden. Et nyt tryk, eller når der tales igen, afbryder rækken.
export async function playFiles(ids){
 quiet();let mine=turn;
 for(const id of ids){if(mine!==turn)return;const p=createAudioPlayer(host+id+'.mp3');player=p;await new Promise(ok=>{p.addListener('playbackStatusUpdate',s=>{if(s.didJustFinish||s.playbackState==='failed')ok()});p.play();setTimeout(ok,15000)});if(mine===turn){try{p.remove()}catch{}player=null}}
}
