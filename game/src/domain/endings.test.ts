import {test,expect} from 'vitest'
import {endings,emptyArchive,fileEnding} from './endings'
test('all four endings are distinct and archive preserves best score',()=>{
 expect(new Set(endings.map(e=>e.shot)).size).toBe(4)
 const a=fileEnding(emptyArchive(),3,{A11:1},380,1)
 const b=fileEnding(a,0,{A11:2},200,0)
 expect(b).toEqual({seen:{A11:2},postcards:[3,0],best:380,weeks:2,riots:1})
})
