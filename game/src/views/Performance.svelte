<script lang="ts">
 import {onMount} from 'svelte'
 import {animate} from 'motion'
 import {playSound} from '../platform/audio'
 import type {Verdict} from '../domain/verdict'
 let {receipt,reduced=false}:{receipt:Verdict;reduced?:boolean}=$props()
 let heading:HTMLElement
 let seal:HTMLElement
 let prop:HTMLElement
 onMount(()=>{
  heading.focus()
  playSound('stamp')
  const cough=receipt.heat>=70?setTimeout(()=>playSound('cough'),750):undefined
  if(reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>clearTimeout(cough)
  const a=animate(seal,{transform:['scale(2.2) rotate(-18deg)','scale(.95) rotate(-9deg)','scale(1) rotate(-9deg)'],opacity:[0,1,1]},{duration:.38})
  const b=animate(prop,{transform:['translateY(0) rotate(0deg)','translateY(-16px) rotate(9deg)','translateY(0) rotate(0deg)']},{duration:.55,delay:.15})
  return ()=>{clearTimeout(cough);a.stop();b.stop()}
 })
 const icons:Record<string,string>={Warning:'🚪',Repair:'🔧',Gold:'📜',Apologies:'🧻',Jury:'🎩',Hold:'☎',Monday:'📅',Moon:'🌙',Mayor:'🎖',Vowel:'💬'}
</script>
<div class="performance">
 <div class="seal" bind:this={seal}>Filed!</div>
 <div class="prop" bind:this={prop} aria-hidden="true">{icons[receipt.orderId]}</div>
 <span class="speaker">Public record • {receipt.caseId}</span>
 <h1 class="dialogue" tabindex="-1" bind:this={heading}>{receipt.instruction}</h1>
 <p>{receipt.gag}</p>
 <blockquote>{receipt.reply}</blockquote>
 <p><b>{receipt.next.tp} trolling points · {receipt.next.heat} heat</b></p>
</div>
<style>
 .performance{position:relative;padding-top:25px}.seal{display:block;width:120px;text-align:center;border:5px double #a4312c;color:#a4312c;font-weight:900;font-size:27px;transform:rotate(-9deg);margin-bottom:25px}
 .prop{position:absolute;right:10%;top:12px;font-size:46px}blockquote{margin:18px 0;padding:18px;background:#e5dcf4;font:italic 21px/1.4 Georgia}
</style>
