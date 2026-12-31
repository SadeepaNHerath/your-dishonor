import {describe,it,expect} from 'vitest'
import {businessBeat,businessIndex,businessLabels,type PropKind,type HearingPhase} from './business'

describe('courtroom business',()=>{
 it('cycles three distinct physical beats for every exhibit and hearing phase',()=>{
  for(const prop of Object.keys(businessLabels) as PropKind[]){
   for(const phase of ['claim','defence','exhibit','question','reply','verdict','wide'] as HearingPhase[]){
    const beats=[0,1,2].map(take=>businessBeat(prop,phase,take))
    expect(new Set(beats).size).toBe(3)
    expect(businessBeat(prop,phase,3)).toBe(beats[0])
   }
  }
 })
 it('changes the default beat when the hearing moves on',()=>{
  expect(businessIndex('claim',0)).not.toBe(businessIndex('defence',0))
 })
})
