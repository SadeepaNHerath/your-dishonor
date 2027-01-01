<script lang="ts">
 import {dailyChallenge} from '../domain/challenges'
 import {onMount} from 'svelte'
 import type {Archive} from '../domain/endings'
 import {regalia,rank,equip,equipped,achievements,fileSecret,dailyStampCount} from '../domain/progression'
 let {archive=$bindable()}:{archive:Archive}=$props()
 let now=$state(Date.now())
 let challenge=$derived(dailyChallenge(archive,now))
 onMount(()=>{const timer=setInterval(()=>now=Date.now(),60000);return ()=>clearInterval(timer)})
</script>
<details class="cabinet">
 <summary>Judge’s cabinet · {rank(archive)}</summary>
 <p>Earn decorations by filing weeks, discovering cases and surviving riots. Equip one for your courtroom.</p>
 <div class="items">
  {#each regalia as item}
   <button disabled={!item.unlocked(archive)} aria-pressed={equipped(archive)===item.id} onclick={()=>archive=equip(archive,item.id)}>
    <b>{item.name}</b><small>{equipped(archive)===item.id?'Equipped':item.unlocked(archive)?'Equip':item.description}</small>
   </button>
  {/each}
 </div>
 <section class="challenges">
  <h3>Daily challenge · {challenge.name}</h3>
  <p>{challenge.description} {challenge.complete?'Completed today.':'Available until midnight UTC.'}</p>
  {#if challenge.complete}<p class="challenge-reward" role="status">Daily stamp filed. The clerk has hidden one ceremonial egg in your paperwork. {dailyStampCount(archive)}/3 stamps toward Daily nuisance.</p>{/if}
  <h3>Weekly score target</h3>
  <meter min="0" max={challenge.target} value={Math.min(challenge.total,challenge.target)} aria-label="Weekly score progress">{challenge.total}</meter>
  <p>{challenge.total} of {challenge.target} points this UTC week.</p>
  <p>Challenge stamps earned · {archive.challengeAwards?.length??0}</p>
 </section>
 <h3>Achievements</h3>
 <ul>{#each achievements as a}<li><b>{a.earned(archive)?'✓':'○'} {a.name}</b> · {a.description}</li>{/each}</ul>
 {#if Object.keys(archive.seen).length>=6}
  <details class="secret">
   <summary>Secret hearing · The cat v. the alphabet</summary>
   <p>A cat has signed every court document with a paw. The alphabet alleges its letters have been replaced by fish.</p>
   {#if archive.secret}
    <p role="status">{archive.secret==='release'?'The cat walks free. The alphabet receives a fresh tin of sardines.':archive.secret==='fine'?'The cat pays three fish. The alphabet accepts payment in full.':'The cat becomes court translator. Every letter is now pronounced meow.'}</p>
   {:else}
    <p>Choose a final order for the cat.</p>
    <button onclick={()=>archive=fileSecret(archive,'release')}>Release the cat</button>
    <button onclick={()=>archive=fileSecret(archive,'fine')}>Fine three fish</button>
    <button onclick={()=>archive=fileSecret(archive,'appoint')}>Appoint a translator</button>
   {/if}
  </details>
 {/if}
</details>
<style>
 .cabinet{background:#e5dcf4;border:2px solid #7967aa;border-radius:8px;padding:12px;margin:14px 0;width:100%}
 summary{cursor:pointer;min-height:44px;font-weight:800}.items{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
 button{background:#fff5dd;border:2px solid #493b62;border-radius:6px;padding:12px;text-align:left;min-height:60px}
 .challenges{background:#fff5dd;border:2px solid #7967aa;border-radius:8px;padding:12px;margin-top:12px}meter{width:100%;accent-color:#795d99}.challenge-reward{background:#ffd65d;border:2px solid #29203e;border-radius:6px;padding:9px;font-weight:800}
 .secret{padding:10px;background:#fff5dd;border:2px solid #7967aa;margin:10px 0}li{margin:6px 0}
 button[aria-pressed=true]{background:#ffd65d}button:disabled{opacity:.65}small{display:block;margin-top:5px}
</style>
