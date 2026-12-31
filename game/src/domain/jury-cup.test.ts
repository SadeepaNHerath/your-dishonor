import {test,expect} from 'vitest'
import {cupCases,newCup,finishCup,scoreCup} from './jury-cup'
test('a weekly cup uses five distinct cases and records completed scores once',()=>{
 const date=new Date('2026-12-31T12:00:00Z')
 const cases=cupCases(date)
 expect(new Set(cases.map(c=>c.id)).size).toBe(5)
 const answers=cases.map(c=>c.answer)
 expect(scoreCup(answers,date)).toBe(5)
 const cup={...newCup(date),answers}
 const finished=finishCup(cup,date)
 expect(finished.scores).toEqual([5])
 expect(finishCup(finished,date)).toBe(finished)
 expect(finishCup({...cup,week:'old'},date).scores).toEqual([])
})
