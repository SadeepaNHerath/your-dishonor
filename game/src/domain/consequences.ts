import type {CourtRecord} from './record'
import type {OrderId} from './content'
import {returningRequest} from './returns'

export type Petition={day:number;choice:'relief'|'enforce';name:string;order:OrderId}
const results:Record<OrderId,readonly [string,string]>={
 Warning:['The following door is reassigned to the complaints office. People can leave again.','The door starts following the entire queue. Bea orders a wider corridor.'],
 Repair:['The invoice is repaired at court expense. The crew finally fixes the original problem.','The repair crew builds a monument to its invoice. Traffic must go around it.'],
 Gold:['The special order receives a lunch break. Its recipient brings Min a sandwich.','The special order runs through lunch. Its recipient brings Min an invoice.'],
 Apologies:['The remaining apologies become one public correction. The printer gets a holiday.','The printer reaches a million and demands overtime. Paper fills the square.'],
 Jury:['The exhausted juror gets a substitute. Their wig sleeps through the celebration.','The jury starts deliberating on whether the judge needs supervision.'],
 Hold:['The court orders a human callback. The telephone queue cheers for the first time.','The queue forms a union. Their first demand is permission to hang up.'],
 Monday:['A return ticket restores the missing weekend. Shops reopen on the correct day.','Monday annexes Tuesday. Every calendar in town files an objection.'],
 Moon:['The court accepts instalments. The tide retreats from the bakery.','The moon collects in full. Bakers sell bread from a rowing boat.'],
 Mayor:['The mayor gets a public oversight committee. The inbox finally opens.','The mayor declares complaints illegal. An underground complaints club opens.'],
 Vowel:['The vowel returns under supervision. The town can pronounce its grievances again.','The missing vowel becomes a black market currency. Min invoices in consonants.']
}
export function consequenceText(p:Petition){return results[p.order][p.choice==='relief'?0:1]}
export function resolvePetition(record:CourtRecord,day:number,choice:Petition['choice']):CourtRecord{
 const request=returningRequest(record,day)
 if(!request||day<2||day>7||(record.petitions??[]).some(p=>p.day===day))return record
 const petition:Petition={day,choice,name:request.name,order:request.order}
 return {...record,petitions:[...(record.petitions??[]),petition],score:{...record.score,heat:Math.max(0,Math.min(99,record.score.heat+(choice==='relief'?-10:10)))}}
}
export function publicSupport(record:CourtRecord){
 return (record.petitions??[]).reduce((n,p)=>n+(p.choice==='relief'?1:-1),0)
}
