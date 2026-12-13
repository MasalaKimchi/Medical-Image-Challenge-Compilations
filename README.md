# Medical Image Challenge Compilations

A curated, regularly refreshed compilation of **medical-image analysis challenges and competitions** — segmentation, classification, registration, reconstruction, report generation and beyond — spanning MICCAI, ISBI, CVPR, RSNA, Kaggle, Grand Challenge, AAPM and Codabench.

The project ships a simple v1 interface and two detailed views built on the same underlying dataset:

| View | What it does |
|------|--------------|
| **[Imaging challenges v1](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/v1/)** | Cards showing challenges accepting new teams, a shared-filter schedule, saved comparisons, and calendar export. |
| **[Challenge Tracker](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/tracker/)** | A filterable catalog with derived live status, next actions, source freshness, a four-item shortlist, comparison, and calendar export. |
| **[Challenge Schedule](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/timeline/)** | A reader-friendly agenda and phase timeline covering registration, development, validation, testing, submissions, results, and events. |

A lightweight [**original landing page**](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/classic/) still links to the detailed views. The main site opens v1; old `/v0.1/` links retain their filters when redirected to `/v1/`.

**V1** uses a Slate minimal palette with distinct entry-status colors, readable tags, and explicit details buttons. Browse, Schedule and Saved retain filters. Saves are shared with the original tracker and stay on the current device (up to four); if browser storage fails, they remain available for the current visit. The interface adds no dependencies or external services. Run `node scripts/static-server.mjs` and open `http://127.0.0.1:4173/` to try it locally.

## Deployment

GitHub Pages uses the **Verify and deploy site** workflow. Pull requests and pushes run data, internal-link, desktop/mobile, keyboard and automated accessibility checks. Only successful runs on `main` publish the curated static artifact; source tooling, dependencies and review reports are excluded. The deploy job has Pages and identity-token permissions, while verification has read-only repository access. HTTPS remains enabled.

After deployment, `version.txt` identifies the exact deployed commit. Check it together with the live interface before claiming a release is complete. A failed verification leaves the previous site available. To roll back, restore the prior UI/routing and matching tests in a new commit, retain the deployment workflow, run verification and push to `main`. The original `/classic/`, `/tracker/` and `/timeline/` routes remain available for comparison.

Know a challenge we should track? [Suggest it](https://github.com/MasalaKimchi/Medical-Image-Challenge-Compilations/issues/new?template=suggest-challenge.yml).

## Coverage snapshot

**13 December 2026** · 86 challenges. The [December review](data/EVIDENCE.md#13-december-2026-catalog-review) confirms current information for 72 records. Fourteen retain earlier verification dates. There are 10 rolling benchmarks, 13 open rounds, 13 upcoming or unconfirmed challenges and 50 closed entries. Twenty allow new entrants subject to eligibility, including the vendor-only LUNOVO26 benchmark.

JRC entry closes **18 December** at 17:00 JST. PANKCC registration is scheduled for **14 December**. ThorSynth accepts requests through **1 February 2027**. Search all challenges for [STP 2026](data/EVIDENCE.md#13-december-2026-spatial-transcriptomics-review). Its individual interest form is available ahead of the planned **20 December** launch.

| Venue family | Challenges tracked |
|---|---:|
| MICCAI | 45 |
| Standalone | 10 |
| ISBI | 14 |
| CVPR | 3 |
| RSNA | 2 |
| MIDL | 1 |
| ECCV | 1 |
| WACV | 1 |
| JRC | 1 |
| ICASSP | 1 |
| SIPAIM | 1 |
| NeurIPS | 1 |
| ImageCLEF | 4 |
| STP | 1 |
| **Total** | **86** |

## The Tracker

The tracker presents 86 challenges as filterable cards. Highlights include:

- **Derived status filters** — live benchmarks, active phases, upcoming calls, and closed events, calculated from structured phase dates.
- **Dataset details and evidence** — case counts appear on cards; expand “Dataset & sources” for verified size, input format, platform, and direct source links. Access distinguishes public data, approval requirements, closed registration, future release, and organizer-held evaluation.
- **Task & modality filters** — narrow by task type (segmentation, classification, registration, reconstruction, report generation, …) and imaging modality (MRI, CT, PET/CT, X-ray, histopathology, ultrasound, …).
- **Venue & prize tags** — MICCAI, ISBI, CVPR, RSNA, Grand Challenge; cash-prize vs. recognition.
- **Shortlist and compare** — save up to four challenges locally, compare their practical details, and export exact deadlines to a calendar.
- **Source freshness** — see when status-driving information was last reviewed and follow the official source directly.
- **Rough compute planner** — an optional, confidence-labelled heuristic kept below the discovery experience.
- **Light / dark theme.**

## The Timeline

The schedule renders the same structured phase data as either a compact agenda or a zoomable timeline grouped by venue family. It adds:

- A live **today** marker, next-action strip, and 3/6/12-month or all-date ranges.
- Separate phase bars for registration, development, validation, testing, submission, results, and events.
- An agenda-first mobile view, plus explicit rolling and TBA sections.

## Data & accuracy

Dates, phases and evidence are compiled from official organizer and platform pages and refreshed bi-weekly using the documented [source sweep](data/SOURCES.md). Status is derived locally from inclusive phase dates, while freshness labels make unverified or overdue records explicit. A platform listing is not enough to mark a challenge as open: the relevant organizer or host page must confirm an active participation phase. Always confirm details on each official page before relying on them—registration windows and deadlines shift.

## License

Released under the [MIT License](LICENSE). © 2026 JustinNKim.
