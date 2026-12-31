<script lang="ts">
 import {tick,untrack} from 'svelte'
 import {newRecord,stamp} from '../domain/record'
 import type {Finding,OrderId} from '../domain/content'
 import VerdictTray from './VerdictTray.svelte'
 import {pranks,type CourtCase} from '../domain/content'
 import {hear,newHearing,type HearingAction} from '../domain/hearing'
 let {courtCase}:{courtCase:CourtCase}=$props()
 let hearing=$state(untrack(()=>newHearing(courtCase)))
 let record=$state(newRecord())
 let receipt=$derived(record.receipts[0])
 let focus=$state<HTMLElement>()
 async function commit(f:Finding,o:OrderId){record=stamp(record,'week/1/A',courtCase,f,o,hearing);await tick();focus?.focus()}
 async function act(a:HearingAction){hearing=hear(hearing,a,courtCase);await tick();focus?.focus()}
</script>
<div class="hearing-panel">
 <div class="hearing-top"><span>{courtCase.id} · {courtCase.charge}</span><b>Monday • Theft desk</b></div>
 {#if receipt}
  <div class="filed"><span class="filed-mark">Filed!</span><span class="speaker">Public record • {receipt.caseId}</span><h1 class="dialogue" tabindex="-1" bind:this={focus}>{receipt.instruction}</h1><p>{receipt.gag}</p><blockquote>{receipt.reply}</blockquote><p><b>{record.score.tp} trolling points · {record.score.heat} heat</b></p><p class="hint">One ruling. One receipt. The court will remember this.</p></div>
 {:else if hearing.phase==='claim'||hearing.phase==='defence'}
  <div class="testimony"><span class="speaker">{hearing.phase==='claim'?courtCase.filer:courtCase.accused}</span>
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.phase==='claim'?courtCase.claim:courtCase.defence}</h1></div>
  <button class="primary" onclick={()=>act({type:'next'})}>{hearing.phase==='claim'?'Hear the defence':'Examine evidence'} <span>→</span></button>
 {:else if hearing.phase==='exhibit'}
  <div class="exhibit-sheet"><span>Filed under • suspicious sandwiches</span><h1 class="dialogue" tabindex="-1" bind:this={focus}>A very inconvenient timestamp</h1><p>{courtCase.exhibit}</p><details><summary>Describe the exhibit</summary><p>{courtCase.exhibitAlt}</p></details></div>
  <button class="primary" onclick={()=>act({type:'next'})}>Question the witness <span>→</span></button>
 {:else if hearing.phase==='question'}
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.pressed?courtCase.press:'Any questions, Your Dishonor?'}</h1>
  {#if !hearing.pressed}<button class="secondary" onclick={()=>act({type:'press'})}>Press the witness</button>{:else}<p class="hint">Min underlines something in her notes. That sounded like a hint.</p>{/if}
  <p>One bench prank per hearing. Make it count.</p><div class="prank-options">{#each pranks as p,i}<button class="prank" onclick={()=>act({type:'prank',index:i})}><span>{['✋','¶','⚑'][i]}</span>{p}</button>{/each}</div>
  <button class="quiet" onclick={()=>act({type:'skip'})}>Move on without a prank</button><small class="hint">Skip gives up the 30 TP prank bonus and resets your streak.</small>
 {:else if hearing.phase==='reply'}
  <span class="speaker">{hearing.prank==='Hit'?'The gallery loses its composure':'A very expensive silence'}</span>
  <h1 class="dialogue" tabindex="-1" bind:this={focus}>{hearing.reply}</h1>
  <p class="prank-result">{hearing.prank==='Hit'?'Prank landed · +30 TP at sentencing':'Prank missed · +10 gallery heat at sentencing'}</p>
  <button class="primary" onclick={()=>act({type:'next'})}>Prepare a verdict <span>→</span></button>
 {:else}
  <VerdictTray {courtCase} prank={hearing.prank} score={record.score} onstamp={commit}/>
 {/if}
</div>
<style>
 .filed{position:relative;padding-top:25px}.filed-mark{display:block;width:120px;text-align:center;border:5px double #a4312c;color:#a4312c;font-weight:900;font-size:27px;transform:rotate(-9deg);margin-bottom:25px;animation:stamp-in .3s ease-out}blockquote{margin:18px 0;padding:18px;background:#e5dcf4;font:italic 21px/1.4 Georgia}@keyframes stamp-in{from{transform:scale(2) rotate(-18deg);opacity:0}to{transform:scale(1) rotate(-9deg);opacity:1}}
 .hearing-panel{width:100%}.hearing-top{display:flex;justify-content:space-between;gap:12px;font-size:12px;color:#705479;margin-bottom:25px}.hearing-top b{white-space:nowrap}
 .testimony{margin-bottom:24px}.exhibit-sheet{background:#fffaf0;padding:22px;border:2px solid #d0b58b;transform:rotate(-.5deg);margin-bottom:22px;box-shadow:4px 4px #d7c297}.exhibit-sheet>span{font-size:12px;color:#705479}.exhibit-sheet h1{margin-top:15px}
 p{font:18px/1.5 Georgia;max-width:65ch}summary{cursor:pointer;min-height:44px;font-size:14px}.secondary,.prank{border:2px solid #29203e;background:#e4dcfa;padding:12px 16px;border-radius:8px;min-height:48px;font-weight:750}
 .prank-options{display:flex;gap:12px;flex-wrap:wrap}.prank{display:flex;align-items:center;gap:12px;background:#fffaf0;box-shadow:2px 3px #29203e}.prank span{font-size:25px;color:#956a4d}.prank:hover{background:#ffd65d}
 .hint{display:block;color:#705479;font-size:13px}.prank-result{border-left:5px solid #8462a4;padding:12px;background:#e5dcf4}
 @media(max-width:600px){.hearing-top{flex-direction:column}.prank-options{flex-direction:column}.prank{width:100%}}
</style>
