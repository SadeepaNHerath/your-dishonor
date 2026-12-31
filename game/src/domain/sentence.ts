import {z} from 'zod'
import {orderIds,type OrderId} from './content'
import {editionName} from './catalog'
export const durations=['As ordered','One afternoon','Every Monday','Until the moon apologises'] as const
export const costumes=['Court clothes','Chicken suit','Traffic cone','Royal bathrobe'] as const
export const conditions=['No extra condition','Apologise to the evidence','Bring a signed permission slip','Provide emotional support to a sandwich'] as const
export const sentenceSchema=z.object({duration:z.enum(durations),costume:z.enum(costumes),condition:z.enum(conditions),edition:z.number().int().min(0).max(4).optional(),additional:z.enum(orderIds).optional(),counter:z.enum(['Guilty','Acquit']).optional()})
export type Sentence=z.infer<typeof sentenceSchema>
export function plainSentence():Sentence{return {duration:durations[0],costume:costumes[0],condition:conditions[0],edition:0}}
export function sentenceTerms(s?:Sentence,order?:OrderId){
 if(!s)return {text:'',heat:0,reply:''}
 const clauses=[
 order&&s.edition? 'Order variant '+editionName(order,s.edition)+'.':'',
 s.additional&&s.additional!==order?'Also carry out '+editionName(s.additional)+'.':'',
 s.duration===durations[0]?'':'Additional duties apply '+s.duration.toLowerCase()+'.',
 s.costume===costumes[0]?'':'Wear a '+s.costume.toLowerCase()+' during court appearances.',
 s.condition===conditions[0]?'':s.condition+'.'
 ].filter(Boolean)
 return {text:clauses.join(' '),heat:clauses.length*5,reply:s.additional&&s.additional!==order?'“Does the second order come with a separate lunch break?”':s.costume!==costumes[0]?'“Does the '+s.costume.toLowerCase()+' come with pockets for my appeal?”':s.condition===conditions[1]?'“I apologise to Exhibit A. Exhibit A has requested that I mean it.”':s.condition===conditions[2]?'“I need a permission slip to obtain the permission slip.”':s.condition===conditions[3]?'“The sandwich says it needs space. Is the fridge acceptable?”':s.duration!==durations[0]?'“I shall clear my diary. And possibly my descendants’ diaries.”':''}
}
