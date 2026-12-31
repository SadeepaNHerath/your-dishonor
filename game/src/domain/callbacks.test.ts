import {test,expect} from 'vitest'
import {orderIds} from './content'
import {callbacks} from './callbacks'
test('every order has a returning prop and a line',()=>{
 for(const id of orderIds)expect(callbacks[id].every(Boolean)).toBe(true)
})
