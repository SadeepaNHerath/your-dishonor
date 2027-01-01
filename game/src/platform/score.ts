import {Howl} from 'howler'
import {recordedLines} from '../content/recordings'
type Track='court'|'riot'|'verdict'
let musicOn=false
let voiceOn=false
let level=.32
let voiceLevel=.85
let active:Track|undefined
const tracks:Partial<Record<Track,Howl>>={}
let voice:HTMLAudioElement|undefined
let voiceToken=0
let speech:SpeechSynthesisUtterance|undefined
function music(track:Track){
 return tracks[track]??=new Howl({src:[import.meta.env.BASE_URL+'music/'+track+'.mp3'],loop:true,volume:0,html5:true})
}
export function setMusic(on:boolean){musicOn=on;if(!on){for(const t of Object.values(tracks))t.stop();active=undefined}}
export function setMusicLevel(v:number){level=Math.min(1,Math.max(0,v));if(active)music(active).volume(level*(voice?0.35:1))}
export function setVoiceLevel(v:number){voiceLevel=Math.min(1,Math.max(0,v));if(voice)voice.volume=voiceLevel}
export function setVoice(on:boolean){voiceOn=on;if(!on)stopVoice()}
export function playTrack(track:Track){
 if(!musicOn||active===track)return
 const oldTrack=active
 const old=oldTrack?tracks[oldTrack]:undefined
 active=track
 const next=music(track)
 next.volume(level*(voice?.src?.length?0.35:1));next.play()
 if(old){old.fade(old.volume(),0,250);setTimeout(()=>{if(active!==oldTrack)old.stop()},300)}
}
export function stopVoice(){
 voiceToken++
 if(voice){voice.pause();voice=undefined}
 if(typeof window!=='undefined'&&'speechSynthesis' in window)window.speechSynthesis.cancel()
 speech=undefined
 if(active)music(active).volume(level)
}
function speakFallback(text:string,token:number){
 if(!text||typeof window==='undefined'||!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined')return
 const utterance=new SpeechSynthesisUtterance(text)
 utterance.volume=voiceLevel
 utterance.rate=.96
 utterance.onend=()=>{if(token===voiceToken&&speech===utterance)speech=undefined}
 speech=utterance
 window.speechSynthesis.speak(utterance)
}
export function speakText(text:string){
 stopVoice()
 if(voiceOn)speakFallback(text,voiceToken)
}
export function speakLine(id:string,text=''){
 stopVoice()
 if(!voiceOn||!(/^(opening[0-5]|hint[0-2])$/.test(id)||/^([AB][1-7][1-4]|C[1-7])_(claim|defence|press|prank[0-2]|reaction(Guilty|Acquit|Blame)|scene[0-9]+)$/.test(id)))return
 const token=voiceToken
 let fallbackStarted=false
 const fallbackOnce=()=>{if(fallbackStarted)return;fallbackStarted=true;speakFallback(text,token)}
 function start(recorded:boolean){
  const folder=recorded?'performances/':'voices/'
  const audio=new Audio(import.meta.env.BASE_URL+folder+id+'.mp3')
  audio.volume=voiceLevel
  voice=audio
  if(active)music(active).volume(level*.35)
  const finish=()=>{if(token===voiceToken&&voice===audio){voice=undefined;if(active)music(active).volume(level)}}
  audio.onended=finish
  audio.onerror=()=>{
   if(recorded&&token===voiceToken){audio.pause();start(false)}
   else {finish();fallbackOnce()}
  }
  audio.play().catch(()=>{finish();fallbackOnce()})
 }
 start(recordedLines.has(id))
}
