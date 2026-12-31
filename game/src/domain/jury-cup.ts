import {z} from 'zod'
import {findings,type Finding} from './content'
import {curatedCases,communityWeek} from './community'
export function cupCases(date:Date){
 const week=communityWeek(date).key
 const start=Number(week)%curatedCases.length
 return Array.from({length:Math.min(5,curatedCases.length)},(_,i)=>curatedCases[((start+i*3)%curatedCases.length+curatedCases.length)%curatedCases.length])
}
export const cupSchema=z.object({
 week:z.string().max(20),
 scores:z.array(z.number().int().min(0).max(5)).max(50),
 answers:z.array(z.enum(findings)).max(5)
})
export type Cup=z.infer<typeof cupSchema>
export function newCup(date:Date):Cup{return {week:communityWeek(date).key,scores:[],answers:[]}}
export function scoreCup(answers:Finding[],date:Date){
 return answers.reduce((n,f,i)=>n+Number(cupCases(date)[i]?.answer===f),0)
}
export function finishCup(cup:Cup,date:Date):Cup{
 if(cup.week!==communityWeek(date).key||cup.answers.length!==cupCases(date).length||cup.scores.length>=50)return cup
 return {...cup,scores:[...cup.scores,scoreCup(cup.answers,date)],answers:[]}
}
