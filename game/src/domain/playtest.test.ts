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
 expect(summarizePlaytests([a,{...a,rating:7,clarity:9,replay:'no'}])).toEqual({count:2,enjoyment:8,clarity:8,replay:{yes:1,maybe:0,no:1},runReports:0,meanHearings:null,meanOrderFamilies:null,totalRiots:0})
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
