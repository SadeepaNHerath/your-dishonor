import {z} from 'zod'
import {findings} from './content'
import {houseCases} from './house-cases'
const line=z.string().trim().min(3).max(180)
export const communityCaseSchema=z.object({
 id:z.string().regex(/^[a-z0-9-]{3,50}$/),
 title:line,filer:line,accused:line,claim:line,defence:line,evidence:line,
 answer:z.enum(findings),explanation:line,issue:z.number().int().positive().optional()
}).strict()
export type CommunityCase=z.infer<typeof communityCaseSchema>
export const communityPack=z.object({version:z.literal(1),case:communityCaseSchema}).strict()
export const curatedCases:CommunityCase[]=[
 {id:'pigeon-parking',title:'Pigeon parking permit',filer:'Mrs Pike',accused:'Perry Pigeon',claim:'He parked on my roof without a permit.',defence:'The roof has my name on it.',evidence:'The roof tile says PERRY, in very fresh pigeon paint.',answer:'Acquit',explanation:'The court painted the permit on the wrong roof.'},
 {id:'stolen-queue',title:'The stolen queue',filer:'Bea',accused:'Sal Slide',claim:'Sal stole the front of the queue.',defence:'I was standing behind the sign.',evidence:'The sign says FRONT and was facing the back of the room.',answer:'Blame',explanation:'The court clerk turned the sign around.'},
 {id:'soup-elevator',title:'Soup in the lift',filer:'Min Potts',accused:'Dave',claim:'Dave sent soup up in the lift.',defence:'It went up all by itself.',evidence:'The lift camera shows Dave pressing the button with a bread roll.',answer:'Guilty',explanation:'The bread roll was not operating the lift.'},
 ...houseCases
]
export function communityWeek(date:Date){
 const day=(Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())/86400000)
 const monday=day-((day+3)%7+7)%7
 return {key:String(monday),case:curatedCases[((Math.floor((monday-4)/7)%curatedCases.length)+curatedCases.length)%curatedCases.length]}
}
export function issueDraft(c:CommunityCase){
 const body='## Proposed courtroom case\n\nPlease review for the community docket.\n\n```json\n'+JSON.stringify({version:1,case:c},null,2)+'\n```'
 return 'https://github.com/SadeepaNHerath/your-dishonor/issues/new?title='+encodeURIComponent('Community case: '+c.title)+'&body='+encodeURIComponent(body)
}
export function publicIssue(c:CommunityCase){
 return c.issue?'https://github.com/SadeepaNHerath/your-dishonor/issues/'+c.issue:undefined
}
export const ballotSchema=z.object({caseId:z.string().max(50),vote:z.enum(findings)})
export const communityHistorySchema=z.array(z.object({week:z.string().max(20),caseId:z.string().max(50),finding:z.enum(findings),correct:z.boolean()})).max(500)
export type CommunityResult=z.infer<typeof communityHistorySchema>[number]
