import {test,expect} from 'vitest'
import {playtestSchema,feedbackText,feedbackIssue,summarizePlaytests,summarizeRun} from './playtest'
test('feedback requires explicit ratings and exports only the supplied fields',()=>{
 const input={rating:9,clarity:7,replay:'yes',device:'phone',friction:'The gallery was confusing.'}
 expect(playtestSchema.safeParse({...input,rating:11}).success).toBe(false)
 const report=playtestSchema.parse(input)
 expect(feedbackText(report)).toContain('Overall enjoyment: 9/10')
 expect(feedbackText(report)).toContain('The gallery was confusing.')
 expect(feedbackIssue(report)).toContain('github.com/SadeepaNHerath/your-dishonor/issues/new')
})

test('summaries report the actual sample size and handle no reports',()=>{
 const a=playtestSchema.parse({rating:9,clarity:7,replay:'yes',device:'phone',friction:''})
 expect(summarizePlaytests([a,{...a,rating:7,clarity:9,replay:'no',optionalDiscovery:'both'}])).toMatchObject({count:2,enjoyment:8,clarity:8,replay:{yes:1,maybe:0,no:1},optionalDiscovery:{both:1,one:0,none:0,unsure:0},discoveryReports:1,runReports:0})
 expect(summarizePlaytests([]).enjoyment).toBeNull()
})

test('optional run summaries report only aggregate play counts',()=>{
 const run=summarizeRun([
  {orderId:'Hold',riot:false},{orderId:'Moon',riot:true},{orderId:'Hold',riot:false}
 ])
 expect(run).toEqual({hearings:3,orderFamilies:2,riots:1})
 const report=playtestSchema.parse({rating:9,clarity:8,replay:'yes',device:'phone',friction:'',run})
 expect(feedbackText(report)).toContain('Order families used: 2')
 expect(feedbackText(report)).toContain('no player ID or timestamps')
 expect(playtestSchema.safeParse({...report,run:{...run,unknown:'value'}}).success).toBe(false)
})

test('missing optional run summaries remain valid and are not included in exports',()=>{
 const report=playtestSchema.parse({rating:8,clarity:9,replay:'maybe',device:'desktop',friction:''})
 expect(report.run).toBeUndefined()
 expect(feedbackText(report)).not.toContain('run summary')
 expect(summarizePlaytests([report])).toMatchObject({runReports:0,meanHearings:null,totalRiots:0})
})

test('optional evidence discovery can be skipped and aggregates only supplied answers',()=>{
 const base={rating:8,clarity:8,replay:'maybe',device:'desktop',friction:''}
 const report=playtestSchema.parse({...base,optionalDiscovery:'none'})
 expect(feedbackText(report)).toContain('Optional evidence systems found: none')
 expect(summarizePlaytests([report,playtestSchema.parse(base)])).toMatchObject({discoveryReports:1,optionalDiscovery:{both:0,one:0,none:1,unsure:0}})
})

test('optional comedy and callback answers export and summarize only respondents',()=>{
 const base={rating:8,clarity:8,replay:'maybe' as const,device:'desktop' as const,friction:''}
 const answered=playtestSchema.parse({...base,comedy:6,callback:'noticed_unsure'})
 const skipped=playtestSchema.parse(base)
 expect(feedbackText(answered)).toContain('Comedy: 6/10')
 expect(feedbackText(answered)).toContain('Campaign callback: noticed_unsure')
 expect(feedbackText(skipped)).not.toContain('Comedy:')
 expect(summarizePlaytests([answered,skipped])).toMatchObject({comedy:6,comedyReports:1,callback:{understood:0,noticed_unsure:1,missed:0,not_reached:0},callbackReports:1})
 expect(summarizePlaytests([])).toMatchObject({comedy:null,comedyReports:0,callbackReports:0})
})

test('pre-play reports do not invent replay intent',()=>{
 const report=playtestSchema.parse({rating:8,clarity:8,device:'desktop',friction:'',playDepth:'not_played'})
 expect(feedbackText(report)).toContain('Play status: not_played')
 expect(feedbackText(report)).not.toContain('Would play another week')
 expect(summarizePlaytests([report])).toMatchObject({replay:{yes:0,maybe:0,no:0},replayReports:0})
})

test('case-specific comedy notes export and aggregate separately',()=>{
 const report=playtestSchema.parse({rating:8,clarity:8,device:'phone',friction:'',jokeCaseId:'A11',jokeReaction:'landed'})
 expect(feedbackText(report)).toContain('Case reaction: A11 · landed')
 expect(summarizePlaytests([report])).toMatchObject({jokeReports:1,jokeReactions:{landed:1,flat:0,confusing:0}})
})
