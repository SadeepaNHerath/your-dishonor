import {test,expect} from 'vitest'
import {newRecord,stamp} from './record'
import {newHearing,hear} from './hearing'
import {monday} from '../content/monday'
test('stamp matches preview once and the receipt cannot change',()=>{
 const c=monday[0];let h=newHearing(c)
 expect(stamp(newRecord(),'week/1/A',c,'Guilty','Hold',h).receipts).toHaveLength(0)
 for(let i=0;i<3;i++)h=hear(h,{type:'next'},c)
 h=hear(h,{type:'prank',index:2},c);h=hear(h,{type:'next'},c)
 const r=stamp(newRecord(),'week/1/A',c,'Guilty','Hold',h)
 expect(r.score.tp).toBe(115);expect(r.score.heat).toBe(50)
 expect(stamp(r,'week/1/A',c,'Blame','Moon',h)).toBe(r)
 expect(Object.isFrozen(r.receipts[0])).toBe(true)
 expect(Object.isFrozen(r.receipts[0].terms)).toBe(true)
 expect(Object.isFrozen(r.receipts[0].next.counts)).toBe(true)
})
