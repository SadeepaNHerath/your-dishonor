import {test,expect} from 'vitest'
import {dailyChallenge,recordChallenges,weekStart} from './challenges'
import {emptyArchive} from './endings'
import {newRecord,stamp} from './record'
import {week} from '../content/week'
test('UTC challenges rotate and count a filed verdict only once',()=>{
 const now=Date.UTC(2026,11,31,12)
 const c=week[0]
 const record=stamp(newRecord(),'1/1/0',c,'Acquit','Warning',{caseId:c.id,phase:'verdict',pressed:false,prank:'Skip',reply:''})
 const atNow={...record,receipts:record.receipts.map(r=>({...r,filedAt:now}))}
 const archive=recordChallenges(emptyArchive(),atNow,now)
 expect(recordChallenges(archive,atNow,now)).toBe(archive)
 expect(dailyChallenge(archive,now).total).toBe(record.receipts[0].gain)
 expect(dailyChallenge(archive,now).name).toBe(dailyChallenge(archive,now+1000).name)
 expect(dailyChallenge(archive,now+86400000).name).not.toBe(dailyChallenge(archive,now).name)
 expect(weekStart(Date.UTC(2027,0,4))).toBe(weekStart(now)+7)
})
