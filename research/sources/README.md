# Phase 03A source records

- `data-sources.json`: curated source, rights, evidence and coverage inventory.
- `acquisition.json`: actual per-file URL, pinned upstream revision, UTC retrieval time, byte size, SHA-256 and blocking reason. A downloaded file is not a publishing approval.
- `reconstruction-catalog.json`: 16 associated Figshare article metadata records, including per-item licence and downloadable-file sizes. Gridded payloads have not been downloaded or analysed.
- `../reports/phase-03a-quality.json`: reproducible transcript quality audit.
- `../reports/source-inspection.json`: PDF page counts and BAS ZIP/CRS/header checks.

Original bytes and row-level derived coordinates remain under ignored `research/data/`. They are not copied into `public/data/` or embedded in Notebook output. All date ranges below are source coverage, not promises of daily positions. No dataset currently passes the historical-route publication gate.
