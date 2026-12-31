<script lang="ts">
 import EvidenceObject from './EvidenceObject.svelte'
 import {evidenceObject} from '../domain/evidence-art'
 let {prop='sandwich',caseId}:{prop?:'sandwich'|'soup'|'bell'|'person';caseId?:string}=$props()
 let object=$derived(evidenceObject(caseId))
</script>
{#if object && !['sandwich','soup'].includes(object.key)}
 <EvidenceObject object={object.key} label={object.name}/>
{:else}
<svg viewBox="0 0 100 85" role="img" aria-label={prop==='person'?'A sealed evidence file':prop+' exhibit'}>
 <g stroke="#29203e" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  {#if prop==='sandwich'}
   <path d="M8 60 48 20 92 55 48 76Z" fill="#c57b43"/>
   <path d="m9 53 39-35 44 33-44 20Z" fill="#e6aa56"/>
   <path d="m12 48 34-30 44 28-12 9-10-3-11 9-12-5-14 6Z" fill="#72a45d"/>
   <path d="m10 43 37-32 43 31-43 19Z" fill="#f5d17f"/>
   <path d="m30 37 4 1m15-14 4 2m11 13 4 2" stroke="#ad7546"/>
  {:else if prop==='soup'}
   <path d="M13 37q3 37 37 38 34-1 38-38Z" fill="#8ea8b5"/>
   <ellipse cx="50" cy="37" rx="37" ry="12" fill="#e7a24b"/>
   <path d="M30 37q15-10 28 1t16-2" fill="none" stroke="#a85b38"/>
   <path d="M34 18q-8-7 0-14m18 14q-8-7 0-14" fill="none" stroke="#986d61"/>
  {:else if prop==='bell'}
   <path d="M17 64h66l-6 11H23Z" fill="#b77c4a"/>
   <path d="M23 59q8-8 9-24 2-19 18-20 17 1 19 20 1 16 9 24Z" fill="#e6b74f"/>
   <circle cx="50" cy="12" r="5" fill="#edc65b"/><path d="M38 36q2-12 10-14" fill="none" stroke="#fff1a8"/>
  {:else}
   <path d="M16 14h58l12 12v47H16Z" fill="#ead3a0"/>
   <path d="M74 14v13h12M26 34h37m-37 9h44m-44 9h29" fill="none"/>
   <path d="m58 62 9-10 11 9-8 10Z" fill="#bd6859"/>
  {/if}
 </g>
</svg>
{/if}
<style>svg{width:100%;height:100%;display:block}</style>
