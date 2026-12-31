<script lang="ts">
 import type {CourtCase} from '../domain/content'
 import {testimony} from '../domain/cross'
 let {courtCase,solved=false,onsolve}:{courtCase:CourtCase;solved?:boolean;onsolve:()=>void}=$props()
 let catalogue=$state<typeof import('../content/week').week>()
 let loading=$state(false)
 let loadError=$state(false)
 let wrong=$state(false)
 let choices=$derived(catalogue?testimony(courtCase,catalogue):[])
 async function loadCatalogue(){
  if(catalogue||loading)return
  loading=true;loadError=false
  try{catalogue=(await import('../content/week')).week}
  catch{loadError=true}
  finally{loading=false}
 }
 $effect(()=>{courtCase.id;wrong=false})
 function choose(id:string){
  if(id===courtCase.id){wrong=false;onsolve()}
  else wrong=true
 }
</script>
<details class="cross" ontoggle={event=>{if(event.currentTarget.open&&!solved&&!catalogue)void loadCatalogue()}}>
 <summary>Cross examine the exhibit {solved?'· Resolved':''}</summary>
  <p><b>Exhibit under oath</b> · {courtCase.exhibitAlt}</p>
 {#if solved}
  <p role="status">Contradiction resolved. The record supports your chosen account. +10 trolling points at sentencing.</p>
 {:else if loading}
  <p role="status">Opening the evidence register…</p>
 {:else if loadError}
  <p role="status">The evidence register could not be opened.</p><button onclick={loadCatalogue}>Try again</button>
 {:else}
  <p>Min mixed three evidence slips from the docket. Which one belongs with this exhibit?</p>
  {#each choices as statement,i}
   <button class="statement" onclick={()=>choose(statement.id)}><span>Evidence slip {String.fromCharCode(65+i)}</span>{statement.note.replace(/^The evidence file reads:\s*/i,'')}</button>
  {/each}
  {#if wrong}<p role="status">That slip belongs with a different exhibit. Min’s file shuffle continues; try another.</p>{/if}
 {/if}
</details>
<style>
 .cross{background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;padding:12px;margin:14px 0}
 summary{cursor:pointer;min-height:44px;font-weight:800}p{font:16px/1.4 Georgia}
 button.statement{display:block;width:100%;text-align:left;background:#fffaf0;border:2px solid #7967aa;border-radius:6px;padding:12px;margin:8px 0;min-height:64px;font:16px/1.4 Georgia}button span{display:block;font:800 11px/1.2 system-ui;color:#705479;letter-spacing:.08em;text-transform:uppercase;margin-bottom:5px}
</style>
