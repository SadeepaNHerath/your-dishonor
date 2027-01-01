import {expect,test} from 'vitest'
import {caseSchema,validateCases,findings,orders,responsible} from './content'
import {monday} from '../content/monday'
test('every Monday finding and order has a complete target and response',()=>{
 let outcomes=0
 for(const c of monday)for(const f of findings)for(const o of orders){
  expect(responsible(c,f).length).toBeGreaterThan(0)
  expect(c.reactions[f].length).toBeGreaterThan(0)
  expect((o.id==='Gold'?c.goldPreviews[f]:o.gag).length).toBeGreaterThan(0)
  outcomes++
 }
 expect(outcomes).toBe(90)
})
test.each(['exhibit','accused','fit'])('identifies invalid %s field',key=>{
 const input={...monday[0],[key]:key==='fit'?'Flying': ''}
 const result=caseSchema.safeParse(input)
 expect(result.success).toBe(false)
 if(!result.success)expect(result.error.issues.some(i=>i.path[0]===key)).toBe(true)
})
test('cannot ship a story anchor without its clue',()=>{
 const input={...monday[2],clue:undefined}
 expect(caseSchema.safeParse(input).success).toBe(false)
})
test('rejects duplicate case IDs',()=>expect(()=>validateCases([monday[0],monday[0]])).toThrow('Duplicate case A11'))

test('the day-two prank deck keeps a turn in the pier and queue punchlines',async()=>{
 const {week}=await import('../content/week')
 const pier=week.find(c=>c.id==='A21')!
 const queue=week.find(c=>c.id==='A22')!
 expect(pier.prankReplies[2]).toContain('change of address')
 expect(queue.prankReplies[0]).toContain('cuts in front')
})
