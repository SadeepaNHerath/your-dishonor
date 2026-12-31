<script lang="ts">
 import {returningRequest} from '../domain/returns'
 import type {CourtRecord} from '../domain/record'
 let {record,day}:{record:CourtRecord;day:number}=$props()
 let request=$derived(returningRequest(record,day))
 let answer=$state<'file'|'clerk'|undefined>()
 $effect(()=>{day;answer=undefined})
</script>
{#if request}
 <aside class="return">
  <p class="case-number">Returning witness · Request from yesterday</p>
  <b>{request.name}</b><p class="quote">“{request.line}”</p>
  {#if answer}
   <p role="status">{answer==='file'?'Min files it under EXCELLENT QUESTION.':'Min takes the form. “I shall add it to the other form.”'}</p>
  {:else}
   <button onclick={()=>answer='file'}>File request</button>
   <button onclick={()=>answer='clerk'}>Ask the clerk</button>
  {/if}
 </aside>
{/if}
<style>
 .return{background:#e7dafa;border:2px solid #7967aa;border-radius:8px;padding:12px 16px;margin:12px 0;width:100%}
 .quote{font:italic 17px/1.4 Georgia;margin:6px 0}
 button{background:#fff4d5;border:2px solid #29203e;border-radius:5px;padding:8px 12px;min-height:44px;font-weight:700;margin-right:6px}
</style>
