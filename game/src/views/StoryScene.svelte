<script lang="ts">
 import {scenes} from '../content/story'
 import type {Civic} from '../domain/civic'
 import ExhibitArt from './ExhibitArt.svelte'
 import EvidenceMap from './EvidenceMap.svelte'
 import {tick} from 'svelte'
 import {speakLine,speakText,stopVoice} from '../platform/score'
 let {id,ondone,civic,skipAll=false}:{id:string;ondone:()=>void;civic?:Civic;skipAll?:boolean}=$props()
 let auditLines=$state<typeof import('../domain/sequel').auditScenes>()
 let auditLoading=$state(false)
 let auditError=$state(false)
 async function loadAuditLines(){
  if(auditLines||auditLoading)return
  auditLoading=true;auditError=false
  try{auditLines=(await import('../domain/sequel')).auditScenes}
  catch{auditError=true}
  finally{auditLoading=false}
 }
 $effect(()=>{if(civic&&!auditLines&&!auditLoading&&!auditError)void loadAuditLines()})
 let index=$state(0)
 let focus=$state<HTMLElement>()
 let lines=$derived(civic?(auditLines?.(id,civic)??[]):scenes[id]??[])
 $effect(()=>{if(skipAll)ondone()})
 $effect(()=>{if(lines[index]){if(civic)speakText(lines[index].speaker+': '+lines[index].line);else speakLine(id+'_scene'+index,lines[index].line)}return stopVoice})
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
{:else if civic}
 <div role="status"><p>{auditError?'The public record could not open.':'Loading the public record…'}</p><button class="quiet" onclick={()=>{index=Number.MAX_SAFE_INTEGER;ondone()}}>Skip scene</button>{#if auditError}<button class="quiet" onclick={loadAuditLines}>Try again</button>{/if}</div>
{/if}
<style>
 .audit-art{width:90px;height:76px}
 .scene{width:100%;padding:20px 0}.beat{font:italic 17px/1.5 Georgia;color:#705479;margin:20px 0}.primary{margin-right:12px}
</style>
