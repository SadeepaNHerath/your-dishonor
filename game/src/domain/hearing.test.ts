import {test,expect} from 'vitest'
import {hear,newHearing} from './hearing'
import {monday} from '../content/monday'
const c=monday[0]
function question(){let s=newHearing(c);for(let n=0;n<3;n++)s=hear(s,{type:'next'},c);return s}
test('claim, defence and evidence precede the optional prank',()=>{
 let s=newHearing(c)
 expect(hear(s,{type:'prank',index:2},c)).toEqual(s)
 for(const phase of ['defence','exhibit','question']){s=hear(s,{type:'next'},c);expect(s.phase).toBe(phase)}
})
test('press provides a hint and cannot consume a prank',()=>{
 const s=hear(question(),{type:'press'},c)
 expect(s.pressed).toBe(true);expect(s.prank).toBe(null)
 expect(hear(s,{type:'press'},c)).toEqual(s)
})
test('landed, missed and skipped pranks are distinct and final',()=>{
 for(const [a,result] of [[{type:'prank',index:2},'Hit'],[{type:'prank',index:0},'Miss'],[{type:'skip'},'Skip']] as const){
  const s=hear(question(),a,c);expect(s.prank).toBe(result)
  expect(hear(s,{type:'prank',index:1},c)).toEqual(s)
 }
})
test('an invalid prank index cannot advance the hearing',()=>expect(hear(question(),{type:'prank',index:30},c)).toEqual(question()))
