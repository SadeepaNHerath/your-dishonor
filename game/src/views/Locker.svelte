<script lang="ts">
 import {untrack} from 'svelte'
 import {callbacks} from '../domain/callbacks'
 import type {Verdict} from '../domain/verdict'
 let {first,trial=false}:{first:Verdict;trial?:boolean}=$props()
 let open=$state(untrack(()=>trial))
 let gag=$derived(callbacks[first.orderId])
</script>
<aside class="locker">
 <button aria-expanded={open} onclick={()=>open=!open}><span aria-hidden="true">{gag[0]}</span> {trial?'Your first order returns':'Evidence locker'} <b>{open?'−':'+'}</b></button>
 {#if open}<p>{gag[1]}</p><small>Original order · {first.instruction}</small>{/if}
</aside>
<style>
 .locker{background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;margin:16px 0;padding:8px 14px}
 button{display:flex;align-items:center;gap:12px;width:100%;min-height:44px;background:none;border:0;text-align:left;font-weight:800}
 button span{font-size:25px}button b{margin-left:auto}p{font:italic 18px/1.5 Georgia;margin:8px 0}small{color:#59476b}
</style>
