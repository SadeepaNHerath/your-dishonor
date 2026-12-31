import {week} from '../content/week'
export type Campaign={run:number;day:number;slot:0|1|2;seen:Record<string,number>;seed:number;offers:string[]}
function random(seed:number){const n=(Math.imul(seed,1664525)+1013904223)>>>0;return n}
export function deal(s:Campaign):Campaign{
 const prefix=['A','B','C'][s.slot]+s.day
 const pool=week.filter(c=>c.id.startsWith(prefix)).map(c=>c.id).sort()
 if(s.slot===2)return {...s,offers:pool}
 if(s.run===1&&s.day===1)return {...s,offers:[prefix+'1']}
 const unseen=pool.filter(id=>!s.seen[id])
 let candidates=unseen.length?unseen:pool.filter(id=>s.seen[id]===Math.min(...pool.map(k=>s.seen[k]??0)))
 let seed=s.seed
 candidates=[...candidates]
 for(let i=candidates.length-1;i>0;i--){seed=random(seed);const j=seed%(i+1);[candidates[i],candidates[j]]=[candidates[j],candidates[i]]}
 return {...s,seed,offers:candidates.slice(0,2)}
}
export function newCampaign(run=1,seen:Record<string,number>={},seed=37):Campaign{return deal({run,day:1,slot:0,seen,seed,offers:[]})}
export function advance(s:Campaign,id:string):Campaign|null{
 if(!s.offers.includes(id))throw new Error('Case was not offered')
 const seen={...s.seen,[id]:(s.seen[id]??0)+1}
 if(s.day===7&&s.slot===2)return null
 return deal({...s,seen,day:s.slot===2?s.day+1:s.day,slot:s.slot===2?0:(s.slot+1) as 1|2,offers:[]})
}
