import {test,expect} from 'vitest'
import {sentenceTerms,plainSentence,sentenceSchema} from './sentence'
import {preview,initialScore} from './verdict'
import {week} from '../content/week'
test('extra terms add bounded heat without granting repeatable points',()=>{
 const sentence={...plainSentence(),costume:'Chicken suit' as const,condition:'Apologise to the evidence' as const}
 const base=preview(initialScore(),week[0],'Guilty','Hold','Skip')
 const custom=preview(initialScore(),week[0],'Guilty','Hold','Skip',false,sentence)
 expect(custom.heat).toBe(base.heat+10)
 expect(custom.gain).toBe(base.gain)
 expect(custom.instruction).toContain('chicken suit')
 sentence.costume='Chicken suit'
 expect(sentenceTerms(plainSentence()).heat).toBe(0)
 expect(sentenceSchema.safeParse({...sentence,costume:'invented'}).success).toBe(false)
 expect(preview({...initialScore(),heat:99},week[0],'Guilty','Hold','Skip',false,sentence).riot).toBe(true)
})
