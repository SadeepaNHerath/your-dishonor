import type {Archive} from './endings'
import type {CourtRecord} from './record'
import type {Finding,OrderId} from './content'
export type ChallengeEntry={id:string;at:number;tp:number;order:OrderId;finding:Finding;heat:number}
const dayMs=86400000
export function utcDay(at:number){return Math.floor(at/dayMs)}
export function weekStart(at:number){
 const day=utcDay(at)
 return day-((day+3)%7+7)%7
}
const tasks=[
 {name:'Clear the docket',description:'Issue a warning.',matches:(e:ChallengeEntry)=>e.order==='Warning'},
 {name:'Lunar accounts',description:'Fine someone one moon.',matches:(e:ChallengeEntry)=>e.order==='Moon'},
 {name:'Court expenses',description:'Acquit an accused person.',matches:(e:ChallengeEntry)=>e.finding==='Acquit'},
 {name:'Call the supervisor',description:'Put someone on hold.',matches:(e:ChallengeEntry)=>e.order==='Hold'},
 {name:'Repair the damage',description:'Issue a repair order.',matches:(e:ChallengeEntry)=>e.order==='Repair'},
 {name:'Local elections',description:'Appoint a mayor.',matches:(e:ChallengeEntry)=>e.order==='Mayor'},
 {name:'Public apology',description:'Order a million apologies.',matches:(e:ChallengeEntry)=>e.order==='Apologies'}
]
export function dailyChallenge(a:Archive,now:number){
 const day=utcDay(now)
 const task=tasks[((day%tasks.length)+tasks.length)%tasks.length]
 const complete=(a.challengeEntries??[]).some(e=>utcDay(e.at)===day&&task.matches(e))
 const start=weekStart(now)
 const total=(a.challengeEntries??[]).filter(e=>utcDay(e.at)>=start&&utcDay(e.at)<start+7).reduce((n,e)=>n+e.tp,0)
 return {day,week:start,name:task.name,description:task.description,complete,total,target:1000}
}
export function recordChallenges(a:Archive,record:CourtRecord,now:number):Archive{
 const entries=a.challengeEntries??[]
 const known=new Set(entries.map(e=>e.id))
 const cutoff=(weekStart(now)-28)*dayMs
 const additions:ChallengeEntry[]=record.receipts.filter(r=>r.filedAt!==undefined&&r.filedAt>=cutoff&&!known.has(r.id)).map(r=>({
  id:r.id,at:r.filedAt!,tp:r.gain,order:r.orderId,finding:r.finding,heat:r.heat
 }))
 if(!additions.length)return a
 const next={...a,challengeEntries:[...entries,...additions].filter(e=>e.at>=cutoff).slice(-2000)}
 const awards=new Set(a.challengeAwards??[])
 for(const e of additions){
  const day=utcDay(e.at),week=weekStart(e.at)
  const progress=dailyChallenge(next,e.at)
  if(progress.complete)awards.add('daily:'+day)
  if(progress.total>=progress.target)awards.add('weekly:'+week)
 }
 return {...next,challengeAwards:[...awards].slice(-1000)}
}
