<script lang="ts">
 import {sentenceTerms} from '../domain/sentence'
 import {onMount} from 'svelte'
 import {playSound} from '../platform/audio'
 import {speakLine,stopVoice} from '../platform/score'
 import VerdictTheatre from './VerdictTheatre.svelte'
 import ShareCard from './ShareCard.svelte'
 import PropWorkshop from './PropWorkshop.svelte'
 import type {Verdict} from '../domain/verdict'
 import {week} from '../content/week'
 import {reactionRecording,verdictReply} from '../domain/reactions'
 let {receipt,reduced=false}:{receipt:Verdict;reduced?:boolean}=$props()
 let courtCase=$derived(week.find(c=>c.id===receipt.caseId))
 let reply=$derived(courtCase?verdictReply(courtCase,receipt.finding,receipt.orderId):receipt.reply)
 let recording=$derived(courtCase?reactionRecording(courtCase,receipt.finding,receipt.orderId):undefined)
 let reveal:HTMLElement
 let heading:HTMLElement
 let seal:HTMLElement
 onMount(()=>{
  heading.focus({preventScroll:true})
  reveal.scrollIntoView({block:'start',behavior:'instant'})
  playSound('stamp')
  const voice=setTimeout(()=>{if(recording)speakLine(recording)},800)
  const cough=receipt.heat>=70?setTimeout(()=>playSound('cough'),750):undefined
  if(reduced||matchMedia('(prefers-reduced-motion: reduce)').matches)return ()=>{clearTimeout(cough);clearTimeout(voice);stopVoice()}
  let disposed=false
  let stop:(()=>void)|undefined
  // The stamp remains visible if the animation module cannot be loaded.
  import('motion').then(({animate})=>{
   if(disposed)return
   const animation=animate(seal,{transform:['scale(2.2) rotate(-18deg)','scale(.95) rotate(-9deg)','scale(1) rotate(-9deg)'],opacity:[0,1,1]},{duration:.38})
   stop=()=>animation.stop()
  }).catch(()=>{})
  return ()=>{disposed=true;clearTimeout(cough);clearTimeout(voice);stopVoice();stop?.()}
 })

</script>
<div class="performance" bind:this={reveal} tabindex="-1" role="region" aria-label={receipt.instruction}>
 <div class="seal" bind:this={seal}>Filed!</div>
 <VerdictTheatre {receipt} {reduced}/>
 <span class="speaker">Public record • {receipt.caseId}</span>
 <h1 class="dialogue" tabindex="-1" bind:this={heading}>{receipt.instruction}</h1>
 <p>{receipt.gag}</p>
 <blockquote>{reply}</blockquote>
 {#if sentenceTerms(receipt.sentence).reply}<blockquote>{sentenceTerms(receipt.sentence).reply}</blockquote>{/if}
 <p><b>{receipt.next.tp} trolling points · {receipt.next.heat} heat</b></p>
 {#if recording}<button class="quiet" onclick={()=>recording&&speakLine(recording)}>Hear the reaction ↻</button>{/if}
 <PropWorkshop order={receipt.orderId} {reduced}/>
 <ShareCard verdicts={[receipt]}/>
</div>
<style>
 .performance>.speaker{display:block;margin-top:12px}
 .performance{scroll-margin-top:12px;position:relative;padding-top:25px}.seal{display:block;width:120px;text-align:center;border:5px double #a4312c;color:#a4312c;font-weight:900;font-size:27px;transform:rotate(-9deg);margin-bottom:25px}
 blockquote{margin:18px 0;padding:18px;background:#e5dcf4;font:italic 21px/1.4 Georgia}
</style>
