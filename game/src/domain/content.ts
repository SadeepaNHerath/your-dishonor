import { z } from 'zod'
export const orderIds = ['Warning','Repair','Gold','Apologies','Jury','Hold','Monday','Moon','Mayor','Vowel'] as const
export const findings = ['Guilty','Acquit','Blame'] as const
export const pranks = ['Demonstrate','Fine print','Call an object'] as const
export type OrderId = typeof orderIds[number]
export type Finding = typeof findings[number]
const text = z.string().trim().min(1).max(600)
const lineSet = z.object({ Guilty:text, Acquit:text, Blame:text }).strict()
export const caseSchema = z.object({
  id:z.string().regex(/^([AB][1-7][1-4]|C[1-7])$/),
  title:text, filer:text, accused:text, charge:text, claim:text, defence:text,
  exhibit:text, exhibitAlt:text, press:text, bestPrank:z.enum(pranks),
  prankReplies:z.tuple([text,text,text]), fit:z.enum(orderIds), gold:text,
  goldPreviews:lineSet, reactions:lineSet, clue:text.optional(),
  prop:z.enum(['sandwich','soup','bell','person'])
}).strict().superRefine((c,ctx)=>{
  if(c.id.startsWith('C') && !c.clue) ctx.addIssue({code:'custom',path:['clue'],message:'Story hearing requires a mandatory clue'})
})
export type CourtCase = z.infer<typeof caseSchema>
export function validateCases(input:unknown): CourtCase[] {
 const result=z.array(caseSchema).parse(input)
 const ids=new Set<string>()
 for(const c of result){
  if(ids.has(c.id))throw new Error('Duplicate case '+c.id)
  ids.add(c.id)
 }
 return result
}
export function responsible(c:CourtCase,f:Finding){return f==='Guilty'?c.accused:f==='Blame'?c.filer:'The court'}
export const orders: {id:OrderId;name:string;tp:number;heat:number;gag:string}[] = [
 {id:'Warning',name:'Walk / warning',tp:0,heat:-20,gag:'The door marked CONSEQUENCES misses the puppet.'},
 {id:'Repair',name:'Make it right',tp:10,heat:-10,gag:'A tiny repair crew sends an enormous invoice.'},
 {id:'Gold',name:'The special order',tp:45,heat:20,gag:'The gold stamp has a very specific demand.'},
 {id:'Apologies',name:'One million apologies',tp:30,heat:15,gag:'A printer unrolls a carpet of sorry.'},
 {id:'Jury',name:'Forty years of jury duty',tp:40,heat:25,gag:'The wig grows a smaller, exhausted wig.'},
 {id:'Hold',name:'999 years on hold',tp:60,heat:45,gag:'At year 998, a voice asks for the account number.'},
 {id:'Monday',name:'Banish to next Monday',tp:50,heat:35,gag:'The calendar spits them back on Sunday night.'},
 {id:'Moon',name:'Fine one moon',tp:55,heat:40,gag:'A tiny tide floods the front row.'},
 {id:'Mayor',name:'Mayor of the problem',tp:35,heat:20,gag:'A sash drops. So does the inbox.'},
 {id:'Vowel',name:'Outlaw a favourite vowel',tp:40,heat:25,gag:'A speech balloon limps away on crutches.'}
]
