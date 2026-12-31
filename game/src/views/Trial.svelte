<script lang="ts">
 import {consequenceText,publicSupport} from '../domain/consequences'
 import {trialLaw} from '../domain/trial'
 import type {CourtRecord} from '../domain/record'
 import type {LawBook} from '../domain/laws'
 import Locker from './Locker.svelte'
 let {record,book,onanswer}:{record:CourtRecord;book:LawBook;onanswer:(answer:'honour'|'tear')=>void}=$props()
 let law=$derived(trialLaw(record,book))
 let nell=$derived(record.receipts.find(r=>r.caseId==='C4')?.finding)
</script>
<div class="trial">
 <p class="case-number">Sunday · The statute hearing</p>
 <h1 class="dialogue">{(record.civic?.term??1)>=2?"The ballot comes back.":record.civic?"The audit comes back.":"The law comes back."}</h1>
 {#if record.receipts[0]}<Locker first={record.receipts[0]} trial/>{/if}
 {#if nell && record.civic}<p class="breakfast">{nell==='Acquit'?'Nell brings the crew’s meal receipts.':nell==='Guilty'?'Nell hands over the disputed meal invoice.':'The city’s accountant brings the plates.'} Min checks the names.</p>
 {:else if nell}<p class="breakfast">{nell==='Acquit'?'Nell brings a packed breakfast.':nell==='Guilty'?'Nell brings breakfast sealed as EVIDENCE.':'The mayor receives a bill for 200 breakfasts.'} She angles the tin towards Min.</p>{/if}
 {#if record.petitions?.length}
  <section aria-label="Testimony about your decisions">
   <h2>The town takes the stand</h2>
   {#each record.petitions as petition}
    <blockquote><b>{petition.name} · Day {petition.day}</b><p>{consequenceText(petition)}</p><p>{petition.choice==='relief'?'“You listened when I came back. I will speak for you.”':'“You saw what happened and signed it again. I kept the receipt.”'}</p></blockquote>
   {/each}
   <p>{publicSupport(record)>0?'The public gallery asks for leniency.':publicSupport(record)<0?'The public gallery asks for your resignation.':'The public gallery is divided. Bea counts the raised hands twice.'}</p>
  </section>
 {/if}
 {#if law}
  <blockquote><b>{law[0]}</b><p>{law[1]} is entered into evidence.</p></blockquote>
  <p>Kit reads the rule back to you. “Still fond of your handwriting?”</p>
  <div class="actions"><button class="primary" onclick={()=>onanswer('honour')}>Honour the law</button><button class="quiet" onclick={()=>onanswer('tear')}>Tear it up</button></div>
 {:else}<button class="primary" onclick={()=>onanswer('tear')}>Continue to the final order</button>{/if}
</div>
<style>
 .trial{width:100%}blockquote{background:#e5dcf4;border-left:5px solid #7967aa;margin:18px 0;padding:18px;font:20px/1.4 Georgia}.breakfast{font:italic 17px/1.5 Georgia}.actions{display:flex;gap:16px;flex-wrap:wrap}
</style>
