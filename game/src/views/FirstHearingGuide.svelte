<script lang="ts">
 import type {Hearing} from '../domain/hearing'
 let {phase,ondismiss}:{phase:Hearing['phase'];ondismiss:()=>void}=$props()
 let step=$derived(phase==='verdict'?3:phase==='question'||phase==='reply'?2:1)
</script>
<aside class="guide" aria-label="First hearing guide">
 <div class="guide-copy">
  <b>Clerk’s guide · Step {step} of 3</b>
 <p>{step===1?'Read both accounts and describe the exhibit. Optional: match the evidence note for a prank hint or cross-examine for 10 bonus points. Question the witness when ready.':step===2?'Try a prank for points, or move on. The exhibit can help you choose one.':'Choose who pays and an order. The preview shows gallery heat before you stamp. At 100, the gallery riots.'}</p>
 </div>
 <button class="quiet" onclick={ondismiss}>Hide guide</button>
</aside>
<style>
 .guide{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;background:#f4e2bc;border:2px solid #a17b50;border-radius:8px;padding:12px 16px;margin:0 0 18px}
 .guide b{font-size:13px;color:#60432b}.guide p{font:16px/1.4 Georgia;margin:4px 0 0}.guide button{flex:none}
 @media(max-width:600px){.guide{flex-wrap:wrap;gap:4px}}
</style>
