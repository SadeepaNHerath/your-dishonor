# Your Dishonor! · The People v. Lunch

A single-player courtroom comedy for desktop and mobile browsers. Hear absurd thefts and complaints, decide who pays, stamp an extravagant order, and survive the gallery when it riots. Follow the missing lunch hour through seven days and choose one of four endings.

## Run locally

Use Node.js 24 or newer and npm.

```sh
cd game
npm ci
npm run dev
```

Open the local URL printed by Vite. For the production build:

```sh
npm run build
npm run preview
```

## Play online

[Play the current Vercel production build](https://your-dishonor-ashen.vercel.app/).

## Play

Take the bench, read the testimony and exhibit, optionally question the witness, then choose a finding and order. The preview shows the responsible party, points and gallery heat before you stamp. At 100 heat, use the three lanes or keys 1–3 to restore order. Settings offer untimed riots, reduced motion, larger text, music, voices and sound effects with volume controls. Turn exhibits over, match evidence notes for a hint, preview the gallery response, replay dialogue and try the spring gavel after a verdict. The gallery reaction reel plays the previous day’s rulings and lets you revisit each day at the ending.

Progress is saved locally in IndexedDB. Use **Export record** to keep a portable JSON copy and **Settings → Import record** to restore it. Saves belong to the browser and site origin. The ending screen includes the case register, read-only appeals and locally generated spoiler-controlled share cards.

## Project

- `game/` contains the Svelte 5, Vite and TypeScript game.
- `game/src/domain/` holds scoring, dealing, laws, riot rules, appeals and save-independent logic.
- `game/src/content/` holds the case catalogue, day dialogue, reactions and story scenes.
- `game/src/views/` holds the courtroom, illustrated props and accessible controls.
- `game/src/platform/` handles IndexedDB, validation and opt-in Howler audio. Motion drives the stamp performance.
- `game/.storybook/` and the case preview stories provide a writer-facing component workshop.

Edit case content with the schema in `game/src/domain/content.ts`. Run the checks below after edits. Start the writer workshop with `npm run storybook` from `game/`.

## Verification

```sh
cd game
npm run check
npm test
npm run build
npm run test:smoke
npx playwright install chromium
npm run test:browser
npm run test:production
```

`test:production` runs the seven-day trial week, the audit and ballot week scenarios, and the ten-beat riot against the live Vercel build on desktop and a 390 × 844 touch-enabled mobile emulation. Later weeks start from isolated test saves. Playwright uses fresh temporary browser contexts, so it does not touch a player's saved game. Mobile emulation does not replace a physical-phone test.

For the full browser matrix:

```sh
npx playwright install chromium firefox webkit
PLAYWRIGHT_ALL_BROWSERS=1 npm run test:browser -- --workers=3
```

The suite covers all 1,890 case/finding/order combinations, 48 law pairings, 10,000 seeded weeks, save recovery, a complete playable week and automated accessibility checks. GitHub Actions runs the Chromium gate on pull requests and the three-engine suite on main and on manual dispatch. Automated accessibility checks complement real-device and screen-reader playtesting.

`npm run build-storybook` builds the separate writer workshop. Its output stays outside the game build.

## Design archive

The [latest play review](plan/07-play-review.md) rates the current changes. The [player review](plan/06-player-review.md) records five simulated sessions. Audio credits and regeneration instructions are in [Court audio](game/ASSETS.md). The [casting sheets](game/casting/README.md) cover recurring character performances.

The [story](plan/01-story.md), [docket](plan/02-docket.md), [play rules](plan/03-play.md), [engineering plan](plan/04-engineering.md) and [review](plan/05-review.md) preserve the design decisions. They contain ending spoilers. The standalone [planning board](index.html) is separate from the playable game. Its tooling lives in `tools/board/`.

The production project uses Vercel with `game/` as the root and `dist/` as the build output. Hosting and rollback notes are recorded in the [release review](plan/10-release-review.md).
