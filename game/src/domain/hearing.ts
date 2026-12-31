import {pranks,type CourtCase} from './content'
export type Hearing = {caseId:string;phase:'claim'|'defence'|'exhibit'|'question'|'reply'|'verdict';pressed:boolean;cross?:boolean;format?:boolean;inspected?:boolean;prank:null|'Hit'|'Miss'|'Skip';reply:string}
export type HearingAction = {type:'next'}|{type:'press'}|{type:'cross'}|{type:'format'}|{type:'inspect'}|{type:'prank';index:number}|{type:'skip'}
export function newHearing(c:CourtCase):Hearing{return {caseId:c.id,phase:'claim',pressed:false,prank:null,reply:''}}
export function hear(s:Hearing,a:HearingAction,c:CourtCase):Hearing{
 if(s.caseId!==c.id)return s
 if(a.type==='format'&&(s.phase==='claim'||s.phase==='exhibit'))return {...s,format:true}
 if(a.type==='cross'&&(s.phase==='claim'||s.phase==='exhibit'))return {...s,cross:true}
 if(a.type==='inspect'&&(s.phase==='claim'||s.phase==='exhibit'))return {...s,inspected:true}
 if(a.type==='next'){
  const next={claim:'defence',defence:'exhibit',exhibit:'question',reply:'verdict'} as const
  if(s.phase in next)return {...s,phase:next[s.phase as keyof typeof next]}
 }
 if(s.phase!=='question')return s
 if(a.type==='press'&&!s.pressed)return {...s,pressed:true}
 if(a.type==='skip')return {...s,phase:'verdict',prank:'Skip'}
 if(a.type==='prank'&&Number.isInteger(a.index)&&a.index>=0&&a.index<3)
  return {...s,phase:'reply',prank:pranks[a.index]===c.bestPrank?'Hit':'Miss',reply:c.prankReplies[a.index]}
 return s
}
