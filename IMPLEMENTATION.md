# Implementation record

The playable week and local release checks are complete. F19–F37 add authored side-case dialogue, reactive newspapers, appeals, illustrated exhibits and riots, share cards, evidence maps, audio controls, release tests, bespoke reactions, order art and writer documentation. Hosting remains deferred. See README.md for current commands.

## Historical feature log


The complete approved scope remains in plan/04-engineering.md, F01–F29. Hosting F30 is deferred at the user's request.

Repository is private at https://github.com/SadeepaNHerath/your-dishonor. The approved design baseline passed the board's four-width browser checks before its first commit.

F01 establishes the Svelte package, strict TypeScript, production-output check and Node 24 GitHub workflow. Continue with F02 case schemas and writer preview, then the responsive stage and individual mechanics. Tests must run before each feature commit. Use short-lived branches and squash feature PRs.

The initial title screen is a development placeholder. Full campaign, gameplay, animation, audio and save system remain to implement. No human playtesting or physical-device validation has occurred. Do not report the game complete until the whole campaign and all required features are verified.

Visual direction for the production stage
- Ink #29203e, paper #fffae9, wood #bc6248, brass #ffd65d, lilac #c6b5fc, wax #aa2c28.
- Avenir/Arial bold for decisions and placards. Georgia for dialogue and formal documents.
- Desktop keeps the witness stage above the judge's desk with evidence and decisions beside it. Phone stacks witness, dialogue and the current choice.
- The oversized stamp, moving wig and missing clock wedge carry the identity. Repeated generic cards will be replaced with physical desk objects.
- Motion responds to player choices. Every gag has a still and text equivalent.

Next steps
1. Verify and merge F01.
2. Introduce Zod case schema and actual Monday script, reusable witness/dialogue components and Storybook.
3. Follow the approved feature backlog through all 63 case briefs and four endings.

F01 merged after local checks and GitHub CI passed. F02 adds the strict case contract, ten order definitions, Monday's three complete scripts and a Storybook writer preview. Six tests cover 90 verdict combinations, invalid evidence, targets and suggested orders, missing story clues and duplicate IDs. Svelte check, game build and Storybook build passed. A Chromium check at 390 px confirmed A11 and its gold target render in the preview. Storybook's large development bundles remain outside game/dist.

F02 merged after GitHub CI passed. F03 replaces the placeholder with an original SVG courtroom, reusable characters, the scripted six-line opening, skip/replay and an accessible native settings dialog. Four production-browser tests cover 320, 390 and 1280 px, keyboard focus, dialog Escape, large text, reduced motion and opening navigation. Svelte reports zero warnings. Visual inspection confirmed the desktop composition. Settings are in-memory until F07. Gameplay after the opening remains the next feature.

F04 connects A11 to the stage with claim, defence, evidence, optional questioning and exactly one prank. Ten unit tests and five browser tests pass with zero Svelte diagnostics. Outcomes distinguish Hit, Miss and Skip. F03 CI was still queued during this feature, so F04 is stacked against F03 until its CI finishes.

F05 adds all ten order previews and all three liable parties. The pure scorer implements fit, repeats, taper, prank, law, brink and streak terms. Thirteen unit tests cover approved Monday scores and all targets. Six browser tests verify the 115-point first verdict, heat and changing the payer. No stamp commit is exposed until F06.

F06 adds immutable, idempotent receipts and the animated stamp. Fourteen unit tests and seven browser tests passed locally. GitHub checks for F03–F05 reported browser timeouts on Linux. Investigating the shared CI issue before merging those features.

F07 adds IndexedDB storage, revision conflict protection, portable JSON and save status. A browser test exposed a stale Saved indicator during queued writes. The indicator now waits for the latest write, and reload preserves the stamped receipt. Save recovery currently supports version 1.

F08 adds a Motion stamp and prop performance with reduced-motion support. Original synthesized stamp, paper and spring sounds use Howler and start muted. Fifteen unit tests and eight browser tests passed. GitHub checks for F06 and F07 passed after the stable hover fix.

F09 adds the full 63-case content catalogue, deterministic weekly dealing and the Monday sequence. Four-week discovery tests cover both folder choices. The remaining case dialogue uses a first editorial pass and needs a comedy revision. Seventeen unit and nine browser tests passed, including the mandatory bell clue.

F10 adds a ten-beat gavel riot with timed and untimed play, keyboard lanes, pause, combo tracking and saved progress. The browser test triggers a riot through real verdicts and completes all ten beats. Nineteen unit tests and the targeted browser test passed.

F11 adds the twelve statutes, six choices and one-use invocation in the following complaint. The Tuesday browser test confirms the Monday bell law returns and adds 20 TP. Twenty unit tests and targeted browser tests passed.

F12 adds an evidence locker and ten returning prop jokes keyed to the first order. Sunday opens the callback automatically. The player can inspect it on earlier days.

F13 preserves the current screen with the campaign snapshot, including folder and statute selection. Seeded simulations cover 200 complete weeks. Twenty-two unit tests and a clean type check passed.

F14–F16 add the seven story scenes, including the ferry wage, private rain, flood promise, carbon copies, auction and Sunday testimony. Scenes can be skipped and the mandatory evidence remains available. The three campaign browser tests passed.

F17 adds the Sunday trial, the hottest statute with earliest tie break, the first-order callback and Thursday's breakfast response. A full browser week reaches the trial and disposition. Twenty-three unit tests passed.

F18 adds four final orders, ending postcards, the case register, best score and replay. The full-week browser test files the breakfast ending and starts another week. Twenty-four unit tests passed.
