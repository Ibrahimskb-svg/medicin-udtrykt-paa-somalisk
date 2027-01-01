import {createAudioPlayer} from 'expo-audio';
import {File,Paths} from 'expo-file-system';
let player=null,file=null;
export function quiet(){try{player?.remove()}catch{}player=null;try{file?.delete()}catch{}file=null}
export async function play(mp3){quiet();file=new File(Paths.cache,'svar-'+Date.now()+'.mp3');file.write(Uint8Array.from(atob(mp3),c=>c.charCodeAt(0)));player=createAudioPlayer(file.uri);player.addListener('playbackStatusUpdate',s=>{if(s.didJustFinish)quiet()});player.play()}
