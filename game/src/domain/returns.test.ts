import {describe,it,expect} from 'vitest'
import {characterFor} from './cast'
import {returningRequest} from './returns'
import {newRecord} from './record'
import {preview,initialScore} from './verdict'
import {week} from '../content/week'
import {orders} from './content'
describe('returning witnesses',()=>{
 it('uses the actual responsible party and order from yesterday',()=>{
  for(const o of orders){
   const v=preview(initialScore(),week[0],'Guilty',o.id,'Skip')
   const r={score:v.next,receipts:[{...v,id:'1/1/0'}]}
   expect(returningRequest(r,2)).toMatchObject({name:v.target,order:o.id})
   expect(returningRequest(r,3)).toBeUndefined()
  }
  expect(returningRequest(newRecord(),2)).toBeUndefined()
 })
 it('casts recurring people and ordinary witnesses',()=>{
  expect(characterFor('Kit Lift')).toBe('kit')
  expect(characterFor('Nell Potts')).toBe('nell')
  expect(characterFor('The court')).toBe('min')
  expect(characterFor('Mrs Pike')).toBe('guest')
 })
})
