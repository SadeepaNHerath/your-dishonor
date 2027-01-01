import {responsible,type CourtCase,type Finding,type OrderId} from './content'
import {extremeCallback} from './extreme-callbacks'

// Each sentence answers the actual order. Acquittal assigns its cost to the court.
const responses:Record<Exclude<OrderId,'Gold'>,Record<Finding,string>>={
 Warning:{
  Guilty:'“A warning? Shall I bring my own ominous music next time?”',
  Acquit:'“Free to go? Please tell the door. It looks unconvinced.”',
  Blame:'“I came here to complain. Apparently that was the offence.”'
 },
 Repair:{
  Guilty:'“I can fix it. Making it worse first is part of my process.”',
  Acquit:'“The court pays for repairs? I have suddenly remembered several cracks.”',
  Blame:'“You want me to fix the problem I reported? This explains the complaints queue.”'
 },
 Apologies:{
  Guilty:'“Sorry. One down. Can the remaining apologies be addressed to a spreadsheet?”',
  Acquit:'“A million apologies from the court? I shall need a larger letterbox.”',
  Blame:'“I regret making this complaint. Does that count as the first apology?”'
 },
 Jury:{
  Guilty:'“Forty years of jury duty? I object to all forty in advance.”',
  Acquit:'“The court serves jury duty? Who judges the judge while the judge is judging?”',
  Blame:'“I wanted an audience for my complaint. Forty years seems generous.”'
 },
 Hold:{
  Guilty:'“Year 998 and they still want my account number.”',
  Acquit:'“The court is on hold? Excellent. I shall enjoy the silence.”',
  Blame:'“I asked for a hearing. The telephone says my hearing is important to it.”'
 },
 Monday:{
  Guilty:'“Banished to next Monday? Could you at least send my weekend separately?”',
  Acquit:'“The court goes to Monday? Please leave Friday with me.”',
  Blame:'“My complaint has been forwarded to Monday. Monday has blocked me.”'
 },
 Moon:{
  Guilty:'“One moon? Will you accept a deposit of three suspiciously round cheeses?”',
  Acquit:'“The court pays a moon? I look forward to the tide in the treasury.”',
  Blame:'“I brought a complaint and left with a lunar mortgage.”'
 },
 Mayor:{
  Guilty:'“Mayor? I would like my first official act to be a resignation.”',
  Acquit:'“The court is mayor now? The potholes would like a hearing.”',
  Blame:'“I complained about the management. Apparently that was my job interview.”'
 },
 Vowel:{
  Guilty:'“You have taken my favourite vowel. My appeal is now mostly teeth.”',
  Acquit:'“The court loses a vowel? Finally, shorter proceedings.”',
  Blame:'“My complaint has lost a vowel. It sounds angrier.”'
 }
}
const specialReplies=[
 '',
 'The sandwich requests a private interview with counsel.',
 'The subtitles arrive three slurps behind the soup.',
 'The bell has already scheduled its lunch break.',
 'The keeper asks where to file the receipt for the keeper.'
]
const voiceCues:[string,string][]=[
 ['Kit','Kit checks whether the sentence has pockets.'],
 ['Nell','Nell cuts the reply into unequal halves and gives the larger one away.'],
 ['Quill','Quill clips a coupon from the sentence before answering.'],
 ['Bea','Bea counts the room in and waits for the downbeat.'],
 ['Min','Min writes the reply in the margin, exactly.']
]
function characterVoice(c:CourtCase):string{
 const name=c.accused+' '+c.filer
 return voiceCues.find(([needle])=>name.includes(needle))?.[1]??''
}
export function verdictReply(c:CourtCase,finding:Finding,order:OrderId,edition=0):string{
 if(order==='Gold'&&specialReplies[edition])return verdictReply(c,finding,order)+' '+specialReplies[edition]
 if(order==='Gold' && c.id==='A11'){
  return finding==='Guilty'?'Kit Lift “A sandwich costume? I demand the right to remain lightly toasted.”':finding==='Acquit'?'Nell Potts “The court is paying for the costume? Put pockets in the bread.”':'Nell Potts “I shall provide the bread. Kit can supply his own dignity.”'
 }
 if(order==='Gold')return c.reactions[finding]
 // This original performance was specifically written for Kit's telephone sentence.
 if(c.id==='A11'&&finding==='Guilty'&&order==='Hold')return c.reactions.Guilty
 const speaker=finding==='Acquit'?c.accused:responsible(c,finding)
 const callback=extremeCallback(c.id,order)
 const voice=characterVoice(c)
 return speaker+' '+responses[order][finding]+(voice?' '+voice:'')+(callback?' '+callback:'')
}
export function reactionRecording(c:CourtCase,finding:Finding,order:OrderId,edition=0):string|undefined{
 return verdictReply(c,finding,order,edition)===c.reactions[finding]?c.id+'_reaction'+finding:undefined
}
