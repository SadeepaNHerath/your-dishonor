import {z} from 'zod'
export const runSummarySchema=z.object({
 hearings:z.number().int().min(0).max(63),
 orderFamilies:z.number().int().min(0).max(10),
 riots:z.number().int().min(0).max(21)
}).strict()
export type RunSummary=z.infer<typeof runSummarySchema>
export function summarizeRun(receipts:readonly {orderId:string;riot:boolean}[]):RunSummary{
 return {hearings:Math.min(63,receipts.length),orderFamilies:Math.min(10,new Set(receipts.map(r=>r.orderId)).size),riots:Math.min(21,receipts.filter(r=>r.riot).length)}
}
export const playtestSchema=z.object({
 rating:z.number().int().min(1).max(10),
 clarity:z.number().int().min(1).max(10),
 comedy:z.number().int().min(1).max(10).optional(),
 replay:z.enum(['yes','maybe','no']).optional(),
 playDepth:z.enum(['played','not_played']).optional(),
 jokeCaseId:z.string().trim().min(1).max(80).optional(),
 jokeReaction:z.enum(['landed','flat','confusing']).optional(),
 optionalDiscovery:z.enum(['both','one','none','unsure']).optional(),
 callback:z.enum(['understood','noticed_unsure','missed','not_reached']).optional(),
 device:z.enum(['phone','tablet','desktop','other']),
 friction:z.string().trim().max(500),
 run:runSummarySchema.optional()
})
export type Playtest=z.infer<typeof playtestSchema>
export function feedbackText(report:Playtest){
 return ['## Voluntary playtest feedback','',
  'Overall enjoyment: '+report.rating+'/10',
  'Clarity of the controls: '+report.clarity+'/10',
 ...(report.comedy!==undefined?['Comedy: '+report.comedy+'/10']:[]),
 ...(report.replay?['Would play another week: '+report.replay]:[]),
 ...(report.playDepth?['Play status: '+report.playDepth]:[]),
 ...(report.optionalDiscovery?['Optional evidence systems found: '+report.optionalDiscovery]:[]),
 ...(report.callback?['Campaign callback: '+report.callback]:[]),
 ...(report.jokeCaseId?['Case reaction: '+report.jokeCaseId+(report.jokeReaction?' · '+report.jokeReaction:'')]:[]),
  'Device: '+report.device,
  ...(report.run?['','Optional run summary (no player ID or timestamps):',
   'Hearings completed: '+report.run.hearings,
   'Order families used: '+report.run.orderFamilies,
   'Gallery riots: '+report.run.riots]:[]),
  '', 'What was confusing, memorable, funny or flat?',report.friction||'No additional notes.'
 ].join('\n')
}
export function feedbackIssue(report:Playtest){
 return 'https://github.com/SadeepaNHerath/your-dishonor/issues/new?title='+encodeURIComponent('Playtest feedback')+'&body='+encodeURIComponent(feedbackText(report))
}

export function summarizePlaytests(reports:readonly Playtest[]){
 if(!reports.length)return {count:0,enjoyment:null,clarity:null,comedy:null,comedyReports:0,replay:{yes:0,maybe:0,no:0},replayReports:0,optionalDiscovery:{both:0,one:0,none:0,unsure:0},discoveryReports:0,callback:{understood:0,noticed_unsure:0,missed:0,not_reached:0},callbackReports:0,jokeReports:0,jokeReactions:{landed:0,flat:0,confusing:0},runReports:0,meanHearings:null,meanOrderFamilies:null,totalRiots:0}
 const replay={yes:0,maybe:0,no:0}
 const optionalDiscovery={both:0,one:0,none:0,unsure:0}
 const callback={understood:0,noticed_unsure:0,missed:0,not_reached:0}
 const jokeReactions={landed:0,flat:0,confusing:0}
 for(const r of reports)if(r.replay)replay[r.replay]++
 for(const r of reports)if(r.optionalDiscovery)optionalDiscovery[r.optionalDiscovery]++
 for(const r of reports)if(r.callback)callback[r.callback]++
 for(const r of reports)if(r.jokeReaction)jokeReactions[r.jokeReaction]++
 const mean=(key:'rating'|'clarity')=>Math.round(reports.reduce((n,r)=>n+r[key],0)/reports.length*100)/100
 const comedyReports=reports.filter(r=>r.comedy!==undefined)
 const comedy=comedyReports.length?Math.round(comedyReports.reduce((n,r)=>n+r.comedy!,0)/comedyReports.length*100)/100:null
 const runs=reports.flatMap(r=>r.run?[r.run]:[])
 const runMean=(key:'hearings'|'orderFamilies')=>runs.length?Math.round(runs.reduce((n,r)=>n+r[key],0)/runs.length*100)/100:null
 return {count:reports.length,enjoyment:mean('rating'),clarity:mean('clarity'),comedy,comedyReports:comedyReports.length,replay,replayReports:reports.filter(r=>r.replay).length,optionalDiscovery,discoveryReports:reports.filter(r=>r.optionalDiscovery).length,callback,callbackReports:reports.filter(r=>r.callback).length,jokeReports:reports.filter(r=>r.jokeCaseId&&r.jokeReaction).length,jokeReactions,runReports:runs.length,meanHearings:runMean('hearings'),meanOrderFamilies:runMean('orderFamilies'),totalRiots:runs.reduce((n,r)=>n+r.riots,0)}
}
