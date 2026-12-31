import {test,expect} from 'vitest'
import {settlement} from './settlement'
import {newRecord,type CourtRecord} from './record'
import type {EndingId} from './endings'
test('each settlement changes with public support and the statute decision',()=>{
 const relief:CourtRecord={...newRecord(),petitions:[{day:2,name:'Kit',order:'Moon',choice:'relief'}]}
 const enforce:CourtRecord={...newRecord(),petitions:[{day:2,name:'Kit',order:'Moon',choice:'enforce'}]}
 for(const id of [0,1,2,3] as EndingId[]){
  const trusted=settlement(relief,id,'honour')
  const opposed=settlement(enforce,id,'honour')
  expect(trusted.terms).not.toBe(opposed.terms)
  expect(trusted.office).toContain('stay')
  expect(opposed.office).toContain('replace')
  const repeal=settlement(relief,id,'tear')
  expect(repeal.law).toContain('sentences reopen')
  expect(repeal.office).toContain('supervision')
 }
 expect(settlement(newRecord(),0).title).toBe('A divided town')
})
