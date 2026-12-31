import {z} from 'zod'
export const playtestSchema=z.object({
 rating:z.number().int().min(1).max(10),
 clarity:z.number().int().min(1).max(10),
 replay:z.enum(['yes','maybe','no']),
 device:z.enum(['phone','tablet','desktop','other']),
 friction:z.string().trim().max(500)
})
export type Playtest=z.infer<typeof playtestSchema>
export function feedbackText(report:Playtest){
 return ['## Voluntary playtest feedback','',
  'Overall enjoyment: '+report.rating+'/10',
  'Clarity of the controls: '+report.clarity+'/10',
  'Would play another week: '+report.replay,
  'Device: '+report.device,
  '', 'What was confusing or memorable?',report.friction||'No additional notes.'
 ].join('\n')
}
export function feedbackIssue(report:Playtest){
 return 'https://github.com/SadeepaNHerath/your-dishonor/issues/new?title='+encodeURIComponent('Playtest feedback')+'&body='+encodeURIComponent(feedbackText(report))
}

export function summarizePlaytests(reports:readonly Playtest[]){
 if(!reports.length)return {count:0,enjoyment:null,clarity:null,replay:{yes:0,maybe:0,no:0}}
 const replay={yes:0,maybe:0,no:0}
 for(const r of reports)replay[r.replay]++
 const mean=(key:'rating'|'clarity')=>Math.round(reports.reduce((n,r)=>n+r[key],0)/reports.length*100)/100
 return {count:reports.length,enjoyment:mean('rating'),clarity:mean('clarity'),replay}
}
