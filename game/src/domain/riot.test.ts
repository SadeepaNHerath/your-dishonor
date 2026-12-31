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
