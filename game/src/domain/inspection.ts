import type {CourtCase} from './content'
type Note={id:string;note:string}
const common=new Set(['the','and','with','that','this','from','into','was','were','for','his','her','their','they','has','have','shows','reads','file','evidence'])
function words(text:string){
 return new Set((text.toLowerCase().match(/[a-z]{3,}/g)??[]).filter(w=>!common.has(w)))
}
export function nearbyNote(text:string):string|undefined{
 const time=/\b(\d{1,2}):(\d{2})\b/
 if(time.test(text))return text.replace(time,(_,h:string,m:string)=>{
  const shifted=((Number(h)%12)*60+Number(m)+10)%(12*60)
  return String(Math.floor(shifted/60)||12)+':'+String(shifted%60).padStart(2,'0')
 })
 const spoon=/\bgive me back my spoon\b/i
 if(spoon.test(text))return text.replace(spoon,m=>m.replace(/spoon/i,'fork'))
 const forgotToEmpty=/\bforgot to empty\b/i
 if(forgotToEmpty.test(text))return text.replace(forgotToEmpty,m=>m.replace(/empty/i,'fill'))
 const pairs=[['left','right'],['front','back'],['before','after'],['open','closed'],['first','last'],['inside','outside'],['underneath','above'],['below','above'],['top','bottom']]
 for(const [a,b] of pairs){
  const pattern=new RegExp('\\b('+a+'|'+b+')\\b','i')
  if(pattern.test(text))return text.replace(pattern,m=>{
   const replacement=m.toLowerCase()===a?b:a
   return /^[A-Z]/.test(m)?replacement[0].toUpperCase()+replacement.slice(1):replacement
  })
 }
 return undefined
}
export function inspectionChoices(c:CourtCase,catalogue:readonly CourtCase[]):Note[]{
 const target=words(c.title+' '+c.exhibit+' '+c.exhibitAlt)
 const shift=[...c.id].reduce((n,ch)=>n+ch.charCodeAt(0),0)
 const ranked=catalogue.filter(other=>other.id!==c.id).map(other=>{
  const candidate=words(other.title+' '+other.exhibitAlt)
  const overlap=[...candidate].filter(w=>target.has(w)).length
  return {other,score:overlap+(other.prop===c.prop&&c.prop!=='person'?2:0),tie:(shift+[...other.id].reduce((n,ch)=>n*31+ch.charCodeAt(0),0))%97}
 }).sort((a,b)=>b.score-a.score||a.tie-b.tie||a.other.id.localeCompare(b.other.id))
 const choices:Note[]=[{id:c.id,note:c.exhibitAlt}]
 const seen=new Set([c.exhibitAlt.trim().toLowerCase()])
 const near=nearbyNote(c.exhibitAlt)
 if(near&&near!==c.exhibitAlt){choices.push({id:c.id+':draft',note:near});seen.add(near.trim().toLowerCase())}
 for(const {other} of ranked){
  const note=other.exhibitAlt.trim().toLowerCase()
  if(!seen.has(note)){seen.add(note);choices.push({id:other.id,note:other.exhibitAlt})}
  if(choices.length===3)break
 }
 for(let i=choices.length-1;i>0;i--){
  const j=(shift*(i+3)+i)%(i+1)
  ;[choices[i],choices[j]]=[choices[j],choices[i]]
 }
 return choices
}
