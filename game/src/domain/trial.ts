import {laws,type LawBook} from './laws'
import type {CourtRecord} from './record'
export function trialLaw(record:CourtRecord,book:LawBook){
 const story=record.receipts.filter(r=>/^C[1-6]$/.test(r.caseId)).sort((a,b)=>Number(a.caseId[1])-Number(b.caseId[1]))
 const best=story.reduce<typeof story[number]|undefined>((a,b)=>!a||b.heat>a.heat?b:a,undefined)
 const index=best?book.chosen[Number(best.caseId[1])-1]:undefined
 return index===undefined?undefined:laws[index]
}
