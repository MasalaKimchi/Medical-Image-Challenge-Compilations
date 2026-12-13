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

**13 December 2026** · 81 records. The [spatial transcriptomics review](data/EVIDENCE.md#13-december-2026-spatial-transcriptomics-review) adds STP 2026. Individual pre-registration is available. Search all challenges for STP until formal team entry is confirmed.

### Previous full review

Catalog and status snapshot updated **11 November 2026**. The catalog contains **80 records**; this refresh corrects participation dates, source addresses and stale status notes.

| Venue family | Challenges tracked |
|---|---:|
| MICCAI | 45 |
| Standalone | 10 |
| ISBI | 9 |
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
| **Total** | **80** |

**70 of 80** records have status verification dated 11 November; **10 retain older checks** because their sources were blocked, incomplete or insufficient to confirm participation. The refresh repairs the CXR-LT and EndoUC organizer links, resolves SIPAIM's conflicting final dates and records CHIMERA Phase 2's provisional schedule. Dataset sizes and downloads were not comprehensively revalidated. Coverage remains non-exhaustive; the [source and keyword plan](data/SOURCES.md#discovery-keywords-and-scope) records search areas and exclusions.

Derived status on 11 November: **10 live, 13 open, 11 upcoming or awaiting confirmation, and 46 closed**. **20** records then allowed new-team entry, including ongoing benchmarks. SIPAIM, FaceVitals and CLEAR-EC have active rounds for registered or advancing teams only. PRISM-AI submissions have closed. Learn2Reg and DoseRAD availability remains unconfirmed; all four ImageCLEF 2027 task schedules remain TBA. See the [November evidence](data/EVIDENCE.md#11-november-2026-source-and-date-refresh) for corrections and unresolved checks.

Near-term actions include SIPAIM final submissions (**13 Nov, registered teams**), optional OWL/CVPath short papers (**13 Nov, extended**), UMUD (**14 Nov, 23:00 UTC**), CLEAR-EC (**15 Nov, advancing teams**), OWL scored testing and FaceVitals Phase 1 (**30 Nov**), Light My Cells 2 final evaluation (**13 Dec**), and JRC entry (**18 Dec**). CHIMERA Phase 2 lists validation from **15 Nov** and a **15 Dec provisional deadline**; new-team admission is unconfirmed and provisional dates are omitted from calendar exports. Cell Map DREAM closes **1 Feb 2027** and COBRA **15 Feb**. BIG-MRI still warns of delayed access; the MICCAI 2027 FeTS/TriALS schedules remain planned. No newly open CVPR or ECCV participant competition was verified.

## The Tracker

The tracker presents 81 challenges as filterable cards. Highlights include:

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
