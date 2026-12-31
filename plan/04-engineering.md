# Engineering and release plan · Your Dishonor!

**Choose Svelte 5, Vite 8 and strict TypeScript for a static, single-player browser game.** Use layered SVG puppets, Motion for coordinated gags, Howler for sound and IndexedDB for saves. GitHub will hold one independently reversible change per feature. Connect Vercel only at release preparation.

**Scope** • Planning only. English first, portrait phones and keyboard desktops. No account, paid service, public leaderboard, runtime AI or server dependency during a loaded day. Original courtroom art and writing. Costs, frame times and pace estimates remain targets until measured. This decision supersedes the original vanilla TypeScript and Cloudflare proposal.

## Why this framework fits

Most of a week is 21 short conversations, decisions and receipts. A riot is ten lane choices with a defined clock. The hardest work is making hundreds of punchlines feel intentional while keeping buttons responsive and readable.

| Candidate | Best use here | Decision |
|---|---|---|
| [Svelte](https://svelte.dev/docs/svelte/overview) with [Vite’s Svelte TypeScript template](https://vite.dev/guide/) | One component per prop, witness and decision. Accessible document order and a shared preview for writers. | **Start here.** Render the whole game in one page. Keep the domain independent of Svelte. |
| [PixiJS](https://pixijs.com/8.x/guides/components/application) | Many moving sprites in the gallery or a busy riot. | Reserve for the stage only. Profile the same ten-beat trace first. Keep lane buttons, timing and text in HTML. |
| [Phaser](https://docs.phaser.io/phaser/concepts/scenes) | Camera, scene lifecycle, spatial combat, input and optional physics if a later version adds a walkable courtroom. | No spatial simulation is required by the current rules. Reconsider if movement and collisions determine hits. |
| SvelteKit or Next.js | Multiple public pages, server-rendered case pages or accounts. | Leave out of the initial single-screen game. Revisit only for a product requirement such as public profile URLs. |
| Vanilla DOM | Very small throwaway experiments. | Keep the existing board independent. Use components for repeated panels, character states and accessible dialogs in production. |

**Renderer decision test.** On a named mid-range Android device, run the same ten-beat riot three times with full art, then with particles and filters removed. Record frame intervals, input delays, memory after five remounts and transferred bytes. If p95 stays above 20 ms and profiling attributes that to drawing, compare a lazy Pixi stage under the same conditions. Adopt only if it passes the budget and preserves the silent, reduced-motion and no-canvas paths. Never ship two full interactive scenes. If input, storage or layout is the bottleneck, fix that first.

## Reusable toolkit

| Area | Adopt and reuse | Application to this game |
|---|---|---|
| Components | Svelte 5, scoped CSS, native controls, [Bits UI Dialog](https://bits-ui.com/docs/components/dialog) if the order tray needs modal focus handling | Keep the stamp, testimony and heat meter custom. Use [Lucide for Svelte](https://lucide.dev/guide/packages/lucide-svelte) for a few utilities such as sound, settings and replay, with visible names. |
| Motion | CSS for simple feedback, [Motion hybrid animate](https://motion.dev/docs/animate) for multi-step SVG timelines | One cancellable sequence per performance. For example, drop stamp, compress paper, launch wig, pause for comeback. End each sequence in a stable still on skip or reduced motion. |
| Sound | [Howler](https://github.com/goldfire/howler.js) and its TypeScript types, [ZzFX](https://github.com/KilledByAPixel/ZzFX) as an optional offline effect designer | Export original springs and beeps to files. Combine with recorded paper and gavel sounds, group by cue and cap simultaneous voices. Load after sound opt-in. No second live audio engine. |
| Core and saves | Pure TypeScript transitions, [idb](https://github.com/jakearchibald/idb) for IndexedDB | One run, one archive and one settings record. Wait for transaction completion before promising persistence. No separate global state framework or database service. |
| Case writing | [Zod 4](https://zod.dev/json-schema) with JSON Schema export and [Storybook for Svelte and Vite](https://storybook.js.org/docs/get-started/frameworks/svelte-vite) | Offer editor completion for a case file. Use [Controls](https://storybook.js.org/docs/essentials/controls) for case, finding, order, law and motion setting. Reuse actual game components. Keep Storybook and bulk validation out of production. |
| Art | Layered SVG, compressed WebP backdrops and [SVGO](https://svgo.dev/docs/introduction/) | Retain rig handles, viewBox, gradients and accessible descriptions. Prefix IDs for repeated puppets. Compare frames before and after optimisation. |
| Verification | [Vitest](https://vitest.dev/guide/), [fast-check](https://fast-check.dev/docs/introduction/), [Playwright with axe](https://playwright.dev/docs/accessibility-testing) | Run examples and generated event sequences, deterministic screenshot checks and keyboard flows. Confirm focus, cue timing and jokes with real people. |

### Version policy

A read-only npm registry check on 31 December 2026 produced these candidate versions. They are a planning snapshot. No install, resolved lockfile or application build was attempted.

* **Build** • [Node 24 LTS](https://nodejs.org/en/about/previous-releases), npm, Svelte 5.64.0, Vite 8.4.6, official Svelte plugin 7.4.0 and svelte-check 4.8.2. Use a supported Node 24 patch in development and CI. Match the [Vercel Node major](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) later.
* **Type compatibility** • Start with TypeScript 6.0.3, ESLint 10, typescript-eslint 8.79.0, eslint-plugin-svelte 3 and Prettier 3 with prettier-plugin-svelte 4. The registry offered TypeScript 7.1.2, but [typescript-eslint’s primary dependency range](https://typescript-eslint.io/users/dependency-versions/) stops below 6.1. Recheck at kickoff. Keep one compiler until the toolchain supports the upgrade together. Run separate framework checks and strict type checks because [Vite transpiles TypeScript](https://vite.dev/guide/features.html#typescript).
* **Runtime and development** • Candidate Motion 15, Howler 2.2, idb 8, Zod 4, Storybook and its Svelte adapter 11.1, Vitest 5.1, fast-check 5, Playwright 1.66 and axe Playwright 4.14. Add each with its first feature. Resolve exact compatible patches and commit the lockfile with that change. Verify peer dependencies, licences, build, tests and bundle size before adopting updates. No forced peer overrides.
* **Dependency limit** • Each library needs a named use, a measured cost and a removal path. Keep CSV editors, remote content services, a second narrative interpreter, analytics SDKs and PWA caching outside the initial scope. Check package updates in separate maintenance PRs. Track each third-party asset’s author, source, terms, permitted edits and required credit before inclusion.

## One project with separate outputs

The current root contains an offline planning board, scripts for that board and spoiler-heavy design documents. Keep those intact. At implementation time place the standalone game package in **game/** with its own manifest, lockfile and build output. No monorepo framework is required. The paths below are proposed paths inside that package. Only **game/dist/** is intended to ship. Keep writer tools, source art, fixtures, tests and planning documents outside the public build.

**Data flow** • A labelled control emits an intent. A pure transition calculates the next state and immutable receipt. The coordinator serialises saves, then releases the result to the Svelte screen and its animation and sound cues. A failed save switches to visible temporary mode with an export option. Keep input feedback immediate. Never delay or invalidate a timed hit because a write or animation took longer than expected.

**Reusable parts** • Hearing frame, exhibit flip, testimony, prank buttons, responsible-party preview, order tray, stamp, receipt, reaction theatre, law card, lane panel and closing newspaper. Preview each with short text, long names, high heat, large text and muted motion. Keep string references and rig slots separate so art and writing can change independently.

## Boundaries

* **content/** holds briefs promoted into tagged JSON. **src/domain/** owns deterministic dealing, prank resolution, scoring, laws, riot beats, endings. Never reads a clock, storage or document. **src/views/** renders the bench, evidence, stamping, theatre, riot and archive. **src/platform/** wraps persistence, audio, visibility, motion, inputs, timing and optional local share image. **tests/** keeps golden traces, migrations and browsers.
* Flow = start → deal → opening → reveal → optional press/prank → preview → stamp → reaction → optional riot → file → next slot / statute / trial choice and disposition → credits. At trial pick the law response after the riot. Preview is a pure selector using the same scorer as commit. A receipt freezes the inputs, chosen order, target, previous heat, clamped heat, terms, lines, invoked law if any and riot seed. Save the starting streak, previous order ID and order-use counts with the receipt for a read-only appeal. The later enactment references the C receipt. Never rewrite that receipt. Store the picked offers, opening progress, prank (skip, hit or miss) and B invocation before revealing outcomes. Key stamps and one-time archive increments by runId/day/slot. File even if the player exits during the reaction. Disallow duplicate events by expected phase, revision and event ID. No duplicate stamp action outside preview. Lock the control during commit.
* A run stores runId, week-start archive counts, formatVersion, contentVersion, rulesVersion, seed, PRNG state, day, slot, current offers, phase, selected card, flags, heat, TP, streak, previous order, laws, receipts, riot state, ending and revision. Seeded shuffle with stable ID sorting and separate riot stream. Persist drawn offers. Tests inject seed and event sequence. Animation and audio cannot alter results. Timed input passes a monotonic elapsed value to the reducer. No frame-rate-dependent hits. In milliseconds from cue start, ignore [0,1400), accept the first input in [1400,2200), resolve a miss at 2200 if still open. Ignore key repeats and activate via one input path per gesture. Use the sampled monotonic handler time for both expiry and activation. Commit one result per receipt and beat index, with hit total and combo length, before the next cue. Blur and visibility loss pause immediately, restore the same unresolved beat from cue start on explicit resume. Untimed mode removes expiry.
* Write state and archive discoveries in one readwrite transaction, await completion, then show “Saved”. Compare revision in the same transaction to catch a stale tab. Offer reload on conflict. On failed writes keep current state in memory with persistent warning and export. Resume a committed verdict at the reaction, never restamp. Resume riot at start of next unresolved beat. Export contains only bounded game data. Validate size, version, enum IDs, ranges and references. Reject unknown future versions without overwriting. Keep prior generation backup before migration. Render normal escaped Svelte text bindings for content. Keep author text out of raw HTML.
* First release supports only its own format. Before any update guarantee a tested migration or retain both compatible rules and a data pack for unfinished weeks. Exercise upgrades and rollback on a midweek save. When downgrading is unsupported, preserve the original slot and allow export. Cache hashed assets long and HTML briefly. No service worker until tested offline install is required. Load core and day one first. Warm later packs while reading. Show the next day’s readiness, save before crossing the boundary and offer retry on failure. Cold reload can require a network connection. Show retry if an asset is missing, replace optional art with captioned placeholders. Do not evict assets a running version needs during deploy.

## Content contract

One case carries id/day/slot, cast with typed filer, accused and gold subject, title, claim, defence, exhibit and alt text, required clue if C, press hint, best prank and three replies, gold order, cameo prop, finding-specific comebacks, optional override for a finding/order pair, featured order ID and complete gold preview for each finding. Reuse ten first-order callbacks, one per order family. Priority is exact override → finding line + order vignette. One universal performance for each of ten orders. Each law has text, prop, B interrupt, honour and tear lines. This avoids writing 1,890 bespoke verdict scenes. Produce a local phone-width writer preview with case, finding, order and law selectors. Validate 63 × 3 × 10 = 1,890 verdicts plus 6 × 4 × 2 = 48 eligible B/law combinations. Validate ID uniqueness, slot/day counts, references, fallback matrix, valid tokens, lengths and missing alt text. Snapshot the generated copy for writers. No per-case logic inside views. Each content batch must supply fixture data and pass the same validator. During development validate only included cases plus declared fixtures. Require full counts for release. Keep solution keys, remaining cases and developer selectors out of the normal interface. Local content can be inspected by anyone who downloads the build.

## Budgets and tests

Target core JS ≤150 KiB gzip, first playable ≤1.5 MiB compressed transfer, first interactive choice within 3 s at simulated 6 Mbps/150 ms with 4× CPU slowdown. Measure cold. Target 60 fps on a mid-range Android, investigate p95 frame intervals above 20 ms in a riot. Fit 320 CSS px width through desktop, 200% text zoom, large targets (48 CSS px), readable contrast, focus return, screen reader order and live result summaries. No horizontal scroll for gameplay. Prevent keyboard repeat, touch double activation and focus loss on rerender. Pause on visibility changes, expose untimed and skip before the first beat.

Release checks include Monday golden path and riot branch, repeated order zero, heat 95/100 (increments are five), clamp below zero, law tie, all endings, refresh mid-commit, back/forward restore, double tap, private mode, stale revision, corrupt export, large fonts and muted motion. Test loss of network at the day transition, old asset versions, fallback when art fails, early and boundary inputs, timeout races, refreshed verdict → riot → statute or trial, and closure at every persisted event. Complete a hearing and untimed riot with VoiceOver on iOS Safari and TalkBack on Android Chrome. Run 10,000 quick seeded simulations and a full keyboard run. Check all slots reachable over four weeks, no skipped clues, credit totals, exact resume and no looping screens. Run physical devices on slow connection and rotate during a riot. No analytics by default. Use observed playtests with consent.

## GitHub delivery plan

**Future workflow.** The workspace has no Git repository or configured remote. Once implementation is authorised, confirm the destination and visibility before publishing the spoiler-heavy material. Default proposal is a private GitHub repository. Record the approved planning baseline separately from the first game commit. No current step needs a remote, branch, issue, push or deployment.

1. **One issue and one short-lived branch per feature.** Use [GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow). For example, F06 uses the branch feat/f06-stamp and the PR title “Stamp a verdict exactly once”. Branch from current main. Reference the case IDs, expected experience, testing and scope exclusions in the issue.
2. **Commit as the feature is built.** Keep coherent steps together, including tests. For F06, the steps are “Freeze the projected receipt”, “Connect stamp and keyboard controls” and “Cover rapid taps and repeated key events”. Push to the feature branch during development. Keep unrelated refactors and dependency upgrades separate.
3. **Review a working change.** Include what changed for players, a deterministic fixture, acceptance results, a phone screenshot or short recording if visual, compressed-size change and any save-format impact. For a solo developer use the same checklist without requiring an unavailable second reviewer.
4. **One reversible main commit per feature.** Use [squash merging](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/configuring-commit-squashing-for-pull-requests) with a descriptive PR title and issue link. Use [required checks on main](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches) where the account plan allows. Otherwise apply the same gates manually. Revert a faulty feature through a focused PR. Keep compatible save readers during rollback. Never rewrite shared history.
5. **Automate verification.** [GitHub Actions](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs) should run a clean locked install in game/, format and lint checks, Svelte and TypeScript checks, schema checks, unit tests, production build, size report and Chromium smoke tests on every game PR. Exercise all three browser engines and 10,000 seeded weeks on release candidates and changes to timing, persistence or dealing. Use bounded fixtures until the campaign exists. Run the planning-board checks separately when its inputs change. No hosting credentials are needed for CI.

## Ordered feature backlog

Each row is a proposed PR and main commit unless a range is shown. The displayed order is a safe dependency order. Every row carries its own tests. Do not defer recovery, keyboard support or phone layout to the end.

### Milestone 0 · Read the room

Before the first game PR, read the Monday script with five target players and use the existing verdict lab. Ask them who pays, when the riot begins and which order they would show a friend. Aim for four of five to understand target and risk. Test a visible Fit label against a hidden hint. Record confusion and revisions. Use these observations to revise the opening. Measure repeat play separately.

### Milestone 1 · First playable court

ID | Feature commit | Acceptance test
---|---|---
F01 | Establish the Svelte game package and CI | Fresh checkout produces a standalone build. The planning board remains separate. |
F02 | Introduce case schema and writer preview | A11 loads at phone width. A missing exhibit, bad target or invalid fit fails with a named file and field. |
F03 | Build a responsive witness stand | Navigate the opening and settings at 320 px and 200% text size. Skip, return focus and disable motion before the opening. |
F04 | Hear the sandwich theft | Exhibit, Press and all three pranks work. Skip and miss are distinct. A reply can happen only once. |
F05 | Preview all ten orders | Show the exact payer, stage instruction, projected TP, heat and riot for each of the 30 finding/order pairs. |
F06 | Stamp a verdict exactly once | One input sequence gives one immutable receipt regardless of double taps. The A11 example reaches 115 TP and 50 heat. |
F07 | Resume or export a saved hearing | Refresh after prank and stamp, stale tab, blocked storage and invalid imports cannot duplicate points or destroy the previous slot. |
F08 | Perform the first verdict | A paper puppet, a signature sound and a still alternative play from the same receipt. Skip never changes score. |
F09 | Finish the soup and bell hearings | Monday reaches 380 TP and 80 heat or 345 TP and a riot at 100. Flipping the receipt reveals the mandatory clue. |
F10 | Fight the gallery | All ten beats, combo, last hand, assist, skip and reload work. Test early, exact and late presses. Reset heat once. |
F11 | Make a law come back on Tuesday | Either C1 law changes B21. Invocation expires once. For this slice only, jump to B21 from a labelled test fixture, preserving the final game's A21 slot. |
F12 | Bring a confiscated prop back to court | The first order changes a later sight gag and one witness line. The transcript and reduced-motion version deliver the same joke. |

**Exit gate** • Use five new players. Four should stamp unaided within a minute, three should voluntarily try a different ruling and at least three should recognise what came back from Monday. Collect confusion, device timings and actual authoring hours. If they optimise without laughing, change the gag or the prompts before producing more content. Tag a passing build v0.1.0.

### Milestone 2 · A complete week

ID | Feature commit | Acceptance test
---|---|---
F13 | Deal cases and preserve weekly progress | Independent deterministic dealing and riot streams. No repeat before exhaustion. Restore the same offers after reload. |
F14 | Reveal Quill’s private afternoons | Complete Tuesday and Wednesday, including crew wages and the watermark. Both clues survive a skipped prank. |
F15 | Expose the carbon copies | Thursday and Friday reveal Nell’s limited promise and five used carbons. Her finding changes Sunday’s breakfast tin. |
F16 | Repossess the judge’s chair | Saturday’s auction, the remaining law options and first Sunday petitions run through the ordinary hearing flow. |
F17 | Put the player on trial | Play back the first order, select the hottest law with oldest tie-break, respect all three targets and resume mid-finale. |
F18 | Resolve noon and open the register | All four endings and postcards, riot tags, records and replay work. Each ending is reachable without a score threshold. |

**Exit gate** • Play all 21 hearings with one A and one B per day plus seven anchors. Ask players who stole noon, how the clock paid the crew and which decision they would change. Verify a keyboard-only week and one on a real phone. Re-estimate remaining writing and art. Tag v0.2.0.

### Milestone 3 · Variety, polish and release

ID | Feature commit | Acceptance test
---|---|---
F19–F25 | Seven separate day packs, Monday through Sunday | Add three thefts and three complaints per PR, with law coverage where applicable and writer sign-off. Four completed weeks discover all 63. |
F26 | Make the gallery remember your rulings | Run the recurring prop, riot skin and headline checks across all ten order families. No clue or button is obscured. |
F27 | Add the appeal replay and optional local challenge | Compare one changed ruling and optionally export its newspaper card without touching the main save or best score. Cut this PR first if the timebox slips. |
F28 | Finalise accessible performance and audio | Verify VoiceOver, TalkBack, low-motion scenes, sound opt-in and recovery. Pass frame, transfer and slow-network checks. |
F29 | Qualify the release candidate | Validate 1,890 combinations and 48 law pairings, preserve old saves in both directions, check attribution and close release-blocking bugs. |
F30 | Prepare Vercel release settings and runbook | Only at the hosting milestone. Prove the correct root, preview isolation, stable production origin, smoke test, archive recovery and rollback on a candidate. |

**Schedule estimate** • One experienced web developer with part-time writing and art support. Allow 2–3 days for the table read, 12–18 developer days for the slice, 10–15 for the rest of the week and 15–25 for the extra cases, polish and release preparation. Total engineering estimate is 37–58 developer days, plus the table read, final asset production and feedback delays. The larger slice allowance covers framework setup, writer tooling, accessibility, persistence and the returning prop. Reforecast after F12. Cut the optional replay mode, extra costumes and share-image export before cutting save integrity, readable reactions or the finale.

**Writing estimate** • Track the time for at least 189 prank responses, 189 finding responses, 189 gold previews, 63 gold instructions, 36 law reactions, ten first-order callbacks and seven story anchors. Count reusable lines separately from bespoke art. Use measured ordinary-case and anchor rates from the slice to schedule the remaining content. Review all 42 variants only after the first week proves replay is interesting.

## Hosting later on Vercel

* **Before hosting** • Build and test locally and on GitHub. The board at the repository root contains the mystery solution. Do not connect the repo root as the site.
* **When ready** • Set project root to game/, [framework preset Vite](https://vercel.com/docs/frameworks/frontend/vite), Node 24.x, clean install with npm ci, build command npm run build, output [dist](https://vite.dev/guide/static-deploy.html). Use a single page and optional hash navigation, with no path-based deep links initially. Check the output for developer fixtures, Storybook, raw source files and planning documents.
* **Release control** • On first connection use an approved release candidate. Choose a dedicated production branch named release for [Vercel’s GitHub integration](https://vercel.com/docs/git/vercel-for-github). Keep feature PRs and main on previews. Move only a tested candidate to release through a release PR. Treat that merge as publication. Record the Git SHA, Vercel deployment ID, domain and data versions. Smoke-test the actual production build. [Preview promotion can rebuild](https://vercel.com/docs/deployments/promoting-a-deployment), so source equivalence alone is insufficient.
* **Saves and updates** • Pick one stable production hostname before inviting players. [IndexedDB is origin-scoped](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API). A save on a preview URL will not follow the player to another host. Keep export and import available. Include all seven days of versioned text and logic with the game shell if budget permits, lazy-load optional scene art and sound, and save before each boundary. For a stale asset request use a captioned fallback or safe reload to a compatible version. Never drop progress to clear a cache.
* **Rollback rehearsal** • Before v1.0.0, test a midweek save from both directions across two candidates. If a release fails, use [Instant Rollback](https://vercel.com/docs/instant-rollback) to the prior eligible deployment, check domain assignment and restore the known-good Git history with a revert PR. A deployment rollback does not undo player storage. Preserve and export newer records if an older client cannot read them. Verify automatic domain assignment before the next planned release.
