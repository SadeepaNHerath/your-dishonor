import type {CourtRecord} from './record'
import type {OrderId,Finding} from './content'
import type {HearingPhase} from './business'
type Receipt=CourtRecord['receipts'][number]

const reactions:Record<OrderId,readonly string[]>={
 Warning:['The front row checks whether that was really all.','A spectator quietly puts the celebratory hat away.','The gallery applauds with the caution of a librarian.','Someone writes “adequate” on a tiny flag.'],
 Repair:['The gallery produces a tape measure.','Someone in the back asks for an itemised invoice.','Three spectators inspect the repair with matching magnifying glasses.','The front row applauds the very specific screwdriver.'],
 Gold:['The gold stamp catches the front row in the eye.','A spectator tries to pay with a sandwich coupon.','The gallery puts on sunglasses for the paperwork.','Someone asks whether the gold comes with a receipt.'],
 Apologies:['The apology roll reaches the back seats.','The gallery applauds the printer for taking responsibility.','A spectator accepts the apology, then asks for a duplicate.','The front row gives the apology a standing ovation in lowercase.'],
 Jury:['Three spectators adjust their imaginary wigs.','The front row starts counting years on its fingers.','The gallery whispers “objection” to nobody in particular.','A juror elects the nearest hat as temporary chair.'],
 Hold:['A phone rings in the gallery. Nobody admits it.','The back row hums the hold tune in perfect harmony.','A spectator asks whether the music has an estimated wait time.','The gallery discovers it has been on hold since Tuesday.','The gallery presses zero for a human representative.','A spectator has been promoted to hold music.','The back row asks whether the queue has a queue.','Bea announces the estimated wait: still.'],
 Monday:['The gallery checks the calendar twice.','Someone asks if next Monday has a complaints desk.','The front row circles Monday in every available diary.','A spectator arrives early for next Monday and looks annoyed.'],
 Moon:['The front row lifts its feet above the tiny tide.','A spectator tries to catch the moon in a cup.','The gallery checks whether the moon has paid its parking fee.','Someone offers the moon a small umbrella.'],
 Mayor:['The gallery votes with a show of elbows.','The new mayor receives a stack of unanswered letters.','A spectator campaigns for the empty chair.','The front row asks who is in charge of the campaign promises.'],
 Vowel:['The back row silently mouths every vowel.','A spectator submits an appeal in consonants.','The gallery plays charades with the missing letter.','Someone writes a strongly worded complaint using only O.']
}
export function galleryDay(receipts:CourtRecord['receipts'],day:number){
 return receipts.filter(r=>Number(r.id.split('/')[1])===day)
}
/** Receipts in campaign order, for the ending's one-button reaction montage. */
export function galleryMontage(receipts:CourtRecord['receipts']){
 return [...receipts].sort((a,b)=>a.id.localeCompare(b.id,undefined,{numeric:true})).map(galleryBeat)
}
export type GalleryMood='riot'|'rowdy'|'relief'|'amused'
export function galleryMood(heat:number,finding:Finding,riot:boolean):GalleryMood{
 return riot?'riot':heat>=65?'rowdy':finding==='Acquit'?'relief':'amused'
}
export type GalleryGesture='hat'|'measure'|'coupon'|'applause'|'wig'|'phone'|'calendar'|'cup'|'vote'|'mouth'
const gestures:Record<OrderId,GalleryGesture>={
 Warning:'hat',Repair:'measure',Gold:'coupon',Apologies:'applause',Jury:'wig',
 Hold:'phone',Monday:'calendar',Moon:'cup',Mayor:'vote',Vowel:'mouth'
}
export function galleryGesture(order:OrderId):GalleryGesture{return gestures[order]}
const liveGestures:GalleryGesture[]=['hat','phone','measure','mouth','calendar','cup','wig','coupon','vote','applause']
const phasePositions:Record<HearingPhase,number>={wide:0,claim:0,defence:1,exhibit:2,question:3,reply:4,verdict:5}
export function liveGalleryGesture(phase:HearingPhase,take:number):GalleryGesture{
 return liveGestures[(phasePositions[phase]+Math.max(0,take))%liveGestures.length]
}
function captionIndex(caseId:string,order:OrderId,finding:Finding):number{
 let hash=0
 for(const char of caseId+order+finding)hash=(hash*31+char.charCodeAt(0))>>>0
 return hash%reactions[order].length
}
export function galleryBeat(r:Receipt){
 const captions=reactions[r.orderId]
 const index=captionIndex(r.caseId,r.orderId,r.finding)
 return {
  day:Number(r.id.split('/')[1]),
  caseId:r.caseId,
  order:r.orderId,
  gesture:galleryGesture(r.orderId),
  mood:galleryMood(r.heat,r.finding,r.riot),
  first:r.reaction??captions[index],
  second:r.riot?'The entire row stands up. Bea reaches for the seating chart.':captions[(index+1)%captions.length]
 } as const
}
