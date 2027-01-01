import {test,expect} from 'vitest'
import {bosses,bossFor} from './bosses'
import {newRiot,resolveBeat} from './riot'
test('each boss has a distinct opening signature and final round pattern',()=>{
 expect(new Set(bosses.map(b=>b.pattern.slice(6).join(','))).size).toBe(5)
 expect(new Set(bosses.map(b=>b.pattern.slice(0,2).join(','))).size).toBe(5)
 expect(new Set(bosses.map(b=>b.cover)).size).toBe(5)
 expect(bosses.every(b=>b.coverLine.toLowerCase().includes('two'))).toBe(true)
 for(let seed=0;seed<5;seed++){
  let riot=newRiot(seed)
  expect(riot.boss).toBe(seed)
  expect(riot.lanes.slice(0,2)).toEqual(bossFor(seed).pattern.slice(0,2))
  for(let i=0;i<10;i++){
   if(i>=6)expect(riot.lanes[i]).toBe(bossFor(seed).pattern[i])
   riot=resolveBeat(riot,riot.lanes[i])
  }
  expect(riot.done).toBe(true)
 }
 for(let boss=0;boss<5;boss++){
  const middles=new Set(Array.from({length:20},(_,i)=>newRiot(boss+i*5).lanes.slice(2,6).join(',')))
  expect(middles.size).toBeGreaterThan(1)
 }
})
