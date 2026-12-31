import {nearbyNote} from './inspection'
import type {CourtCase} from './content'
export function testimony(c:CourtCase){
 const detail=c.exhibitAlt
 const statements=[
  {id:'record',text:detail},
  {id:'denial',text:nearbyNote(detail)??('The exhibit record contains no such detail: '+detail)}
 ]
 return [...c.id].reduce((n,ch)=>n+ch.charCodeAt(0),0)%2?statements.reverse():statements
}
