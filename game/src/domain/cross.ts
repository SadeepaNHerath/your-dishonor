import {inspectionChoices} from './inspection'
import type {CourtCase} from './content'
export function testimony(c:CourtCase,catalogue:readonly CourtCase[]){
 return inspectionChoices(c,catalogue)
}
