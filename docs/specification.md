# Memory Log — MVP specification

Status: implementation baseline, 28 November 2026.

## Product

Memory Log records one attempt at a time with minimal input. It supports classical championship disciplines and six Memory League disciplines. Users can set goals, inspect history, compare a PB with the latest 5/10/30-attempt averages on a radar chart, and view overall progress.

## Navigation

- Dashboard: PB, recent form radar, overall trend and goals.
- Log: a short attempt form (format, discipline, amount, time, date, optional note).
- History: newest-first attempt list and deletion.
- Analysis: discipline selector, PB and recent average.

## Memory League rules

Ranking is lexicographic: more correctly recalled items wins; for equal recalled items, shorter time wins. A computed normalization score may be used for charts only and must never be displayed to users.

| Discipline | Reference | Amount share | Speed share |
|---|---:|---:|---:|
| Images | 7.38 s | 20% | 80% |
| Cards | 15.26 s | 70% | 30% |
| International Names | 30 people | 100% | 0% |
| Names | 20.00 s | 85% | 15% |
| Numbers | 11.26 s | 40% | 60% |
| Words (50 words) | 20.47 s | 90% | 10% |

For charts, amount attainment is capped at 100%. Speed attainment is `referenceSeconds / attemptSeconds`, capped at 100%. The weighted value is also capped at 100%. International Names ignores time and uses `recalled / 30`.

## Classical ten disciplines

Bali 2026 uses: Names & Faces, Binary Numbers, Hour Numbers, Random Images, Speed Numbers (two trials), Fictional Dates, Hour Cards, Random Words, Spoken Numbers (200/300/550 seconds), and Speed Cards (two trials). Attempt-level raw results are stored. Championship conversion is isolated behind a versioned scoring policy because no Bali-specific 2026 conversion table was found in the currently published official material.

## Language and terminology

The UI can switch between English and Japanese. Required Japanese terms include:

- Spoken Numbers → スポークンナンバー
- Random Numbers → ランダムナンバー
- Memory Palace → 場所
- Locus → プレイス

## Persistence

The offline MVP stores attempts and preferences in browser local storage. The production model uses Supabase/PostgreSQL with per-user row-level security. Times are stored in milliseconds and dates as ISO calendar dates. Soft assumptions must remain versioned in `scoring_version` so historic charts remain reproducible.

## Acceptance criteria

- An attempt can be added in under ten seconds with only discipline, amount and time.
- Refreshing the page preserves attempts and settings.
- PB obeys Memory League amount-first/time-second ranking.
- Internal chart normalization is never shown as points.
- Radar supports PB and latest 5/10/30 averages.
- English/Japanese and light/dark choices persist.
- Layout is usable on phone and desktop.
