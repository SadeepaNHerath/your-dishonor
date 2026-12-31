import {describe,it,expect} from 'vitest'
import {galleryBeat,galleryDay} from './gallery'
import {initialScore,preview} from './verdict'
import {orders} from './content'
import {week} from '../content/week'

describe('gallery reel',()=>{
 it('selects only the requested day in filing order',()=>{
  const base=preview(initialScore(),week[0],'Guilty','Warning','Skip')
  const receipts=[{...base,id:'1/1/0'},{...base,id:'1/2/0'},{...base,id:'1/2/1'}]
  expect(galleryDay(receipts,2).map(r=>r.id)).toEqual(['1/2/0','1/2/1'])
  expect(galleryDay(receipts,3)).toEqual([])
 })
 it('gives every order its own captions and reflects riots and relief',()=>{
  for(const order of orders){
   const base=preview(initialScore(),week[0],'Acquit',order.id,'Skip')
   const quiet=galleryBeat({...base,id:'1/1/0',riot:false,heat:15})
   const riot=galleryBeat({...base,id:'1/1/0',riot:true})
   expect(quiet.mood).toBe('relief')
   expect(quiet.first.length).toBeGreaterThan(10)
   expect(riot.mood).toBe('riot')
   expect(riot.second).toContain('Bea')
  }
 })
})

import {galleryGesture,liveGalleryGesture} from './gallery'
describe('gallery gestures',()=>{
 it('gives each order a distinct prop and cycles live reactions predictably',()=>{
  expect(new Set(orders.map(o=>galleryGesture(o.id))).size).toBe(10)
  expect(new Set(Array.from({length:10},(_,i)=>liveGalleryGesture('claim',i))).size).toBe(10)
  expect(liveGalleryGesture('question',10)).toBe(liveGalleryGesture('question',0))
  const base=preview(initialScore(),week[0],'Acquit','Hold','Skip')
  expect(galleryBeat({...base,id:'1/1/0'}).gesture).toBe('phone')
 })
})
