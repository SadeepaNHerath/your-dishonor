<script lang="ts">
 import { tick } from 'svelte'
 import CourtStage from './views/CourtStage.svelte'
 import HearingPanel from './views/HearingPanel.svelte'
 import {monday} from './content/monday'
 let screen=$state<'title'|'opening'|'court'|'hearing'>('title')
 let line=$state(0)
 let settings=$state(false)
 let reduced=$state(typeof matchMedia==='function' && matchMedia('(prefers-reduced-motion: reduce)').matches)
 let large=$state(false)
 let untimed=$state(false)
 let heading=$state<HTMLElement>()
 let dialog=$state<HTMLDialogElement>()
 let settingsButton:HTMLButtonElement
 const opening=[
  ['Nell Potts','Sunday lunch with Min. Last shift before retirement.'],
  ['The clock','11:59. The lunch bell inhales. The clock jumps straight to 1:00. The egg has a parking ticket.'],
  ['You','I ordered the soup.'],
  ['Min Potts','We’re out. Can you cover until Sunday?'],
  ['You','Do what?'],
  ['Min Potts','All rise.']
 ]
 async function change(next:typeof screen){screen=next;await tick();heading?.focus()}
 async function next(){if(line<opening.length-1){line++;await tick();heading?.focus()}else await change('court')}
 async function closeSettings(){dialog?.close();settings=false;await tick();settingsButton.focus()}
 async function showSettings(){settings=true;await tick();dialog?.showModal()}
</script>
<svelte:head><title>Your Dishonor! · The People v. Lunch</title><meta name="description" content="A courtroom comedy where your most ridiculous verdict comes back to judge you." /></svelte:head>
<div class={["game",{reduced,large}]}>
 <header><a href="#court" onclick={(e)=>{e.preventDefault();change('title')}}>Botherby Municipal Court <span>Est. by accident</span></a><button class="utility" bind:this={settingsButton} onclick={showSettings}>Settings</button></header>
 <main>
  <div class="court-frame"><CourtStage title={screen==='title'}/><div class="case-tab">The People v. Lunch</div></div>
  <section class="desk">
  {#if screen==='title'}
   <div class="title-copy"><p class="case-number">Case no. 001 · One missing lunch hour</p><h1 bind:this={heading} tabindex="-1">Your Dishonor!</h1><p>Someone stole noon. You have seven days, a stamp, and absolutely no qualifications.</p></div>
   <div class="start"><button class="primary" onclick={()=>{line=0;change('opening')}}>Take the bench <span>↗</span></button><p>“How hard can justice be?”<br/><small>— the previous judge</small></p></div>
  {:else if screen==='opening'}
   <div class="testimony" aria-live="polite"><span class="speaker">{opening[line][0]}</span><h1 class="dialogue" bind:this={heading} tabindex="-1">{opening[line][1]}</h1></div>
   <div class="controls"><button class="primary" onclick={next}>{line===opening.length-1?'Take your seat':'Continue'} <span>→</span></button><button class="quiet" onclick={()=>change('court')}>Skip opening</button></div>
  {:else if screen==='hearing'}
   <HearingPanel courtCase={monday[0]}/>
  {:else}
   <div class="testimony"><span class="speaker">Min Potts · Court clerk</span><h1 class="dialogue" bind:this={heading} tabindex="-1">First on the docket. A sandwich with an alibi.</h1><p>Please keep the accused away from the exhibit.</p></div>
   <div class="controls"><button class="primary" onclick={()=>change('hearing')}>Call the first case</button><button class="quiet" onclick={()=>{line=0;change('opening')}}>Replay opening</button></div>
  {/if}
  </section>
 </main>
 <footer><span>A very serious court. A deeply unserious judge.</span><span>Keep your receipt.</span></footer>
 {#if settings}
  <dialog bind:this={dialog} oncancel={(e)=>{e.preventDefault();closeSettings()}}>
   <h2>Make yourself comfortable</h2><p>The court accommodates everyone. Except the soup.</p>
   <label><input type="checkbox" bind:checked={reduced}/> Reduce motion</label>
   <label><input type="checkbox" bind:checked={large}/> Larger text</label>
   <label><input type="checkbox" bind:checked={untimed}/> Untimed riots</label>
   <p class="setting-note">All dialogue is written. Sound will start muted. Untimed riots keep the same rewards.</p>
   <button class="primary" onclick={closeSettings}>Back to court</button>
  </dialog>
 {/if}
</div>
