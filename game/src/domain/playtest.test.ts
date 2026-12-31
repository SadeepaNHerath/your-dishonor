import {test,expect} from 'vitest'
import {playtestSchema,feedbackText,feedbackIssue,summarizePlaytests} from './playtest'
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
 expect(summarizePlaytests([a,{...a,rating:7,clarity:9,replay:'no'}])).toEqual({count:2,enjoyment:8,clarity:8,replay:{yes:1,maybe:0,no:1}})
 expect(summarizePlaytests([]).enjoyment).toBeNull()
})
