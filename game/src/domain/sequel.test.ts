import {test,expect} from 'vitest'
import {week} from '../content/week'
import {caseSchema} from './content'
import {newRecord} from './record'
import {startCivic} from './civic'
import {auditScenes,caseForWeek,auditIntro,auditEndings} from './sequel'
test('later weeks have a coherent, validated audit for every story hearing',()=>{
 const civic=startCivic(newRecord(),1,'tear')
 const originals=week.filter(c=>c.id.startsWith('C'))
 expect(originals).toHaveLength(7)
 for(const base of originals){
  const next=caseForWeek(base,civic)
  expect(caseSchema.safeParse(next).success).toBe(true)
  expect(next.title).not.toBe(base.title)
  expect(auditScenes(base.id,civic).length).toBeGreaterThan(1)
  expect(caseForWeek(base)).toBe(base)
 }
 expect(new Set(([0,1,2,3] as const).map(ending=>auditIntro({...civic,ending}))).size).toBe(4)
 expect(auditEndings).toHaveLength(4)
})
