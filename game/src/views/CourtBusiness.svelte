<script lang="ts">
 import ExhibitArt from './ExhibitArt.svelte'
 import type {PropKind} from '../domain/business'
 let {prop,variant}:{prop:PropKind;variant:number}=$props()
</script>
<div class={['business',prop,'v'+variant]} aria-hidden="true">
 <div class="object">
  {#if prop==='sandwich' && variant===0}
   <svg viewBox="0 0 100 85" class="split" fill="none" stroke="#29203e" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M8 60 48 20 92 55 48 76Z" fill="#c57b43"/>
    <path d="m9 53 39-35 44 33-44 20Z" fill="#e6aa56"/>
    <path d="m12 48 34-30 44 28-12 9-10-3-11 9-12-5-14 6Z" fill="#72a45d"/>
    <g class="slice"><path d="m10 43 37-32 43 31-43 19Z" fill="#f5d17f"/>
     <path d="m30 37 4 1m15-14 4 2m11 13 4 2" stroke="#ad7546"/>
    </g>
   </svg>
  {:else}<ExhibitArt {prop}/>{/if}
 </div>
 <svg viewBox="0 0 110 90" class="marks" fill="none" stroke="#523b54" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
  {#if prop==='sandwich'}
   {#if variant===1}<path class="extra" d="M82 57q-5-8 2-12t12 6q2 8-7 10t-7-4Z" fill="#83ad60"/>{/if}
   <path d="m7 38 9-5m-9 15 8-3m64-27 8-7"/>
  {:else if prop==='soup'}
   {#if variant===1}<path class="extra" d="M86 23q12 12 3 15t-3-15Z" fill="#e7a24b"/>{/if}
   <path d="M18 17q-8-7 0-14m60 12q-8-7 0-14"/>
  {:else if prop==='bell'}
   <path d="M12 27q-9 12 0 25m-7-31q-12 17 0 37m89-32q10 12 0 25m7-32q13 20 0 40"/>
  {:else}
   <path class="extra" d="m70 16 19-7 13 19-22 9Z" fill="#f8e6ba"/><path d="m84 19 9-3m-6 8 9-3"/>
   <path d="m8 28 10-7m-9 18 8-4"/>
  {/if}
 </svg>
</div>
<style>
 .business{position:absolute;left:66%;bottom:135px;width:clamp(70px,13%,120px);aspect-ratio:110/90;z-index:5;pointer-events:none}
 .object,.marks{position:absolute;inset:0;width:100%;height:100%}
 .object{transform-origin:50% 75%;animation:slide .65s ease-in-out both}
 .v1 .object{animation-name:rock}.v2 .object{animation-name:flip}
 .sandwich.v0 .object{animation:none}
 .split{width:100%;height:100%;overflow:visible}
 .slice{transform-origin:48px 40px;animation:slice .65s ease-in-out both}
 .sandwich.v2 .object{animation-name:turn}
 .soup.v0 .object,.person.v0 .object{animation-name:lift}
 .bell .object{animation-name:rock}.bell.v2 .object{animation-name:flip}
 .marks{animation:marks .65s ease both;opacity:0}
 .extra{transform-origin:center;animation:extra .65s ease both}
 @keyframes slice{0%,100%{transform:none}40%{transform:translate(13px,-7px) rotate(14deg)}70%{transform:translate(8px,-3px) rotate(6deg)}}
 @keyframes turn{0%{transform:none}55%{transform:translateY(-12px) rotate(180deg)}100%{transform:rotate(180deg)}}
 @keyframes slide{0%,100%{transform:none}35%{transform:translateX(14px) rotate(12deg)}65%{transform:translateX(-4px) rotate(-4deg)}}
 @keyframes rock{0%,100%{transform:none}20%,60%{transform:rotate(15deg)}40%,80%{transform:rotate(-12deg)}}
 @keyframes flip{0%,100%{transform:none}45%{transform:translateY(-12px) rotate(18deg)}70%{transform:rotate(-8deg)}}
 @keyframes lift{0%,100%{transform:none}45%{transform:translateY(-9px) scaleY(1.08)}}
 @keyframes marks{0%,100%{opacity:0}25%,75%{opacity:1}}
 @keyframes extra{0%,100%{transform:none}50%{transform:translate(5px,-7px) rotate(12deg)}}
 :global(.reduced) .business *{animation:none!important}
 :global(.reduced) .marks{opacity:1}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}.marks{opacity:1}}
 @media(max-width:600px){.business{left:69%;bottom:122px;width:68px}}
</style>
