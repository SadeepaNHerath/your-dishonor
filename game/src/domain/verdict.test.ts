import {test,expect} from 'vitest'
import {initialScore,preview,goldInstruction} from './verdict'
import {plainSentence} from './sentence'
import {responsible} from './content'
import {week} from '../content/week'
import {monday} from '../content/monday'
import {findings,orders} from './content'
test('Monday golden path matches the approved balance model',()=>{
 const a=preview(initialScore(),monday[0],'Guilty','Hold','Hit')
 expect([a.gain,a.heat]).toEqual([115,50])
 const b=preview(a.next,monday[1],'Blame','Gold','Hit')
 expect([b.next.tp,b.heat]).toEqual([215,70])
 const c=preview(b.next,monday[2],'Guilty','Gold','Hit')
 expect([c.next.tp,c.heat]).toEqual([380,80])
 const riot=preview(b.next,monday[2],'Guilty','Hold','Hit')
 expect([riot.next.tp,riot.heat,riot.riot]).toEqual([345,100,true])
})
test('repeated orders lose base and cannot earn the same case fit twice',()=>{
 const a=preview(initialScore(),monday[0],'Guilty','Hold','Hit')
 const b=preview(a.next,monday[1],'Guilty','Hold','Skip')
 expect(b.terms.order).toBe(0);expect(b.terms.fit).toBe(0)
 const c=preview(b.next,monday[2],'Acquit','Warning','Skip')
 const d=preview(c.next,monday[0],'Guilty','Hold','Hit')
 expect(d.terms.order).toBe(30);expect(d.terms.fit).toBe(0)
})
test('three landed pranks award the visible 40 point streak bonus',()=>{
 const a=preview(initialScore(),monday[0],'Guilty','Warning','Hit')
 const b=preview(a.next,monday[1],'Guilty','Warning','Hit')
 const c=preview(b.next,monday[2],'Guilty','Warning','Hit')
 expect([a.next.streak,b.next.streak,c.terms.streak,c.next.streak]).toEqual([1,2,40,0])
})
test('all 30 finding-order previews have bounded heat and a target without mutating state',()=>{
 const s=initialScore()
 for(const f of findings)for(const o of orders){
  const v=preview(s,monday[0],f,o.id,'Skip')
  expect(v.heat).toBeGreaterThanOrEqual(0);expect(v.heat).toBeLessThanOrEqual(100)
  expect(v.instruction).toBeTruthy();expect(v.target).toBeTruthy()
 }
 expect(s).toEqual(initialScore())
})

test('a fitting order earns its case bonus even when the order was used elsewhere',()=>{
 const c=monday[0]
 const prior={...initialScore(),previous:c.fit,counts:{[c.fit]:3}}
 const v=preview(prior,c,'Guilty',c.fit,'Skip')
 expect(v.terms.order).toBe(0)
 expect(v.terms.fit).toBe(25)
 expect(preview(v.next,c,'Guilty',c.fit,'Skip').terms.fit).toBe(0)
})
test('special orders name the responsible party and perform the case-specific action',()=>{
 for(const c of week.filter(c=>/^[AB]/.test(c.id)&&!['A11','B11'].includes(c.id))){
  for(const finding of findings){
   const instruction=goldInstruction(c,finding)
   expect(instruction).toBe(responsible(c,finding)+' must '+c.gold.trim().replace(/[.?!]+$/,'').replace(/^./,x=>x.toLowerCase())+'.')
   expect(instruction).not.toMatch(/carry out the special order|arrange the special order/i)
   const variant=preview(initialScore(),c,finding,'Gold','Skip',false,{...plainSentence(),edition:2})
   expect(variant.instruction).toContain(instruction)
   expect(variant.instruction).not.toMatch(/carry out the special order|arrange the special order/i)
  }
 }
})
