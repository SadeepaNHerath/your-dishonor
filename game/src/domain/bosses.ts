export const bosses=[
 {name:'The Angry Grandmother',prop:'Slipper parade',cover:'Grandma’s quilt',coverLine:'Grandma throws a quilt over the slipper parade. Two slippers are now grounded.',pattern:[0,2,1,2,0,1,0,2,1,0],chant:'These slippers were good enough for your grandfather.'},
 {name:'The Union of Thieves',prop:'Missing paperwork',cover:'Locked filing drawer',coverLine:'The union shuts a filing drawer on two attacks. Both strikes are pending review.',pattern:[1,1,0,2,2,1,0,1,2,1],chant:'Nothing leaves this court without a receipt.'},
 {name:'The Tax Inspector',prop:'Invoice stack',cover:'Three-page invoice',coverLine:'The inspector’s invoice absorbs two attacks. Both have been itemised.',pattern:[2,1,0,2,1,0,2,1,0,2],chant:'Your outstanding balance is outstanding.'},
 {name:'The Sandwich King',prop:'Sandwich procession',cover:'Giant deli menu',coverLine:'A giant deli menu catches two attacks. Today’s special is temporary peace.',pattern:[0,1,1,2,0,0,2,1,2,0],chant:'All rise for the bread.'},
 {name:'The Former Judge',prop:'Appeal folders',cover:'Retired judge’s robe',coverLine:'The old robe covers two appeal folders. The attacks are overruled.',pattern:[1,0,2,0,2,1,2,1,0,1],chant:'I wrote that precedent in crayon.'}
] as const
export function bossFor(seed:number){return bosses[(seed>>>0)%bosses.length]}
export function bossIndex(seed:number){return (seed>>>0)%bosses.length}
