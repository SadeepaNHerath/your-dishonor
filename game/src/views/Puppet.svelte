<script lang="ts">
 import SentenceCostume from './SentenceCostume.svelte'
 import type {Sentence} from '../domain/sentence'
 import type {Character} from '../domain/cast'
 let {kind='kit',expression='nervous',costume='Court clothes'}:{costume?:Sentence['costume'];kind?:Character;expression?:'nervous'|'happy'|'shocked'}=$props()
 let coat=$derived({kit:'#6a938c',min:'#7865a1',nell:'#e5a34c',quill:'#944e65',bea:'#425875',guest:'#b27759'}[kind])
</script>
<svg data-costume={costume} viewBox="0 0 240 310" role="img" aria-label={kind==='kit'?'Kit Lift, a nervous thief with a mustard-stained hand':kind==='min'?'Min, the clerk with a mountain of papers':kind==='nell'?'Nell, the ferry cook':kind==='quill'?'Quill, the deputy mayor':kind==='guest'?'Court witness': 'Bea, the bailiff'}>
 <g stroke="#29203e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M56 304v-83q4-38 64-38t64 38v83" fill={coat}/>
  <path d="m90 190 30 57 30-57-30 8Z" fill="#fff4cc"/>
  <path d="M115 236v65m-15-45h35" fill="none"/>
  {#if costume!=='Court clothes'}<SentenceCostume {costume}/>{/if}
  <path d="M87 159v40q33 28 66 0v-40" fill="#e6a17e"/>
  <g class={["head",expression]}>
   <ellipse cx="65" cy="119" rx="14" ry="20" fill="#f5be94"/><ellipse cx="173" cy="119" rx="14" ry="20" fill="#f5be94"/>
   <path d="M64 78q0-50 57-50t57 50v64q-7 45-57 45t-57-45Z" fill="#f5be94"/>
   {#if kind==='kit'}
    <path d="M60 82V54q5-27 32-20 17-37 48-10 38-8 42 36l-5 35-13-39-41 4-29-7-25 30" fill="#483749"/>
    <path d="m80 94 22-6m31-1 21 11" fill="none"/>
   {:else if kind==='min'}
    <path d="M59 97q-15-56 19-68 54-34 97 8l8 83-18-51-64-23-30 55" fill="#473649"/>
    <circle cx="170" cy="32" r="23" fill="#473649"/>
   {:else if kind==='nell'}
    <path d="M65 74V40q-28-27 3-40 22-19 40 3 19-34 43-11 39-13 40 22 14 31-14 33v27Z" fill="#fff7df"/>
   {:else if kind==='guest'}
    <path d="M62 83q-8-51 31-55 29-16 53 2 36 2 34 45l-19-22-18 13-26-15-40 32" fill="#775346"/>
   {:else}
    <path d="M65 79q-4-55 53-51 58-5 59 49l-34-25-70 27" fill="#dcd4df"/>
   {/if}
   <g fill="#fffaf0"><ellipse cx="94" cy="117" rx="20" ry="24"/><ellipse cx="145" cy="117" rx="20" ry="24"/></g>
   <g fill="#29203e" stroke="none"><ellipse cx="99" cy="120" rx="5" ry="9"/><ellipse cx="149" cy="120" rx="5" ry="9"/></g>
   {#if kind==='min'}<g fill="none" stroke-width="4"><rect x="70" y="97" width="48" height="38" rx="13"/><rect x="122" y="97" width="48" height="38" rx="13"/><path d="M118 110h4"/></g>{/if}
   <path d="m122 119-5 19h10" fill="none" stroke-width="3"/>
   {#if expression==='happy'}<path d="M101 151q20 26 39-1Z" fill="#fffaf0"/>
   {:else if expression==='shocked'}<ellipse cx="122" cy="161" rx="12" ry="14" fill="#483749"/>
   {:else}<path d="M102 161q17-17 36 0" fill="none"/>{/if}
  </g>
  {#if kind==='kit' && costume==='Court clothes'}
   <path d="M62 228q-47 10-31-63l-9-27q-7-24 8-16l9 14 2-35q10-11 14 4l1 28 10-18q13-9 11 8l-6 34 1 28" fill="#f5be94"/>
   <path d="M30 157q15-24 40 0l-8 28-26-5Z" fill="#f3c443" stroke="none"/>
  {:else if kind==='min' && costume==='Court clothes'}
   <path d="m67 234 104-4 13 61H58Z" fill="#fff7df"/><path d="m75 249 74-2m-70 14 61-2m-58 14h64" stroke-width="3"/>
  {/if}
 </g>
</svg>
<style>
 svg{width:100%;height:100%;overflow:visible}.head{transform-origin:120px 175px}
 .head{animation:ponder 7s ease-in-out infinite}
 .head.shocked{animation:surprise .6s ease-out both}
 .head.happy{animation:nod .7s ease-in-out both}
 @keyframes surprise{0%{transform:none}40%{transform:translateY(-10px) rotate(-5deg)}100%{transform:rotate(3deg)}}
 @keyframes nod{0%,100%{transform:none}35%,70%{transform:rotate(5deg)}}
 @keyframes ponder{0%,75%,100%{transform:rotate(0)}82%{transform:rotate(-3deg)}89%{transform:rotate(2deg)}}
 :global(.reduced) .head{animation:none}
 @media(prefers-reduced-motion:reduce){.head{animation:none}}
</style>
