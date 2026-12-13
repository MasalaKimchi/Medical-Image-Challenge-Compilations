# Data Sources & Verification Rules

Every entry in `challenges.json` is verified against official organizer or host pages (`https://`). Per-challenge URLs, check timestamps (`lastVerifiedISO`), and provisional flags live directly in `challenges.json`.

## Primary Hubs Checked
- **Conferences & Societies:** [MICCAI](https://conferences.miccai.org/2026/en/challenges.asp) · [MICCAI SIG](https://miccai.org/sig/sig-challenges/) · [ISBI](https://biomedicalimaging.org/2027/) · [MIDL](https://2027.midl.io/) · [CVPR](https://cvpr.thecvf.com/) · [ECCV](https://eccv.ecva.net/Conferences/2026/Workshops) · [WACV/CVPath](https://cvpath-vision4neuro.github.io/wacv2027/) · [AAPM](https://www.aapm.org/GrandChallenge/Default.asp) · [RSNA](https://www.rsna.org/artificial-intelligence/ai-image-challenge) · [IEEE SP Cup](https://signalprocessingsociety.org/community-involvement/signal-processing-cup) · [SIPAIM](https://www.sipaim.org/challenge) · [JRC/JSRT](https://www.jsrt.or.jp/gmeeting/soukai83eng/?page_id=63)
- **Platforms & Benchmarks:** [Grand Challenge](https://grand-challenge.org/challenges/) · [Codabench](https://www.codabench.org/competitions/) · [Kaggle](https://www.kaggle.com/competitions) · [Synapse](https://www.synapse.org/) · [Cell Tracking](https://celltrackingchallenge.net/) · [ImageCLEF](https://www.imageclef.org/2027) · [AI4Life](https://ai4life.eurobioimaging.eu/challenges/) · [AnVIL/DREAM](https://anvilproject.org/events/cm4ai-anvil2026-dream-challenge)

## Rules
1. Never promote a dataset release or placeholder page to `open` without confirmed registration/submission evidence.
2. Separate `acceptingNewTeams: false` rounds (enrolled teams only) from open entry.
3. Mark provisional dates with `startEstimated`/`endEstimated: true` (excluded from `.ics` exports) and keep open-ended rolling phases at `endISO: null`.
4. After edits, run `npm run generate:data && npm run verify`.
