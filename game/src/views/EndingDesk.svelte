<script lang="ts">
 import {dailyEdition} from '../domain/newspaper'
 import type {CourtRecord} from '../domain/record'
 import type {Archive,EndingId} from '../domain/endings'
 import type {TrialAnswer} from '../domain/settlement'
 import Postcard from './Postcard.svelte'
 import ReopenedDocket from './ReopenedDocket.svelte'
 import GalleryReel from './GalleryReel.svelte'
 import Appeals from './Appeals.svelte'
 import ShareCard from './ShareCard.svelte'
 import PlaytestForm from './PlaytestForm.svelte'
 import JudgeCabinet from './JudgeCabinet.svelte'
 import CaseRegister from './CaseRegister.svelte'
 import Newspaper from './Newspaper.svelte'
 let {record=$bindable(),answer,id,archive,tp,riots,reduced=false,onreplay}:{record:CourtRecord;answer?:TrialAnswer;id:EndingId;archive:Archive;tp:number;riots:number;reduced?:boolean;onreplay:()=>void}=$props()
 let finalEdition=$derived(dailyEdition(record,7))
</script>
{#if finalEdition}<Newspaper verdict={finalEdition}/>{/if}
<GalleryReel receipts={record.receipts} day={7} selectable {reduced}/>
{#if answer==='tear'}<ReopenedDocket bind:record/>{/if}
<Postcard {record} {answer} {id} {archive} {tp} {riots} {onreplay}/>
{#if record.receipts.length}<Appeals {record}/><ShareCard verdicts={record.receipts}/>{/if}
<details><summary>Give playtest feedback</summary><PlaytestForm {record}/></details>
<JudgeCabinet bind:archive/>
<CaseRegister {archive}/>
