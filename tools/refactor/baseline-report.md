# Refactor audit

Generated 2026-12-21 01:53 UTC.

## Headline

**Code quality score 100.0%.** **0 of 224 source files are over the 100-line limit (0.0%)**; the worst file is 0 lines.

## Code quality score

| Element | Reading | Score | Weight | 0% at |
| --- | --- | --- | --- | --- |
| **Standard baseline checks** | | **100.0%** | **60** | |
| Files over the line limit | 0 in 224 files | 100.0% | 10 | 50% of files |
| Worst file, in limits over | 0 | 100.0% | 5 | 9 |
| Functions over the line limit | 0 in 268 functions | 100.0% | 8 | 25% of functions |
| Else blocks | 0 in 146 branches | 100.0% | 5 | 50% of branches |
| Duplication % | 0 | 100.0% | 8 | 20 |
| Explanatory comment lines | 0 in 7.14 thousand lines | 100.0% | 4 | 50 per thousand lines |
| Inline magic values | 0 in 7.14 thousand lines | 100.0% | 4 | 20 per thousand lines |
| Orphan components and functions | 0 in 323 components and functions | 100.0% | 4 | 10% of components and functions |
| Long member chain lines | 0 in 7.14 thousand lines | 100.0% | 4 | 30 per thousand lines |
| Deeply indented lines | 0 in 7.14 thousand lines | 100.0% | 4 | 30 per thousand lines |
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
| **Connector coverage** | | **not measured** | **0** | |
| Commands the site offers that the connector does not | not measured | not measured | — | 50% of site commands |
| Commands the connector offers that the site does not | not measured | not measured | — | 50% of connector commands |
| **Story** | | **not measured** | **0** | |
| Places the code does not read as its story | not measured | not measured | — | 5 per thousand lines read |

Each element scores 100% with no offenders and falls in a straight line to 0% when its offenders, measured against the size of the codebase, reach the figure in the last column. The score is the weighted average of the elements that could be measured; an element that could not be measured lends its weight to the rest. Weights and zero points are set in `tools/refactor/rules.json` under `score.elements`. The offenders behind every reading are in `tools/refactor/audit-output/audit.json` once the audit has run there; git ignores it.

## The repository by area

| Area | Files | Of which audited source | Source lines |
| --- | --- | --- | --- |
| tooling | 137 | 0 | 0 |
| shared | 106 | 106 | 3,347 |
| frontend | 83 | 77 | 2,410 |
| backend | 40 | 40 | 1,374 |
| tests | 25 | 0 | 0 |
| docs | 18 | 0 | 0 |
| infrastructure | 13 | 0 | 0 |
| database | 3 | 0 | 0 |
| api | 1 | 1 | 10 |
| **whole repository** | **426** | **224** | **7,141** |

## Summary

| Check | Key figures |
| --- | --- |
| fileLength | limit: 100, filesOverLimit: 0, totalFiles: 224, totalLines: 7141, worstFileLines: 0, worstFileTimesOverLimit: 0.0 |
| functionShape | limit: 30, functionsOverLimit: 0, totalFunctions: 268, elseBlocks: 0, ifBlocks: 146, measurementIsHeuristic: True |
| functionNames | overlongFunctionNames: 0, maxWords: 5, maxLength: 40 |
| accessorNames | gluedAccessorNames: 0, measurementIsHeuristic: True |
| duplication | clones: 0, duplicatedLines: 0, totalLines: 7035, duplicatedPercentage: 0.0 |
| naming | bannedAbbreviationHits: 0, unprefixedBooleans: 5 |
| comments | explanatoryCommentLines: 0, filesWithComments: 0, taskMarkers: 0 |
| magicValues | inlineHexColours: 0, inlineStyleAttributes: 0, repeatedStringLiterals: 0 |
| prose | longMemberChainLines: 0, deeplyIndentedLines: 0, overlongLines: 194, measurementIsHeuristic: True |
| conditions | tangledConditionLines: 0, literalComparisonLines: 0, measurementIsHeuristic: True |
| orphans | orphanFunctions: 0, functionsExamined: 268 |
| designPatterns | roleFamilies: 5, predictedFiles: 13, predictedFilesMissing: 0, entities: 0, entitiesOutOfRange: 0, entitiesAccepted: 0, measurementIsHeuristic: True |
| inventory | pages: 19, components: 55, orphanComponents: 0, averagePageLines: 44 |
| siteDefinition | skipped: no siteDefinition catalogue in rules.json |
| inputValidation | schemaTables: 6, limitedColumns: 19, writeDoors: 0, unvalidatedDoors: 0, looserLimits: 0 |
| connectorCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| siteCoverage | skipped: no file matches connectorCoverage.connectorGlobs in rules.json; a repository with an MCP server names its files there |
| story | skipped: no readability reading yet: say "Run the readability test" to take one |
| fileAreas | totalFiles: 426, tooling: 137, shared: 106, frontend: 83, backend: 40, tests: 25, docs: 18, infrastructure: 13, database: 3, api: 1 |

## Against the baseline

| Ratcheted figure | Baseline | Now | Verdict |
| --- | --- | --- | --- |
| code quality score | 100.0% | 100.0% | — |
| fileLength.filesOverLimit | 0 | 0 | held |
| fileLength.worstFileLines | 0 | 0 | held |
| functionShape.functionsOverLimit | 0 | 0 | held |
| functionShape.elseBlocks | 0 | 0 | held |
| duplication.duplicatedPercentage | 0.0 | 0.0 | held |
| comments.explanatoryCommentLines | 0 | 0 | held |
| magicValues.inlineHexColours | 0 | 0 | held |
| inventory.orphanComponents | 0 | 0 | held |
| orphans.orphanFunctions | 0 | 0 | held |
| prose.longMemberChainLines | 0 | 0 | held |
| prose.deeplyIndentedLines | 0 | 0 | held |
| functionNames.overlongFunctionNames | 0 | 0 | held |
| accessorNames.gluedAccessorNames | 0 | 0 | held |
| conditions.tangledConditionLines | 0 | 0 | held |
| conditions.literalComparisonLines | 0 | 0 | held |
| designPatterns.predictedFilesMissing | 0 | 0 | held |
| siteDefinition.handRolledElements | None | None | — |
| siteDefinition.boxedContentWidgets | None | None | — |
| inputValidation.unvalidatedDoors | 0 | 0 | held |
| inputValidation.looserLimits | 0 | 0 | held |
| connectorCoverage.commandsWithoutConnector | None | None | — |
| siteCoverage.commandsWithoutSite | None | None | — |

## Worst files by length

All files are within the limit.

Full detail, including every offender list, is in `audit.json`.
