import {Howl} from 'howler'
let enabled=false
let sounds:Partial<Record<'stamp'|'paper'|'boing',Howl>>={}
export function setSound(on:boolean){enabled=on;if(!on){for(const s of Object.values(sounds))s.stop()}}
export function playSound(name:'stamp'|'paper'|'boing'){
 if(!enabled)return
 const sound=sounds[name]??=new Howl({src:[import.meta.env.BASE_URL+'audio/'+name+'.wav'],volume:.45,html5:false})
 sound.stop();sound.play()
}
