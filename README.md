# Medical Image Challenge Compilations

Curated static directory of **91 medical-image analysis challenges** across MICCAI, ISBI, CVPR, RSNA, Kaggle, Grand Challenge, AAPM, AI4Life, and Codabench.

- **Live site:** [`/v1/`](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/v1/) (primary) · [`/tracker/`](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/tracker/) · [`/timeline/`](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/timeline/) · [`/classic/`](https://masalakimchi.github.io/Medical-Image-Challenge-Compilations/classic/)
- **Suggest a challenge:** [Open an issue](https://github.com/MasalaKimchi/Medical-Image-Challenge-Compilations/issues/new?template=suggest-challenge.yml)

## Coverage (13 December 2026)

**91 challenges** (`12` rolling, `13` open, `13` upcoming, `53` closed; `22` accepting new teams): MICCAI (47), ISBI (14), Standalone (13), ImageCLEF (4), CVPR (3), RSNA (2), and 1 each from ECCV, ICASSP, JRC, MIDL, NeurIPS, SIPAIM, STP, WACV.

## Development & Contributing

Requires Node 22+. Edit `data/challenges.json` (Schema v2, official `https://` sources only — see [data/SOURCES.md](data/SOURCES.md)), keep UI static with zero runtime dependencies, and verify before committing:

```bash
npm ci
node scripts/static-server.mjs   # http://127.0.0.1:4173/
npm run generate:data            # regenerate data/challenges.js
npm run verify                   # schema, unit, link, Playwright + axe checks
```

GitHub Pages deploys only verified builds from `main` via `.github/workflows/verify.yml` (`version.txt` tracks the deployed SHA).

## License

[MIT](LICENSE) © 2026 JustinNKim.
