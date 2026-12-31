import {describe,it,expect} from 'vitest'
import {week} from '../content/week'
import {orders,findings} from './content'
import {initialScore,preview} from './verdict'
import {newspaper,frontPage} from './newspaper'
import {newRecord} from './record'
describe('court newspaper',()=>{
 it('reports every order and finding, including riots',()=>{
  for(const order of orders)for(const finding of findings){
   const v=preview({...initialScore(),heat:90},week[0],finding,order.id,'Skip')
   const page=newspaper(v)
   expect(page.headline.length).toBeGreaterThan(8)
   expect(page.deck).toContain(v.instruction)
   expect(page.edition.includes('riot')).toBe(v.riot)
  }
  expect(frontPage(newRecord())).toBeUndefined()
 })
})
it('selects the latest riot of the requested day before a quiet ruling',async()=>{
 const {dailyEdition}=await import('./newspaper')
 const c=week[0], base=preview(initialScore(),c,'Guilty','Gold','Skip')
 const r={score:base.next,receipts:[
  {...base,id:'1/2/0',riot:true},
  {...base,id:'1/2/1',riot:true},
  {...base,id:'1/2/2',riot:false},
  {...base,id:'1/3/0',riot:false}
 ]}
 expect(dailyEdition(r,2)?.id).toBe('1/2/1')
 expect(dailyEdition(r,3)?.id).toBe('1/3/0')
 expect(dailyEdition(r,4)).toBeUndefined()
})
