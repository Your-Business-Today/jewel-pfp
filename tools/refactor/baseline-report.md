# Refactor audit — baseline v3, after round 2

Generated 2026-12-07 from refactor/round-2, replacing the v2 baseline (itself adopted at the start of this round from drift; v1 was round 1's).

The widgets' designs: not set up. No design index (`docs/design/widgets.json`) and no site definition exist, because `rules.json` names no widget catalogue; the site has never been checked against the brand or its widgets against their sheets. The sentences that run them are the `widget-design` skill's *"Check the site against the brand"* and *"Check the widgets against their designs"*. This round reports that and runs neither.

## Headline
Code quality score 96.4% → 100.0%. **0 of 224 source files are over the 100-line limit (0.0%)**; the longest file is `src/lib/services.js` at 93 lines (was 133).

The 96.4% start is itself the finding: until this round the audit read only `*.ts` and `*.svelte`, while the site is written in JavaScript, so 136 `.js` files and 4,551 lines (the door set, the admin server code, the content model) had never been measured. Round 1's 100% was 77 of the 213 source files.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **100.0%** | **60** | |
| Files over the line limit | 0 in 224 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 268 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 146 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0 | 100.0% | 8 | 20 |
| Explanatory comment lines | 0 in 7.13 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 7.13 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 323 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 7.13 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 7.13 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Overlong function names | 0 in 268 functions | 100.0% | 4 | 10% of functions |
| **Design pattern file count** | | **100.0%** | **10** | |
| Files the patterns predict but are missing | 0 in 13 predicted files | 100.0% | 10 | 50% of predicted files |
| Entities outside their expected file count | not measured | not measured | — | 50% of entities |
| **Prose** | | **100.0%** | **20** | |
| Conditions with calls tangled inside calls | 0 in 146 branches | 100.0% | 8 | 25% of branches |
| Conditions compared to a raw literal | 0 in 146 branches | 100.0% | 6 | 25% of branches |
| Accessor names that want to be a property | 0 in 268 functions | 100.0% | 6 | 10% of functions |
| **Widget adoption** | | **not measured** | **0** | |
| Markup written by hand where a widget should be | not measured | not measured | — | 50% of widget slots |
| **Input validation** | | **not measured** | **0** | |
| Doors that write without checking their input against the columns | not measured | not measured | — | 50% of write doors |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 224, totalLines: 7135, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 268, elseBlocks: 0, ifBlocks: 146, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 0, duplicatedLines: 0, totalLines: 7027, duplicatedPercentage: 0.0 |
| naming | bannedAbbreviationHits: 0, unprefixedBooleans: 5 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 194, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 268 |
| designPatterns | roleFamilies: 5, predictedFiles: 13, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 19, components: 55, orphanComponents: 0, averagePageLines: 44 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 6, limitedColumns: 0, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| fileAreas | totalFiles: 411, tooling: 126, shared: 106, frontend: 83, backend: 40, tests: 21, docs: 18, infrastructure: 13, database: 3, api: 1 |

## Round 2 — the audit reads the JavaScript, and what it found is put right
The round's first commit widened `sourceGlobs` and `indentedFileGlobs` in `rules.json` to `src/**/*.js` and adopted that reading as baseline v2 (*adopted from drift: the site's JavaScript was never measured*). The plan that reading wrote had six steps; all six were taken, in order. Behaviour is unchanged: `npm run check` and `npm run build` pass, and every public page and the door set explainer were opened in a headless browser with no console errors, the door set drawn, a part chosen and the gaps shown.

- **Divide `src/lib/services.js` 133 → 93**: the services stay; the accreditations move verbatim to `src/lib/accreditations.js` and the site, contact and company details to `src/lib/company.js`. Seven importers repointed; `PROJECT.md` names the three files.
- **Conditions with calls tangled inside calls 7 → 0**: the legacy booking redirect, the privacy text's list entries and list and table writing, the door set's part focus, the login guard, the old login-attempt purge (now `forgetOldAttempts`, still inside its try) and the page-text filter each name what they test before the line that tests it.
- **Conditions compared to a raw literal 1 → 0**: the login guard compares the request method to `pageReadMethod`.
- **Long member chain lines 35 → 0**: the door set's meshes turn with three.js's own `rotateX`/`rotateY`/`rotateZ` and a named `quarterTurn` (`src/lib/doorset/angles.js`), identical on the freshly made meshes they apply to; part keys, opacity and outlines go into `userData` through `Object.assign`; part visibility asks `suitsChoices`; the picker reads a hit's key through `partKeyOf`; the swing and service rows destructure what they use; the enquiry email's host is `siteHost`. Where the object is three.js's (rotation, position), a named local was the fallback.
- **Explanatory comment lines 28 → 0**: all 28 were `// @ts-nocheck — three.js ships no types …`. The pragma has to stay while three.js has no types, so its explanatory tail came off and `// @ts-nocheck` is recorded as a directive under `commentMarkers.documentation`. The real fix, `@types/three`, would be a new dependency, which a round does not add.
- **Functions over the line limit 2 → 0**: `createOrbit` 46 → 18, its easing, camera placing, aiming and turning now functions of their own; `createDoorsetScene` 76 → 20, now composed of a viewport (`viewport.js`), a door set model that eases its own explode and highlight (`doorsetModel.js`), a camera rig (`cameraRig.js`), a render loop (`renderLoop.js`) and the controls the canvas uses (`sceneControls.js`).
- **Put back**: nothing.
- **Held**: else blocks 0, duplication 0%, inline hex colours 0, orphan components and functions 0, deeply indented lines 0, overlong function names 0, glued accessor names 0, predicted files missing 0.
- **Division signature**: none left standing. Mid-round `parts.js` and `blockText.js` crossed 100 lines when their chains and conditions were named; the highlight moved to `doorset/highlight.js` and the text writer to `documents/textFromBlocks.js`, with the shared marks in `documents/blockMarks.js`.

## The journey so far
| Figure | v1 | v2 | v3 |
| --- | --- | --- | --- |
| Code quality score | 100.0% (77 files read) | 96.4% (213 read) | **100.0%** (224 read) |
| Worst file | within limit | 133 | **within limit (93)** |
| Average page length | 44 | 44 | **44** |
| Duplication | 0% | 0% | **0%** |
| Else blocks | 0 | 0 | **0** |
| Functions over the limit | 0 | 2 | **0** |
| Files over the limit | 0 | 1 | **0** |

## Worst files by length
All files are within the limit. The longest:

| File | Lines |
| --- | --- |
| src/lib/services.js | 93 |
| src/routes/services/+page.svelte | 89 |
| src/lib/components/doorset/DoorsetCanvas.svelte | 88 |
| src/lib/server/database/rowWrites.js | 86 |
| src/lib/server/admin/orderedList.js | 80 |
| src/lib/components/contact/EnquiryForm.svelte | 78 |
| src/routes/door-explainer/+page.svelte | 77 |
| src/lib/doorset/meshes.js | 77 |
| src/lib/content/documents/kinds.js | 72 |
| src/routes/book/thank-you/+page.svelte | 70 |
| src/lib/doorset/orbit.js | 69 |
| src/lib/doorset/anatomy.js | 68 |
| src/lib/doorset/parts.js | 66 |
| src/lib/components/book/BookingPanel.svelte | 62 |
| src/routes/admin/documents/[document]/+page.server.js | 59 |

## Next round, named
The new plan has no steps: every scored figure is at zero. Two readings still measure nothing here, and the next round should know it: the widget adoption figures (no widget catalogue in `rules.json`) and input validation, which finds no write doors in SvelteKit's `+page.server.js` actions although the admin and the contact form write to Supabase. The worst file is `src/lib/services.js` at 93 lines, all data.
