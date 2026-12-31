import {test,expect} from 'vitest'
import {orderIds} from './content'
import {editions} from './catalog'
import {editionPayoff} from './edition-payoffs'
test('every named order has a distinct payoff and a prop',()=>{
 const lines=new Set<string>()
 for(const order of orderIds){
  expect(editions[order]).toHaveLength(5)
  for(let i=0;i<5;i++){
   const scene=editionPayoff(order,i)
   expect(scene.prop).toBeTruthy()
   lines.add(scene.line)
  }
 }
 expect(lines.size).toBe(50)
})

import {preview,initialScore,goldInstruction} from './verdict'
import {week} from '../content/week'
import {plainSentence} from './sentence'
test('special variants retain the case-specific gold instruction',()=>{
 const c=week[0]
 const v=preview(initialScore(),c,'Acquit','Gold','Skip',false,{...plainSentence(),edition:2})
 expect(v.instruction).toContain(goldInstruction(c,'Acquit'))
 expect(v.instruction).toContain('The soup must have subtitles for every slurp.')
 expect(v.instruction).not.toContain('The court must arrange subtitles')
 expect(v.gag).not.toBe(c.gold)
})
test('every special order keeps the original case ruling for every responsible party',()=>{
 for(const c of week)for(const finding of ['Guilty','Acquit','Blame'] as const){
  for(let edition=1;edition<=4;edition++){
   const result=preview(initialScore(),c,finding,'Gold','Skip',false,{...plainSentence(),edition})
   expect(result.instruction).toContain(goldInstruction(c,finding))
   expect(result.instruction).not.toMatch(/carry out the special order|arrange the special order/i)
   expect(result.instruction).toContain('Order variant')
   expect(result.heat).toBe(finding==='Blame'?50:40)
  }
 }
})
