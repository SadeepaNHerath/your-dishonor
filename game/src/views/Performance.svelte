<script lang="ts">
 import EvidenceObject from './EvidenceObject.svelte'
 import {editionPayoff} from '../domain/edition-payoffs'
 import {editionName} from '../domain/catalog'
 import {sentenceTerms} from '../domain/sentence'
 import {onMount} from 'svelte'
 import {playSound} from '../platform/audio'
 import {speakLine,speakText,stopVoice} from '../platform/score'
 import VerdictTheatre from './VerdictTheatre.svelte'
 import ShareCard from './ShareCard.svelte'
 import PropWorkshop from './PropWorkshop.svelte'
 import type {CourtCase} from '../domain/content'
 import type {Verdict} from '../domain/verdict'
 import {reactionRecording,verdictReply} from '../domain/reactions'
 let {receipt,reduced=false,courtCase,sequel=false}:{receipt:Verdict;reduced?:boolean;courtCase?:CourtCase;sequel?:boolean}=$props()
 let payoff=$derived(editionPayoff(receipt.orderId,receipt.sentence?.edition))
 let filedCase=$derived(courtCase)
 let reply=$derived(filedCase?verdictReply(filedCase,receipt.finding,receipt.orderId,receipt.sentence?.edition):receipt.reply)
 let recording=$derived(!sequel&&filedCase?reactionRecording(filedCase,receipt.finding,receipt.orderId,receipt.sentence?.edition):undefined)
 let reveal:HTMLElement
 let heading:HTMLElement
 let seal:HTMLElement
 onMount(()=>{
  heading.focus({preventScroll:true})
  reveal.scrollIntoView({block:'start',behavior:'instant'})
  playSound('stamp')
  const voice=setTimeout(()=>{if(recording)speakLine(recording,reply);else speakText(reply)},800)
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
 <VerdictTheatre {receipt} {reduced} prop={courtCase?.prop??'person'}/>
 <span class="speaker">Public record • {receipt.caseId}</span>
 <h1 class="dialogue" tabindex="-1" bind:this={heading}>{receipt.instruction}</h1>
 <p>{receipt.gag}</p>
 <div class="edition-payoff">
  <div class="edition-art" aria-hidden="true"><EvidenceObject object={payoff.prop} label={editionName(receipt.orderId,receipt.sentence?.edition)}/></div>
  <div><b>{editionName(receipt.orderId,receipt.sentence?.edition)}</b><p>{payoff.line}</p></div>
 </div>
 <blockquote>{reply}</blockquote>
 {#if sentenceTerms(receipt.sentence).reply}<blockquote>{sentenceTerms(receipt.sentence).reply}</blockquote>{/if}
 <p><b>{receipt.next.tp} trolling points · {receipt.next.heat} heat</b></p>
 {#if receipt.terms.streak}<p class="streak-receipt" role="status">Three-hit prank streak filed · +40 TP. The court is concerned by your consistency.</p>{/if}
 <button class="quiet" onclick={()=>recording?speakLine(recording,reply):speakText(reply)}>Hear the reaction ↻</button>
 <PropWorkshop order={receipt.orderId} {reduced}/>
 <ShareCard verdicts={[receipt]}/>
</div>
<style>
 .edition-payoff{display:flex;align-items:center;gap:16px;background:#fff2d4;border:2px solid #b28a64;padding:12px;margin:16px 0}.edition-art{width:85px;flex:none}.edition-payoff p{margin:5px 0}
 .performance>.speaker{display:block;margin-top:12px}
 .performance{scroll-margin-top:12px;position:relative;padding-top:25px}.seal{display:block;width:120px;text-align:center;border:5px double #a4312c;color:#a4312c;font-weight:900;font-size:27px;transform:rotate(-9deg);margin-bottom:25px}
 blockquote{margin:18px 0;padding:18px;background:#e5dcf4;font:italic 21px/1.4 Georgia}
 .streak-receipt{display:inline-block;padding:10px 14px;background:#ffd65d;border:2px solid #29203e;border-radius:8px;font-weight:800}
</style>
