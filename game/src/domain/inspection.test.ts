import {describe,it,expect} from 'vitest'
import {week} from '../content/week'
import {inspectionChoices} from './inspection'
import {hear,newHearing} from './hearing'
import {galleryMood} from './gallery'

describe('evidence inspection',()=>{
 it('offers three distinct notes with exactly one match for every case',()=>{
  for(const c of week){
   const choices=inspectionChoices(c,week)
   expect(choices).toHaveLength(3)
   expect(new Set(choices.map(n=>n.note.trim().toLowerCase())).size).toBe(3)
   expect(choices.filter(n=>n.id===c.id)).toHaveLength(1)
   expect(inspectionChoices(c,week)).toEqual(choices)
  }
 })
 it('keeps a successful inspection through questioning',()=>{
  const c=week[0]
  let h=hear(newHearing(c),{type:'inspect'},c)
  h=hear(h,{type:'next'},c)
  h=hear(h,{type:'next'},c)
  h=hear(h,{type:'next'},c)
  expect(h.phase).toBe('question')
  expect(h.inspected).toBe(true)
  expect(hear(h,{type:'inspect'},c)).toBe(h)
 })
 it('matches the forecast to the gallery thresholds',()=>{
  expect(galleryMood(64,'Guilty',false)).toBe('amused')
  expect(galleryMood(65,'Acquit',false)).toBe('rowdy')
  expect(galleryMood(10,'Acquit',false)).toBe('relief')
  expect(galleryMood(100,'Guilty',true)).toBe('riot')
 })
})
