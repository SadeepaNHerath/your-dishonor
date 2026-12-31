<script lang="ts">
 import GalleryCrowd from './GalleryCrowd.svelte'
 import {galleryMood,galleryGesture} from '../domain/gallery'
 import type {Finding,OrderId} from '../domain/content'
 let {heat,finding,riot,order}:{heat:number;finding:Finding;riot:boolean;order:OrderId}=$props()
 let mood=$derived(galleryMood(heat,finding,riot))
 const captions={
  riot:'The whole row is ready to stand.',
  rowdy:'Bea has one hand on the seating chart.',
  relief:'The gallery looks relieved.',
  amused:'The gallery is watching closely.'
 }
</script>
<div class="forecast">
 <div class="picture" aria-hidden="true">{#key mood+order}<GalleryCrowd {mood} gesture={galleryGesture(order)} beat={heat}/>{/key}</div>
 <div class="reading">
  <b>Gallery forecast</b>
  <p>{captions[mood]}</p>
  <meter min="0" max="100" low="35" high="65" optimum="0" value={heat} aria-label="Predicted gallery heat">{heat} of 100</meter>
  <small>{heat} of 100 heat</small>
 </div>
</div>
<style>
 .forecast{display:flex;align-items:center;gap:14px;background:#e8dcf2;border:2px solid #b19ac3;border-radius:8px;padding:8px;margin:12px 0}
 .picture{width:clamp(100px,25%,220px);flex-shrink:0;overflow:hidden;border:2px solid #49334e;border-radius:6px}
 .reading{flex:1;min-width:0}.reading p{font:16px/1.35 Georgia;margin:3px 0!important}
 meter{display:block;width:100%;height:14px;accent-color:#a4312c}
 small{font:12px Arial;color:#60486c}
</style>
