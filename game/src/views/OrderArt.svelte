<script lang="ts">
 import type {OrderId} from '../domain/content'
 let {order}:{order:OrderId}=$props()
</script>
<svg viewBox="0 0 100 85" role="img" aria-label={order+' order stage prop'}>
 <g stroke="#29203e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
  {#if order==='Warning'}
   <path d="M24 77V8h53v69Z" fill="#ba805d"/><path d="M31 76V15l36 9v50Z" fill="#f3c66b"/>
   <circle cx="60" cy="46" r="3" fill="#9d6652"/><path d="m9 35 8 4m-9 8 9 1" fill="none"/>
  {:else if order==='Repair'}
   <path d="m21 68 38-38 11 11-38 37Z" fill="#86a6b0"/><path d="M57 34q-9-18 12-27l-2 16 10 8 15-5q-5 19-25 18Z" fill="#b7c6ca"/>
  {:else if order==='Gold'}
   <path d="M20 14h57v56H20Z" fill="#f2ca6b"/><path d="M29 27h39m-39 9h31m-31 9h24" fill="none"/>
   <path d="m55 64 10-14 15 4 5 15-14 11Z" fill="#c48342"/><path d="m65 62 7 8 8-10" fill="none"/>
  {:else if order==='Apologies'}
   <path d="M16 17h52v50H16Z" fill="#e5a875"/><path d="M26 9h37v18H26Z" fill="#fff4d7"/>
   <path d="M26 45h37v27l17 6H42L26 68Z" fill="#fff4d7"/><path d="m36 53 18 3m-18 5 20 4" fill="none"/>
  {:else if order==='Jury'}
   <path d="M14 61q36-14 72 0l-6 12q-30 10-60 0Z" fill="#ece3d2"/>
   <path d="m25 58 5-32q20-14 40 0l5 32q-25 12-50 0Z" fill="#fff4d7"/>
   <path d="m36 42 3-20q11-7 22 0l3 20q-14 6-28 0Z" fill="#d8c4a9"/><path d="m44 21 2-11q5-4 11 0l2 11" fill="#fff4d7"/>
  {:else if order==='Hold'}
   <path d="M18 39q32-14 64 0l6 25q-38 19-76 0Z" fill="#b589a6"/>
   <path d="M12 30q38-26 76 0l-5 14-19-2-3-12q-11-3-22 0l-3 12-19 2Z" fill="#e5ad64"/>
   <circle cx="50" cy="53" r="10" fill="#fff4d7"/><path d="m46 48 8 5-8 5" fill="none"/>
  {:else if order==='Monday'}
   <path d="M19 17h62v56H19Z" fill="#fff4d7"/><path d="M19 17h62v17H19Z" fill="#b96f67"/>
   <path d="M32 11v13m36-13v13" fill="none"/><text x="50" y="59" text-anchor="middle" font-size="17" font-weight="bold" fill="#29203e" stroke="none">MON</text>
  {:else if order==='Moon'}
   <path d="M61 9a31 31 0 1 0 24 49A29 29 0 0 1 61 9Z" fill="#f3ce70"/>
   <path d="m65 54 5 5 6-10m-1-32 2 5 6 1-5 4 1 6-5-4-5 4 1-6-5-4 7-1Z" fill="#f3ce70"/>
  {:else if order==='Mayor'}
   <path d="m24 12 51 58-13 9L12 20Z" fill="#876da3"/><path d="m65 58 17-8 5 21-17 8Z" fill="#e8b55b"/>
   <path d="m64 60 10 9-5 9-12-10Z" fill="#f2cf77"/>
  {:else}
   <path d="M12 14h76v46H55L39 75V60H12Z" fill="#e0c5df"/>
   <text x="50" y="48" text-anchor="middle" font-size="34" font-weight="bold" fill="#29203e" stroke="none">E</text>
   <path d="m20 70 14 6m35-4 12-5" fill="none"/>
  {/if}
 </g>
</svg>
<style>svg{display:block;width:100%;height:100%}</style>
