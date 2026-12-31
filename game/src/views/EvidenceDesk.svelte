<script lang="ts">
 import EvidenceChallenge from './EvidenceChallenge.svelte'
 import ExhibitArt from './ExhibitArt.svelte'
 import {playSound} from '../platform/audio'
 import type {CourtCase} from '../domain/content'
 let {courtCase,inspected=false,oninspect}:{courtCase:CourtCase;inspected?:boolean;oninspect:()=>void}=$props()
 let back=$state(false)
 $effect(()=>{courtCase.id;back=false})
 function turn(){back=!back;playSound('paper')}
</script>
<div class="exhibit-sheet">
 <span>Exhibit desk · {courtCase.id}</span>
 <div class="card">
  <div class="art"><ExhibitArt prop={courtCase.prop} caseId={courtCase.id}/></div>
  <div aria-live="polite">
   {#if back}<b>Notes on the back</b><p>{courtCase.exhibitAlt}</p>
   {:else}<b>Filed evidence</b><p>{courtCase.exhibit}</p>{/if}
  </div>
 </div>
 <button class="turn" onclick={turn}>{back?'Turn to the front':'Turn the exhibit over'} <span aria-hidden="true">↻</span></button>
 <EvidenceChallenge {courtCase} {inspected} {oninspect}/>
</div>
<style>
 .exhibit-sheet{background:#fffaf0;padding:20px;border:2px solid #d0b58b;margin-bottom:20px;box-shadow:4px 4px #d7c297}
 .exhibit-sheet>span{font-size:12px;color:#705479}
 .card{display:grid;grid-template-columns:minmax(65px,110px) 1fr;align-items:center;gap:18px;margin:14px 0}
 .art{background:#ead8b9;border:2px solid #b89872;border-radius:8px;aspect-ratio:1;display:grid;place-items:center;padding:10px;transform:rotate(-3deg)}
 p{font:18px/1.45 Georgia;margin:5px 0}
 .turn{min-height:44px;border:2px solid #7967aa;border-radius:8px;background:#e4dcfa;padding:8px 14px;font-weight:750}
 @media(max-width:420px){.card{grid-template-columns:1fr}.art{width:75px}}
</style>
