import type {Verdict} from './verdict'
export function shareText(v:Verdict,spoilers=false){
 return spoilers
  ? ['YOUR DISHONOR!',v.caseId+' · '+v.instruction,v.reply,v.gain+' trolling points'].join('\n')
  : ['YOUR DISHONOR!','I filed a ruling at Botherby Municipal Court.','+'+v.gain+' trolling points','The details are sealed.'].join('\n')
}
export function registerEntries(seen:Record<string,number>,cases:readonly {id:string;title:string}[]){
 return cases.map(c=>({id:c.id,title:(seen[c.id]??0)>0?c.title:undefined}))
}
