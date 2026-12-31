import {z} from 'zod'
import type {CourtRecord} from './record'
import type {EndingId} from './endings'
import type {TrialAnswer} from './settlement'
import {publicSupport} from './consequences'

export const civicSchema=z.object({
 ending:z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)]),
 support:z.number().int().min(-6).max(6),relief:z.number().int().min(0).max(21),upheld:z.number().int().min(0).max(21),
 statute:z.enum(['honour','tear']).optional(),fund:z.number().int().min(0).max(30),
 decisions:z.array(z.object({day:z.union([z.literal(1),z.literal(3),z.literal(5)]),choice:z.enum(['fund','levy','defer'])})).max(3)
})
export type CivicChoice='fund'|'levy'|'defer'
export type CivicDecision={day:1|3|5;choice:CivicChoice}
export type Civic={ending:EndingId;support:number;relief:number;upheld:number;statute?:TrialAnswer;fund:number;decisions:CivicDecision[]}
const agendas=[
 [
  ['Ferry inspection','Bea wants a passenger ramp. Quill says the inspection itself needs a ticket.','Build the ramp','Charge an inspection fare'],
  ['The yacht receipts','Min found a receipt for a receipt. The auditors want time to untangle it.','Pay the auditors','Charge for certified copies'],
  ['Breakfast crossing','Nell has volunteers for an early boat. The crew wants a proper breakfast break.','Fund the crew break','Sell breakfast tickets']
 ],
 [
  ['The first plank','Nell has a footbridge crew. Bea wants a handrail before the opening ceremony.','Buy the handrail','Charge a plank toll'],
  ['Bridge maintenance','Sal reports a squeak in plank twelve. The council offers a commemorative plaque.','Repair the plank','Charge for the plaque'],
  ['Soup crossing','Mrs Pike wants to carry soup over the bridge without spilling it.','Fund a soup rail','License the soup crossing']
 ],
 [
  ['Subscription receipts','Quill has billed the ferry passengers. Min wants a public account of the charges.','Fund the audit','Charge for account copies'],
  ['A rival breakfast','Nell wants a shared breakfast table. Quill calls it a competing subscription.','Fund the table','Sell table permits'],
  ['Passenger seats','Bea says the subscription seats are behind a velvet rope.','Fund open seating','Sell priority passes']
 ],
 [
  ['Lunch debt office','Min has calculated your daily debt. Nell wants a public receipt for every payment.','Fund the receipt desk','Charge for receipts'],
  ['The crew’s plates','The crew has returned its dirty plates. Bea suggests hiring a washer.','Hire a washer','Charge a plate deposit'],
  ['A judge’s lunch','Nell offers to share her lunch. The council wants an official lunch exemption form.','Fund the shared table','Sell exemption forms']
 ]
] as const

const outcomes=[
 [
  ['Bea wheels the first passenger up the ramp.','Quill sells twelve inspection tickets before the ramp opens.','The first passenger waits beside the unfinished ramp.'],
  ['The auditors trace the yacht receipts to the ferry account.','Min charges for a copy of the receipt for a copy.','The receipts stay in a pile marked TOMORROW.'],
  ['The crew eats before the breakfast crossing.','Nell sells out the breakfast tickets. The crew asks for a crumb.','The boat leaves with a note asking when breakfast starts.']
 ],
 [
  ['The crew installs a handrail. The opening ceremony can proceed.','The council collects a toll from the handrail installers.','Bea ties a ribbon where the handrail should be.'],
  ['Sal replaces plank twelve. The bridge falls pleasantly silent.','The commemorative plaque squeaks in the same place.','The squeak acquires its own fan club.'],
  ['The soup rail carries the bowls across intact.','Mrs Pike buys a soup license and spills a little in the queue.','The soup waits on the bank with a cold spoon.']
 ],
 [
  ['Min posts the subscription charges beside the ticket desk.','The account copies earn more than the account audit.','The passengers compare bills in the corridor.'],
  ['Nell sets a shared breakfast table outside the ferry office.','The table permits sell out. Nell eats standing up.','Nell brings a folding chair and waits for a table.'],
  ['Bea opens the seats. The rope becomes a skipping rope.','The priority passes get their own priority queue.','The velvet rope divides the passengers again.']
 ],
 [
  ['Min posts your payment receipt in the town window.','The receipt fee appears on your next debt statement.','Nell writes PAYMENT PENDING across the empty receipt.'],
  ['The washer returns a stack of spotless plates.','The crew pays a deposit and takes its plates home.','Bea stacks the plates beside your bench.'],
  ['The shared table seats everyone, including the judge.','The exemption forms arrive rolled around your lunch.','Nell saves you half an egg for later.']
 ]
] as const
function outcome(ending:EndingId,day:number,choice:CivicChoice){
 const index=day===1?0:day===3?1:day===5?2:undefined
 return index===undefined?'':outcomes[ending][index][choice==='fund'?0:choice==='levy'?1:2]
}

export function startCivic(record:CourtRecord,ending:EndingId,statute?:TrialAnswer):Civic{
 const relief=record.reviews?.filter(r=>r.choice==='relief').length??0
 const upheld=record.reviews?.filter(r=>r.choice==='uphold').length??0
 const carried=Math.floor((record.civic?.fund??0)/2)
 const base=[8,5,12,6][ending]
 return {ending,support:publicSupport(record),relief,upheld,statute,fund:Math.min(30,base+carried),decisions:[]}
}
export function civicAgenda(c:Civic|undefined,day:number){
 if(!c||![1,3,5].includes(day))return undefined
 const [title,scene,fund,levy]=agendas[c.ending][(day-1)/2]
 const previous=c.decisions.at(-1)
 const callback=day===1
  ?(c.statute==='tear'?'The council brings the reopened register.':c.statute==='honour'?'The council brings the judge’s signed statute.':'The council brings last week’s accounts.')
  :previous?outcome(c.ending,previous.day,previous.choice):'The council carries forward the unfinished work.'
 const chosen=c.decisions.find(d=>d.day===day)?.choice
 const argument=day===1&&c.relief>0
  ?'The panel cites the relief it granted last week and asks for a fair hearing here.'
  :day===1&&c.upheld>0
   ?'The panel points to the orders it upheld and asks the council to keep its commitments.'
   :c.support>0?'The witnesses offer to help oversee the work.'
    :c.support<0?'The witnesses ask for a public accounting before any new charges.'
    :'The witnesses are divided over who should pay.'
 return {day,title,scene,fund,levy,callback,argument,cost:3,chosen,result:chosen?outcome(c.ending,day,chosen):undefined}
}
export function decideCivic(record:CourtRecord,day:number,choice:CivicChoice):CourtRecord{
 if(day!==1&&day!==3&&day!==5)return record
 const c=record.civic
 const agenda=civicAgenda(c,day)
 if(!c||!agenda||agenda.chosen||(choice==='fund'&&c.fund<agenda.cost)||(choice==='levy'&&c.fund>=30))return record
 const fund=Math.min(30,c.fund+(choice==='fund'?-agenda.cost:choice==='levy'?2:0))
 const heat=Math.max(0,Math.min(99,record.score.heat+(choice==='fund'?-10:choice==='levy'?10:5)))
 return {...record,civic:{...c,fund,decisions:[...c.decisions,{day,choice}]},score:{...record.score,heat}}
}
