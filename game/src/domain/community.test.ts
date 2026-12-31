import {test,expect} from 'vitest'
import {communityPack,curatedCases,communityWeek,issueDraft,publicIssue} from './community'
test('curated packs validate and rotate on UTC Mondays',()=>{
 for(const c of curatedCases)expect(communityPack.safeParse({version:1,case:c}).success).toBe(true)
 expect(communityWeek(new Date('2026-12-27T23:59:59Z')).key).not.toBe(communityWeek(new Date('2026-12-28T00:00:00Z')).key)
 expect(communityWeek(new Date('2026-12-28T00:00:00Z')).key).toBe(communityWeek(new Date('2026-12-31T12:00:00Z')).key)
 expect(issueDraft(curatedCases[0])).toContain('github.com/SadeepaNHerath/your-dishonor/issues/new')
 expect(publicIssue({...curatedCases[0],issue:42})).toBe('https://github.com/SadeepaNHerath/your-dishonor/issues/42')
 expect(communityPack.safeParse({version:1,case:{...curatedCases[0],title:''}}).success).toBe(false)
})
