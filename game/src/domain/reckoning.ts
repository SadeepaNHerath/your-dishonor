import type {AuditCase} from './sequel'
import {civicOutcome,type Civic} from './civic'

export const reckoning:Record<string,AuditCase>={
 C1:{
  title:'The bell’s election deposit',claim:'The bell wants its election deposit back.',defence:'I was the returning officer. I kept the deposit for maintenance.',
  exhibit:'The deposit receipt and the maintenance bill both use the same coin number.',alt:'Two slips each list coin 12.',
  press:'Where is coin twelve now?',order:'Return coin twelve to the public drawer',clue:'One coin was booked twice.',
  replies:['The bell rings for the coin. The drawer rings back.','The receipt calls the coin a small island.','The drawer opens. Coin twelve rolls into court.'],
  reactions:{Guilty:'The bell offers to ring up the refund.',Acquit:'The court pays the deposit again. The drawer groans.',Blame:'The returning officer asks for a receipt for the refund.'},
  scenes:[{speaker:'Min',line:'The election deposit is missing. The bell has a maintenance bill for exactly one coin.',beat:'She lines up the numbered slips.'},{speaker:'Bea',line:'Coin twelve is still in the drawer. It has been working two jobs.',beat:'The drawer opens with a very tired ding.'}]
 },
 C2:{
  title:'A plank gets a vote',claim:'Plank twelve voted twice.',defence:'It has two ends. Surely both ends count.',
  exhibit:'The ballot register lists plank twelve at both ends under one registration.',alt:'Both entries have the same plank number.',
  press:'How many registrations are there?',order:'Give plank twelve one ballot',clue:'One registration covers both ends.',
  replies:['Sal turns the plank around. It votes again.','The fine print gives the handrail a casting vote.','The register shows one number.'],
  reactions:{Guilty:'Sal asks which end gets the ballot.',Acquit:'The court gives the plank two pencils.',Blame:'The returning officer erases a vote from the margin.'},
  scenes:[{speaker:'Sal',line:'I carried the ballot box over plank twelve. It handed me two ballots.',beat:'He puts the ballots on the bench.'},{speaker:'Min',line:'The register lists one plank. I checked both ends.',beat:'The signatures are identical.'}]
 },
 C3:{
  title:'The velvet ballot box',claim:'The yacht broker billed for a velvet ballot box.',defence:'The voters deserved a soft landing.',
  exhibit:'The rental invoice describes the box as a personal yacht cabin.',alt:'The box rental line points to cabin seven.',
  press:'Does cabin seven have a slot?',order:'Return the cabin rental to the public fund',clue:'A personal cabin was billed as a ballot box.',
  replies:['Quill demonstrates the cabin door. A steward asks for a ticket.','The small print charges for a velvet pencil.','The box has a slot. The cabin has a minibar.'],
  reactions:{Guilty:'Quill asks for the velvet back.',Acquit:'The court receives a cabin and an invoice for the sea.',Blame:'The broker offers a discount on the next election.'},
  scenes:[{speaker:'Yacht Broker',line:'I provided a ballot box with a sea view.',beat:'He unfolds a velvet rental invoice.'},{speaker:'Bea',line:'That is your cabin number. The voters were on the bridge.',beat:'She places the plain ballot box on top.'}]
 },
 C4:{
  title:'Breakfast at the ballot',claim:'Nell wants the ballot counters paid for breakfast.',defence:'They ate while they counted. I kept the spoon recording.',
  exhibit:'The spoon records six counters eating. The invoice lists six meals.',alt:'The recording and invoice each list six meals.',
  press:'Did the seventh person eat?',order:'Pay the six counters and invite Min to breakfast',clue:'Six meals were served while Min counted.',
  replies:['Nell demonstrates breakfast. The spoon asks for overtime.','The fine print offers a discounted seventh crumb.','The spoon says six. Min says she was counting.'],
  reactions:{Guilty:'Nell asks whether counting is a form of eating.',Acquit:'Nell sets a seventh place for Min.',Blame:'The accountant offers to wash six plates.'},
  scenes:[{speaker:'Nell',line:'Six counters ate. The seventh person was busy counting the six.',beat:'She sets the spoon beside the invoice.'},{speaker:'Min',line:'Mum, I can count and eat. Please put that in the minutes.',beat:'She draws a seventh place setting.'}]
 },
 C5:{
  title:'The referendum on receipts',claim:'The town voted to stop printing duplicate receipts.',defence:'The result needed 200 certified copies.',
  exhibit:'The referendum result has one original and 200 copy fees.',alt:'The invoice lists 200 copies of the no-copy result.',
  press:'Who requested the copies?',order:'Post the original result in the town window',clue:'The no-copy vote was copied 200 times.',
  replies:['Min demonstrates the window. It makes no copies.','The fine print is a copy of the fine print.','The original says NO MORE COPIES.'],
  reactions:{Guilty:'The printer asks for a quiet retirement.',Acquit:'The court orders a copy for the printer.',Blame:'The town clerk pins up the original.'},
  scenes:[{speaker:'Kit',line:'We voted against duplicate receipts. I have two hundred copies of the result.',beat:'A paper stack lands on the bench.'},{speaker:'Min',line:'I would like one window and a drawing pin.',beat:'She keeps the original.'}]
 },
 C6:{
  title:'An empty mandate',claim:'The winning ballot box came with a storage bill.',defence:'The box is empty now. That is the mandate.',
  exhibit:'The box was returned before the storage period began.',alt:'The return date is one day before the storage start date.',
  press:'Where was the box on that date?',order:'Cancel the empty box’s storage charge',clue:'The box was returned before storage began.',
  replies:['Bea demonstrates storage. The box is already back.','The fine print calls the return a departure.','The return stamp is dated yesterday.'],
  reactions:{Guilty:'The storekeeper requests compensation for empty space.',Acquit:'The court rents the space for another week.',Blame:'Bea takes the box back to the ticket desk.'},
  scenes:[{speaker:'Bea',line:'The box was back before the storage hire started.',beat:'She brings the empty box to the bench.'},{speaker:'Min',line:'The dates agree. The invoice is the only thing still in storage.',beat:'She files it under AIR.'}]
 },
 C7:{
  title:'The judge’s casting vote',claim:'The judge charged the town for a casting vote.',defence:'My signature was very decisive.',
  exhibit:'The fee receipt has the judge’s signature. The ballot was unanimous.',alt:'The ballot says unanimous beside the signed fee receipt.',
  press:'What needed a casting vote?',order:'Return the casting vote fee to the public fund',clue:'A unanimous ballot needed no casting vote.',
  replies:['You demonstrate a tie. Min counts one hand.','The fine print calls a signature a vote.','The ballot says unanimous in your handwriting.'],
  reactions:{Guilty:'Min hands you the refund slip. “Your signature goes here too.”',Acquit:'The gallery asks for its own signature fee.',Blame:'Quill offers to invoice the unanimous silence.'},
  scenes:[{speaker:'Nell',line:'You charged for breaking a tie. Everyone voted the same way.',beat:'She places the ballot beside the fee receipt.'},{speaker:'Min',line:'Including you. I recognise the handwriting.',beat:'She offers you the public pen.'}]
 }
}
const openings=[
 'The fund paid for the crossing. Now the passengers want their say.',
 'The bridge is open. Even the planks have opinions about the accounts.',
 'The lease is public. Quill has requested a private voting booth.',
 'Your office paid the debt. The crew would like to inspect the receipts.'
]
export function reckoningIntro(c:Civic){
 const prior=c.previous
 const d=prior?.decisions.at(-1)
 const callback=prior&&d?civicOutcome(prior.ending,d.day,d.choice,prior.term):'The council brings the unfinished accounts.'
 return openings[c.ending]+' '+callback
}

export const reckoningEndings=[
 {name:'Give the passenger board the fund.',price:'The board controls the crossing budget.',shot:'Bea pins the vote beside the ticket desk. The bell asks for a recount.'},
 {name:'Close the election account.',price:'The town keeps the bridge on its own budget.',shot:'Sal hangs one ballot box on the bridge. Plank twelve requests a spare pencil.'},
 {name:'Keep the lease under an open ballot.',price:'Passengers vote on the accounts each month.',shot:'Quill takes down the velvet rope. The voters use it to tie up the receipts.'},
 {name:'Pay the election debt yourself.',price:'Your office funds the next public ballot.',shot:'Min gives you the public pen. Nell puts a breakfast ticket beside it.'}
] as const
