import {test,expect} from 'vitest'
import {resolvePetition,publicSupport,consequenceText} from './consequences'
import {preview,initialScore} from './verdict'
import {week} from '../content/week'
import {stamp} from './record'

test('a petition changes heat once and survives the next sentence',()=>{
 const v=preview(initialScore(),week[0],'Guilty','Moon','Skip')
 const r={score:v.next,receipts:[{...v,id:'1/1/0'}]}
 const relief=resolvePetition(r,2,'relief')
 expect(relief.score.heat).toBe(r.score.heat-10)
 expect(resolvePetition(relief,2,'enforce')).toBe(relief)
 expect(publicSupport(relief)).toBe(1)
 expect(consequenceText(relief.petitions![0])).toContain('bakery')
 const next=stamp(relief,'1/2/0',week[0],'Guilty','Warning',{caseId:week[0].id,phase:'verdict',prank:'Skip',reply:'',pressed:false})
 expect(next.petitions).toEqual(relief.petitions)
 expect(resolvePetition(r,3,'enforce')).toBe(r)
 const enforce=resolvePetition(r,2,'enforce')
 expect(publicSupport(enforce)).toBe(-1)
 expect(consequenceText(enforce.petitions![0])).toContain('rowing boat')
})
