import {preview,initialScore,type ScoreState,type Verdict} from './verdict'
import type {CourtCase,Finding,OrderId} from './content'
import type {Hearing} from './hearing'
import type {Sentence} from './sentence'
import type {Petition} from './consequences'
export type CourtRecord={civic?:import('./civic').Civic;reviews?:import('./reviews').Review[];petitions?:Petition[];score:ScoreState;receipts:Readonly<Verdict & {id:string;filedAt?:number;prank?:Hearing['prank'];reaction?:string}>[]}
export const newRecord=():CourtRecord=>({score:initialScore(),receipts:[]})
export function stamp(record:CourtRecord,id:string,c:CourtCase,f:Finding,o:OrderId,hearing:Hearing,invoke=false,sentence?:Sentence):CourtRecord{
 if(hearing.caseId!==c.id||hearing.phase!=='verdict'||hearing.prank===null||record.receipts.some(r=>r.id===id))return record
 const v=preview(record.score,c,f,o,hearing.prank,invoke,sentence,hearing.cross,hearing.format)
 const frozen=Object.freeze({...v,sentence:v.sentence?Object.freeze({...v.sentence}):undefined,id,filedAt:Date.now(),prank:hearing.prank,reaction:c.reactions[f],terms:Object.freeze({...v.terms}),next:Object.freeze({...v.next,counts:Object.freeze({...v.next.counts})})})
 return {...record,score:{...v.next,counts:{...v.next.counts}},receipts:[...record.receipts,frozen]}
}
