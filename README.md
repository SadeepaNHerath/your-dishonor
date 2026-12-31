# Your Dishonor! · The People v. Lunch

Open [the interactive game plan](index.html) directly in a browser. It works offline. Explore 63 case briefs under **63 cases**, or change the three Monday rulings in **Verdict lab** and try to start a riot. The calculator previews scoring only. It does not run the campaign or combat.

## Recommended production stack

The [engineering plan and 30 proposed GitHub changes](plan/04-engineering.md) cover **Svelte 5, Vite 8 and strict TypeScript**, Motion, Howler, IndexedDB and the writer preview. See the Engineering tab for the framework comparison, package compatibility, merge gates and later Vercel setup. The [gameplay plan](plan/03-play.md) adds recurring props, reactive headlines and an optional pass-the-device appeal. These are plans for development. The current board remains a paper model.

## Design sources

- [Story, characters, finale and four endings](plan/01-story.md)
- [Complete docket, evidence, gold orders and suggested punishments](plan/02-docket.md)
- [Rules, points, gavel combat, Monday script and presentation](plan/03-play.md)
- [Engineering decisions, delivery estimates and tests](plan/04-engineering.md)
- [Four independent AI reviews, revisions and balance comparison](plan/05-review.md)

The recommended first development milestone after a table read is a four-hearing slice. Prove Monday, the first riot, and Tuesday's first invocation of a law before committing to the full set of variants. The campaign and engineering choices are proposals. No game project or public deployment has been created.

## Maintaining the planning board

The standalone HTML is generated from the Markdown and the files in tools/board. Change the sources, then rebuild. The order of the ten rows in the rules table maps to the keys in scoring.mjs. Keep IDs and columns stable. The tooling is separate from the proposed game stack.

```sh
cd tools/board
npm ci
npm run build
npx playwright install chromium --only-shell
npm test
```

The build checks the docket and Monday scores and prints the four-strategy comparison. The browser tests check the planning board in Chromium at four viewport widths. These checks do not replace game playtesting.
