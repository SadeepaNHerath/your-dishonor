import {test,expect} from 'vitest'
import {counterclaim} from './double'
import {preview,initialScore} from './verdict'
import {plainSentence} from './sentence'
import {week} from '../content/week'
test('double trials resolve the filer independently of the accused',()=>{
 const c=week.find(c=>c.id==='B22')!
 expect(counterclaim(c.id)).toBeTruthy()
 const base=preview(initialScore(),c,'Acquit','Gold','Skip')
 const guilty=preview(initialScore(),c,'Acquit','Gold','Skip',false,{...plainSentence(),counter:'Guilty'})
 const clear=preview(initialScore(),c,'Guilty','Gold','Skip',false,{...plainSentence(),counter:'Acquit'})
 expect(guilty.instruction).toContain('Sailor is responsible')
 expect(guilty.heat).toBe(base.heat+5)
 expect(guilty.gain).toBe(base.gain+10)
 expect(clear.instruction).toContain('Sailor is cleared')
 expect(preview(initialScore(),week[0],'Guilty','Gold','Skip',false,{...plainSentence(),counter:'Guilty'}).terms.counter).toBe(0)
})
