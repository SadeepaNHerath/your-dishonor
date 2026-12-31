import {test,expect} from 'vitest'
import {testimony} from './cross'
import {nearbyNote} from './inspection'
import {week} from '../content/week'
import {newHearing,hear} from './hearing'
import {preview,initialScore} from './verdict'
test('every exhibit offers distinct accounts and cross examination awards a single bonus',()=>{
 for(const c of week){
  const choices=testimony(c,week)
  expect(choices).toHaveLength(3)
  expect(new Set(choices.map(x=>x.note)).size).toBe(3)
  expect(choices.find(x=>x.id===c.id)?.note).toBe(c.exhibitAlt)
  expect(choices.every(x=>x.id===c.id||x.id===c.id+':draft'||week.some(other=>other.id===x.id))).toBe(true)
  const near=nearbyNote(c.exhibitAlt)
  if(near&&near!==c.exhibitAlt)expect(choices.some(x=>x.note===near)).toBe(true)
  const h=hear(newHearing(c),{type:'cross'},c)
  expect(hear(h,{type:'cross'},c).cross).toBe(true)
  const v=preview(initialScore(),c,'Guilty','Gold','Skip',false,undefined,h.cross)
  expect(v.terms.cross).toBe(10)
 }
})
test('near-miss evidence keeps time and wording plausible',()=>{
 expect(nearbyNote('A clock reads 11:59.')).toBe('A clock reads 12:09.')
 expect(nearbyNote('A clock reads 12:59.')).toBe('A clock reads 1:09.')
 expect(nearbyNote("It prints everyone's secrets. The clerk forgot to empty the tray.")).toBe("It prints everyone's secrets. The clerk forgot to fill the tray.")
 expect(nearbyNote('And give me back my spoon.')).toBe('And give me back my fork.')
})
