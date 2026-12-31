import {createServer} from 'vite'
import {writeFile} from 'node:fs/promises'

// Run the same rules used by the browser, without rendering or modifying saves.
const server=await createServer({server:{middlewareMode:true},appType:'custom'})
try {
 const load=path=>server.ssrLoadModule('/src/domain/'+path+'.ts')
 const [{newCampaign,advance},{newRecord,stamp},{newHearing},{preview},{orders,findings,pranks},{newLawBook,enact,eligible},{resolvePetition},{startCivic,decideCivic},{alternateHearing},{week}]=await Promise.all([
  load('campaign'),load('record'),load('hearing'),load('verdict'),load('content'),load('laws'),load('consequences'),load('civic'),load('alternate'),server.ssrLoadModule('/src/content/week.ts')
 ])
 const policies=['novice','lenient','evidence','troll','varied','random','points']
 const samples=Number(process.env.SAMPLES??40)
 if(!Number.isInteger(samples)||samples<1||samples>500)throw new Error('SAMPLES must be 1–500')
 function simulate(policy,seed){
  let rng=seed>>>0
  const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296}
  const pick=a=>a[Math.floor(rand()*a.length)]
  let campaign=newCampaign(1,{},seed),record=newRecord(),book=newLawBook()
  const result={points:0,riots:0,orders:new Set(),cases:0,heat:[],weeks:[]}
  for(let run=0;run<2;run++){
   const used=new Set()
   if(run){
    const civic=startCivic(record,2,'tear')
    campaign=newCampaign(2,campaign.seen,campaign.seed)
    record={...newRecord(),civic};book=newLawBook()
   }
   for(;;){
    if(campaign.slot===0){
     record=resolvePetition(record,campaign.day,policy==='lenient'?'relief':policy==='troll'?'enforce':rand()<.5?'relief':'enforce')
     if(record.civic)record=decideCivic(record,campaign.day,policy==='lenient'?'fund':policy==='troll'?'levy':'defer')
    }
    const id=policy==='random'?pick(campaign.offers):campaign.offers[0]
    const c=week.find(x=>x.id===id)
    const skilled=['lenient','evidence','points','varied'].includes(policy)
    const prank=policy==='novice'?'Skip':rand()<(skilled?.85:.4)?'Hit':rand()<.5?'Miss':'Skip'
    const cross=skilled&&rand()<.75
    const format=!!alternateHearing(id)&&skilled&&rand()<.7
    const invoke=eligible(book,campaign.day,id)!==undefined&&policy!=='lenient'&&rand()<.8
    let finding='Guilty',order='Gold'
    if(policy==='novice'||policy==='lenient'){finding=pick(['Acquit','Guilty']);order=policy==='lenient'&&['Warning','Repair'].includes(c.fit)?c.fit:pick(['Warning','Repair'])}
    if(policy==='evidence'){order=c.fit;finding='Guilty'}
    if(policy==='troll'){finding='Blame';order='Gold'}
    if(policy==='random'){finding=pick(findings);order=pick(orders).id}
    if(policy==='varied'){finding=pick(findings);const unused=orders.filter(o=>!used.has(o.id));order=pick(unused.length?unused:orders).id}
    if(policy==='points'){
     const options=[]
     for(const f of findings)for(const o of orders){
      const p=preview(record.score,c,f,o.id,prank,invoke,undefined,cross,format)
      // A player who notices the cost of a riot values a safe ruling slightly.
      options.push({f,o:o.id,value:p.gain-(p.riot?35:0)-Math.max(0,p.heat-85)*.3})
     }
     options.sort((a,b)=>b.value-a.value)
     finding=options[0].f;order=options[0].o
    }
    const hearing={...newHearing(c),phase:'verdict',prank,cross,format}
    const receiptId=[campaign.run,campaign.day,campaign.slot].join('/')
    record=stamp(record,receiptId,c,finding,order,hearing,invoke)
    const receipt=record.receipts.at(-1)
    if(receipt.riot){result.riots++;record={...record,score:{...record.score,heat:25}}}
    used.add(receipt.orderId);result.orders.add(receipt.orderId);result.cases++;result.heat.push(receipt.heat)
    if(invoke)book={...book,invoked:true}
    if(campaign.slot===2&&campaign.day<7)book=enact(book,campaign.day,rand()<.5?0:1)
    const next=advance(campaign,id)
    if(!next){result.points+=record.score.tp;result.weeks.push(record.score.tp);break}
    campaign=next
   }
  }
  return {...result,orders:result.orders.size,heat:result.heat.reduce((a,b)=>a+b,0)/result.heat.length}
 }
 const rows=policies.map(policy=>{
  const runs=Array.from({length:samples},(_,i)=>simulate(policy,37+i*7919))
  const mean=key=>Math.round(runs.reduce((n,r)=>n+r[key],0)/samples*10)/10
  const sorted=runs.map(r=>r.points).sort((a,b)=>a-b)
  return {policy,samples,points:mean('points'),p10:sorted[Math.floor((samples-1)*.1)],p90:sorted[Math.floor((samples-1)*.9)],riots:mean('riots'),distinctOrders:mean('orders'),meanHeat:mean('heat')}
 })
 const report={method:'Two simulated weeks per seed. Policies model choices, not human enjoyment. Civic outcomes use ending 2 with repeal for the second week.',rows}
 console.log(JSON.stringify(report,null,2))
 if(process.env.REPORT_PATH)await writeFile(process.env.REPORT_PATH,JSON.stringify(report,null,2)+'\n')
} finally {await server.close()}
