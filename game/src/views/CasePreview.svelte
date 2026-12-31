<script lang="ts">
 import { monday } from '../content/monday'
 import { orders,responsible,type Finding,type OrderId } from '../domain/content'
 let {caseId='A11',finding='Guilty',order='Gold'}:{caseId?:string;finding?:Finding;order?:OrderId}=$props()
 let c=$derived(monday.find(c=>c.id===caseId)??monday[0])
 let o=$derived(orders.find(o=>o.id===order)!)
</script>
<article>
 <p>{c.id} · {c.charge}</p><h1>{c.title}</h1>
 <blockquote><b>{c.filer}</b><p>{c.claim}</p></blockquote>
 <blockquote><b>{c.accused}</b><p>{c.defence}</p></blockquote>
 <h2>Exhibit</h2><p>{c.exhibit}</p><p><small>{c.exhibitAlt}</small></p>
 <h2>Press the witness</h2><p>{c.press}</p>
 <h2>Projected order</h2><p>{finding} · {responsible(c,finding)}</p>
 <p>{order==='Gold'?c.goldPreviews[finding]:o.name}</p>
 <p>{order==='Gold'?c.gold:o.gag}</p><p>{c.reactions[finding]}</p>
 {#if c.clue}<aside>{c.clue}</aside>{/if}
</article>
<style>
 article{color:#29203e;background:#fffae9;max-width:440px;padding:24px;font:18px/1.5 Georgia,serif}
 h1{font:900 32px/1.1 Arial,sans-serif} h2{font:700 18px Arial,sans-serif;margin-top:24px}
 blockquote{margin:12px 0;padding:16px;background:#e4dcfa;border-left:5px solid #7967aa}
 p{margin:8px 0} aside{padding:16px;border:2px dashed}
</style>
