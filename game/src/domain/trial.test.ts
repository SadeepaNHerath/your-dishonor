import {test,expect} from 'vitest'
import {trialLaw} from './trial'
import {newRecord} from './record'
import {preview} from './verdict'
import {week} from '../content/week'
import {newLawBook,enact} from './laws'
test('trial uses the hottest story verdict and breaks ties by earliest day',()=>{
 const base=preview(newRecord().score,week[2],'Guilty','Gold','Hit')
 const record={...newRecord(),receipts:[
  {...base,id:'1',caseId:'C1',heat:80},
  {...base,id:'2',caseId:'C2',heat:100},
  {...base,id:'3',caseId:'C3',heat:100}
 ]}
 let book=newLawBook()
 for(let d=1;d<=3;d++)book=enact(book,d,0)
 expect(trialLaw(record,book)?.[0]).toBe('A queue counts as one long person.')
})
