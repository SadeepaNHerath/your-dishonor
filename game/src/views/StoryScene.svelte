<script lang="ts">
 import {scenes} from '../content/story'
 import {auditScenes} from '../domain/sequel'
 import type {Civic} from '../domain/civic'
 import ExhibitArt from './ExhibitArt.svelte'
 import EvidenceMap from './EvidenceMap.svelte'
 import {tick} from 'svelte'
 import {speakLine,stopVoice} from '../platform/score'
 let {id,ondone,civic}:{id:string;ondone:()=>void;civic?:Civic}=$props()
 let index=$state(0)
 let focus=$state<HTMLElement>()
 let lines=$derived(civic?auditScenes(id,civic):scenes[id]??[])
 $effect(()=>{if(!civic)speakLine(id+'_scene'+index);return stopVoice})
 async function next(){index++;if(index===lines.length)ondone();await tick();focus?.focus()}
</script>
{#if index<lines.length}
 <div class="scene">
  <p class="case-number">Story hearing · {id}</p>
  <span class="speaker">{lines[index].speaker}</span>
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{lines[index].line}</h1>
  <p class="beat">{lines[index].beat}</p>
  {#if civic}<div class="audit-art"><ExhibitArt caseId={id} prop="person"/></div>{:else}<EvidenceMap {id}/>{/if}
  <button class="primary" onclick={next}>Continue scene <span>→</span></button>
  <button class="quiet" onclick={()=>{index=lines.length;ondone()}}>Skip scene</button>
 </div>
{/if}
<style>
 .audit-art{width:90px;height:76px}
 .scene{width:100%;padding:20px 0}.beat{font:italic 17px/1.5 Georgia;color:#705479;margin:20px 0}.primary{margin-right:12px}
</style>
