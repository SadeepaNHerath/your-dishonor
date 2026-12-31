<script lang="ts">
 import {appeal} from '../domain/appeals'
 import {findings,orders,type Finding,type OrderId} from '../domain/content'
 import type {CourtRecord} from '../domain/record'
 import {week} from '../content/week'
 let {record}:{record:CourtRecord}=$props()
 let index=$state(0)
 let finding=$state<Finding>('Guilty')
 let order=$state<OrderId>('Gold')
 let original=$derived(record.receipts[index])
 let courtCase=$derived(week.find(c=>c.id===original?.caseId))
 let alternate=$derived(courtCase?appeal(record,index,courtCase,finding,order):undefined)
</script>
<details class="appeals">
 <summary>Appeals desk · Try a what-if verdict</summary>
 <p>Simulate an alternative using the original hearing conditions. Your filed week stays unchanged.</p>
 <label>Filed hearing <select bind:value={index} onchange={()=>{if(original){finding=original.finding;order=original.orderId}}}>
  {#each record.receipts as r,i}<option value={i}>{i+1} · {week.find(c=>c.id===r.caseId)?.title??r.caseId}</option>{/each}
 </select></label>
 <label>Finding <select bind:value={finding}>{#each findings as f}<option value={f}>{f}</option>{/each}</select></label>
 <label>Order <select bind:value={order}>{#each orders as o}<option value={o.id}>{o.name}</option>{/each}</select></label>
 {#if original && alternate}
  <div class="comparison" aria-live="polite">
   <p><b>Filed</b> · {original.gain} TP · Heat {original.heat}</p>
   <p><b>What if</b> · {alternate.gain} TP · Heat {alternate.heat}{alternate.riot?' · Riot':''}</p>
   <p>{alternate.instruction}</p>
  </div>
 {:else}<p>This older record does not include the prank result needed for simulation.</p>{/if}
</details>
<style>
 .appeals{background:#e5dcf4;border:2px solid #7967aa;padding:12px 16px;margin:18px 0;width:100%}
 summary{min-height:44px;cursor:pointer;font-weight:800}.appeals label{display:grid;gap:5px;margin:10px 0;font-weight:700}
 select{font:inherit;color:inherit;background:#fffaf0;border:2px solid #514362;border-radius:5px;padding:8px;min-height:44px;width:100%}
 .comparison{border-top:2px dashed #7967aa;padding-top:8px}
</style>
