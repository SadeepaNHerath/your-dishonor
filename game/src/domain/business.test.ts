import {describe,it,expect} from 'vitest'
import {businessBeat,businessIndex,businessLabels,type PropKind,type HearingPhase} from './business'

describe('courtroom business',()=>{
 it('escalates four distinct physical beats for every exhibit and hearing phase',()=>{
  for(const prop of Object.keys(businessLabels) as PropKind[]){
   for(const phase of ['claim','defence','exhibit','question','reply','verdict','wide'] as HearingPhase[]){
    const beats=[0,1,2,3].map(take=>businessBeat(prop,phase,take))
    expect(new Set(beats).size).toBe(4)
    expect(businessBeat(prop,phase,4)).toBe(beats[3])
    expect(businessBeat(prop,phase,9)).toBe(beats[3])
   }
  }
 })
 it('changes the default beat when the hearing moves on',()=>{
  expect(businessIndex('claim',0)).not.toBe(businessIndex('defence',0))
 })
})
