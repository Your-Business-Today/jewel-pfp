# Refactoring plan

Written by the code quality check at a score of 96.4%. These are the steps a refactor of this repository follows, in this order; a round takes the next steps from the top. The plan is measured, so a finished step is gone the next time the check runs. The facts are measured; the judgement is the round's.

## The order

**Pass 4 — Design pattern identification**

1. Divide `src/lib/services.js` (133 lines) into the units its pattern names. 0 functions; the longest is 0 lines.

**Pass 5 — The sweep to zero**

2. Conditions with calls tangled inside calls: 7 to zero. Scores 80.8% at weight 8; the offenders are in audit.json under details.conditions, fifty at a time.
3. Long member chain lines: 35 to zero. Scores 83.2% at weight 4; the offenders are in audit.json under details.prose, fifty at a time.
4. Explanatory comment lines: 28 to zero. Scores 91.9% at weight 4; the offenders are in audit.json under details.comments, fifty at a time.
5. Functions over the line limit: 2 to zero. Scores 96.8% at weight 8; the offenders are in audit.json under details.functionShape, fifty at a time.
6. Conditions compared to a raw literal: 1 to zero. Scores 97.3% at weight 6; the offenders are in audit.json under details.conditions, fifty at a time.

## The detail behind the first targets

### `src/lib/services.js` — 133 lines
