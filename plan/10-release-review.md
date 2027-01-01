# Updated release review

## Editorial score

**9.7 / 10**, provisional editorial rating. This reflects the authored three-week campaign, 50 order variants, responsive first hearing, the visible daily challenge hook, the prank-streak payoff, the filed-ruling recap and the daily completion reward. It is not an independent player rating. A 9.9 score has no independent evidence yet.

## Four review lenses

| Lens | Strength | Remaining improvement |
| --- | --- | --- |
| Comedy writer | Case evidence, returning witnesses and fifty order payoffs connect jokes to decisions. Every one of the 63 cases has a distinct reaction for each finding; a content test now guards against exact repeats. | Test which jokes still land on a second and third week. Replace weak lines using observed feedback. |
| Narrative director | Petitions and trial testimony carry decisions forward. The council has four settlement-specific agendas, three choice outcomes per agenda, follow-up callbacks within the week, and a later ballot term that recalls the prior decision. | Ask players whether they notice and understand those callbacks; the story wiring is covered by unit and browser tests, but comprehension is not yet observed with people. |
| Systems designer | Five boss responses, distinct two-beat opening signatures, seeded middle beats, distinct final patterns, alternate hearings, a weekly cup and optional orders create different choices. | Measure whether players discover the optional systems and whether the scoring encourages varied rulings. |
| UX and engineering | Keyboard focus, reduced motion, saved decisions and local exports are covered by automated tests. | Run real-device and assistive-technology sessions. Review the community queue and establish an actual public competition if demand warrants it. |

## Production play

Played the current production alias `https://your-dishonor-ashen.vercel.app` at 390 × 844 using Playwright. Vercel reported the current deployment as `READY` on the production target, with the Vite preset, Node 24.x and `dist` output. Loaded the title, took the bench, skipped the opening, called the first case, heard the defence, examined evidence, questioned the witness, called an object, prepared a verdict, selected 999 years and stamped it. The receipt showed Kit Lift's case-specific phone gag and 115 trolling points. The document stayed at 390 px with no horizontal overflow, and the browser reported no uncaught errors. This is an automated player-style session, not an independent human playtest.

A second fresh production session completed all 21 hearings across seven days, selected the law and final disposition, and reached the “We moved breakfast” ending. The ending register showed 21 of 63 cases and saved one of four endings. The 390 px page still had no horizontal overflow or uncaught errors. This confirms one full campaign path on production; it does not establish that a human player understood or enjoyed the story.

A third production session selected extreme orders until the Lunch Bell riot began, then followed the announced lane cues through all ten beats and restored order. The session reached the riot's own success screen without horizontal overflow or uncaught browser errors at 390 px. This checks the central escalation and response loop on production, but not how a new player learns the combat controls.

The complete Chromium browser suite passed all 60 tests locally. It covers the complete week, accessible states, saved progress, the riot, gallery performances, the day-six ending preload and the feedback form. It does not measure joke reception, fatigue or voluntary replay.

The repeatable `npm run test:production` command runs first-week, audit-week, ballot-week, riot and feedback scenarios against the stable Vercel origin in fresh Playwright contexts, on desktop and 390 × 844 touch-enabled mobile emulation. The expanded twelve-test run passed both viewport profiles after the ending preload shipped. Later-week cases begin from isolated test saves rather than requiring an uninterrupted three-week run, so they verify each story's production flow without reusing a player's browser save. Production traces use a separate ignored artifact directory so parallel local checks do not overwrite them. Mobile emulation does not replace a physical-phone test.

Three cold Chromium runs with 150 ms latency and 200 KB/s download measured LCP at 1564, 1312 and 1300 ms. Resource transfer was approximately 155 KB per run. These lab figures depend on the test environment and do not represent field measurements.

## Next evidence to collect

- Observe new players on phones and keyboards without explaining the controls. Record time to first verdict, confusion and voluntary replay.
- Test screen-reader navigation and audio delivery with people who use those features.
- Track community submissions and moderation workload before introducing shared rankings.
- Compare repeat-week engagement and joke fatigue with consent-based research.
- Ask players whether the council callback makes the later ballot week feel connected to their earlier decision.

## Follow-up review

The civic council, campaign simulator, feedback form and audit week address several items above. A full second-week browser playthrough now reaches a distinct audit ending. Testing also found and fixed a story scene resetting when the hearing changed.

The current provisional editorial estimate is **9.7 / 10**. The first hearing now reaches its first question faster on the same emulated mobile profile (2.4 s median, down from 3.4 s), the title advertises the daily challenge before play, and a viewport regression keeps “Take the bench” in the first mobile viewport. A three-hit prank streak now carries its +40 TP payoff into the filed performance; each completed week surfaces a best-ruling highlight; completed daily challenges announce a ceremonial reward; and the ending gallery can autoplay all 21 filed reactions as one full-campaign montage. Axe checks cover the title, settings, guided hearing, extreme verdict preview, filed performance and an active riot with boss cover. The target of 9.9 still needs independent play feedback and assistive-technology sessions.

| Area | Remaining work |
| --- | --- |
| Comedy | Observe which lines earn a laugh across three weeks, then rewrite the least effective lines. |
| Story | Test whether players understand how the council and audit follow their settlement. |
| Balance | Compare real players’ order choices with the simulated policies in the balance review. |
| Accessibility | Observe keyboard and screen-reader users on real devices, including saved-game recovery. |

The opt-in feedback form and playtest protocol support collecting this evidence. Automated browser sessions cover interactions and layout, but cannot measure enjoyment or voluntary replay.

The feedback form now captures optional comedy and campaign-callback responses, marks pre-play Community Court reports separately, asks replay intent only after a filed hearing, and lets completed runs tag one filed case as landed, flat or confusing. The gallery reel now uses the filed case's authored reaction when available and rotates family captions for repeat orders; a regression covers the repeated Hold docket. The postcard now declares the three-week story complete and labels later runs as endless challenge mode. Council openings carry all prior choices into the next week instead of only the last choice, with a regression covering two carried decisions. The expanded production run exposed the ending desk loading after the final stamp on mobile. A day-six preload and a local regression cover that wait. After deployment, all 12 production checks passed on desktop and 390 × 844 touch-enabled mobile, including the later-week endings that had timed out before the preload. This is emulated mobile, not a physical-phone session.

The production matrix was rerun after the finale, callback and gallery-montage changes shipped; all 12 checks passed again on both viewport profiles. The trial scenario now opens the ending reel, starts the full montage, verifies its 21-scene count and returns to the selected day. This verifies the deployed story flow, feedback form and montage interaction, but it still does not measure whether players notice the finale boundary or enjoy the callbacks.

Generic non-Gold sentencing replies now add small character-specific performance cues for recurring voices (Kit, Nell, Quill, Bea and Min), while preserving the existing order joke and case callbacks. Unit coverage checks Kit and Nell; human listening is still needed to decide whether the cues are distinct enough.

The stable production matrix was rerun after this voice pass; all 12 desktop and mobile checks passed. That validates the deployed hearing and performance flow, not the subjective quality of the synthesized character distinction.

The same 12-test matrix passed after the case-anchored comedy feedback fields shipped. The deployed form remains usable on both profiles; the new case tags still require voluntary reports before they can guide a rewrite.

Two setup-only day-two prank lines were rewritten: the pier now requests a change of address, and the queue rope cuts in front after tying itself. A content regression anchors both turns. Human laugh feedback is still needed before broad copy edits.

Those two changed lines now have regenerated synthesized clips and matching voice-manifest hashes; `npm run check:voices` prevents copy/audio drift from shipping. The cast remains synthesized because no human recordings were supplied. The post-polish production matrix passed all 12 desktop/mobile checks, and GitHub Actions run `53115157613` passed both `verify` and `release-browsers` for commit `2ff83e9`.
