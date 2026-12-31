import type {CourtRecord} from './record'
import {orders} from './content'
export type ReviewChoice='uphold'|'relief'
export type Review={receiptId:string;choice:ReviewChoice}
export function reviewDocket(record:CourtRecord){
 return record.receipts.filter(r=>(r.terms.law??0)>0).map(r=>{
  const order=orders.find(o=>o.id===r.orderId)!
  const required:ReviewChoice=order.heat>0?'relief':'uphold'
  return {id:r.id,instruction:r.instruction,required,reason:required==='relief'
   ?'The citizen panel says this order costs the town more heat. They will countersign relief.'
   :'The citizen panel says this order cools the gallery. They will countersign keeping it.'}
 })
}
export function reviewSentence(record:CourtRecord,id:string,choice:ReviewChoice):CourtRecord{
 const item=reviewDocket(record).find(r=>r.id===id)
 if(!item||item.required!==choice||record.reviews?.some(r=>r.receiptId===id))return record
 return {...record,reviews:[...(record.reviews??[]),{receiptId:id,choice}]}
}
