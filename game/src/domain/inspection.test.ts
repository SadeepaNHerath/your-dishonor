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
 it('keeps generated near-miss slips grammatical and fixes times across the hour',()=>{
  const tray=week.find(c=>c.id==='B53')!
  expect(inspectionChoices(tray,week).some(n=>n.note==="The evidence file reads: It prints everyone's secrets. The clerk forgot to fill the tray.")).toBe(true)
  const clock=week.find(c=>c.id==='C7')!
  expect(inspectionChoices(clock,week).some(n=>n.note.includes('11:09'))).toBe(false)
  expect(inspectionChoices(clock,week).some(n=>n.note.includes('12:09'))).toBe(true)
  const flood=week.find(c=>c.id==='C4')!
  expect(inspectionChoices(flood,week).some(n=>n.note.includes('give me back my fork'))).toBe(true)
  expect(inspectionChoices(flood,week).some(n=>n.note.includes('give me front my spoon'))).toBe(false)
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
