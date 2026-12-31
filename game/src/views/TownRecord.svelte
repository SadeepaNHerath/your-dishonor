<script lang="ts">
 import type {CourtRecord} from '../domain/record'
 import {consequenceText} from '../domain/consequences'
 let {record}:{record:CourtRecord}=$props()
</script>
{#if record.petitions?.length}
 <details class="town">
  <summary>What your orders changed · {record.petitions.length} public decisions</summary>
  {#each record.petitions as p}
   <article><b>Day {p.day} · {p.name}</b><p>{consequenceText(p)}</p></article>
  {/each}
 </details>
{/if}
<style>
 .town{margin:14px 0;padding:12px 16px;background:#e7dafa;border:2px solid #7967aa;border-radius:8px}
 summary{cursor:pointer;min-height:44px;font-weight:700}
 article{border-top:1px solid #ad98c6;padding:12px 0}p{font:17px/1.4 Georgia;margin:6px 0}
</style>
