import {test,expect} from 'vitest'
import {week} from '../content/week'
import {findings} from './content'
import {extremeCallback} from './extreme-callbacks'
import {verdictReply} from './reactions'
test('every ordinary case after the opening has distinct high-stakes callbacks',()=>{
 const lines=new Set<string>()
 for(const c of week.filter(c=>/^[AB]/.test(c.id)&&!['A11','B11'].includes(c.id))){
  for(const order of ['Hold','Moon','Jury','Mayor'] as const){
   const line=extremeCallback(c.id,order)
   expect(line).toBeTruthy()
   lines.add(line!)
   for(const finding of findings)expect(verdictReply(c,finding,order)).toContain(line)
  }
 }
 expect(lines.size).toBe(216)
})
test('all four dramatic orders retain distinct case-specific punchlines',()=>{
 const cases=week.filter(c=>/^[AB]/.test(c.id)&&!['A11','B11'].includes(c.id))
 for(const order of ['Hold','Moon','Jury','Mayor'] as const){
  const family=new Set(cases.map(c=>extremeCallback(c.id,order)))
  expect(family.size).toBe(cases.length)
 }
})
