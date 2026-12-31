import {test,expect} from 'vitest'
import {newRiot,resolveBeat,timedStrike} from './riot'
test('strike windows and pause protect unresolved beats',()=>{
 const r=newRiot(12)
 expect(timedStrike(r,r.lanes[0],1399)).toBe(r)
 expect(timedStrike(r,r.lanes[0],1400).hits).toBe(1)
 expect(timedStrike(r,r.lanes[0],2200).hits).toBe(0)
 expect(resolveBeat({...r,paused:true},0).beat).toBe(0)
})
test('ten hits finish once and preserve combos',()=>{
 let r=newRiot(42)
 for(let i=0;i<10;i++)r=resolveBeat(r,r.lanes[i])
 expect([r.done,r.hits,r.combo,r.beat]).toEqual([true,10,10,10])
 expect(resolveBeat(r,1)).toBe(r)
})

import {callBea,chargedSlam} from './riot'
test('charge requires three hits and a slam consumes it once',()=>{
 let r=newRiot(17)
 expect(chargedSlam(r)).toBe(r)
 for(let i=0;i<3;i++)r=resolveBeat(r,r.lanes[r.beat])
 expect(r.charge).toBe(3)
 const slam=chargedSlam(r)
 expect([slam.beat,slam.hits,slam.charge,slam.slams]).toEqual([4,4,0,1])
 expect(chargedSlam(slam)).toBe(slam)
 expect(chargedSlam({...r,paused:true}).beat).toBe(3)
})
test('Bea protects exactly one miss and cannot be summoned twice',()=>{
 const r=callBea(newRiot(17))
 expect(callBea(r)).toBe(r)
 const hit=resolveBeat(r,r.lanes[0])
 expect(hit.shield).toBe(true)
 const saved=resolveBeat(hit,null)
 expect([saved.hits,saved.shield,saved.charge]).toEqual([2,false,1])
 expect(callBea(saved)).toBe(saved)
 expect(resolveBeat(saved,null).hits).toBe(2)
})

import {drawCurtain} from './riot'
test('the curtain covers two misses and cannot be restored',()=>{
 const r=drawCurtain(newRiot(2))
 const first=resolveBeat(r,null)
 const second=resolveBeat(first,null)
 expect([first.hits,second.hits,second.curtain]).toEqual([1,2,0])
 expect(resolveBeat(second,null).hits).toBe(2)
 expect(drawCurtain(second)).toBe(second)
})

import {emergencyRecess,resumeRiot} from './riot'
test('emergency recess holds the round and abilities and can only be used once',()=>{
 const active=resolveBeat(callBea(newRiot(4)),1)
 const recess=emergencyRecess(active)
 expect(recess.paused).toBe(true)
 expect(resolveBeat(recess,0)).toBe(recess)
 const resumed=resumeRiot(recess)
 expect(resumed).toMatchObject({beat:active.beat,hits:active.hits,shield:active.shield,paused:false,inRecess:false,recessUsed:true})
 expect(emergencyRecess(resumed)).toBe(resumed)
})
