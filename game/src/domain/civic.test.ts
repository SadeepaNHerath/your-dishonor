import {test,expect} from 'vitest'
import {newRecord,type CourtRecord} from './record'
import {startCivic,civicAgenda,decideCivic,civicSchema,isStoryComplete} from './civic'
import type {EndingId} from './endings'

test('the next week reflects the settlement, reviews and public support',()=>{
 const old:CourtRecord={...newRecord(),petitions:[{day:2,name:'Nell',order:'Hold',choice:'relief'}],
  reviews:[{receiptId:'1/2/0',choice:'relief'}],civic:{ending:3,support:0,relief:0,upheld:0,fund:8,decisions:[]}}
 const starts=([0,1,2,3] as EndingId[]).map(id=>startCivic(old,id,'tear'))
 expect(new Set(starts.map(c=>civicAgenda(c,1)?.title)).size).toBe(4)
 for(const c of starts){
  expect(c).toMatchObject({support:1,relief:1,statute:'tear',decisions:[]})
  expect(civicAgenda(c,1)?.argument).toContain('relief')
  expect(civicSchema.safeParse(c).success).toBe(true)
 }
 expect(starts[0].fund).toBe(12)
})
test('council choices change the fund and heat once and inform later meetings',()=>{
 const record={...newRecord(),civic:startCivic(newRecord(),0,'honour')}
 const funded=decideCivic(record,1,'fund')
 expect([funded.civic?.fund,funded.score.heat]).toEqual([5,5])
 expect(decideCivic(funded,1,'levy')).toBe(funded)
 expect(civicAgenda(funded.civic,3)?.callback).toContain('ramp')
 const levied=decideCivic(funded,3,'levy')
 expect([levied.civic?.fund,levied.score.heat]).toEqual([7,15])
 expect(civicAgenda(levied.civic,5)?.callback).toContain('receipt')
 expect(decideCivic(levied,2,'fund')).toBe(levied)
 const poor={...record,civic:{...record.civic,fund:0}}
 expect(decideCivic(poor,1,'fund')).toBe(poor)
 expect(decideCivic(poor,1,'levy').civic?.fund).toBe(2)
})

test('next council opening carries every prior decision, not only the last one',()=>{
 const first=startCivic(newRecord(),0,'honour')
 const dayOne=decideCivic({...newRecord(),civic:first},1,'fund')
 const dayThree=decideCivic(dayOne,3,'levy')
 const next={...newRecord(),civic:startCivic(dayThree,1,'tear')}
 const callback=civicAgenda(next.civic,1)?.callback??''
 expect(callback).toContain('ramp')
 expect(callback).toContain('receipt')
})

test('the third civic term is the narrative endpoint',()=>{
 expect(isStoryComplete(undefined)).toBe(false)
 expect(isStoryComplete({...startCivic(newRecord(),0),term:2})).toBe(false)
 expect(isStoryComplete({...startCivic(newRecord(),0),term:3})).toBe(true)
})
