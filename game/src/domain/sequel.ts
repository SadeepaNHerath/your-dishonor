import {responsible,type CourtCase,type Finding} from './content'
import type {Civic} from './civic'
import {reckoning,reckoningIntro} from './reckoning'

export type AuditCase={
 title:string;claim:string;defence:string;exhibit:string;alt:string;press:string;order:string;clue:string;
 replies:[string,string,string];reactions:Record<Finding,string>;
 scenes:{speaker:string;line:string;beat:string}[]
}
const audit:Record<string,AuditCase>={
 C1:{
  title:'The inspection bell',claim:'The settlement bell billed us for an hour of inspection.',defence:'I rang once. The invoice rang sixty times.',
  exhibit:'The bell’s counter records one ring. The invoice lists sixty minutes of ringing.',
  alt:'A counter beside the bell reads 1. The invoice reads 60 minutes.',
  press:'Can the bell reproduce a single ring?',order:'Make the bell print a receipt after every ring',clue:'One ring became sixty billed minutes.',
  replies:['Bea rings once. The invoice starts counting again.','The invoice charges per minute of reading the invoice.','The bell says “Ding.” Min writes down one ding.'],
  reactions:{Guilty:'The bell requests a more reasonable timekeeper.',Acquit:'The city pays for a receipt printer. It prints a receipt for itself.',Blame:'The billing clerk asks whether the appeal counts as a ring.'},
  scenes:[{speaker:'Bea',line:'The settlement needs an inspection. The bell sent an invoice.',beat:'She sets the old bell beside a new counter.'},{speaker:'Min',line:'One ring. Sixty minutes on the bill. Somebody learned multiplication.',beat:'She lays the counter beside the invoice.'}]
 },
 C2:{
  title:'The crossing account',claim:'The last crossing charged passengers twice.',defence:'One charge was for the boat. One was for the water.',
  exhibit:'The crossing ticket lists a boat fare and a water fare. Both point to the same crew shift.',
  alt:'Two fares on the ticket carry the same crew-shift number.',
  press:'Which crew worked the second shift?',order:'Give the crew a separate receipt for each shift',clue:'Both fares refer to the same crew shift.',
  replies:['Captain Ro demonstrates a second shift. It is the first shift in a hat.','The small print says water is wet at no extra charge.','The ticket points to the identical shift numbers.'],
  reactions:{Guilty:'Captain Ro asks whether the water can submit an expense claim.',Acquit:'The court pays the fare twice. The passengers keep both receipts.',Blame:'The passengers’ representative offers the second fare back.'},
  scenes:[{speaker:'Captain Ro',line:'The passengers have brought two fares for one crossing.',beat:'He unfolds the ticket along its perforation.'},{speaker:'Min',line:'Both fares pay the same crew shift. I checked the water too.',beat:'The shift numbers line up.'}]
 },
 C3:{
  title:'A broker’s wet invoice',claim:'The city owes me for storing public rain.',defence:'The rain was in a bucket marked CITY.',
  exhibit:'The bucket invoice charges for storage. Its watermark reads QUILL · PRIVATE BUCKET.',
  alt:'Water on the invoice reveals the words QUILL · PRIVATE BUCKET.',
  press:'Can we see the watermark again?',order:'Return the bucket to its owner with a dry receipt',clue:'The private bucket was billed as public storage.',
  replies:['Quill wets the page. A second storage fee appears.','The small print calls the bucket a luxury yacht.','Min holds the invoice to the light. QUILL appears.'],
  reactions:{Guilty:'Quill asks for a dry copy of the damp decision.',Acquit:'The city receives a bucket and a bill for the towel.',Blame:'The city’s bucket department requests a larger letterbox.'},
  scenes:[{speaker:'Yacht Broker',line:'My bucket provided a vital public storage service.',beat:'A damp invoice arrives in a waterproof envelope.'},{speaker:'Min',line:'The watermark says private bucket. It has excellent handwriting.',beat:'She holds the invoice against the window.'}]
 },
 C4:{
  title:'Nell’s meal invoice',claim:'Nell billed the city for a crew meal.',defence:'I bought breakfast for the people working the crossing.',
  exhibit:'The spoon recording says six crew members ate. The meal invoice lists six.',
  alt:'The recording and invoice both name six crew meals.',
  press:'What did the crew say before lunch?',order:'Give the crew a signed meal receipt',clue:'The six recorded meals match the invoice.',
  replies:['Nell demonstrates a meal. The spoon asks for seconds.','The small print approves six meals and one spoon.','The spoon confirms the crew ate every bite.'],
  reactions:{Guilty:'Nell asks who will feed the crew while she appeals.',Acquit:'Nell hands Min the receipt and asks if she has eaten.',Blame:'The city’s accountant volunteers to wash the plates.'},
  scenes:[{speaker:'Nell',line:'Six crew, six meals. I kept the spoon for the record.',beat:'The spoon plays a quiet clink.'},{speaker:'Min',line:'The recording matches the invoice. Mum, did you get a meal?',beat:'Nell turns the spoon over. There is a seventh name: MIN.'}]
 },
 C5:{
  title:'The levy signature',claim:'Quill filed a levy with seven signatures.',defence:'They are seven copies of one signature.',
  exhibit:'Seven carbon sheets share the same pen dent. Only the top sheet has ink.',
  alt:'The same pen dent appears on seven sheets, with ink only on the top sheet.',
  press:'Can you separate the sheets?',order:'Require a fresh signature on each levy',clue:'Seven carbon copies share one original signature.',
  replies:['Kit separates the sheets. The last one signs itself in protest.','Min reads the carbon-copy clause twice.','The bottom sheet says “I was only copied.”'],
  reactions:{Guilty:'Quill requests seven copies of the ruling.',Acquit:'Min gives the city one original and six apologetic copies.',Blame:'The city’s signing desk brings a fresh pen.'},
  scenes:[{speaker:'Kit',line:'I found seven signatures in Quill’s cuff. They all have the same dent.',beat:'He peels apart the carbon sheets.'},{speaker:'Min',line:'Only the top page has ink. The rest are copies.',beat:'The original signature sits under the levy.'}]
 },
 C6:{
  title:'Auction of the public fund',claim:'The highest bidder has bought the public fund.',defence:'The bid was for the empty fund box.',
  exhibit:'The auction ledger lists the empty box as lot twelve. The fund remains in the public account.',
  alt:'Lot twelve is an empty box. The ledger lists the fund in the public account.',
  press:'Open the box in front of the gallery.',order:'Label the empty box as court property',clue:'The auction sold a box, not the fund.',
  replies:['Kit opens the box. It contains an invoice for opening the box.','Lot twelve is described as one empty box.','The box says “I am empty.” Min checks the account.'],
  reactions:{Guilty:'The bidder asks for a refund on the contents.',Acquit:'The court keeps the box and returns the bid.',Blame:'The auction asks for a commission on the empty space.'},
  scenes:[{speaker:'Quill',line:'Lot twelve. One magnificent public fund container.',beat:'The bidder lifts a very light box.'},{speaker:'Min',line:'The fund is still in the account. You have bought the box.',beat:'She opens the ledger at lot twelve.'}]
 },
 C7:{
  title:'The judge’s receipt',claim:'The judge charged the town for a signature.',defence:'The signature was part of the job.',
  exhibit:'The egg note carries the judge’s signature. The receipt charges for writing the same name.',
  alt:'The egg note and the signature fee receipt bear the same name.',
  press:'Who paid for the pen?',order:'Put the judge’s signature fee back in the public fund',clue:'The judge signed the receipt for their own signature fee.',
  replies:['You demonstrate a signature. Min hands you the bill.','The small print reads “fee for reading small print.”','The egg note says “Sunday lunch with Min.”'],
  reactions:{Guilty:'Min hands you the receipt. “This one is yours.”',Acquit:'The gallery asks who paid for the egg.',Blame:'Quill requests an invoice for the next invoice.'},
  scenes:[{speaker:'Nell',line:'You signed this egg note. You signed the fee receipt too.',beat:'She puts both signatures on the bench.'},{speaker:'Min',line:'The public fund paid for the pen. Shall we hear your explanation?',beat:'She sets a clean sheet beside your stamp.'}]
 }
}
const intros=[
 '“The ferry fund is open. Now we check the accounts.”',
 '“The bridge is our crossing now. The accounts still need checking.”',
 '“The lease survived. So did the passengers’ complaints.”',
 '“The judge pays the debt. We still need receipts.”'
]
export function auditIntro(civic:Civic){return (civic.term??1)>=2?reckoningIntro(civic):intros[civic.ending]}
export function auditScenes(id:string,civic:Civic){
 const scene=((civic.term??1)>=2?reckoning:audit)[id]?.scenes
 if(!scene)return []
 return id==='C1'?[{speaker:'Bea',line:auditIntro(civic),beat:'The council opens a fresh audit register.'},...scene]:scene
}
export function caseForWeek(base:CourtCase,civic?:Civic):CourtCase{
 const a=civic&&((civic.term??1)>=2?reckoning:audit)[base.id]
 if(!a)return base
 const goldPreviews=Object.fromEntries((['Guilty','Acquit','Blame'] as const).map(f=>[f,responsible(base,f)+' must '+a.order.toLowerCase()+'.'])) as Record<Finding,string>
 return {...base,title:a.title,charge:a.title,claim:a.claim,defence:a.defence,exhibit:a.exhibit,exhibitAlt:a.alt,
  press:a.press,clue:a.clue,bestPrank:(civic?.term??1)>=2?(['Call an object','Call an object','Fine print','Call an object','Fine print','Demonstrate','Call an object'] as const)[Number(base.id.slice(1))-1]:base.bestPrank,gold:a.order+'.',goldPreviews,prankReplies:a.replies,reactions:a.reactions}
}

export const auditEndings=[
 {name:'Fund the crossing from the yacht account.',price:'The crossing receives a year of funding.',shot:'Bea hangs the audit beside the ticket desk. Quill asks for a receipt for the nail.'},
 {name:'Close the crossing account.',price:'The town funds its own bridge.',shot:'Nell adds a handrail to the bridge. The plaque waits its turn.'},
 {name:'Renew the lease under public review.',price:'The subscription stays in place with monthly accounts.',shot:'Min opens the accounts to the public. The velvet rope now holds the pages together.'},
 {name:'Take the debt yourself.',price:'Your office pays the daily crew shift.',shot:'Nell sets a plate beside the public receipt. “You can eat after the crew.”'}
] as const
