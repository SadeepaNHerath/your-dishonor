<script lang="ts">
 import {alternateHearing} from '../domain/alternate'
 let {caseId,solved=false,onsolve}:{caseId:string;solved?:boolean;onsolve:()=>void}=$props()
 let format=$derived(alternateHearing(caseId))
 let wrong=$state(false)
 $effect(()=>{caseId;wrong=false})
 function choose(i:number){if(i===format?.answer){wrong=false;onsolve()}else wrong=true}
</script>
{#if format}
 <details class="alternate">
  <summary>{format.kind} {solved?'· Resolved':'· Optional hearing'}</summary>
  <p>{format.intro}</p><p><b>New testimony</b> · {format.clue}</p>
  {#if solved}<p role="status">{format.result} · +15 trolling points</p>
  {:else}
   {#each format.choices as choice,i}<button onclick={()=>choose(i)}>{choice}</button>{/each}
   {#if wrong}<p role="status">The testimony points elsewhere. Read it again and retry.</p>{/if}
  {/if}
 </details>
{/if}
<style>
 .alternate{background:#f4e2bc;border:2px solid #a17b50;border-radius:8px;padding:12px;margin:14px 0}
 summary{cursor:pointer;min-height:44px;font-weight:800}p{font:16px/1.4 Georgia}
 button{display:block;width:100%;text-align:left;background:#fffaf0;border:2px solid #a17b50;border-radius:6px;padding:12px;margin:8px 0;min-height:44px;font:16px/1.4 Georgia}
</style>
