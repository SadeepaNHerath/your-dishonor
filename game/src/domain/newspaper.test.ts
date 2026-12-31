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
