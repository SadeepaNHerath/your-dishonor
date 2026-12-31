<script lang="ts">
 import {civicAgenda,decideCivic,type CivicChoice} from '../domain/civic'
 import type {CourtRecord} from '../domain/record'
 let {record=$bindable(),day}:{record:CourtRecord;day:number}=$props()
 let agenda=$derived(civicAgenda(record.civic,day))
 function decide(choice:CivicChoice){record=decideCivic(record,day,choice)}
</script>
{#if agenda && record.civic}
 <aside class="council" aria-label="Civic council">
  <p class="case-number">Civic council · Last week’s settlement</p>
  <h2>{agenda.title}</h2>
  <p>{agenda.callback} {agenda.scene}</p>
  <p><b>Citizen panel</b> · {agenda.argument}</p>
  <p>Public fund · {record.civic.fund} tokens</p>
  {#if agenda.chosen}
   <p role="status">Filed · {agenda.chosen==='fund'?'Project funded':agenda.chosen==='levy'?'Levy approved':'Decision deferred'} · {agenda.result}</p>
  {:else}
   <div class="choices">
    <button disabled={record.civic.fund<agenda.cost} onclick={()=>decide('fund')}>{agenda.fund}<small>Spend {agenda.cost} tokens · Heat −10</small></button>
    <button disabled={record.civic.fund>=30} onclick={()=>decide('levy')}>{agenda.levy}<small>Raise {Math.min(2,30-record.civic.fund)} tokens · Heat +10</small></button>
    <button onclick={()=>decide('defer')}>Defer decision<small>Heat +5</small></button>
   </div>
  {/if}
 </aside>
{/if}
<style>
 .council{background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;padding:16px;margin:12px 0;width:100%}
 h2{margin:4px 0;font:700 24px Georgia}p{font:16px/1.4 Georgia;margin:8px 0}.case-number{font:700 12px Arial}
 .choices{display:flex;flex-wrap:wrap;gap:8px}button{min-height:44px;flex:1 1 150px;background:#fffaf0;border:2px solid #7967aa;border-radius:6px;padding:10px;font-weight:700}
 small{display:block;font-weight:400;margin-top:4px}button:disabled{opacity:.55;cursor:default}
</style>
