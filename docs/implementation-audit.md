# Implementation audit against 「アプリ構想検討」

Reviewed against the full referenced conversation on 28 November 2026.

## Implemented in this release

- Product name: Memory Log.
- All 10 classical and 6 Memory League disciplines can be logged per attempt.
- ML stores and displays recall and time; PB comparison is recall-first, then shorter time.
- ML chart normalization is internal and never appears as a numeric point value.
- User-specified ML references and shares are versioned; Words correctly uses 50 words.
- PB and latest 5/10/30 averages are available; raw count/time averages appear in discipline analysis.
- User targets are persisted locally and drawn on the ML radar.
- IAM 2026 v1 linear standards plus Spoken Numbers and Speed Cards formulas are implemented and tested.
- Classical converted points are displayed in history; original raw values remain stored.
- History filtering, notes, input validation, delete confirmation and corrupt-storage recovery are included.
- English/Japanese and Light/Dark/System themes persist.
- Confirmed Japanese terms include ランダムナンバー, スポークンナンバー, 場所 and プレイス in the specification/dictionary.
- PostgreSQL schema covers profiles/users, disciplines, competition formats, attempts, targets and world-record reference versions with row-level security.
- Static export and GitHub Pages deployment workflow are included.

## Intentionally deferred beyond this static MVP

- Supabase authentication and network synchronization: schema is ready, but the static demo remains local-first until a Supabase project and keys are supplied.
- Full classical ten-axis PB/average/target radar and total-points trend.
- Stability metric, practice heatmap, CSV import/export and social/public athlete profiles.
- Raw-sheet marking (row penalties, spelling adjudication): the agreed workflow begins from the athlete's already-marked raw score.

## Scoring caveat

The IAM formula set is stored as `iam-2026-v1` for reproducibility. The organizer should confirm that the calculator standards remain the standards used at Bali before competition release. Historic attempts retain their scoring version.
