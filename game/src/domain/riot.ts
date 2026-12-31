export type Riot={lanes:number[];beat:number;hits:number;combo:number;paused:boolean;done:boolean}
export function newRiot(seed:number):Riot{
 const lanes:number[]=[]
 for(let i=0;i<10;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  let lane=seed%3
  if(i>=2&&lanes[i-1]===lane&&lanes[i-2]===lane)lane=(lane+1)%3
  lanes.push(lane)
 }
 return {lanes,beat:0,hits:0,combo:0,paused:false,done:false}
}
export function resolveBeat(s:Riot,lane:number|null):Riot{
 if(s.done||s.paused)return s
 const hit=lane===s.lanes[s.beat]
 return {...s,beat:s.beat+1,hits:s.hits+Number(hit),combo:hit?s.combo+1:0,done:s.beat===9}
}
export function timedStrike(s:Riot,lane:number,elapsed:number):Riot{
 if(elapsed<1400)return s
 return resolveBeat(s,elapsed>=2200?null:lane)
}
