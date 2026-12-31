import {initialScore,preview} from './verdict'
import type {CourtRecord} from './record'
import type {CourtCase,Finding,OrderId} from './content'
export function appeal(record:CourtRecord,index:number,c:CourtCase,f:Finding,o:OrderId){
 const original=record.receipts[index]
 if(!original||original.caseId!==c.id||!original.prank)return undefined
 const before=index===0?initialScore():record.receipts[index-1].next
 return preview(before,c,f,o,original.prank,original.terms.law>0)
}
