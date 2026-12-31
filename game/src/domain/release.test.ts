import {test,expect} from 'vitest'
import {week} from '../content/week'
import {findings,orders} from './content'
import {initialScore,preview} from './verdict'
import {newCampaign,advance} from './campaign'
import {laws,enact,newLawBook,eligible} from './laws'
test('all 1,890 case, finding and order combinations produce valid receipts',()=>{
 let n=0
 for(const c of week)for(const f of findings)for(const o of orders){
  const v=preview(initialScore(),c,f,o.id,'Hit')
  if(v.caseId!==c.id||v.heat<0||v.heat>100||v.gain<0||!v.instruction||v.next.tp!==v.gain)throw new Error(c.id+' '+f+' '+o.id)
  n++
 }
 expect(n).toBe(1890)
})
test('all 48 chosen-law and finding combinations can be invoked in the next complaint',()=>{
 let n=0
 for(let day=1;day<=6;day++)for(let choice=0;choice<2;choice++)for(let variant=1;variant<=4;variant++){
  let book=newLawBook()
  for(let d=1;d<day;d++)book=enact(book,d,0)
  book=enact(book,day,choice)
  const c=week.find(c=>c.id==='B'+(day+1)+variant)!
  const index=eligible(book,day+1,c.id)
  if(index!==(day-1)*2+choice||!laws[index!])throw new Error('Law unavailable')
  const v=preview(initialScore(),c,findings[(variant-1)%3],'Gold','Skip',true)
  if(v.terms.law!==20)throw new Error('Law bonus missing')
  n++
 }
 expect(n).toBe(48)
})
test('10,000 seeded weeks deal valid hearings and bounded scores',()=>{
 for(let seed=0;seed<10000;seed++){
  let campaign:ReturnType<typeof newCampaign>|null=newCampaign(2,{},seed)
  let score=initialScore(),count=0
  while(campaign){
   const id=campaign.offers[seed%campaign.offers.length]
   const c=week.find(c=>c.id===id)
   if(!c)throw new Error('Missing '+id)
   const v=preview(score,c,findings[(seed+count)%3],orders[(seed*7+count*3)%10].id,'Skip')
   if(v.heat<0||v.heat>100||v.next.tp<score.tp)throw new Error('Invalid score')
   score={...v.next,heat:v.riot?25:v.heat}
   campaign=advance(campaign,id);count++
  }
  if(count!==21)throw new Error('Week length '+count)
 }
},60000)
