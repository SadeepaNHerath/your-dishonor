import {test,expect} from 'vitest'
import {week} from '../content/week'
import {orders,findings} from './content'
import {reactionRecording,verdictReply} from './reactions'
import {preview,initialScore} from './verdict'

test('Kit answers the actual sentence, including a warning and acquittal',()=>{
 const kit=week.find(c=>c.id==='A11')!
 expect(verdictReply(kit,'Guilty','Hold')).toContain('transferred me to bread')
 expect(verdictReply(kit,'Guilty','Moon')).toContain('cheeses')
 expect(verdictReply(kit,'Guilty','Apologies')).toContain('spreadsheet')
 expect(verdictReply(kit,'Acquit','Warning')).toContain('Free to go')
 expect(reactionRecording(kit,'Guilty','Moon')).toBeUndefined()
})
test('every preview uses its selected order and only offers matching recorded dialogue',()=>{
 for(const c of week)for(const f of findings)for(const o of orders){
  const reply=verdictReply(c,f,o.id)
  expect(preview(initialScore(),c,f,o.id,'Skip').reply).toBe(reply)
  if(reactionRecording(c,f,o.id))expect(reply).toBe(c.reactions[f])
 }
})
test('each finding has a distinct authored reaction across the full docket',()=>{
 for(const finding of findings){
  const lines=week.map(c=>c.reactions[finding])
  expect(new Set(lines).size).toBe(week.length)
 }
})
