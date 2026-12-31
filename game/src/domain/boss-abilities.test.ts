import {test,expect} from 'vitest'
import {newRiot,resolveBeat} from './riot'
import {canUseBossAbility,useBossAbility} from './boss-abilities'
test('each boss offers a different one-use final round ability',()=>{
 for(let boss=0;boss<5;boss++){
  let s={...newRiot(boss),boss}
  expect(useBossAbility(s)).toBe(s)
  for(let i=0;i<6;i++)s=resolveBeat(s,i===0?null:s.lanes[s.beat]) as typeof s
  s={...s,charge:0}
  expect(canUseBossAbility(s)).toBe(true)
  const next=useBossAbility(s)
  expect(next.bossMoveUsed).toBe(true)
  expect(useBossAbility(next)).toBe(next)
  if(boss===0)expect(next.hits).toBe(s.hits+1)
  if(boss===1)expect(next.shield).toBe(true)
  if(boss===2)expect(next.charge).toBe(3)
  if(boss===3)expect([next.beat,next.hits]).toEqual([7,6])
  if(boss===4)expect(next.lanes[6]).toBe((s.lanes[6]+1)%3)
 }
})
