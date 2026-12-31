import {test,expect} from 'vitest'
import {testimony} from './cross'
import {week} from '../content/week'
import {newHearing,hear} from './hearing'
import {preview,initialScore} from './verdict'
test('every exhibit offers distinct accounts and cross examination awards a single bonus',()=>{
 for(const c of week){
  const choices=testimony(c)
  expect(new Set(choices.map(x=>x.text)).size).toBe(2)
  expect(choices.find(x=>x.id==='record')?.text).toBe(c.exhibitAlt)
  const h=hear(newHearing(c),{type:'cross'},c)
  expect(hear(h,{type:'cross'},c).cross).toBe(true)
  const v=preview(initialScore(),c,'Guilty','Gold','Skip',false,undefined,h.cross)
  expect(v.terms.cross).toBe(10)
 }
})
