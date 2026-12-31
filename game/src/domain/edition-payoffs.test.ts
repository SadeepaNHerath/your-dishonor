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

import {preview,initialScore} from './verdict'
import {week} from '../content/week'
import {plainSentence} from './sentence'
test('special variants replace the case-specific gold instruction',()=>{
 const c=week[0]
 const v=preview(initialScore(),c,'Acquit','Gold','Skip',false,{...plainSentence(),edition:2})
 expect(v.instruction).toContain('The court must arrange subtitles for the soup.')
 expect(v.instruction).not.toContain('sandwich costume')
 expect(v.gag).not.toBe(c.gold)
})
