import type {Archive} from './endings'
export const regalia=[
 {id:'plain',name:'Court seal',description:'The standard seal of Botherby.',unlocked:(_a:Archive)=>true},
 {id:'silver',name:'Silver sandwich seal',description:'File your first week.',unlocked:(a:Archive)=>a.weeks>=1},
 {id:'gold',name:'Golden clerk’s bell',description:'Discover six cases.',unlocked:(a:Archive)=>Object.keys(a.seen).length>=6},
 {id:'jelly',name:'Jelly courtroom banner',description:'Experience a gallery riot.',unlocked:(a:Archive)=>a.riots>=1},
 {id:'royal',name:'Royal lunch banner',description:'Earn 1,000 points in a week.',unlocked:(a:Archive)=>a.best>=1000}
] as const
export type Regalia=typeof regalia[number]['id']
export function rank(a:Archive){
 const n=Object.keys(a.seen).length
 return n>=30?'Minister of Nonsense':n>=15?'Supreme Troll':n>=6?'Certified Menace':a.weeks?'Questionable Judge':'Intern Judge'
}
export function equip(a:Archive,id:Regalia):Archive{
 if(!regalia.find(r=>r.id===id)?.unlocked(a))return a
 return {...a,equipped:id}
}
export function equipped(a:Archive):Regalia{
 return regalia.find(r=>r.id===a.equipped&&r.unlocked(a))?.id??'plain'
}
export function dailyStampCount(a:Archive){return (a.challengeAwards??[]).filter(id=>id.startsWith('daily:')).length}

export const achievements=[
 {name:'First sitting',description:'File your first week.',earned:(a:Archive)=>a.weeks>=1},
 {name:'Frequent visitor',description:'Discover six cases.',earned:(a:Archive)=>Object.keys(a.seen).length>=6},
 {name:'Jelly survivor',description:'Experience a riot.',earned:(a:Archive)=>a.riots>=1},
 {name:'Four ways to noon',description:'Collect all four endings.',earned:(a:Archive)=>a.postcards.length>=4},
 {name:'Licensed cat counsel',description:'Resolve the secret cat hearing.',earned:(a:Archive)=>!!a.secret},
 {name:'Daily nuisance',description:'Complete three daily challenges.',earned:(a:Archive)=>dailyStampCount(a)>=3}
]
export type SecretDecision=NonNullable<Archive['secret']>
export function fileSecret(a:Archive,decision:SecretDecision):Archive{
 if(Object.keys(a.seen).length<6||a.secret)return a
 return {...a,secret:decision}
}
