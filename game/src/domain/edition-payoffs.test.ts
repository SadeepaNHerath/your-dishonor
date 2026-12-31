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
