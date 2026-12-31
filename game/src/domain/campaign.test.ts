import {test,expect} from 'vitest'
import {newCampaign,advance} from './campaign'
import {week} from '../content/week'
test('four weeks discover all 63 cases for either offer choice',()=>{
 for(const choice of [0,1]){
  let s=newCampaign();const seen:Record<string,number>={}
  for(let run=1;run<=4;run++){
   for(let i=0;i<21;i++){
    const id=s.offers[Math.min(choice,s.offers.length-1)]
    seen[id]=(seen[id]??0)+1
    const next=advance(s,id)
    if(next)s=next
    else {expect(i).toBe(20);s=newCampaign(run+1,seen,s.seed)}
   }
  }
  expect(Object.keys(seen)).toHaveLength(63)
 }
})
test('all cases have unique IDs and mandatory story clues',()=>{
 expect(week).toHaveLength(63)
 expect(new Set(week.map(c=>c.id)).size).toBe(63)
 expect(week.filter(c=>c.id.startsWith('C')).every(c=>c.clue)).toBe(true)
})
test('every seeded week has valid offers and reaches Sunday',()=>{
 for(let seed=0;seed<200;seed++){
  let s=newCampaign(2,{},seed)
  for(let i=0;i<21;i++){
   expect(s.offers.length).toBeGreaterThan(0)
   expect(s.offers.every(id=>week.some(c=>c.id===id))).toBe(true)
   const next=advance(s,s.offers[seed%s.offers.length])
   if(i===20){expect(next).toBeNull();expect([s.day,s.slot]).toEqual([7,2])}
   else {expect(next).not.toBeNull();s=next!}
  }
 }
})
