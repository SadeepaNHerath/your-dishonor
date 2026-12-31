// Paper model only. The board and its strategy comparison use the same functions.
export const keys = ['Warning','Repair','Gold','Apologies','Jury','Hold','Monday','Moon','Mayor','Vowel']
export function start() {
  return { heat:15, tp:0, streak:0, counts:{}, riots:0 }
}
export function score(s, card, order, finding, prank, invoke=false) {
  const key = order.key === 'Gold' ? card.id : order.key
  const uses = s.counts[key] || 0
  const hit = prank === 'Hit'
  const streak = hit ? s.streak + 1 : 0
  const law = invoke && /^B[2-7]/.test(card.id)
  const heat = Math.max(0,Math.min(100,s.heat + order.heat + (finding === 'Blame' ? 10 : 0) +
    (hit ? -10 : prank === 'Miss' ? 10 : 0) + (law ? 10 : 0)))
  const terms = {
    order: key === s.last ? 0 : uses >= 2 ? Math.floor(order.tp / 2) : order.tp,
    fit: card.fit === order.key && uses < 2 && key !== s.last ? 25 : 0,
    prank: hit ? 30 : 0, law:law ? 20 : 0, brink:heat >= 75 && heat < 100 ? 25 : 0, streak:streak === 3 ? 40 : 0
  }
  return { heat:heat === 100 ? 25 : heat, stamped:heat, riots:s.riots + Number(heat === 100),
    tp: s.tp + Object.values(terms).reduce((a,b)=>a+b), streak:streak % 3, terms,
    last:key, counts:{...s.counts,[key]:uses + 1} }
}
