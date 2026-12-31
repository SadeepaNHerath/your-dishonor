import {test,expect} from 'vitest'
import {editions} from './catalog'
import {orders} from './content'
import {preview,initialScore} from './verdict'
import {plainSentence,sentenceSchema} from './sentence'
import {week} from '../content/week'
test('fifty named orders can be combined and affect the forecast',()=>{
 const names=Object.values(editions).flat()
 expect(names).toHaveLength(50)
 expect(new Set(names).size).toBe(50)
 for(const order of orders){
  const additional=order.id==='Moon'?'Hold' as const:'Moon' as const
  for(let edition=0;edition<5;edition++){
   const sentence={...plainSentence(),edition,additional}
   expect(sentenceSchema.safeParse(sentence).success).toBe(true)
   const base=preview(initialScore(),week[0],'Guilty',order.id,'Skip')
   const combo=preview(initialScore(),week[0],'Guilty',order.id,'Skip',false,sentence)
   expect(combo.instruction).toContain('Also carry out')
   expect(combo.heat).toBe(Math.min(100,Math.max(0,15+order.heat+5+(edition?5:0))))
   expect(combo.gain).toBe(base.gain)
  }
 }
})
