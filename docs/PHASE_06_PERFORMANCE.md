# Phase 06 Performance

Measured 2026-11-29 with headless Edge, 1440 x 900, cold browser contexts and the local uncompressed production export. Reproduce: build, then run node tests/measure-immersive.mjs. Raw results: docs/performance/phase-06/measurements.json.

| Profile | Title readable (ms) | FCP (ms) | Text LCP (ms) | Globe ready/fallback (ms) | Resource transfer bytes | rAF p95 (ms) | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| local unthrottled / cold cache | 773.4 | 600 | 600 | 1478.4 | 2958546 | 16.8 | 0.03344701512131344 |
| 4x CPU / 1.5Mbps / 150ms RTT, uncompressed local server | 2963.6 | 2788 | 2788 | 16393 | 2260368 | 16.8 | 0.03806672362444005 |

The LCP entry represents eligible text/image content, not completion of a WebGL texture. Globe readiness is measured separately. The title is readable and scrolling is available before the globe finishes. Transfers include resources fetched by sampling time, not every photograph in the complete story. These are local runs, not internet Core Web Vitals, physical-device FPS, GPU-memory or Lighthouse certification. rAF timing samples browser frame cadence for two seconds, not per-scene GPU frame cost.

Globe chunk raw/gzip bytes: 3wx_8c8653ba5.js: 545259/134114. Gzip is an estimate from actual compiled bytes; the measurement server does not enable compression. NASA texture: 152,768 bytes, 2048 x 1024. Homepage requests for the deferred globe chunk: 0.

Controls: dynamic import near the opening only; no accounts, external tiles, video, audio or 3D Tiles; small local modern-relief rasters. Render pixel ratio capped at 1.5. The renderer stops continuous drawing during reduced motion, background visibility and stationary close-ups. Leaving the globe scene removes its canvas and disposes geometry, material, texture, renderer and context; the script asserts that the canvas is absent. Low capability/data-saving mode skips the texture and uses 2D; WebGL/texture failures are browser-tested. Images retain responsive WebP and lazy loading.

Limitations: a weak uncompressed connection can delay the globe substantially after readable text; scrolling remains available and a manual 2D view is present. A real deployment should enable compression, then repeat real iOS/Android, thermal, memory, screen-reader and network checks. No deployment was performed.

## Activation / opening distinction

The opening overview precedes the globe. firstScreen records LCP/CLS before entering the 3D scene; journeyEnteredAtMs marks activation, and globeActivationMs measures the subsequent wait. The primary table above uses navigation-relative ready/fallback time; it is not the renderer-only loading duration. See PHASE_06_VALIDATION.md for the first-screen and activation comparison. The six-second deadline starts when the renderer effect runs, not at navigation or before React schedules the scene.
