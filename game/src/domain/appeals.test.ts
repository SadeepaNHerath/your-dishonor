import {describe,it,expect} from 'vitest'
import {week} from '../content/week'
import {newRecord,stamp} from './record'
import {newHearing} from './hearing'
import {appeal} from './appeals'
describe('appeals',()=>{
 it('replays the original conditions without altering the filed record',()=>{
  const c=week[0], h={...newHearing(c),phase:'verdict' as const,prank:'Hit' as const}
  const r=stamp(newRecord(),'one',c,'Guilty','Hold',h)
  const before=JSON.stringify(r)
  const same=appeal(r,0,c,'Guilty','Hold')!
  expect(same.gain).toBe(r.receipts[0].gain)
  expect(same.heat).toBe(r.receipts[0].heat)
  expect(appeal(r,0,c,'Acquit','Warning')!.heat).toBeLessThan(same.heat)
  expect(JSON.stringify(r)).toBe(before)
  expect(appeal(r,0,week[1],'Guilty','Hold')).toBeUndefined()
 })
})
