import type {OrderId,Finding} from './content'
import type {Verdict} from './verdict'
import type {CourtRecord} from './record'
const headlines:Record<OrderId,string>={
 Warning:'Court issues stern look',Repair:'Town handed enormous invoice',
 Gold:'Gold stamp sets new civic precedent',Apologies:'Sorry reaches record circulation',
 Jury:'Jury duty outlives the furniture',Hold:'Court puts century on hold',
 Monday:'Next Monday rejects deportation',Moon:'Moon receives fine by post',
 Mayor:'Unwilling mayor opens inbox',Vowel:'Alphabet files formal objection'
}
const byFinding:Record<Finding,string>={Guilty:'Accused receives order',Acquit:'Court takes responsibility',Blame:'Filer receives order'}
export function newspaper(v:Verdict){
 return {headline:headlines[v.orderId],deck:byFinding[v.finding]+'. '+v.instruction,
  edition:v.riot?'Late edition · Gallery riot':'Court edition · Filed',
  correction:v.riot?'Bea requests overtime. The gallery petitions for protective hats.':undefined,
  quote:v.reply}
}
export function frontPage(record:CourtRecord){
 const last=record.receipts.at(-1)
 return last?newspaper(last):undefined
}

export function dailyEdition(record:CourtRecord,day:number){
 const dayReceipts=record.receipts.filter(r=>Number(r.id.split('/')[1])===day)
 return [...dayReceipts].reverse().find(r=>r.riot)??dayReceipts.at(-1)
}
