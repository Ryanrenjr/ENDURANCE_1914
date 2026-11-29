# Phase 05 Performance

Measured 2026-11-29 with headless Edge, 1440 x 900, cold browser contexts and the local uncompressed production export. Reproduce: build, then run node tests/measure-immersive.mjs. Raw results: docs/performance/phase-05/measurements.json.

| Profile | Title readable (ms) | FCP (ms) | Text LCP (ms) | Globe ready/fallback (ms) | Resource transfer bytes | rAF p95 (ms) | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| local unthrottled / cold cache | 363.1 | 248 | 248 | 755.3 | 1896285 | 17 | 0 |
| 4x CPU / 1.5Mbps / 150ms RTT, uncompressed local server | 1894.3 | 1788 | 1788 | 11665.3 | 1896285 | 17 | 0 |

The LCP entry represents eligible text/image content, not completion of a WebGL texture. Globe readiness is measured separately. The title is readable and scrolling is available before the globe finishes. Transfers include resources fetched by sampling time, not every photograph in the complete story. These are local runs, not internet Core Web Vitals, physical-device FPS, GPU-memory or Lighthouse certification. rAF timing samples browser frame cadence for two seconds, not per-scene GPU frame cost.

Globe chunk raw/gzip bytes: 3wx_8c8653ba5.js: 545259/134114. Gzip is an estimate from actual compiled bytes; the measurement server does not enable compression. NASA texture: 152,768 bytes, 2048 x 1024. Homepage requests for the deferred globe chunk: 0.

Controls: dynamic import near the opening only; no accounts, external tiles, video, audio, terrain or 3D Tiles. Render pixel ratio capped at 1.5. The renderer stops continuous drawing during reduced motion, background visibility and stationary close-ups. Leaving the globe scene removes its canvas and disposes geometry, material, texture, renderer and context; the script asserts that the canvas is absent. Low capability/data-saving mode skips the texture and uses 2D; WebGL/texture failures are browser-tested. Images retain responsive WebP and lazy loading.

Limitations: a weak uncompressed connection can delay the globe substantially after readable text; scrolling remains available and a manual 2D view is present. A real deployment should enable compression, then repeat real iOS/Android, thermal, memory, screen-reader and network checks. No deployment was performed.
