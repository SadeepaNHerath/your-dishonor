<script lang="ts">
 import type {GalleryGesture} from '../domain/gallery'
 let {gesture,x=0,y=0,size=48}:{gesture:GalleryGesture;x?:number;y?:number;size?:number}=$props()
</script>
<svg {x} {y} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
 <g stroke="#30243e" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
  {#if gesture==='hat'}
   <path d="m9 29 4-18q11-9 22 0l4 18Z" fill="#d09a52"/><path d="M4 28q19-7 40 0l-3 7H7Z" fill="#f1bd5e"/><path d="M11 23h26" stroke="#a45952"/>
  {:else if gesture==='measure'}
   <path d="M4 15h24v19H4Z" fill="#e8ad4d"/><circle cx="16" cy="24" r="6" fill="#f8dc8c"/><path d="M28 24h16v7H28m5-7v4m6-4v4" fill="#f8dc8c"/>
  {:else if gesture==='coupon'}
   <path d="M6 12h36v9q-6 3 0 6v9H6v-9q6-3 0-6Z" fill="#f4d878"/><path d="m15 26 7-8 10 7-10 5Z" fill="#bc8451"/>
  {:else if gesture==='applause'}
   <path d="m5 32 7-19q3-5 5-2l-2 12 5-9q4-4 5 0l-5 18-8 7Z" fill="#eeb88e"/><path d="m43 30-9-19q-3-4-5-1l3 13-6-8q-4-3-5 1l7 17 9 6Z" fill="#c98e6a"/><path d="m21 4 2 5m8-5-3 5"/>
  {:else if gesture==='wig'}
   <path d="M7 28q-5-11 5-15 0-9 11-8 9-3 14 5 10 2 8 15l-8 9H13Z" fill="#e9d9c4"/><path d="M10 20q8-8 12 0m2-8q9-4 13 5m-5 8q7-7 11 0" fill="none"/>
  {:else if gesture==='phone'}
   <rect x="11" y="5" width="26" height="38" rx="4" fill="#755b8b"/><path d="M15 11h18v22H15Z" fill="#c9dfd0"/><circle cx="24" cy="38" r="2" fill="#f6d17a"/>
  {:else if gesture==='calendar'}
   <path d="M6 10h36v31H6Z" fill="#f8e8bc"/><path d="M6 10h36v9H6Z" fill="#b96d61"/><path d="M14 6v8m20-8v8m-21 12h22m-22 7h22" fill="none"/>
  {:else if gesture==='cup'}
   <path d="M9 15h25l-3 23H13Z" fill="#9eb8c2"/><path d="M34 18q13-1 10 8t-11 7" fill="none"/><path d="M18 10q-4-4 0-8m9 8q-4-4 0-8" fill="none"/>
  {:else if gesture==='vote'}
   <path d="M12 39 8 25q-1-5 3-5l5 8V10q1-5 5-2v14-17q3-5 6 0v17-13q4-4 6 1v15-8q5-3 6 3l-2 15-7 7Z" fill="#e8b28b"/>
  {:else}
   <path d="M4 23q20-19 40 0-20 22-40 0Z" fill="#c77970"/><ellipse cx="24" cy="23" rx="11" ry="8" fill="#694252"/><path d="M18 28q6-5 12 0" fill="#ef9c86"/>
  {/if}
 </g>
</svg>
