# Quality upgrade

The target is an independently validated exceptional courtroom comedy game. A numeric rating is not established by automated checks.

## Delivery scope

- Repair mobile presentation, punishment reveal visibility and mismatched reactions.
- Expand sentencing to 50 base punishments with combinations, conditions, durations and accessories.
- Develop persistent character relationships, distinct personalities and courtroom interruptions.
- Upgrade judge customisation, character expressions, speech animation, evidence illustrations, camera direction and individual gallery responses.
- Build gavel combat with deflection, charged attacks, assistance, recess, destructible props and five distinct bosses.
- Diversify hearings with investigation, manipulation, interrogation, double trials, optional timed emergencies, bribes, impostors and reverse trials.
- Connect the five chapter story to persistent consequences and the judge's final trial.
- Add judge ranks, unlockable equipment, decorations, achievements and secret cases.
- Add verdict clips, daily challenges, sharing, moderated community cases, voting, weekly competitions and spectator participation.
- Evaluate reusable technology through prototypes where required. Preserve the functioning Svelte foundation.
- Playtest desktop and mobile, verify saved games, balance progression and seek independent player feedback.

## Evidence and outstanding work

Initial review reproduced a punishment reveal scrolling above the mobile viewport, reactions shared across unrelated orders, and 60 cases using generic file artwork. These are concrete first priorities.

All scope above remains open until implemented and verified. Existing cartoons, ten orders and the seven day campaign provide the starting point. Human recordings were explicitly waived by the user.

### Verified work

The sentencing reveal now focuses its containing region without scrolling to the receipt heading. It then brings the cartoon into view. Browser regression checks at 390 and 1366 pixel widths verify keyboard focus and the complete cartoon within an 844 pixel viewport. Svelte and TypeScript checks pass.

This change is the first presentation fix. Reaction correctness, compact hearing layout and all gameplay expansion remain outstanding.

Order reactions now select dialogue by punishment and finding. Kit's sandwich costume and telephone lines have separate handling. Existing filed receipts derive the corrected display on load. New reaction lines are currently text only. Matching existing voice clips remain available. A saved moon verdict was verified through browser reload, and all 53 unit tests passed. Further character-specific writing and matching audio remain to do.

Returning petitions now persist as part of the court record and portable saves. Granting relief lowers heat by 10, while enforcing raises it by 10 capped at 99 so this interaction does not bypass the sentencing riot transition. Each of ten orders has two town outcomes, available throughout the week in the town record. Final trial testimony quotes these decisions and reports public support. Choices cannot be repeated for heat changes. Unit verification covers subsequent sentencing preserving petitions. Browser verification covers answering a petition, saving, reloading and preventing a second response. All 54 unit tests and type checks pass.

These consequences currently influence heat and trial testimony. They do not yet alter available endings, case generation, economics or combat. Those remain part of the larger story expansion.

Final settlements now have twelve civic outcomes across the four final orders and three public support states. The statute answer changes the judicial terms, including self-application or reopening sentences under citizen supervision. A preview shows these terms before signing, and the postcard derives the same outcome from persisted record and answer. This is narrative branching. Actual reopened hearing gameplay and a subsequent government simulation remain unfinished.

Sentence terms now support three extra duty schedules, three costumes and three conditions alongside unchanged defaults. Players can combine these terms with a base order, review the full sentence and heat change, and preserve it in saved receipts. Each added term raises heat by five. Base order durations remain explicit, and schedules apply to additional duties. Matching extra dialogue appears in the performance. The saved receipt deep-freezes sentence terms. All 56 unit tests, type checks and a browser preview/stamp/reload test pass.

Costumes are currently specified in text rather than drawn on the character. Fifty base punishments, multiple simultaneous orders and dedicated combined animations remain outstanding.

The three sentence costumes are now drawn on the sentenced character in the performance. Chicken wings animate once and respect reduced motion. Traffic cone stripes and a belted royal bathrobe follow the existing puppet palette. Phone-width screenshots of all three costumes were inspected using independent browser contexts. Type checks and the sentence preview/save browser test pass. Character names and sentence costume descriptions remain available to assistive technology.

Riot combat now includes charged slams and one use of Bea's protection. Keyboard and touch controls work in timed and untimed play. Five named bosses have distinct final lane patterns and illustrated props. Boss choice and ability state survive saves. Unit tests and browser tests cover charging, assistance, final patterns and reload. The bosses currently share the lane mechanic. Destructible scenery, separate boss phases and additional combat actions remain open.

Emergency recess pauses the riot until the player resumes. It preserves the current beat and abilities, resets the response window on resume, and can be used once. Automatic focus loss still pauses the game. The browser test covers using recess, saving, reloading and resuming. All 61 unit tests and type checks pass.

The sentencing catalog now offers 50 named variants across ten order families. Players can add a second order with a visible second prop. Each extra order or variant adds five heat, and stacking does not farm points. Saved receipts retain the selection. Unit checks cover all 50 variants and browser checks cover combining orders and reloading. Variants currently share family animations and balance values. Individual performances and unique outcomes remain to be developed.

Cross examination now lets players compare two accounts against the exhibit in fast and standard hearings. Wrong answers provide feedback and can be retried. Resolving the contradiction awards ten points once at sentencing and persists through reload. Existing saves accept missing cross examination fields. All 63 unit tests, type checks and the focused browser save test pass.

This is a single investigation mechanic. Double trials, bribes, impostors and reverse trials remain outstanding.

Six complaint cases now include an authored counterclaim. Players can independently clear or hold the filer responsible, or dismiss the counterclaim. The decision changes heat and awards ten points once for deciding it. The verdict and saved receipt retain the second decision. Unit and browser tests cover independent findings and reload. Other hearing formats remain open.

Judge progression now includes five ranks, five pieces of cosmetic regalia, five achievements and a secret cat hearing unlocked after six case discoveries. Players can equip earned decorations on the courtroom stage. The cabinet persists its choices across weeks and saves. Unit tests cover unlocks and a browser test covers equipping, the secret decision and reload. Equipment currently changes appearance only.

Daily challenges rotate by UTC date. Weekly targets total points from stamped verdicts within the UTC week. Completing a daily task or reaching the weekly target awards a persistent stamp. The cabinet shows progress. A local ledger prevents duplicate credit on reload and retains recent weeks. All 66 unit tests, type checks and the browser ledger test passed. Challenges currently run locally and have no online leaderboard.

Every filed case now has a named evidence illustration on the courtroom stage and at the evidence desk. The original sandwich and soup art remain in use. Other exhibits use individual SVG silhouettes and selected details. Coverage tests verify the entire docket and a browser test checks the chip costume in both locations. All 67 unit tests and type checks pass. The illustrations are schematic and some share a visual vocabulary.

The stamp animation library now loads on the first animated verdict. The initial JavaScript bundle fell from 522.68 kB to 445.96 kB in the local production build, with gzip size falling from 161.97 kB to 132.89 kB. Reduced-motion play does not request the animation module. If loading fails, the static stamp remains visible. This is a build measurement; mobile network timings still need measurement.

Six complaints now offer optional reverse trials, identity parades or gift hearings with additional testimony and a choice. Correct findings award 15 points once and survive reload. These are short authored side hearings using a shared choice interface. Unit checks and a browser save test pass.

The five riot bosses now offer different one-use actions in the final round. Players can return a slipper to recover a miss, present a receipt for protection, request an audit to refill charge, dismiss a procession to clear an attack, or appeal to move the current lane. The actions support the G key and persist after reload. Unit tests cover all five and a browser test covers the procession. The underlying lane game remains shared.

Share cards can now export a short silent video with an animated court stamp. Video is generated locally, with the same opt-in spoiler setting as the PNG and text exports. Browsers without supported canvas recording keep the existing export options. A Chromium browser test verifies a nonempty video download. Clips use a card animation and do not capture the full stage performance.

Repealing the trial statute now opens the citizen review desk for sentences that invoked it. Each review shows the panel's terms and records a countersigned decision. Rejected choices can be retried, and completed reviews survive reload. If no sentence invoked the law, the desk reports that the register is clear. Unit and browser tests cover the flow.

All 50 named orders now have a distinct written payoff and illustrated prop. Selected variants appear on the stage with motion that respects reduced-motion settings, and the filed receipt shows the payoff text. The family-level theatre and scoring remain shared. Unit checks cover all names and a browser test verifies a variant through reload.

The next campaign week now opens a civic council based on the previous ending, public support and citizen reviews. Three optional meetings allocate a public fund, raise levies or defer work. Decisions change heat and funding, produce specific town outcomes and carry into later meetings. Half the remaining fund carries into the following week, subject to a cap. The council state is included in portable saves. Unit and browser tests cover the transition and reload.

A later week now follows the previous settlement with seven authored audit hearings, an ending-specific opening and a distinct final decision. The scene reset found during browser testing was fixed by keeping each hearing panel scoped to its receipt. A complete second-week browser playthrough covers the transition and ending. The new audit scenes are text-only.

Campaign simulations and an opt-in playtest feedback form support further balance and usability work. The simulator uses the game's scoring functions and reports modeled outcomes, while the feedback protocol describes collecting independent observations.

The third week opens a ballot docket with seven new story hearings, council agendas and final orders. The council recalls the last decision from the previous term. Older saves remain compatible. Later weeks reuse this ballot arc with the previous council result and the current settlement. A full third-week browser playthrough covers the new ending.

All 54 ordinary theft and complaint cases now have distinct written callbacks for four large-scale orders: 999 years on hold, a lunar fine, forty years of jury duty and a mayor appointment. The filed character reaction includes the case-specific punchline, with unit coverage across all 216 callbacks and a browser check of the hearing-to-receipt flow.

Gold-order previews now turn legacy “carry out the special order” placeholders into direct rulings naming the responsible party and the case-specific action. Hand-authored opening cases keep their bespoke wording. Tests cover all three findings on the 54 ordinary cases, including special variants.

The ending feedback form can now optionally attach an aggregate summary of hearings completed, sentencing families used and riots. It does not include a player identifier, case-by-case decisions or timestamps. The reviewer script reports these run summaries alongside voluntary ratings, making feedback more useful for identifying balance patterns without adding gameplay telemetry. Domain tests cover the opt-in data shape and omission path. A browser test verifies that players can review an included report, edit it to remove the summary, and keep submission under their control.

Community court, ending screens and riot combat now load as separate chunks when those screens are first opened. The measured main JavaScript chunk fell from 534.62 kB to 495.05 kB (gzip 161.80 kB to 148.53 kB), below Vite's 500 kB warning threshold. Browser checks verify the community and ending chunks are absent during the opening and load when their screens open. Network transfer on slow mobile connections still needs field measurement.

The hearing controls now also load after the player chooses a hearing. The initial main chunk falls again from 495.05 kB to 440.77 kB (gzip 148.53 kB to 130.80 kB), while hearing styling moves to its own lazy chunk. A browser check verifies neither hearing chunk is requested on the title screen and both load before the first hearing becomes interactive. `npm run measure:mobile` makes three repeatable production-preview measurements at 390 × 844, 150 ms latency and 200 kbps. The median largest-contentful paint fell from 7.0 seconds on the previous live build to 5.7 seconds on the updated local build. This emulated network result is not a field measurement.

The 63-case docket and campaign engine now load with the first hearing instead of the title screen. The initial JavaScript chunk fell from 440.77 kB to 315.53 kB (gzip 130.80 kB to 105.61 kB). With HTML and CSS, the opening transferred 109,789 encoded bytes across three emulated runs. Median LCP fell from 5.7 to 4.7 seconds under the same mobile profile. Existing saves load the full docket before restoring their case. The browser suite passed all 56 tests, including portable-save import, multiple campaign weeks, and the opening-to-hearing transition.

The hearing now becomes interactive before the full docket finishes downloading. Dependencies used only for later-week story scenes, filed performances and optional evidence matching no longer block the first hearing. On the same emulated mobile connection, the start-to-first-question median fell from 3.4 to 2.4 seconds. The first hearing used 29,051 encoded bytes after the start action; the remaining docket data added 23,811 bytes in the background. The expanded 57-test Chromium suite passed, including a test that holds the docket request while completing the first verdict.

The axe audit now covers the title, settings, guided hearing, extreme verdict preview and filed performance. The new preview/performance path checks the 999-year sentence before and after stamping; all three accessibility browser tests pass with no WCAG 2.2 A/AA violations in the scanned states. This automated result does not replace VoiceOver, TalkBack or player sessions. The merged build also passed the full Chromium, Firefox and WebKit release matrix.

A live player-style run through the soup complaint found that cross examination could offer a literal “the record contains no such detail” version of the same clue. Cross examination now draws three distinct statement notes from the same case catalog used by the evidence locker. It still loads that catalog only when the player opens the panel. Coverage checks all 63 ordinary cases for three unique choices with the filed exhibit note present; a browser check rejects the giveaway fallback and confirms the bonus still persists. Targeted unit and Chromium checks pass.

The production check found that the three evidence slips could look unrelated without explaining Min's file shuffle. The panel now tells players that Min mixed slips from the docket, labels each one as a slip, and strips repeated “The evidence file reads” boilerplate. The nearby-note generator now recognizes more spatial opposites such as “underneath/above,” giving matching cases a plausible near-miss. Content tests cover all 63 cases and verify generated near-misses appear when available; the cross-examination browser test checks the new framing and still verifies the old giveaway is absent.

A second production-content audit found two defects in generated near-misses: “forgot to empty” became the ungrammatical “forgot to full,” and adding ten minutes to 11:59 produced 11:09. The generator now uses “forgot to fill” for that line and carries minute overflow into the hour. Case-level regressions cover both slips. The editorial score remains provisional; independent player feedback is still required.

The follow-up audit of all generated near-misses also found that the spatial rule changed “give me back my spoon” to “give me front my spoon.” That case now uses a plausible spoon/fork transcription mix-up. Case-level tests cover the corrected line and ensure the malformed version cannot return.

Riot bosses already had unique final patterns and one-use moves, but all five shared the same curtain defence. The one-use cover now becomes a boss-themed prop (quilt, filing drawer, invoice, deli menu or retired judge's robe) with matching combat text. It still protects two misses, preserving the existing balance. Tests check five distinct covers, the effect wording and the live deli-menu response.

The riot's changing threat and lane are now announced through a polite atomic status cue. The boss browser test checks the cue before and after an action and runs axe WCAG 2.2 A/AA scans with the riot open and the themed cover active. This automated scan does not replace screen-reader play sessions.

The first-hearing guide now names the optional evidence-match and cross-examination panels and tells players what each rewards: a prank hint or 10 bonus points. A browser regression checks the copy and the guided hearing remains axe-clean. Independent players are still needed to measure whether this improves discovery without cluttering the opening.

Each riot boss now opens with its own two-beat lane signature before the seeded middle phase and authored final pattern. The five signatures are unique, and the middle still varies across seeds for each boss. Unit checks cover all signatures and seeded variety; the two riot browser tests and type checks pass.

The merged 63-case docket now has a regression check that requires every Guilty, Acquit and Blame reaction to be distinct across cases. The runtime catalogue passed the check; it prevents a generic fallback from silently repeating as a filed punchline. Distinct wording still needs human review for laugh rate and fatigue.

The gallery reel now prefers the filed case's authored reaction and rotates family captions by case and finding, reducing exact repeats when a player chooses the same order again. A regression covers the four Hold cases in the docket. The feedback form also distinguishes a pre-play Community Court report from a completed hearing and leaves replay intent out of pre-play reports, so replay summaries are not contaminated by visitors who have not played. Human sessions are still needed to judge whether the added gallery variety feels fun rather than noisy.

The postcard now marks the third civic week as the story finale and calls later runs endless challenge mode. Council callbacks carry every prior decision from the preceding week, with a regression covering multiple decisions. This clarifies the narrative endpoint while preserving replayability; human sessions still need to confirm that players notice the distinction.

Generic sentencing replies now append short character-specific cues for recurring witnesses and officials, preserving the original order response. This is a voice distinction pass, not evidence that synthesized performances are emotionally distinct; human listening remains open.

Completed-run feedback can now anchor one comedy response to a filed case and tag it landed, flat or confusing. The summary keeps a respondent count and per-tag totals so a rewrite can target a specific case instead of relying on a global comedy average. This still depends on voluntary player reports.

The first targeted copy polish replaced two setup-only day-two prank lines with a clear turn or image: the LAND sign asks for a change of address, and the queue rope cuts in front. A content test guards those authored lines. This is an editorial improvement, not proof of laugh rate.

The voluntary feedback form now separates comedy from overall enjoyment and asks whether the returning campaign choice made sense. Both questions can be skipped; the feedback summarizer reports their respondent counts and reads alongside the examples rather than presenting small self-selected averages as representative. The live release matrix now includes this form on desktop and mobile. That extended run caught the ending desk waiting on its lazy-loaded chunk after the final verdict on mobile. The app now preloads that small desk from day six; a browser regression verifies the request begins before the finale. After deployment, all 12 production checks passed across desktop and 390 × 844 touch-enabled mobile, including both previously failing later-week endings. Emulated mobile still does not replace a physical-phone session.
