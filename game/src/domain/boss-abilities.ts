import type {Riot} from './riot'
import {resolveBeat} from './riot'
export const bossAbilities=[
 {name:'Return the slipper',description:'Recover one missed hit with an apology to Grandma.'},
 {name:'Present a receipt',description:'The union covers your next missed strike.'},
 {name:'Request an audit',description:'Refill the charged slam meter.'},
 {name:'Dismiss the procession',description:'Clear the current attack in every lane.'},
 {name:'File an appeal',description:'Move the current attack one lane to the right.'}
] as const
export function canUseBossAbility(s:Riot){
 if(s.done||s.paused||s.beat<6||s.boss===undefined||s.bossMoveUsed)return false
 if(s.boss===0)return s.hits<s.beat
 if(s.boss===1)return !s.shield
 if(s.boss===2)return (s.charge??0)<3
 return s.boss===3||s.boss===4
}
export function useBossAbility(s:Riot):Riot{
 if(!canUseBossAbility(s))return s
 const next={...s,bossMoveUsed:true}
 switch(s.boss){
  case 0:return {...next,hits:s.hits+1}
  case 1:return {...next,shield:true}
  case 2:return {...next,charge:3}
  case 3:return {...resolveBeat(next,s.lanes[s.beat]),charge:s.charge}
  case 4:return {...next,lanes:s.lanes.map((lane,i)=>i===s.beat?(lane+1)%3:lane)}
  default:return s
 }
}
