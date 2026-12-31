import {test,expect} from 'vitest'
import {week} from '../content/week'
import {caseSchema} from './content'
import {newRecord} from './record'
import {startCivic,decideCivic,civicAgenda,civicSchema} from './civic'
import {caseForWeek,auditScenes,auditIntro} from './sequel'
import {settlement} from './settlement'
test('the ballot week preserves the previous council and supplies a new docket',()=>{
 const first={...newRecord(),civic:startCivic(newRecord(),1,'honour')}
 const funded=decideCivic(first,1,'fund')
 const levied=decideCivic(funded,5,'levy')
 const next={...newRecord(),civic:startCivic(levied,2,'tear')}
 expect(next.civic.term).toBe(2)
 expect(next.civic.previous).toEqual({term:1,ending:1,decisions:[{day:1,choice:'fund'},{day:5,choice:'levy'}]})
 expect(civicSchema.safeParse(next.civic).success).toBe(true)
 expect(auditIntro(next.civic)).toContain('soup license')
 expect(civicAgenda(next.civic,1)?.title).toBe('A public voting booth')
 const decided=decideCivic(next,1,'fund')
 expect(civicAgenda(decided.civic,3)?.callback).toContain('booth')
 expect(settlement(next,2,'honour').terms).toContain('ballots')
 for(const base of week.filter(c=>c.id.startsWith('C'))){
  const c=caseForWeek(base,next.civic)
  expect(caseSchema.safeParse(c).success).toBe(true)
  expect(c.title).not.toBe(caseForWeek(base,first.civic).title)
  expect(auditScenes(base.id,next.civic).length).toBeGreaterThan(1)
 }
 expect(startCivic(next,0).term).toBe(3)
})
test('old civic saves advance without needing new fields',()=>{
 const old={...newRecord(),civic:{ending:0 as const,support:0,relief:0,upheld:0,fund:5,decisions:[]}}
 expect(civicSchema.safeParse(old.civic).success).toBe(true)
 expect(startCivic(old,0).term).toBe(2)
 expect(auditIntro(old.civic)).toContain('ferry fund')
})
