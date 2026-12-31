import {test,expect} from 'vitest'
import {week} from '../content/week'
import {pranks} from './content'
test('each side hearing has a distinct authored exchange',()=>{
 const cases=week.filter(c=>!c.id.startsWith('C'))
 expect(new Set(cases.map(c=>c.claim)).size).toBe(56)
 for(const c of cases){
  expect(pranks).toContain(c.bestPrank)
  expect(new Set(c.prankReplies).size).toBe(3)
  expect(c.press.length).toBeGreaterThan(8)
 }
})
test('every case has three distinct authored finding reactions',()=>{
 const reactions=week.flatMap(c=>Object.values(c.reactions))
 expect(reactions).toHaveLength(189)
 expect(new Set(reactions).size).toBe(189)
})
