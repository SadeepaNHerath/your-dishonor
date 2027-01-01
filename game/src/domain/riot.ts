import {bossFor,bossIndex} from './bosses'
export type Riot={bossMoveUsed?:boolean;recessUsed?:boolean;inRecess?:boolean;curtain?:number;sceneryUsed?:boolean;boss?:number;charge?:number;assists?:number;shield?:boolean;slams?:number;lanes:number[];beat:number;hits:number;combo:number;paused:boolean;done:boolean}
export function newRiot(seed:number):Riot{
 const boss=bossIndex(seed)
 const pattern=bossFor(seed).pattern
 const lanes:number[]=[]
 for(let i=0;i<10;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  let lane=seed%3
  if(i>=2&&lanes[i-1]===lane&&lanes[i-2]===lane)lane=(lane+1)%3
  lanes.push(lane)
 }
 // Give each boss a recognizable opening and a fixed final phase while the
 // middle remains seeded, so the encounter has identity without going stale.
 return {boss,lanes:lanes.map((lane,i)=>i<2||i>=6?pattern[i]:lane),beat:0,hits:0,combo:0,paused:false,done:false}
}
export function resolveBeat(s:Riot,lane:number|null):Riot{
 if(s.done||s.paused)return s
 const assisted=lane!==s.lanes[s.beat]&&s.shield===true
 const covered=lane!==s.lanes[s.beat]&&!assisted&&(s.curtain??0)>0
 const hit=lane===s.lanes[s.beat]||assisted||covered
 return {...s,curtain:covered?(s.curtain??0)-1:s.curtain,shield:assisted?false:s.shield,charge:Math.min(3,(s.charge??0)+(hit&&!assisted&&!covered?1:0)),beat:s.beat+1,hits:s.hits+Number(hit),combo:hit?s.combo+1:0,done:s.beat===9}
}
export function timedStrike(s:Riot,lane:number,elapsed:number):Riot{
 if(elapsed<1400)return s
 return resolveBeat(s,elapsed>=2200?null:lane)
}

export function callBea(s:Riot):Riot{
 if(s.done||s.paused||s.shield||(s.assists??0)>=1)return s
 return {...s,assists:(s.assists??0)+1,shield:true}
}
export function chargedSlam(s:Riot):Riot{
 if(s.done||s.paused||(s.charge??0)<3)return s
 const next=resolveBeat(s,s.lanes[s.beat])
 return {...next,charge:0,slams:(s.slams??0)+1}
}

export function drawCurtain(s:Riot):Riot{
 if(s.done||s.paused||s.sceneryUsed)return s
 return {...s,sceneryUsed:true,curtain:2}
}

export function emergencyRecess(s:Riot):Riot{
 if(s.done||s.paused||s.recessUsed)return s
 return {...s,paused:true,inRecess:true,recessUsed:true}
}
export function resumeRiot(s:Riot):Riot{
 if(s.done||!s.paused)return s
 return {...s,paused:false,inRecess:false}
}
