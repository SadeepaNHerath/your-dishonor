<script lang="ts">
 import {settlement,type TrialAnswer} from '../domain/settlement'
 import type {CourtRecord} from '../domain/record'
 import {auditEndings} from '../domain/sequel'
 import {reckoningEndings} from '../domain/reckoning'
 import {isStoryComplete} from '../domain/civic'
 import {endings,type EndingId,type Archive} from '../domain/endings'
 let {id,archive,tp,riots,onreplay,record,answer}:{record:CourtRecord;answer?:TrialAnswer;id:EndingId;archive:Archive;tp:number;riots:number;onreplay:()=>void}=$props()
 let card=$derived(((record.civic?.term??1)>=2?reckoningEndings:record.civic?auditEndings:endings)[id])
 let outcome=$derived(settlement(record,id,answer))
 let storyComplete=$derived(isStoryComplete(record.civic))
 let highlight=$derived(record.receipts.length?record.receipts.reduce((best,current)=>current.gain>best.gain?current:best):undefined)
</script>
<div class="postcard">
 <p class="case-number">Botherby Evening Spoon</p>
 <h1 class="dialogue">{card.name}</h1>
 <p class="shot">{card.shot}</p>
 <section class="aftermath" aria-label="Your lasting consequences"><h2>{outcome.title}</h2><p>{outcome.terms}</p><p>{outcome.law}</p><b>{outcome.office}</b></section>
 <p class="badge">{riots===0?'Clean robe':riots<3?'Light stains':'Jelly is now a public utility'}</p>
 <p><b>{tp} trolling points</b> · {archive.weeks} weeks filed</p>
 <p>Register · {Object.keys(archive.seen).length}/63 cases · {archive.postcards.length}/4 endings · Best {archive.best} TP</p>
 {#if highlight}<section class="highlight" aria-label="Filed highlight"><h2>Filed highlight</h2><p><b>{highlight.caseId} · +{highlight.gain} TP</b></p><p>{highlight.instruction}</p><p class="highlight-joke">The clerk has circled this ruling in gravy.</p></section>{/if}
 {#if storyComplete}<p class="finale">Three-week story complete. The court is now in endless challenge mode.</p>{/if}
 <button class="primary" onclick={onreplay}>{storyComplete?'Enter endless challenge mode':'Start another week'} <span>→</span></button>
</div>
<style>
 .aftermath{border-block:2px solid #b28a64;padding:14px 0;margin:16px 0}.aftermath p{font:17px/1.5 Georgia}
 .highlight{margin:18px 0;padding:14px;background:#ffd65d;border:2px solid #29203e;border-radius:8px}.highlight h2{margin:0 0 6px;font-size:20px}.highlight p{margin:4px 0}.highlight-joke{font-style:italic}
 .postcard{width:100%;background:#fffaf0;border:2px solid #b28a64;padding:24px;box-shadow:4px 4px #d7c297}.shot{font:italic 21px/1.5 Georgia}.badge{display:inline-block;border:2px dashed #a4312c;color:#a4312c;padding:7px 12px;font-weight:800;transform:rotate(-2deg)}
</style>
