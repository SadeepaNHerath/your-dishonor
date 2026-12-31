<script lang="ts">
 import {returningRequest} from '../domain/returns'
 import {resolvePetition,consequenceText} from '../domain/consequences'
 import type {CourtRecord} from '../domain/record'
 let {record=$bindable(),day}:{record:CourtRecord;day:number}=$props()
 let request=$derived(returningRequest(record,day))
 let answer=$derived(record.petitions?.find(p=>p.day===day))
</script>
{#if request}
 <aside class="return">
  <p class="case-number">Returning witness · Request from yesterday</p>
  <b>{request.name}</b><p class="quote">“{request.line}”</p>
  {#if answer}
   <p role="status">{consequenceText(answer)}</p>
  {:else}
   <p>Your reply changes tomorrow’s town and becomes evidence in your trial.</p>
   <button onclick={()=>record=resolvePetition(record,day,'relief')}>Grant relief · Cool the gallery by 10</button>
   <button onclick={()=>record=resolvePetition(record,day,'enforce')}>Enforce the order · Raise heat by 10, up to 99</button>
  {/if}
 </aside>
{/if}
<style>
 .return{background:#e7dafa;border:2px solid #7967aa;border-radius:8px;padding:12px 16px;margin:12px 0;width:100%}
 .quote{font:italic 17px/1.4 Georgia;margin:6px 0}
 button{background:#fff4d5;border:2px solid #29203e;border-radius:5px;padding:8px 12px;min-height:44px;font-weight:700;margin-right:6px}
</style>
