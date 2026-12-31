<script lang="ts">
 import {evidence,evidenceIndex} from '../domain/evidence'
 let {id}:{id:string}=$props()
 let index=$derived(evidenceIndex(id))
 let turned=$state(false)
 $effect(()=>{id;turned=false})
</script>
{#if index>=0}
 <div class="map">
  <div class="map-head"><b>Min’s desk map</b><span>{index+1}/7 exhibits</span></div>
  <div class="slots" aria-label="Evidence collected">
   {#each evidence as item,i}
    <span class={{filed:i<=index,current:i===index}} title={i<=index?item.name:'Unfiled'}>{i<=index?String(i+1):'·'}</span>
   {/each}
  </div>
  <button class="artifact" aria-expanded={turned} onclick={()=>turned=!turned}>
   <svg viewBox="0 0 90 68" aria-hidden="true">
    <g stroke="#29203e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
     {#if index===0}
      <path d="M16 51h58l-5-8q-7-5-9-19-3-14-15-15-12 1-15 15-2 14-9 19Z" fill="#e3b44f"/><circle cx="45" cy="7" r="4" fill="#e3b44f"/>
     {:else if index===1||index===2}
      <path d="m16 12 57-4 3 44-57 6Z" fill={index===2?'#e6b85c':'#fff2cd'}/><path d="m26 23 36-3m-35 12 36-3m-35 12 20-2" fill="none"/>
     {:else if index===3}
      <rect x="9" y="16" width="72" height="39" rx="5" fill="#8d769b"/><circle cx="28" cy="32" r="9" fill="#fff1cb"/><circle cx="62" cy="32" r="9" fill="#fff1cb"/><path d="M28 42h34" fill="none"/>
     {:else if index===4}
      <path d="m20 17 48-7 6 42-49 8Z" fill="#c4a0bc"/><path d="m14 10 48-5 5 43-48 6Z" fill="#fff2cd"/><path d="m23 21 30-4m-28 13 27-3" fill="none"/>
     {:else if index===5}
      <path d="M12 13q17-6 33 4 17-10 34-4v39q-18-4-34 4-16-8-33-4Z" fill="#b77856"/><path d="M45 17v39m-25-32 17 3m17-2 17-3" fill="none"/>
     {:else}
      <path d="M15 43q1-31 30-38 30 7 30 38-3 17-30 18-28-1-30-18Z" fill="#fff1d1"/><path d="m30 36 10-5 7 8 12-12" fill="none"/>
     {/if}
    </g>
   </svg>
   <span><b>{evidence[index].name}</b><small>{turned?'Turn back':'Turn over the exhibit'}</small></span>
  </button>
  {#if turned}<p class="reverse">{evidence[index].back}</p>{/if}
 </div>
{/if}
<style>
 .map{background:#f4e4bd;border:2px solid #a88860;border-radius:8px;padding:12px;margin:14px 0;box-shadow:3px 3px #d1b58c}
 .map-head{display:flex;justify-content:space-between;gap:10px;font:700 14px Georgia}.map-head span{font:12px Arial}
 .slots{display:flex;gap:6px;margin:10px 0}.slots span{display:grid;place-items:center;width:25px;height:25px;border:1px dashed #9f876e;border-radius:50%;color:#69586a}
 .slots .filed{background:#dfc4a3;border:1px solid #8e6d53}.slots .current{background:#ffd65d;border:2px solid #29203e;color:#29203e}
 .artifact{display:flex;align-items:center;gap:12px;text-align:left;background:#fff5dc;border:2px solid #775c42;border-radius:6px;min-height:50px;padding:5px 10px;width:100%}
 svg{width:65px;height:50px}.artifact small{display:block;font:12px Arial;margin-top:4px}.reverse{font:italic 16px/1.4 Georgia;margin:10px 0 0}
</style>
