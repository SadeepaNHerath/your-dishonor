export const endings=[
 {name:'Return noon. Seize the yacht fund.',price:'The ferry is funded for a year. You chair next year’s budget meeting.',shot:'At 12:01, Nell splits the egg. Min puts down her pen. “Shall I put you down for next Sunday?”'},
 {name:'Return noon. Close the ferry.',price:'The east bank must find its own crossing.',shot:'Min and Nell eat on the town’s first attempt at a footbridge. Two hundred people hold planks. “Single file. Especially the soup.”'},
 {name:'Ratify Quill’s lease.',price:'The ferry stays open. Lunch becomes a subscription.',shot:'A velvet rope divides the Pottses at one table. Nell slides half an egg underneath. Quill invoices the yolk.'},
 {name:'Take the debt yourself.',price:'Everyone gets noon except the judge. Your lunch pays the daily crew shift.',shot:'Min writes BREAKFAST across the egg note and wedges the hatch open. Every person you judged has brought a plate. Even the bell. “We moved breakfast.”'}
] as const
export type EndingId=0|1|2|3
export type Archive={challengeAwards?:string[];challengeEntries?:import('./challenges').ChallengeEntry[];secret?:'release'|'fine'|'appoint';equipped?:import('./progression').Regalia;seen:Record<string,number>;postcards:number[];best:number;weeks:number;riots:number}
export const emptyArchive=():Archive=>({seen:{},postcards:[],best:0,weeks:0,riots:0})
export function fileEnding(a:Archive,id:EndingId,seen:Record<string,number>,tp:number,riots:number):Archive{
 return {...a,seen:{...seen},postcards:[...new Set([...a.postcards,id])],best:Math.max(a.best,tp),weeks:a.weeks+1,riots:a.riots+riots}
}
