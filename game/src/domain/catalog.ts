import type {OrderId} from './content'
export const editions:Record<OrderId,readonly string[]>={
 Warning:['Warning bell','Written warning','Ominous postcard','Warning in mime','Warning from tomorrow'],
 Repair:['Make it right','Repair the town clock','Mend every umbrella','Uncrumple the council minutes','Restore the mayor’s eyebrows'],
 Gold:['Special order','Sandwich witness','Soup subtitles','Public bell duty','Ceremonial receipt keeper'],
 Apologies:['One million apologies','Apologise to every pigeon','Apologise in alphabet order','Print a sorry newspaper','Apologise to the printer'],
 Jury:['Forty years of jury duty','Jury duty for lost socks','Judge the town puddles','Serve on the sandwich jury','Jury duty for the moon'],
 Hold:['999 years on hold','Hold for the sandwich desk','Wait for the callback bell','Hold for a human supervisor','Listen to the entire menu'],
 Monday:['Banish to next Monday','Return to last Tuesday','Spend a week in Sunday','Report to the leap day','Wait in the lunch hour'],
 Moon:['Fine one moon','Pay in tiny moons','Deposit a lunar cheese','Fine of twelve tides','Pay one solar sandwich'],
 Mayor:['Mayor of the problem','Mayor of the complaints desk','Mayor of lost umbrellas','Deputy mayor of lunch','Acting mayor of the queue'],
 Vowel:['Outlaw a favourite vowel','Suspend the letter E','Speak without the letter A','Return a borrowed O','Put the alphabet on probation']
}
export function editionName(order:OrderId,index=0){return editions[order][index]??editions[order][0]}
