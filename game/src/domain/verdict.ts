import {orders,responsible,type CourtCase,type Finding,type OrderId} from './content'
import {counterclaim} from './double'
import {editionName} from './catalog'
import {sentenceTerms,type Sentence} from './sentence'
import type {Hearing} from './hearing'
import {specialInstruction} from './edition-payoffs'
import {verdictReply} from './reactions'
export type ScoreState={heat:number;tp:number;streak:number;previous:string|null;counts:Record<string,number>}
export const initialScore=():ScoreState=>({heat:15,tp:0,streak:0,previous:null,counts:{}})
export function goldInstruction(c:CourtCase,finding:Finding){
 const authored=c.goldPreviews[finding]
 if(!/ must (?:carry out|arrange) the special order\./i.test(authored))return authored
 const order=c.gold.trim().replace(/[.?!]+$/,'')
 return responsible(c,finding)+' must '+order.charAt(0).toLowerCase()+order.slice(1)+'.'
}
export function preview(s:ScoreState,c:CourtCase,finding:Finding,orderId:OrderId,prank:Hearing['prank'],invoke=false,sentence?:Sentence,cross=false,format=false){
 const special=orderId==='Gold'?specialInstruction(sentence?.edition??0):undefined
 const counter=counterclaim(c.id)?sentence?.counter:undefined
 const extra=sentenceTerms(sentence,orderId)
 const order=orders.find(o=>o.id===orderId)!
 const key=orderId==='Gold'?c.id:orderId
 const count=s.counts[key]??0
 const repeated=s.previous===key
 const streak=prank==='Hit'?s.streak+1:0
 const invoked=invoke&&/^B[2-7]/.test(c.id)
 const heat=Math.max(0,Math.min(100,s.heat+(counter==='Guilty'?5:counter==='Acquit'?-5:0)+extra.heat+order.heat+(finding==='Blame'?10:0)+(prank==='Hit'?-10:prank==='Miss'?10:0)+(invoked?10:0)))
 const terms={
  format:format?15:0,
  counter:counter?10:0,
  cross:cross?10:0,
  order:repeated?0:count>=2?Math.floor(order.tp/2):order.tp,
  fit:c.fit===orderId&&!s.counts['fit:'+c.id]?25:0,
  prank:prank==='Hit'?30:0,
  law:invoked?20:0,
  brink:heat>=75&&heat<100?25:0,
  streak:streak===3?40:0
 }
 const gain=Object.values(terms).reduce((a,b)=>a+b,0)
 return {sentence:sentence?{...sentence}:undefined,caseId:c.id,finding,orderId,key,target:responsible(c,finding),instruction:(orderId==='Gold'?(special?goldInstruction(c,finding)+' '+special:goldInstruction(c,finding)):orderId==='Warning'?finding==='Acquit'?'Release the accused.':'Issue a warning.':responsible(c,finding)+' receives '+order.name.toLowerCase()+'.')+(extra.text?' '+extra.text:'')+(counter?' Counterclaim: '+responsible(c,'Blame')+(counter==='Guilty'?' is responsible.':' is cleared.'):''),
  gag:(sentence?.edition?editionName(orderId,sentence.edition)+'. ':'')+(orderId==='Gold'?(special?'The gold stamp unfolds a second page.':c.gold):order.gag),reply:verdictReply(c,finding,orderId,sentence?.edition),heat,riot:heat===100,gain,terms,
  next:{heat,tp:s.tp+gain,streak:streak%3,previous:key,counts:{...s.counts,[key]:count+1,...(terms.fit?{['fit:'+c.id]:1}:{})}} satisfies ScoreState}
}
type Preview=ReturnType<typeof preview>
export type Verdict=Omit<Preview,'sentence'|'terms'>&{sentence?:Sentence;terms:Omit<Preview['terms'],'cross'|'counter'|'format'>&{cross?:number;counter?:number;format?:number}}
