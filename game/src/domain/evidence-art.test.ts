import {test,expect} from 'vitest'
import {week} from '../content/week'
import {evidenceObject} from './evidence-art'
test('every filed case has a named illustration',()=>{
 for(const courtCase of week){
  const art=evidenceObject(courtCase.id)
  expect(art, courtCase.id).toBeDefined()
  expect(art?.name.length).toBeGreaterThan(3)
 }
 expect(new Set(week.map(c=>evidenceObject(c.id)?.key)).size).toBeGreaterThan(50)
 expect(evidenceObject('unknown')).toBeUndefined()
})
