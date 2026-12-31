import {test,expect} from 'vitest'
import {parseSave,exportSave,importSave} from './save'
import {initialScore} from '../domain/verdict'
const sample={version:1 as const,revision:0,settings:{reduced:false,large:false,untimed:true,sound:false},progress:{caseId:'A11',phase:'claim' as const,pressed:false,prank:null,reply:'',score:initialScore(),receipts:[]}}
test('portable saves round trip and reject unknown versions and bad heat',()=>{
 expect(importSave(exportSave(sample))).toEqual(sample)
 expect(()=>parseSave({...sample,version:2})).toThrow()
 expect(()=>parseSave({...sample,progress:{...sample.progress,score:{...sample.progress.score,heat:101}}})).toThrow()
 expect(()=>importSave(' '.repeat(1_000_001))).toThrow()
})
