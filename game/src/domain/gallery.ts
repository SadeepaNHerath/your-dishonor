import type {CourtRecord} from './record'
import type {OrderId,Finding} from './content'
import type {HearingPhase} from './business'
type Receipt=CourtRecord['receipts'][number]

const reactions:Record<OrderId,readonly [string,string]>={
 Warning:['The front row checks whether that was really all.','A spectator quietly puts the celebratory hat away.'],
 Repair:['The gallery produces a tape measure.','Someone in the back asks for an itemised invoice.'],
 Gold:['The gold stamp catches the front row in the eye.','A spectator tries to pay with a sandwich coupon.'],
 Apologies:['The apology roll reaches the back seats.','The gallery applauds the printer for taking responsibility.'],
 Jury:['Three spectators adjust their imaginary wigs.','The front row starts counting years on its fingers.'],
 Hold:['A phone rings in the gallery. Nobody admits it.','The back row hums the hold tune in perfect harmony.'],
 Monday:['The gallery checks the calendar twice.','Someone asks if next Monday has a complaints desk.'],
 Moon:['The front row lifts its feet above the tiny tide.','A spectator tries to catch the moon in a cup.'],
 Mayor:['The gallery votes with a show of elbows.','The new mayor receives a stack of unanswered letters.'],
 Vowel:['The back row silently mouths every vowel.','A spectator submits an appeal in consonants.']
}
export function galleryDay(receipts:CourtRecord['receipts'],day:number){
 return receipts.filter(r=>Number(r.id.split('/')[1])===day)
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
export function galleryBeat(r:Receipt){
 return {
  caseId:r.caseId,
  order:r.orderId,
  gesture:galleryGesture(r.orderId),
  mood:galleryMood(r.heat,r.finding,r.riot),
  first:reactions[r.orderId][0],
  second:r.riot?'The entire row stands up. Bea reaches for the seating chart.':reactions[r.orderId][1]
 } as const
}
