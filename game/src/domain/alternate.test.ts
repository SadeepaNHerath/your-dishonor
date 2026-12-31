import {test,expect} from 'vitest'
import {alternateHearing} from './alternate'
import {week} from '../content/week'
import {newHearing,hear} from './hearing'
import {initialScore,preview} from './verdict'
test('alternate hearings have distinct testimony and award a single fixed bonus',()=>{
 const cases=week.filter(c=>alternateHearing(c.id))
 expect(cases).toHaveLength(6)
 expect(new Set(cases.map(c=>alternateHearing(c.id)?.kind)).size).toBe(3)
 for(const c of cases){
  const f=alternateHearing(c.id)!
  expect(f.choices[f.answer]).toBeTruthy()
  expect(f.choices[0]).not.toBe(f.choices[1])
  let h=hear(newHearing(c),{type:'format'},c)
  expect(h.format).toBe(true)
  h=hear(h,{type:'format'},c)
  expect(h.format).toBe(true)
  const base=preview(initialScore(),c,'Guilty','Gold','Skip')
  const solved=preview(initialScore(),c,'Guilty','Gold','Skip',false,undefined,false,true)
  expect(solved.gain-base.gain).toBe(15)
 }
})
