import {orders,type OrderId} from './content'
import type {CourtRecord} from './record'
const requests:Record<OrderId,string>={
 Warning:'The door you ordered has started following me. Can you give it a warning?',
 Repair:'The repair crew fixed the invoice. Now the invoice needs repairing.',
 Gold:'I brought a receipt for the special order. Does the court validate parking too?',
 Apologies:'The millionth apology was addressed to the printer. Could I have a copy?',
 Jury:'My jury wig has applied for leave. Who signs the form?',
 Hold:'The hold music has finished. May I speak to the judge, or is it another 999 years?',
 Monday:'I came back from next Monday. Is this the queue for yesterday?',
 Moon:'The moon paid in tides. Can you break a high tide into smaller waves?',
 Mayor:'The new mayor sent me the inbox. May I forward it to the court?',
 Vowel:'I borrowed the missing vowel for a sandwich. Can I keep it through lunch?'
}
export function returningRequest(record:CourtRecord,day:number){
 const candidates=record.receipts.filter(r=>Number(r.id.split('/')[1])===day-1)
 const severity=(id:OrderId)=>orders.find(o=>o.id===id)?.heat??0
 const prior=candidates.reduce<typeof candidates[number]|undefined>((best,r)=>!best||severity(r.orderId)>=severity(best.orderId)?r:best,undefined)
 if(!prior||day<2)return undefined
 return {name:prior.target==='The court'?'Min Potts':prior.target,line:requests[prior.orderId],order:prior.orderId}
}
