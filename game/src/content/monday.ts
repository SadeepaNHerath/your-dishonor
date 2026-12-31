import { validateCases } from '../domain/content'
export const monday = validateCases([
{
 id:'A11',title:'A sandwich with an alibi',filer:'Nell Potts',accused:'Kit Lift',charge:'Stealing a sandwich',
 claim:'I marked the thief with mustard.',
 defence:'A terrible time to ask for a show of hands.',
 exhibit:'At 12:07, Kit puts the sandwich back. One bite is missing. He stole it at 11:58. At 12:07 he was returning the bit he didn’t need.',
 exhibitAlt:'A clock on the security footage reads 12:07. Kit’s yellow hand sets down the bitten sandwich.',
 press:'Ask the sandwich. It saw both sides.',bestPrank:'Call an object',
 prankReplies:['We are now down two bites.','Contains wheat.','The sandwich opens. “I identify the gentleman by his bite.”'],
 fit:'Hold',gold:'Make Kit a sandwich witness.',prop:'sandwich',
 goldPreviews:{Guilty:'Kit must arrange his own sandwich costume.',Acquit:'The court must arrange Kit’s sandwich costume.',Blame:'Nell must arrange Kit’s sandwich costume.'},
 reactions:{Guilty:'“They’ve transferred me to bread,” says Kit.',Acquit:'“Lovely. Now he can deliver it,” says Nell.',Blame:'Nell hands Kit a toothpick flag marked EXHIBIT A.'}
},
{
 id:'B11',title:'The bisque knows my postcode',filer:'Mrs Pike',accused:'Deli Dave',charge:'Serving soup that is too loud',
 claim:'The bisque knows my postcode.',
 defence:'You ticked personalised seasoning.',
 exhibit:'A tiny speaker in the spoon plays a hot insurance deal in your area. A receipt is stuck beneath the bowl.',
 exhibitAlt:'The spoon has a speaker grille. The receipt’s small print continues underneath the soup bowl.',
 press:'It’s on the underside of the receipt.',bestPrank:'Fine print',
 prankReplies:['The broth says “Skip ad in five.”','By stirring you agree to occasional phone calls from the sea.','The spoon declines to comment.'],
 fit:'Gold',gold:'Give the soup subtitles.',prop:'soup',
 goldPreviews:{Guilty:'Dave must pay a letterer to subtitle the soup.',Acquit:'The court must pay a letterer to subtitle the soup.',Blame:'Mrs Pike must pay a letterer to subtitle the soup.'},
 reactions:{Guilty:'A crouton asks to be excused.',Acquit:'The soup whispers “Before you go…”',Blame:'The soup bubbles. Its caption reads [unskippable parsley].'}
},
{
 id:'C1',title:'Show me noon',filer:'The city',accused:'Lunch Bell',charge:'Failure to ring at noon',
 claim:'It didn’t ring at noon.',
 defence:'Show me noon.',
 exhibit:'Receipt 01 falls from the clapper. ONE HOUR, COLLECTED. On the back, a ferry photo shows Kit returning a sandwich at 12:07.',
 exhibitAlt:'A numbered receipt and a timestamped photograph slide out of a brass bell.',
 press:'Can we reproduce the fault?',bestPrank:'Demonstrate',
 prankReplies:['Bea swings the clapper. A second receipt falls out. HANDLING FEE.','Polish weekly.','Min says “It’s already here.”'],
 fit:'Gold',gold:'Make the bell ring whenever a public official eats.',prop:'bell',
 goldPreviews:{Guilty:'Lunch Bell must ring whenever an official eats.',Acquit:'The court must arrange for the bell to ring whenever an official eats.',Blame:'The city must arrange for the bell to ring whenever an official eats.'},
 reactions:{Guilty:'The bell rings. Everyone turns to Quill, chewing in the back row.',Acquit:'Min circles the receipt. “An hour went somewhere.”',Blame:'The city asks whether chewing gum counts. The bell rings twice.'},
 clue:'Someone collected noon. Receipt 01 links the missing hour to a ferry photograph taken at 12:07.'
}])
