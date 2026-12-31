export const bosses=[
 {name:'The Angry Grandmother',prop:'Slipper parade',pattern:[0,2,1,2,0,1,0,2,1,0],chant:'These slippers were good enough for your grandfather.'},
 {name:'The Union of Thieves',prop:'Missing paperwork',pattern:[1,1,0,2,2,1,0,1,2,1],chant:'Nothing leaves this court without a receipt.'},
 {name:'The Tax Inspector',prop:'Invoice stack',pattern:[2,1,0,2,1,0,2,1,0,2],chant:'Your outstanding balance is outstanding.'},
 {name:'The Sandwich King',prop:'Sandwich procession',pattern:[0,1,1,2,0,0,2,1,2,0],chant:'All rise for the bread.'},
 {name:'The Former Judge',prop:'Appeal folders',pattern:[1,0,2,0,2,1,2,1,0,1],chant:'I wrote that precedent in crayon.'}
] as const
export function bossFor(seed:number){return bosses[(seed>>>0)%bosses.length]}
export function bossIndex(seed:number){return (seed>>>0)%bosses.length}
