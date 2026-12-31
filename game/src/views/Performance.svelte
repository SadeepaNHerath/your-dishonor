<script lang="ts">
 import {onMount} from 'svelte'
 import {animate} from 'motion'
 import {playSound} from '../platform/audio'
 import {speakLine,stopVoice} from '../platform/score'
 import VerdictTheatre from './VerdictTheatre.svelte'
 import ShareCard from './ShareCard.svelte'
 import PropWorkshop from './PropWorkshop.svelte'
 import type {Verdict} from '../domain/verdict'
 let {receipt,reduced=false}:{receipt:Verdict;reduced?:boolean}=$props()
 let heading:HTMLElement
 let seal:HTMLElement
 onMount(()=>{
  heading.focus()
  playSound('stamp')
  const voice=setTimeout(()=>speakLine(receipt.caseId+'_reaction'+receipt.finding),800)
  const cough=receipt.heat>=70?setTimeout(()=>playSound('cough'),750):undefined
  if(reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{clearTimeout(cough);clearTimeout(voice);stopVoice()}
  const a=animate(seal,{transform:['scale(2.2) rotate(-18deg)','scale(.95) rotate(-9deg)','scale(1) rotate(-9deg)'],opacity:[0,1,1]},{duration:.38})
  return ()=>{clearTimeout(cough);clearTimeout(voice);stopVoice();a.stop()}
 })

</script>
<div class="performance">
 <div class="seal" bind:this={seal}>Filed!</div>
 <VerdictTheatre {receipt} {reduced}/>
 <span class="speaker">Public record • {receipt.caseId}</span>
 <h1 class="dialogue" tabindex="-1" bind:this={heading}>{receipt.instruction}</h1>
 <p>{receipt.gag}</p>
 <blockquote>{receipt.reply}</blockquote>
 <p><b>{receipt.next.tp} trolling points · {receipt.next.heat} heat</b></p>
 <button class="quiet" onclick={()=>speakLine(receipt.caseId+'_reaction'+receipt.finding)}>Hear the reaction ↻</button>
 <PropWorkshop order={receipt.orderId} {reduced}/>
 <ShareCard verdicts={[receipt]}/>
</div>
<style>
 .performance>.speaker{display:block;margin-top:12px}
 .performance{position:relative;padding-top:25px}.seal{display:block;width:120px;text-align:center;border:5px double #a4312c;color:#a4312c;font-weight:900;font-size:27px;transform:rotate(-9deg);margin-bottom:25px}
 blockquote{margin:18px 0;padding:18px;background:#e5dcf4;font:italic 21px/1.4 Georgia}
</style>
