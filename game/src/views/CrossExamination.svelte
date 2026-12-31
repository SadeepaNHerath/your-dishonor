<script lang="ts">
 import type {CourtCase} from '../domain/content'
 import {testimony} from '../domain/cross'
 let {courtCase,solved=false,onsolve}:{courtCase:CourtCase;solved?:boolean;onsolve:()=>void}=$props()
 let wrong=$state(false)
 $effect(()=>{courtCase.id;wrong=false})
 function choose(id:string){
  if(id==='record'){wrong=false;onsolve()}
  else wrong=true
 }
</script>
<details class="cross">
 <summary>Cross examine the exhibit {solved?'· Resolved':''}</summary>
 <p><b>Exhibit under oath</b> · {courtCase.exhibitAlt}</p>
 {#if solved}
  <p role="status">Contradiction resolved. The record supports your chosen account. +10 trolling points at sentencing.</p>
 {:else}
  <p>Which statement agrees with the exhibit record?</p>
  {#each testimony(courtCase) as statement}
   <button onclick={()=>choose(statement.id)}>{statement.text}</button>
  {/each}
  {#if wrong}<p role="status">That account contradicts the exhibit. Check the recorded detail again.</p>{/if}
 {/if}
</details>
<style>
 .cross{background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;padding:12px;margin:14px 0}
 summary{cursor:pointer;min-height:44px;font-weight:800}p{font:16px/1.4 Georgia}
 button{display:block;width:100%;text-align:left;background:#fffaf0;border:2px solid #7967aa;border-radius:6px;padding:12px;margin:8px 0;min-height:44px;font:16px/1.4 Georgia}
</style>
