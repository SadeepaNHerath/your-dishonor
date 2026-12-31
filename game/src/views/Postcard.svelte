<script lang="ts">
 import {endings,type EndingId,type Archive} from '../domain/endings'
 let {id,archive,tp,riots,onreplay}:{id:EndingId;archive:Archive;tp:number;riots:number;onreplay:()=>void}=$props()
</script>
<div class="postcard">
 <p class="case-number">Botherby Evening Spoon</p>
 <h1 class="dialogue">{endings[id].name}</h1>
 <p class="shot">{endings[id].shot}</p>
 <p class="badge">{riots===0?'Clean robe':riots<3?'Light stains':'Jelly is now a public utility'}</p>
 <p><b>{tp} trolling points</b> · {archive.weeks} weeks filed</p>
 <p>Register · {Object.keys(archive.seen).length}/63 cases · {archive.postcards.length}/4 endings · Best {archive.best} TP</p>
 <button class="primary" onclick={onreplay}>Start another week <span>→</span></button>
</div>
<style>
 .postcard{width:100%;background:#fffaf0;border:2px solid #b28a64;padding:24px;box-shadow:4px 4px #d7c297}.shot{font:italic 21px/1.5 Georgia}.badge{display:inline-block;border:2px dashed #a4312c;color:#a4312c;padding:7px 12px;font-weight:800;transform:rotate(-2deg)}
</style>
