export type Character='kit'|'min'|'nell'|'quill'|'bea'|'guest'
export function characterFor(name:string):Character{
 if(/nell/i.test(name))return 'nell'
 if(/min potts|^min$|the court/i.test(name))return 'min'
 if(/quill|lyle/i.test(name))return 'quill'
 if(/bea tonn|^bea$/i.test(name))return 'bea'
 if(/kit lift|^kit$/i.test(name))return 'kit'
 return 'guest'
}
