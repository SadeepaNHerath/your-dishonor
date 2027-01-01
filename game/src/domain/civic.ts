import {z} from 'zod'
import type {CourtRecord} from './record'
import type {EndingId} from './endings'
import type {TrialAnswer} from './settlement'
import {publicSupport} from './consequences'

const decisionSchema=z.object({day:z.union([z.literal(1),z.literal(3),z.literal(5)]),choice:z.enum(['fund','levy','defer'])})
const endingSchema=z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)])
export const civicSchema=z.object({
 term:z.number().int().min(1).max(100).optional(),
 previous:z.object({term:z.number().int().min(1).max(100).optional(),ending:endingSchema,decisions:z.array(decisionSchema).max(3)}).optional(),
 ending:z.union([z.literal(0),z.literal(1),z.literal(2),z.literal(3)]),
 support:z.number().int().min(-6).max(6),relief:z.number().int().min(0).max(21),upheld:z.number().int().min(0).max(21),
 statute:z.enum(['honour','tear']).optional(),fund:z.number().int().min(0).max(30),
 decisions:z.array(decisionSchema).max(3)
})
export type CivicChoice='fund'|'levy'|'defer'
export type CivicDecision={day:1|3|5;choice:CivicChoice}
export type Civic={term?:number;previous?:{term?:number;ending:EndingId;decisions:CivicDecision[]};ending:EndingId;support:number;relief:number;upheld:number;statute?:TrialAnswer;fund:number;decisions:CivicDecision[]}
export function isStoryComplete(civic:Civic|undefined){return (civic?.term??0)>=3}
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
const laterAgendas=[
 [
  ['The voting ramp','Bea wants a ramp to the ballot desk. Quill proposes an express ticket.','Build the voting ramp','Sell express tickets'],
  ['The coin drawer','Min wants a lock on the election coin drawer.','Fund the lock','Charge for a key'],
  ['The board’s minutes','The passenger board needs a clerk for its public minutes.','Hire a clerk','Sell copies of the minutes']
 ],
 [
  ['A ballot on the bridge','Sal wants a ballot box at the far end of the bridge.','Place the box','Charge a bridge toll'],
  ['The plank register','The council wants one registration per plank.','Fund the register','Sell registration stickers'],
  ['Soup and suffrage','Mrs Pike wants a voting shelf beside the soup rail.','Build the shelf','License each bowl']
 ],
 [
  ['A public voting booth','Quill requests a private booth. Bea asks for an open one.','Build the open booth','Rent the velvet booth'],
  ['The lease ballot','Min wants the subscription vote counted in public.','Fund the count','Sell priority counts'],
  ['The booth receipts','The passengers want receipts for the booth charges.','Post free receipts','Charge for copies']
 ],
 [
  ['The election deposit','Your office owes a deposit on the ballot box. Nell asks for a public receipt.','Pay the deposit','Charge for a receipt'],
  ['The crew’s ballots','The crew wants time to vote before breakfast.','Fund voting time','Sell breakfast passes'],
  ['The public pen','Min asks for a pen that belongs to the town.','Buy a public pen','Rent the judge’s pen']
 ]
] as const
const laterOutcomes=[
 [
  ['Bea wheels the ballot box up the ramp.','The express tickets sell out before the box arrives.','The voters wait at the bottom of the ramp.'],
  ['Min locks the coin drawer.','The council sells three keys to the same drawer.','Coin twelve takes another shift.'],
  ['A clerk posts the board’s minutes.','The minutes earn more than the meeting cost.','The minutes remain on the boat.']
 ],
 [
  ['Sal sets the box at the far end.','The toll collector asks for a ballot too.','The voters hold the box between them.'],
  ['Min registers each plank once.','Plank twelve gets two stickers.','The register still lists both ends.'],
  ['Mrs Pike sets down the soup and votes.','The soup licenses come with voting slips.','The soup goes cold in the queue.']
 ],
 [
  ['Bea opens the booth to the public.','Quill invoices the velvet by the minute.','The voters stand behind a curtain of receipts.'],
  ['Min counts the lease ballots aloud.','The priority count gets counted twice.','The passengers count their own ballots.'],
  ['The receipts go in the town window.','The copy fee appears on the receipts.','The passengers bring their own paper.']
 ],
 [
  ['Min posts your deposit receipt.','The receipt fee becomes another debt.','Nell writes DEPOSIT PENDING.'],
  ['The crew votes before breakfast.','The breakfast passes sell out.','The crew votes over a cold egg.'],
  ['The public pen stays on the desk.','The judge’s pen earns a rental fee.','Min lends the town her pencil.']
 ]
] as const
export function civicOutcome(ending:EndingId,day:number,choice:CivicChoice,term=1){
 const index=day===1?0:day===3?1:day===5?2:undefined
 return index===undefined?'':(term>=2?laterOutcomes:outcomes)[ending][index][choice==='fund'?0:choice==='levy'?1:2]
}

export function startCivic(record:CourtRecord,ending:EndingId,statute?:TrialAnswer):Civic{
 const relief=record.reviews?.filter(r=>r.choice==='relief').length??0
 const upheld=record.reviews?.filter(r=>r.choice==='uphold').length??0
 const carried=Math.floor((record.civic?.fund??0)/2)
 const base=[8,5,12,6][ending]
 const old=record.civic
 return {term:Math.min(100,(old?.term??(old?1:0))+1),previous:old?{term:old.term??1,ending:old.ending,decisions:old.decisions.map(d=>({...d}))}:undefined,ending,support:publicSupport(record),relief,upheld,statute,fund:Math.min(30,base+carried),decisions:[]}
}
export function civicAgenda(c:Civic|undefined,day:number){
 if(!c||![1,3,5].includes(day))return undefined
 const [title,scene,fund,levy]=((c.term??1)>=2?laterAgendas:agendas)[c.ending][(day-1)/2]
 const previous=c.decisions.at(-1)
 const currentTrail=c.decisions.map(d=>civicOutcome(c.ending,d.day,d.choice,c.term)).join(' ')
 let callback=day===1
  ?(c.statute==='tear'?'The council brings the reopened register.':c.statute==='honour'?'The council brings the judge’s signed statute.':'The council brings last week’s accounts.')
  :currentTrail||'The council carries forward the unfinished work.'
 if(day===1&&c.previous){
  const carried=c.previous.decisions.map(d=>civicOutcome(c.previous!.ending,d.day,d.choice,c.previous!.term)).join(' ')
  if(carried)callback+=' '+carried
 }
 const chosen=c.decisions.find(d=>d.day===day)?.choice
 const argument=day===1&&c.relief>0
  ?'The panel cites the relief it granted last week and asks for a fair hearing here.'
  :day===1&&c.upheld>0
   ?'The panel points to the orders it upheld and asks the council to keep its commitments.'
   :c.support>0?'The witnesses offer to help oversee the work.'
    :c.support<0?'The witnesses ask for a public accounting before any new charges.'
    :'The witnesses are divided over who should pay.'
 return {day,title,scene,fund,levy,callback,argument,cost:3,chosen,result:chosen?civicOutcome(c.ending,day,chosen,c.term):undefined}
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
