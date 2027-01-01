<script lang="ts">
 import {inspectionChoices} from '../domain/inspection'
 import type {CourtCase} from '../domain/content'
 import {pranks} from '../domain/content'
 import {speakLine} from '../platform/score'
 import {playSound} from '../platform/audio'
 let {courtCase,inspected=false,oninspect}:{courtCase:CourtCase;inspected?:boolean;oninspect:()=>void}=$props()
 let catalogue=$state<typeof import('../content/week').week>()
 let loading=$state(false)
 let loadError=$state(false)
 async function loadCatalogue(){
  if(catalogue||loading)return
  loading=true;loadError=false
  try{catalogue=(await import('../content/week')).week}
  catch{loadError=true}
  finally{loading=false}
 }
 let chosen=$state('')
 let choices=$derived(catalogue?inspectionChoices(courtCase,catalogue):[])
 $effect(()=>{courtCase.id;chosen=''})
 function choose(id:string){
  chosen=id
  playSound(id===courtCase.id?'stamp':'paper')
  if(id===courtCase.id){oninspect();speakLine('hint'+pranks.indexOf(courtCase.bestPrank),`Min's hint: try ${courtCase.bestPrank}.`)}
 }
</script>
<details class="challenge" ontoggle={event=>{if(event.currentTarget.open&&!catalogue)void loadCatalogue()}}>
 <summary>Match the evidence note {#if inspected}<span>Matched</span>{/if}</summary>
 {#if inspected}
  <p role="status">Min’s note: Try <b>{courtCase.bestPrank}</b> when you question the witness.</p>
   <button class="replay" onclick={()=>speakLine('hint'+pranks.indexOf(courtCase.bestPrank),`Min's hint: try ${courtCase.bestPrank}.`)}>Hear the hint ↻</button>
 {:else}
  <p>One note belongs to this exhibit. Compare it with the filed evidence. Turn the exhibit over for a closer look.</p>
  {#if loading}<p role="status">Opening the evidence register…</p>
  {:else if loadError}<button class="replay" onclick={loadCatalogue}>Retry evidence register ↻</button>
  {:else}<div class="notes">
   {#each choices as choice,i}
    <button aria-pressed={chosen===choice.id} onclick={()=>choose(choice.id)}><b>Note {i+1}</b><span>{choice.note}</span></button>
   {/each}
  </div>{/if}
  {#if chosen}<p role="status">That note does not match this exhibit. Compare the details and try again.</p>{/if}
 {/if}
</details>
<style>
 .challenge{margin-top:14px;border:2px solid #b89872;border-radius:8px;background:#f7e9ce;padding:8px 12px}
 summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:10px;font-weight:800}
 summary span{font-size:12px;color:#456a49}
 p{font:16px/1.4 Georgia;margin:8px 0}
 .notes{display:grid;gap:8px}
 button{display:flex;gap:10px;align-items:baseline;text-align:left;background:#fffaf0;border:2px solid #b89872;border-radius:6px;padding:10px;min-height:44px}
 button[aria-pressed=true]{border-color:#a4312c;background:#f5d8c6}
 .replay{background:transparent;border:0;text-decoration:underline;font-weight:700;min-height:44px}
 button b{white-space:nowrap;font-size:13px}button span{font:15px/1.4 Georgia}
</style>
