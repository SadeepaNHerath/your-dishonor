<script lang="ts">
 import {endings,type EndingId} from '../domain/endings'
 let {onfile}:{onfile:(id:EndingId)=>void}=$props()
 let selected=$state<EndingId>(0)
</script>
<div class="disposition">
 <p class="case-number">Sunday · Final public order</p>
 <h1 class="dialogue">Who pays for noon?</h1>
 <p>The clock waits at 11:59. Your decision takes effect at noon.</p>
 <fieldset><legend>Choose who pays from Monday</legend>
 {#each endings as e,i}<button class={{selected:selected===i}} aria-pressed={selected===i} onclick={()=>selected=i as EndingId}><b>{e.name}</b><small>{e.price}</small></button>{/each}
 </fieldset>
 <button class="primary" onclick={()=>onfile(selected)}>Stamp final order</button>
</div>
<style>
 .disposition{width:100%}fieldset{border:0;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}legend{font-weight:800;margin-bottom:12px}
 fieldset button{border:2px solid #29203e;border-radius:8px;background:#fffaf0;text-align:left;padding:16px;min-height:80px}fieldset button.selected{background:#ffd65d;box-shadow:2px 3px #29203e}small{display:block;margin-top:8px;font:15px/1.4 Georgia}
 @media(max-width:600px){fieldset{grid-template-columns:1fr}}
</style>
