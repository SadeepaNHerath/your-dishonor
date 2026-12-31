import {describe,it,expect} from 'vitest'
import {evidence,evidenceIndex} from './evidence'
describe('desk map',()=>{
 it('maps all seven story hearings to distinct evidence',()=>{
  expect(evidence).toHaveLength(7)
  evidence.forEach((e,i)=>{expect(evidenceIndex('C'+(i+1))).toBe(i);expect(e.back.length).toBeGreaterThan(20)})
  expect(evidenceIndex('A11')).toBe(-1)
 })
})
