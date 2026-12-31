<script lang="ts">
 import {week} from '../content/week'
 import {registerEntries} from '../domain/share'
 import type {Archive} from '../domain/endings'
 let {archive}:{archive:Archive}=$props()
 let entries=$derived(registerEntries(archive.seen,week))
</script>
<details class="register">
 <summary>Case register · {entries.filter(e=>e.title).length}/{entries.length} discovered</summary>
 <p>Unheard cases stay sealed until you call them.</p>
 <ol>{#each entries as entry}<li class={{sealed:!entry.title}}><b>{entry.id}</b> {entry.title??'Sealed folder'}</li>{/each}</ol>
</details>
<style>
 .register{width:100%;background:#fff5dd;border:2px solid #ad8b60;padding:12px 16px;margin:18px 0}
 summary{min-height:44px;cursor:pointer;font-weight:800}ol{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:5px 12px}
 li{padding:7px 0;border-bottom:1px solid #d9c29e;font-size:14px}.sealed{color:#66576c}li b{margin-right:5px}
</style>
