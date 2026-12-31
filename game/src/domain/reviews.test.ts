import {test,expect} from 'vitest'
import {week} from '../content/week'
import {newRecord,stamp} from './record'
import {newHearing} from './hearing'
import {reviewDocket,reviewSentence} from './reviews'
test('only invoked laws reopen and a countersigned decision cannot be repeated',()=>{
 const c=week.find(c=>c.id==='B21')!
 const h={...newHearing(c),phase:'verdict' as const,prank:'Skip' as const}
 const plain=stamp(newRecord(),'1/2/0',c,'Guilty','Hold',h)
 expect(reviewDocket(plain)).toHaveLength(0)
 const record=stamp(newRecord(),'1/2/0',c,'Guilty','Hold',h,true)
 const [item]=reviewDocket(record)
 expect(item.required).toBe('relief')
 expect(reviewSentence(record,item.id,'uphold')).toBe(record)
 const reviewed=reviewSentence(record,item.id,'relief')
 expect(reviewed.reviews).toEqual([{receiptId:item.id,choice:'relief'}])
 expect(reviewSentence(reviewed,item.id,'relief')).toBe(reviewed)
})
