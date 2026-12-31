import {test,expect} from 'vitest'
import {newLawBook,enact,eligible,hottest} from './laws'
test('laws are chosen in order and apply once to the next complaint',()=>{
 let b=enact(newLawBook(),1,0)
 expect(eligible(b,2,'B21')).toBe(0)
 expect(eligible({...b,invoked:true},2,'B21')).toBeUndefined()
 expect(eligible(b,2,'A21')).toBeUndefined()
 b=enact(b,2,1)
 expect(b.chosen).toEqual([0,3])
 expect(enact(b,2,0)).toBe(b)
 expect(hottest([80,100,100])).toBe(1)
})
