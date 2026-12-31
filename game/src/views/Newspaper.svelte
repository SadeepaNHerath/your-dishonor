<script lang="ts">
 import {newspaper} from '../domain/newspaper'
 import type {Verdict} from '../domain/verdict'
 let {verdict}:{verdict:Verdict}=$props()
 let page=$derived(newspaper(verdict))
</script>
<details class="paper">
 <summary><span aria-hidden="true">▤</span> Botherby Evening Spoon <small>Read the latest edition</small></summary>
 <div class="page">
  <p class="edition">{page.edition}</p>
  <h2>{page.headline}</h2>
  <p>{page.deck}</p>
  <blockquote>“{page.quote}”</blockquote>
  {#if page.correction}<p>{page.correction}</p>{/if}
  <p class="credit">Filed by our courtroom correspondent</p>
 </div>
</details>
<style>
 .paper{border:2px solid #775c42;background:#f8ebc8;color:#332640;padding:8px 14px;margin:14px 0;box-shadow:2px 3px #b6a185}
 summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:10px;font:700 17px Georgia}
 summary span{font-size:25px}summary small{margin-left:auto;font:12px Arial}
 .page{border-top:3px double #775c42;padding:10px 0 4px}.edition,.credit{font:700 11px Arial;letter-spacing:.06em;text-transform:uppercase}
 h2{font:900 clamp(23px,4vw,36px)/1.05 Georgia;margin:10px 0}p,blockquote{font:17px/1.4 Georgia}blockquote{border-left:3px solid #775c42;margin:12px 0;padding-left:12px;font-style:italic}.credit{font-size:10px}
 @media(max-width:480px){summary small{display:none}}
</style>
