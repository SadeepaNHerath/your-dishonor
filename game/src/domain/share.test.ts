import {describe,it,expect} from 'vitest'
import {shareText,registerEntries} from './share'
import {preview,initialScore} from './verdict'
import {week} from '../content/week'
describe('local cards and register',()=>{
 it('seals spoilers by default and reveals only on request',()=>{
  const v=preview(initialScore(),week[0],'Guilty','Hold','Hit')
  expect(shareText(v)).not.toContain(v.instruction)
  expect(shareText(v,true)).toContain(v.instruction)
 })
 it('keeps unheard titles sealed',()=>{
  const entries=registerEntries({[week[0].id]:1},week)
  expect(entries[0].title).toBe(week[0].title)
  expect(entries[1].title).toBeUndefined()
  expect(entries).toHaveLength(63)
 })
})
