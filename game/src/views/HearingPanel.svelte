<script lang="ts">
 import type {Sentence} from '../domain/sentence'
 import {tick} from 'svelte'
 import {speakLine,stopVoice} from '../platform/score'
 import {stamp,type CourtRecord} from '../domain/record'
 import type {Finding,OrderId} from '../domain/content'
 import AlternateHearing from './AlternateHearing.svelte'
 import CrossExamination from './CrossExamination.svelte'
 import EvidenceChallenge from './EvidenceChallenge.svelte'
 import EvidenceDesk from './EvidenceDesk.svelte'
 import StoryScene from './StoryScene.svelte'
 import FirstHearingGuide from './FirstHearingGuide.svelte'
 import Performance from './Performance.svelte'
 import VerdictTray from './VerdictTray.svelte'
 import {pranks,type CourtCase} from '../domain/content'
 import {hear,type Hearing,type HearingAction} from '../domain/hearing'
 let {courtCase,hearing=$bindable(),record=$bindable(),reduced=false,fast=false,guide=false,onguideclose,oncontinue,receiptId,day=1,law,onlaw}:{courtCase:CourtCase;hearing:Hearing;record:CourtRecord;reduced?:boolean;fast?:boolean;guide?:boolean;onguideclose?:()=>void;oncontinue?:()=>void;receiptId:string;day?:number;law?:string;onlaw?:(v:boolean)=>void}=$props()
 let sequel=$derived(!!record.civic && courtCase.id.startsWith('C'))
 let spokenLine=$derived.by(()=>{
  if(sequel)return undefined
  const part=hearing.phase==='claim'?'claim':hearing.phase==='defence'?'defence':hearing.phase==='question'&&hearing.pressed?'press':hearing.phase==='reply'?'prank'+courtCase.prankReplies.indexOf(hearing.reply):undefined
  return part?courtCase.id+'_'+part:undefined
 })
 $effect(()=>{
  if(spokenLine)speakLine(spokenLine,hearing.phase==='claim'?courtCase.claim:hearing.phase==='defence'?courtCase.defence:hearing.phase==='question'&&hearing.pressed?courtCase.press:hearing.reply)
  else stopVoice()
  return stopVoice
 })
 let storySeen=$state(false)
 let invoke=$state(false)
 let receipt=$derived(record.receipts.find(r=>r.id===receiptId))
 let focus=$state<HTMLElement>()
 let panel=$state<HTMLElement>()
 async function closeGuide(){onguideclose?.();await tick();panel?.querySelector<HTMLElement>('h1')?.focus()}
 async function commit(f:Finding,o:OrderId,sentence?:Sentence){record=stamp(record,receiptId,courtCase,f,o,hearing,invoke,sentence);if(invoke)onlaw?.(true);invoke=false;await tick()}
 async function finishScene(){storySeen=true;await tick();focus?.focus()}
 async function quickQuestion(){
  stopVoice()
  while(['claim','defence','exhibit'].includes(hearing.phase))hearing=hear(hearing,{type:'next'},courtCase)
  await tick();focus?.focus()
 }
 async function act(a:HearingAction){if(a.type==='next')stopVoice();hearing=hear(hearing,a,courtCase);await tick();if(hearing.phase!=='verdict')focus?.focus()}
</script>
<div class="hearing-panel" bind:this={panel}>
 <div class="hearing-top"><span>{courtCase.id} · {courtCase.charge}</span><b>{['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][day-1]} • {courtCase.id.startsWith('A')?'Theft':courtCase.id.startsWith('B')?'Complaint':'Story'} desk</b></div>
 {#if guide && !receipt}<FirstHearingGuide phase={hearing.phase} ondismiss={closeGuide}/>{/if}
 {#if courtCase.id.startsWith('C') && !storySeen && !receipt}
  <StoryScene id={courtCase.id} civic={record.civic} skipAll={fast} ondone={finishScene}/>
 {:else if receipt}
  <div><Performance {receipt} {reduced} {courtCase} {sequel}/><button class="primary" onclick={oncontinue}>Continue to next hearing <span>→</span></button></div>
 {:else if fast && hearing.phase==='claim'}
  <div class="exhibit-sheet">
   <span>Fast hearing · Read the whole file</span>
   <h1 class="dialogue" tabindex="-1" bind:this={focus}>{courtCase.title}</h1>
   <p><b>{courtCase.filer}</b> · {courtCase.claim}</p>
   {#if !sequel}<button class="quiet" onclick={()=>speakLine(courtCase.id+'_claim',courtCase.claim)}>Hear the claim ↻</button>{/if}
   <p><b>{courtCase.accused}</b> · {courtCase.defence}</p>
   {#if !sequel}<button class="quiet" onclick={()=>speakLine(courtCase.id+'_defence',courtCase.defence)}>Hear the defence ↻</button>{/if}
   <p><b>Exhibit</b> · {courtCase.exhibit}</p>
   <details><summary>Describe the exhibit</summary><p>{courtCase.exhibitAlt}</p></details>
  </div>
  <AlternateHearing caseId={courtCase.id} solved={hearing.format} onsolve={()=>hearing=hear(hearing,{type:'format'},courtCase)}/>
  <CrossExamination {courtCase} solved={hearing.cross} onsolve={()=>hearing=hear(hearing,{type:'cross'},courtCase)}/>
  <EvidenceChallenge {courtCase} inspected={hearing.inspected} oninspect={()=>hearing=hear(hearing,{type:'inspect'},courtCase)}/>
  <button class="primary" onclick={quickQuestion}>Question the witness <span>→</span></button>
 {:else if hearing.phase==='claim'||hearing.phase==='defence'}
  <div class="testimony"><span class="speaker">{hearing.phase==='claim'?courtCase.filer:courtCase.accused}</span>
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.phase==='claim'?courtCase.claim:courtCase.defence}</h1></div>
  {#if !sequel}<button class="quiet" onclick={()=>speakLine(courtCase.id+'_'+hearing.phase,hearing.phase==='claim'?courtCase.claim:courtCase.defence)}>Hear it again ↻</button>{/if}
  <button class="primary" onclick={()=>act({type:'next'})}>{hearing.phase==='claim'?'Hear the defence':'Examine evidence'} <span>→</span></button>
 {:else if hearing.phase==='exhibit'}
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>A very inconvenient timestamp</h1><EvidenceDesk {courtCase} inspected={hearing.inspected} oninspect={()=>hearing=hear(hearing,{type:'inspect'},courtCase)}/>
  <AlternateHearing caseId={courtCase.id} solved={hearing.format} onsolve={()=>hearing=hear(hearing,{type:'format'},courtCase)}/>
  <CrossExamination {courtCase} solved={hearing.cross} onsolve={()=>hearing=hear(hearing,{type:'cross'},courtCase)}/>
  <button class="primary" onclick={()=>act({type:'next'})}>Question the witness <span>→</span></button>
 {:else if hearing.phase==='question'}
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.pressed?courtCase.press:'Any questions, Your Dishonor?'}</h1>
  {#if !hearing.pressed}<button class="secondary" onclick={()=>act({type:'press'})}>Press the witness</button>{:else}<p class="hint">Min underlines something in her notes. That sounded like a hint.</p>{/if}
  {#if hearing.inspected}<p class="hint">Min’s note: Try <b>{courtCase.bestPrank}</b>.</p>{/if}
  <div class="streak-meter" role="status" aria-label="Prank streak">Prank streak {record.score.streak}/3 · {record.score.streak===0?'land three hits for +40 TP':record.score.streak===2?'one more hit earns +40 TP':(3-record.score.streak)+' more hit'+(3-record.score.streak===1?'':'s')+' for +40 TP'}</div>
  <p>One bench prank per hearing. Make it count.</p><div class="prank-options">{#each pranks as p,i}<button class="prank" onclick={()=>act({type:'prank',index:i})}><span>{['✋','¶','⚑'][i]}</span>{p}</button>{/each}</div>
  <button class="quiet" onclick={()=>act({type:'skip'})}>Move on without a prank</button><small class="hint">Skip gives up the 30 TP prank bonus and resets your streak.</small>
 {:else if hearing.phase==='reply'}
  <span class="speaker">{hearing.prank==='Hit'?'The gallery loses its composure':'A very expensive silence'}</span>
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.reply}</h1>
  <p class="prank-result">{hearing.prank==='Hit'?'Prank landed · +30 TP at sentencing':'Prank missed · +10 gallery heat at sentencing'}</p>
  <button class="primary" onclick={()=>act({type:'next'})}>Prepare a verdict <span>→</span></button>
 {:else}
  <VerdictTray {courtCase} format={hearing.format} cross={hearing.cross} prank={hearing.prank} score={record.score} {law} {invoke} oninvoke={()=>invoke=!invoke} onstamp={commit}/>
 {/if}
</div>
<style>

 .hearing-panel{width:100%}.hearing-top{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#705479;margin-bottom:25px}.hearing-top b{white-space:nowrap}
 .testimony{margin-bottom:24px}.exhibit-sheet{background:#fffaf0;padding:22px;border:2px solid #d0b58b;transform:rotate(-.5deg);margin-bottom:22px;box-shadow:4px 4px #d7c297}.exhibit-sheet>span{font-size:12px;color:#705479}.exhibit-sheet h1{margin-top:15px}
 p{font:18px/1.5 Georgia;max-width:65ch}summary{cursor:pointer;min-height:44px;font-size:14px}.secondary,.prank{border:2px solid #29203e;background:#e4dcfa;padding:12px 16px;border-radius:8px;min-height:48px;font-weight:750}
 .prank-options{display:flex;gap:12px;flex-wrap:wrap}.prank{display:flex;align-items:center;gap:12px;background:#fffaf0;box-shadow:2px 3px #29203e}.prank span{font-size:25px;color:#956a4d}.prank:hover{background:#ffd65d}
 .hint{display:block;color:#705479;font-size:13px}.prank-result{border-left:5px solid #8462a4;padding:12px;background:#e5dcf4}
 .streak-meter{display:inline-block;margin:12px 0 4px;padding:8px 12px;background:#ffd65d;border:2px solid #29203e;border-radius:999px;font:800 13px/1.2 Arial}
 @media(max-width:600px){.hearing-top{flex-direction:column}.prank-options{flex-direction:column}.prank{width:100%}.hearing-panel>button.primary{position:sticky;bottom:8px;z-index:20;width:100%;box-shadow:0 0 0 6px #fff4d5,3px 4px #29203e}}
</style>
