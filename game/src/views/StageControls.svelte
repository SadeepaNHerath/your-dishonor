<script lang="ts">
 import {businessBeat,businessLabels,type HearingPhase,type PropKind} from '../domain/business'
 let {prop,phase,take,onplay}:{prop:PropKind;phase:HearingPhase;take:number;onplay:()=>void}=$props()
</script>
<aside class="stage-business">
 <div><b>On the witness stand</b><p aria-live="polite">{businessBeat(prop,phase,take)}</p></div>
 <button class="quiet" onclick={onplay}>{businessLabels[prop]}</button>
</aside>
<style>
 .stage-business{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0 22px;padding:12px 16px;background:#e8dcf2;border:2px solid #b19ac3;border-radius:8px}
 b{font-size:12px;color:#60486c}p{font:16px/1.35 Georgia;margin:3px 0}button{flex-shrink:0}
 @media(max-width:600px){.stage-business{align-items:flex-start;flex-direction:column}}
</style>
