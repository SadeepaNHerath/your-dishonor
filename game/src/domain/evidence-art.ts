const objects:Record<string,string>={
 door:'A revolving door',shoes:'Left shoes',crossing:'A zebra crossing',tap:'Dancing tap shoes',flowers:'A magnetic bouquet',bus:'A bus stop',
 pier:'A pier sign',rope:'A velvet queue rope',horn:'A foghorn',tank:'A travelling fish tank',ticket:'A ferry ticket',chip:'A chip costume',signal:'A yacht signal book',bike:'A bicycle ticket',
 umbrella:'A mirrored umbrella',bottle:'A leaking bottle',flag:'A golf flag',decimal:'A decimal point',hanger:'A coat hanger',microphone:'A microphone',sunset:'A sunset hedge',camera:'A stage photograph',
 book:'A book of endings',spoon:'A silver spoon',flour:'A flour bag',light:'A spotlight',cards:'Birthday cards',clock:'A biscuit clock',portrait:'A family portrait',chat:'A muted chat',
 stamp:'An original stamp',pen:'A signature pen',frame:'A picture frame',hair:'Half a haircut',birth:'A birth record',parrot:'A backstage parrot',printer:'A secret printer',clap:'An applause record',
 word:'A recording disc',hook:'An empty art hook',phone:'A sack of phones',sale:'A sale sign',hand:'A raised hand',paper:'A newspaper',box:'A price box',belt:'A belt loop',
 chair:'A jury box',robe:'A judge’s robe',key:'A biscuit key',headline:'A court headline',vent:'A squeaky chair',wifi:'A wireless password',music:'A sheet of music',bank:'A bank statement',
 bell:'A brass bell',ferry:'A ferry contract',ticketfoil:'A watermark ticket',spoonnote:'A spoon recording',carbon:'Seven carbon sheets',ledger:'A yacht ledger',egg:'A note on an egg',
 sandwich:'A bitten sandwich',soup:'A bowl of soup'
}
export type EvidenceObjectId=keyof typeof objects
const cases:Record<string,EvidenceObjectId>={
 A11:'sandwich',B11:'soup',C1:'bell',A12:'door',A13:'shoes',A14:'crossing',B12:'tap',B13:'flowers',B14:'bus',
 A21:'pier',A22:'rope',A23:'horn',A24:'tank',B21:'ticket',B22:'chip',B23:'signal',B24:'bike',C2:'ferry',
 A31:'umbrella',A32:'bottle',A33:'flag',A34:'decimal',B31:'hanger',B32:'microphone',B33:'sunset',B34:'camera',C3:'ticketfoil',
 A41:'book',A42:'spoon',A43:'flour',A44:'light',B41:'cards',B42:'clock',B43:'portrait',B44:'chat',C4:'spoonnote',
 A51:'stamp',A52:'pen',A53:'frame',A54:'hair',B51:'birth',B52:'parrot',B53:'printer',B54:'clap',C5:'carbon',
 A61:'word',A62:'hook',A63:'phone',A64:'sale',B61:'hand',B62:'paper',B63:'box',B64:'belt',C6:'ledger',
 A71:'chair',A72:'robe',A73:'key',A74:'headline',B71:'vent',B72:'wifi',B73:'music',B74:'bank',C7:'egg'
}
export function evidenceObject(id?:string){
 const key=id?cases[id]:undefined
 return key?{key,name:objects[key]}:undefined
}
