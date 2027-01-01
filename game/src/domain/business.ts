import type {CourtCase} from './content'

export type PropKind=CourtCase['prop']
export type HearingPhase='claim'|'defence'|'exhibit'|'question'|'reply'|'verdict'|'wide'

const business:Record<PropKind,readonly [string,string,string,string]>={
 sandwich:['The top slice slides off. The witness catches it with their chin.','A pickle rolls toward the edge. The witness follows it with their whole head.','The sandwich flips over. The witness gives it a tiny standing ovation.','The witness points at the sandwich. “It knows what I did.”'],
 soup:['A ribbon of steam curls around the witness’s nose.','The soup sloshes. The witness leans back just in time.','The bowl spins. The witness tracks it like a tennis final.','The witness covers the bowl. “No further questions about the soup.”'],
 bell:['The bell rocks. The witness’s eyebrows go up with it.','The bell rings twice. The witness ducks on the second ding.','The bell wobbles in a circle. The witness tries to bow along.','The witness grabs the bell. “It was ringing at me first.”'],
 person:['The file springs open. The witness peers over the top.','A loose page flutters up. The witness tries to catch it.','The file unfolds again. The witness nods from behind the paperwork.','The witness closes the file. “I would like to change my testimony to lunch.”']
}
export const businessLabels:Record<PropKind,string>={
 sandwich:'Nudge the sandwich',soup:'Nudge the soup',bell:'Ring the bell',person:'Ruffle the file'
}
const offsets:Record<HearingPhase,number>={wide:0,claim:0,defence:1,exhibit:2,question:1,reply:2,verdict:0}
export function businessIndex(phase:HearingPhase,take:number){
 return (offsets[phase]+Math.min(3,Math.max(0,take)))%4
}
export function businessBeat(prop:PropKind,phase:HearingPhase,take:number){
 return business[prop][businessIndex(phase,take)]
}
