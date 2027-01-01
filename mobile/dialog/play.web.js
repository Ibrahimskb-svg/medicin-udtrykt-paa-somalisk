// Safari kræver, at afspilleren er startet af et tryk. Derfor genbruges den samme.
const a=typeof Audio==='undefined'?null:new Audio();
export function quiet(){a?.pause()}
export async function play(mp3){a.src='data:audio/mpeg;base64,'+mp3;await a.play()}
