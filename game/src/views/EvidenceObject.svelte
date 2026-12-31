<script lang="ts">
 let {object,label}:{object:string;label:string}=$props()
 const shapes:Record<string,string>={
 door:'M21 72V16h58v56H21m29-56v56M21 42h58',
 shoes:'M10 54l17-28 16 16 42 10q12 4 8 17H12Z',
 crossing:'M11 63 32 17h44l16 46Z',
 tap:'M12 54l22-29 18 23 34 9v14H13Z',
 flowers:'M49 73l4-33m0 9Q17 42 25 23q13-13 25 9 9-27 24-16 17 13-9 28Z',
 bus:'M35 73V17h42v29H35Z',
 pier:'M9 45h82v11H9Zm10 11v18m24-18v18m30-18v18',
 rope:'M18 20v53m64-53v53M18 33q32 48 64 0',
 horn:'M13 36h25l38-22v56L38 49H13Z',
 tank:'M13 21h74v49H13Zm17 27 14-10 15 10-15 9Z',
 ticket:'M12 25h76v12q-15 5 0 12v13H12V49q15-6 0-12Z',
 chip:'M28 12l45 3 9 59-59-3Z',
 signal:'M15 18h63v53H15Zm11 14h39m-39 9h39m-39 9h24',
 bike:'M18 55a14 14 0 1 0 28 0 14 14 0 1 0-28 0m39 0a14 14 0 1 0 28 0 14 14 0 1 0-28 0M32 55l20-27 19 27H32m39 0 10-34',
 umbrella:'M9 42q5-29 41-29t41 29q-11-8-21 0-10-8-20 0-10-8-20 0-11-8-21 0Zm41 0v22q0 15-13 6',
 bottle:'M39 12h22v17l12 15v27H27V44l12-15Z',
 flag:'M29 74V12l44 9-44 16',
 decimal:'M38 55a12 12 0 1 0 24 0 12 12 0 1 0-24 0',
 hanger:'M43 24q-1-16 12-14t8 13l-13 9 39 24q5 9-5 9H16q-9 0-5-9l39-24',
 microphone:'M35 18q0-10 15-10t15 10v24q0 11-15 11T35 42Zm15 35v17m-18 3h36',
 sunset:'M11 62h78v10H11Zm15-8a24 24 0 1 1 48 0Z',
 camera:'M12 28h18l6-11h27l7 11h18v39H12Zm25 17a13 13 0 1 0 26 0 13 13 0 1 0-26 0',
 book:'M12 17q21-8 38 5 17-13 38-5v48q-21-8-38 4-17-12-38-4Zm38 5v47',
 spoon:'M37 24a13 17 0 1 0 26 0 13 17 0 1 0-26 0m9 17-5 32q9 7 18 0l-5-32',
 flour:'M26 13h48l-4 14 12 42q-31 10-64 0l12-42Z',
 light:'M17 18l38 7-9 36-38-8Zm38 13 32-10v45L46 51Z',
 cards:'M13 23l45-10 10 45-45 10Zm31 0 42 8-8 42-42-8Z',
 clock:'M17 42a33 33 0 1 0 66 0 33 33 0 1 0-66 0m33-23v23l17 11',
 portrait:'M13 13h74v61H13Zm8 8h58v45H21Zm15 20a9 9 0 1 0 18 0 9 9 0 1 0-18 0',
 chat:'M11 15h78v43H42L25 72V58H11Z',
 stamp:'M36 12h28l-4 29 18 11v18H22V52l18-11Z',
 pen:'M19 65 65 12l17 14-47 50Zm0 0-7 14 23-3',
 frame:'M12 12h76v62H12Zm9 9h58v44H21Z',
 hair:'M15 51q-5-34 33-37 38-2 38 35L65 32 40 45 24 33Z',
 birth:'M20 10h60v65H20Zm9 16h42m-42 9h42m-42 10h26',
 parrot:'M25 63q-8-30 12-41 16-18 35-4l16 9-18 8q-3 29-28 29l-13 11Z',
 printer:'M24 11h52v22H24ZM12 30h76v30H12Zm14 24h48v20H26Z',
 clap:'M22 17l54 10-9 46-54-10Zm-4 5 60-15 4 15-60 15Z',
 word:'M16 42a34 34 0 1 0 68 0 34 34 0 1 0-68 0m26 0a8 8 0 1 0 16 0 8 8 0 1 0-16 0',
 hook:'M44 12h12v30q24 8 19 23-8 17-29 8-14-6-15-20',
 phone:'M30 10h40v65H30Zm6 9h28v39H36Z',
 sale:'M11 19h56l22 25-22 25H11Z',
 hand:'M29 68 19 43q-3-9 5-8l9 11V18q6-10 12 0v21-28q6-9 12 0v29-20q7-8 11 2v21-12q9-6 10 6v20l-15 19Z',
 paper:'M15 12h70v61H15Zm8 12h54m-54 10h54m-54 11h23m6 0h25m-54 9h23',
 box:'M12 28l38-17 38 17v35L50 77 12 63Zm0 0 38 15 38-15M50 43v34',
 belt:'M10 34h80v19H10Zm27-7h26v34H37Z',
 chair:'M18 11h64v39H18Zm-6 39h76v10H12Zm9 10v15m58-15v15',
 robe:'M33 12 10 28l12 22 13-10-5 34h40l-5-34 13 10 12-22-23-16-17 13Z',
 key:'M12 29a17 17 0 1 0 34 0 17 17 0 1 0-34 0m31 9 39 29 7-10-13-8 5-8-11-8-6 8-15-12',
 vent:'M15 14h70v47H15Zm9 12h52m-52 9h52m-52 9h52',
 wifi:'M12 28q38-30 76 0m-64 13q26-21 52 0m-40 13q14-12 28 0m-18 11a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
 music:'M17 12h66v61H17Zm8 17h50m-50 9h50m-50 9h50m-30 9v-23l19-5v21',
 bank:'M10 25 50 9l40 16Zm8 7h64v33H18Zm-8 33h80v9H10',
 bell:'M17 64h66l-6 11H23Zm6-5q8-8 9-24 2-19 18-20 17 1 19 20 1 16 9 24Z',
 ferry:'M10 53h80L77 70H24Zm15 0V26h48v27Z',
 ticketfoil:'M15 14h70v58H15Zm10 10h50m-50 10h50m-50 10h50',
 spoonnote:'M16 15h68v55H16Zm21 13q-14 12 0 24l-3 12m17-36q14 12 0 24l3 12',
 carbon:'M16 15h51v51H16Zm8 8h51v51H24Zm8 8h51v43H32Z',
 ledger:'M13 14h74v58H13Zm37 0v58m-29-44h21m16 0h21m-58 10h21m16 0h21',
 sandwich:'M10 48 47 13 90 45 47 72Z',
 moon:'M63 10a33 33 0 1 0 25 48A31 31 0 0 1 63 10Z',
 egg:'M50 9q-22 0-33 37-7 29 33 29t33-29Q72 9 50 9Z'
 }
</script>
<svg viewBox="0 0 100 85" role="img" aria-label={label}>
<g stroke="#29203e" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill={['rope','bike','wifi','hanger','spoon'].includes(object)?'none':['flowers','tap','umbrella','robe','rope'].includes(object)?'#b79ad5':['bus','bike','bottle','ferry','tank'].includes(object)?'#86b6bb':['shoes','stamp','flag','sale','chip'].includes(object)?'#d98d70':'#e5b969'}>
 <path d={shapes[object]??shapes.paper}/>
 {#if object==='sandwich'}
  <path d="M12 49l34-19 41 17-40 18Z" fill="#78a55f"/><path d="m10 43 37-30 43 32-43 16Z" fill="#f5d17f"/>
 {:else if object==='camera'}
  <circle cx="51" cy="43" r="13" fill="#83b6bd"/><circle cx="51" cy="43" r="6" fill="#514666"/>
 {:else if object==='bus'||object==='ferry'||object==='tank'}
  <path d="M36 31h28m-28 8h28" fill="none" stroke="#517d8a"/>
 {:else if object==='shoes'||object==='tap'}
  <path d="m30 39 11 3m-15 3 12 3m-15 3 12 3" fill="none" stroke="#faf0cc"/>
 {:else if object==='door'||object==='frame'||object==='portrait'}
  <path d="M30 28h12v10H30Zm24 0h12v10H54Z" fill="#88b5ba"/>
 {:else if object==='flowers'}
  <circle cx="34" cy="28" r="5" fill="#f5d26b"/><circle cx="69" cy="24" r="5" fill="#f5d26b"/>
 {:else if object==='clock'}
  <path d="M50 27v16l12 7" fill="none"/>
 {:else if object==='parrot'}
  <circle cx="58" cy="28" r="3" fill="#29203e"/>
 {/if}
</g>
</svg>
<style>svg{width:100%;height:100%;display:block}</style>
