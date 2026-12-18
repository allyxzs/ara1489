# Changelog

## 1.0.0 — 2026-12-18

- First release: ARA 1489 Brazilian Space Notebook (Caderno Espacial
  Brasileiro), family 14xx Space, Sky & Frontiers.
- Notebook entries for INPE, Alcântara (CLA), Barreira do Inferno
  (CLBI), satellites, sounding rockets, research and ground stations:
  orbit-regime classification, equatorial rotation assist
  (465.1 m/s × cos(latitude)) with bonus versus Cape Canaveral,
  per-entry completeness, program/kind/status/decade/regime tallies,
  success rate and notebook-gap detection.
- CLI: `demo`, `analyze <missions.json>`, `grafico`, `serve`,
  `--version`.
- Local API on 127.0.0.1:14890 (`/api/health`, `/api/demo`,
  `POST /api/analyze`) and a trilingual green launch-coast page
  (EN default, PT, ES) with a saved language preference.
- Deterministic demo (8 fictional entries, 2026-12-18) and chart.
