import {test,expect} from 'vitest'
import {bosses,bossFor} from './bosses'
import {newRiot,resolveBeat} from './riot'
test('each boss has a distinct final round pattern that can be cleared',()=>{
 expect(new Set(bosses.map(b=>b.pattern.slice(6).join(','))).size).toBe(5)
 expect(new Set(bosses.map(b=>b.cover)).size).toBe(5)
 expect(bosses.every(b=>b.coverLine.toLowerCase().includes('two'))).toBe(true)
 for(let seed=0;seed<5;seed++){
  let riot=newRiot(seed)
  expect(riot.boss).toBe(seed)
  for(let i=0;i<10;i++){
   if(i>=6)expect(riot.lanes[i]).toBe(bossFor(seed).pattern[i])
   riot=resolveBeat(riot,riot.lanes[i])
  }
  expect(riot.done).toBe(true)
 }
})
