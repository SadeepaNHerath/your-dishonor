<script lang="ts">
 import type {Sentence} from '../domain/sentence'
 let {costume}:{costume:Sentence['costume']}=$props()
</script>
<g class="sentence-costume" data-costume={costume} aria-hidden="true">
 {#if costume==='Chicken suit'}
  <path d="M68 195q-33 22-30 69 0 39 82 41 81-2 82-41 4-47-29-69l-21 17-32-11-31 11Z" fill="#fff4cc"/>
  <path class="wing left" d="M65 210q-50 10-49 53 18 6 30-8l-4 20q25-3 37-36" fill="#eadba7"/>
  <path class="wing right" d="M175 210q50 10 49 53-18 6-30-8l4 20q-25-3-37-36" fill="#eadba7"/>
  <path d="m92 250 9 8 9-8m15 18 9 8 9-8m-42 9 9 8 9-8" fill="none" stroke="#b79a65" stroke-width="3"/>
  <path d="m77 297-15 10h47l-9-10m44 0-9 10h47l-15-10" fill="#e9a33e"/>
 {:else if costume==='Traffic cone'}
  <path d="m99 190-55 106h152l-55-106-21 13Z" fill="#ed8a3d"/>
  <path d="m83 221-13 25h100l-13-25Zm-26 50-10 20h146l-10-20Z" fill="#fff4cc"/>
  <path d="M34 296h172v12H34Z" fill="#57415f"/>
  <path d="m120 216 11 14h-22Z" fill="#f5d264" stroke-width="3"/>
 {:else if costume==='Royal bathrobe'}
  <path d="M67 197q-19 9-22 43l-9 65h168l-9-65q-3-34-22-43l-53 22Z" fill="#895ca2"/>
  <path d="m81 187 39 32-17 36-34-51Zm78 0-39 32 17 36 34-51Z" fill="#fff4df"/>
  <path d="M49 255h141v15H49Z" fill="#e5bd58"/>
  <path d="m120 264-19 13 17 9 6-14 19 24 13-10-23-20" fill="#e5bd58"/>
  <path d="M58 275h28v19H58m68-19h28v19h-28" fill="none" stroke="#d4a9dd" stroke-width="3"/>
 {/if}
</g>
<style>
 .wing{transform-box:fill-box;transform-origin:top;animation:flap .7s ease-out both}
 .right{animation-delay:100ms}
 @keyframes flap{0%,100%{rotate:0deg}35%{rotate:14deg}65%{rotate:-8deg}}
 :global(.reduced) .wing{animation:none}
 @media(prefers-reduced-motion:reduce){.wing{animation:none}}
</style>
