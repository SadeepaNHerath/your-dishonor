export const laws=[
 ['Anything that rings must testify.','Bell in a wig','The bell swears to tell the whole chime.'],
 ['All lunch breaks require a witness.','Sandwich on a stand','The sandwich confirms it saw the boat sail without lunch.'],
 ['A queue counts as one long person.','Concertina coat','The queue submits one enormous passport.'],
 ['All official business must float.','Water wings','The paperwork paddles across the desk.'],
 ['Rain belongs to whoever catches it.','Bucket crown','The bucket claims the rain in the ticket.'],
 ['A yacht is a bathtub with ambition.','Rubber duck','The duck requests a berth at the yacht club.'],
 ['A promise expires after one pie.','Pastry timer','The timer dings. The pie is legally over.'],
 ['A mother may interrupt any recording.','Giant pause key','Nell pauses the tape to ask if everyone has eaten.'],
 ['A copy owes rent to its original.','Paper landlord','The copy slides a tiny rent cheque across the desk.'],
 ['A signature must be accompanied by its hand.','Glove puppet','The hand arrives wearing a very formal glove.'],
 ['Bidders must purchase their own enthusiasm.','Applause meter','The applause meter prints a bill.'],
 ['Everything on a stick is a public official.','Sworn lollipop','The lollipop takes the oath. Sticky business.']
] as const
export type LawBook={chosen:number[];invoked:boolean}
export const newLawBook=():LawBook=>({chosen:[],invoked:false})
export function enact(book:LawBook,day:number,option:number):LawBook{
 if(day<1||day>6||option<0||option>1||book.chosen.length!==day-1)return book
 return {chosen:[...book.chosen,(day-1)*2+option],invoked:false}
}
export function eligible(book:LawBook,day:number,caseId:string){return caseId.startsWith('B')&&day>1&&!book.invoked?book.chosen[day-2]:undefined}
export function hottest(heats:number[]){return heats.reduce((best,h,i)=>h>heats[best]?i:best,0)}
