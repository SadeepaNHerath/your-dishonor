<script lang="ts">
 import type {CourtRecord} from '../domain/record'
 import {reviewDocket,reviewSentence,type ReviewChoice} from '../domain/reviews'
 let {record=$bindable()}:{record:CourtRecord}=$props()
 let docket=$derived(reviewDocket(record))
 let wrong=$state<string|undefined>()
 function decide(id:string,choice:ReviewChoice){
  const next=reviewSentence(record,id,choice)
  if(next===record)wrong=id
  else{record=next;wrong=undefined}
 }
</script>
<section class="reopened" aria-label="Reopened sentences">
 <h2>Citizen review desk</h2>
 <p>The repealed statute has reopened the sentences that invoked it. The panel must countersign each ruling.</p>
 {#if docket.length===0}<p>No sentences invoked the statute this week. The register is clear.</p>{/if}
 {#each docket as item}
  <article>
   <b>{item.instruction}</b><p>{item.reason}</p>
   {#if record.reviews?.some(r=>r.receiptId===item.id)}
    <p role="status">Countersigned · {item.required==='relief'?'Relief granted':'Original order upheld'}</p>
   {:else}
    <button onclick={()=>decide(item.id,'uphold')}>Uphold the order</button>
    <button onclick={()=>decide(item.id,'relief')}>Grant relief</button>
    {#if wrong===item.id}<p role="status">The panel declines. Read its terms and try again.</p>{/if}
   {/if}
  </article>
 {/each}
</section>
<style>
 .reopened{background:#e5dcf4;border:2px solid #7967aa;padding:18px;margin:18px 0}
 article{border-top:1px solid #7967aa;padding:12px 0}p{font:16px/1.4 Georgia}
 button{min-height:44px;border:2px solid #7967aa;background:#fffaf0;border-radius:6px;padding:8px 12px;margin:4px;font-weight:700}
</style>
