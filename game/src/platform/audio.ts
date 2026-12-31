import {Howl} from 'howler'
type Sound='stamp'|'paper'|'boing'|'cough'|'sticks'
let enabled=false
let volume=.45
const sounds:Partial<Record<Sound,Howl>>={}
export function setVolume(value:number){
 volume=Math.max(0,Math.min(1,Number.isFinite(value)?value:.45))
 for(const s of Object.values(sounds))s.volume(volume)
}
export function setSound(on:boolean){enabled=on;if(!on){for(const s of Object.values(sounds))s.stop()}}
export function playSound(name:Sound){
 if(!enabled||volume===0)return
 const sound=sounds[name]??=new Howl({src:[import.meta.env.BASE_URL+'audio/'+name+'.wav'],volume,html5:false})
 sound.stop();sound.play()
}
