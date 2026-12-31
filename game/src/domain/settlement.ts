import type {CourtRecord} from './record'
import type {EndingId} from './endings'
import {publicSupport} from './consequences'

export type TrialAnswer='honour'|'tear'
const civicTerms=[
 ['The witnesses volunteer to audit the yacht fund. The ferry gets an independent passenger board.','The yacht fund is seized under a public audit. Every payment needs two signatures.','The ferry receives the money, but the witnesses remove you from its board. Bea holds the keys.'],
 ['The witnesses organise a replacement crossing before the ferry closes. Nell runs the first breakfast boat.','The ferry closes. Min posts a public register for volunteers building the footbridge.','The ferry closes amid protests. Its passengers demand your resignation and elect Nell to lead the crossing campaign.'],
 ['Passengers win a free lunch allowance before Quill can sell subscriptions. He invoices the negotiating table.','Quill keeps the lease, subject to monthly public accounts. Min requests the original receipts.','Quill keeps the lease. The witnesses refuse subscriptions and open a rival breakfast cooperative.'],
 ['The witnesses take turns paying your lunch debt. Your first free afternoon is spent washing their plates.','You pay the daily crew shift. Min establishes a transparent fund so the town can help.','You pay the debt under supervision. The witnesses appoint Bea to collect it and elect a replacement judge.']
] as const
export function settlement(record:CourtRecord,id:EndingId,answer?:TrialAnswer){
 const support=publicSupport(record)
 const relieved=record.petitions?.filter(p=>p.choice==='relief').length??0
 const enforced=record.petitions?.filter(p=>p.choice==='enforce').length??0
 const position=support>0?0:support<0?2:1
 const law=answer==='honour'
  ?'You submit to the law you wrote. Min enters the same restriction against your own office.'
  :answer==='tear'
   ?'You repeal the law in public. Its affected sentences reopen, and your next judgments require a citizen countersignature.'
   :'The final settlement proceeds without a ruling on the statute.'
 const office=support<0?'The town votes to replace you.':answer==='tear'?'You keep the bench under public supervision.':support>0?'The town asks you to stay on the bench.':'You remain in office with a public review next month.'
 return {support,relieved,enforced,terms:civicTerms[id][position],law,office,
  title:support>0?'A town willing to help':support<0?'A town demanding change':'A divided town'}
}
