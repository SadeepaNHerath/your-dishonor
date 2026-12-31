<script lang="ts">
 import {settlement,type TrialAnswer} from '../domain/settlement'
 import type {CourtRecord} from '../domain/record'
 import {auditEndings} from '../domain/sequel'
 import {reckoningEndings} from '../domain/reckoning'
 import {endings,type EndingId} from '../domain/endings'
 let {onfile,record,answer}:{record:CourtRecord;answer?:TrialAnswer;onfile:(id:EndingId)=>void}=$props()
 let selected=$state<EndingId>(0)
 let choices=$derived((record.civic?.term??1)>=2?reckoningEndings:record.civic?auditEndings:endings)
 let outcome=$derived(settlement(record,selected,answer))
</script>
<div class="disposition">
 <p class="case-number">Sunday · Final public order</p>
 <h1 class="dialogue">{(record.civic?.term??1)>=2?"Who pays for the ballot?":record.civic?"Who pays after the audit?":"Who pays for noon?"}</h1>
 <p>The clock waits at 11:59. Your decision takes effect at noon.</p>
 <fieldset><legend>Choose who pays from Monday</legend>
 {#each choices as e,i}<button class={{selected:selected===i}} aria-pressed={selected===i} onclick={()=>selected=i as EndingId}><b>{e.name}</b><small>{e.price}</small></button>{/each}
 </fieldset>
 <section class="settlement" aria-live="polite">
  <h2>{outcome.title}</h2>
  <p>{outcome.relieved} petitions granted relief · {outcome.enforced} orders enforced</p>
  <p>{outcome.terms}</p><p>{outcome.law}</p><b>{outcome.office}</b>
 </section>
 <button class="primary" onclick={()=>onfile(selected)}>Stamp final order</button>
</div>
<style>
 .settlement{padding:18px;background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;margin-bottom:18px}.settlement p{font:17px/1.4 Georgia}
 .disposition{width:100%}fieldset{border:0;padding:0;margin:20px 0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}legend{font-weight:800;margin-bottom:12px}
 fieldset button{border:2px solid #29203e;border-radius:8px;background:#fffaf0;text-align:left;padding:16px;min-height:80px}fieldset button.selected{background:#ffd65d;box-shadow:2px 3px #29203e}small{display:block;margin-top:8px;font:15px/1.4 Georgia}
 @media(max-width:600px){fieldset{grid-template-columns:1fr}}
</style>
