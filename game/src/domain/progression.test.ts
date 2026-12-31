import {test,expect} from 'vitest'
import {emptyArchive,fileEnding} from './endings'
import {equip,equipped,fileSecret,rank,achievements} from './progression'
test('rewards unlock through play and persist across weeks',()=>{
 const empty=emptyArchive()
 expect(equip(empty,'royal')).toBe(empty)
 expect(fileSecret(empty,'appoint')).toBe(empty)
 const seen=Object.fromEntries(Array.from({length:6},(_,i)=>['A'+i,1]))
 const filed=fileEnding(empty,0,seen,1000,1)
 expect(rank(filed)).toBe('Certified Menace')
 const decorated=equip(filed,'royal')
 expect(equipped(decorated)).toBe('royal')
 const secret=fileSecret(decorated,'appoint')
 expect(fileSecret(secret,'fine')).toBe(secret)
 const next=fileEnding(secret,1,seen,200,0)
 expect(next).toMatchObject({equipped:'royal',secret:'appoint'})
 expect(achievements.filter(a=>a.earned(next)).length).toBe(4)
})
