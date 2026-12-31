import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {keys,score,start} from './scoring.mjs'
process.chdir(fileURLToPath(new URL('../../',import.meta.url)))
export const read = name=>fs.readFileSync(name,'utf8')
const rows = s=>s.split('\n').map(l=>l.split(' | ').map(cell=>cell.trim()))
export const cards=rows(read('plan/02-docket.md')).filter(r=>/^(?:[AB]\d\d|C\d)$/.test(r[0]))
  .map(([id,title,proof,gold,fit])=>({id,title,proof:proof.replaceAll('**',''),gold,fit}))
export const orders=rows(read('plan/03-play.md')).filter(r=>r.length===4&&/^\d+$/.test(r[1]))
 .map(([name,tp,heat,gag],i)=>({key:keys[i],name,tp:+tp,heat:Number(heat.replace('−','-')),gag}))
assert.equal(orders.length,10)
assert.equal(cards.length,63)
const order=k=>orders.find(o=>o.key===k)
const card=id=>cards.find(c=>c.id===id)
for (let d=1;d<=7;d++) for(const slot of ['A','B','C']) {
  for(let n=1;n<=(slot==='C'?1:4);n++) {
    const c=card(slot+d+(slot==='C'?'':n))
    assert(c && c.title && c.proof && c.gold && order(c.fit))
  }
}
const monday=(s,id,k,f='Guilty')=>score(s,card(id),order(k),f,'Hit')
const first=monday(start(),'A11','Hold')
const second=monday(first,'B11','Gold','Blame')
const last=monday(second,'C1','Gold')
const riot=monday(second,'C1','Hold')
assert.deepEqual([first.tp,second.tp,last.tp,last.heat,riot.tp,riot.stamped,riot.heat],[115,215,380,80,345,100,25])
assert.equal(monday(first,'B11','Hold').terms.order,0)
assert.equal(monday(riot,'A21','Hold').terms.order,0)
assert.equal(monday(monday(riot,'A21','Gold'),'B21','Hold').terms.order,30)
const week=cards.filter(c=>c.id.startsWith('C')||c.id.endsWith('1'))
assert.equal(week.length,21)
for (const [name,pick] of Object.entries({
  alternate:(_,i)=>i%2?'Moon':'Hold', gold:()=> 'Gold', suggested:c=>c.fit,
  varied:(c,i,s)=>c.fit!=='Gold' && (s.last===c.fit || (s.counts[c.fit]||0)>=2) ? 'Gold':c.fit
})) {
 const end=week.reduce((s,c,i)=>score(s,c,order(pick(c,i,s)),'Guilty','Hit',true),start())
 console.log(name, end.tp, end.riots)
}
