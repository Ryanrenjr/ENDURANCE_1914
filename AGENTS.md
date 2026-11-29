# ENDURANCE 1914 · Agent contract

- Scope: Public Beta Deployment, explicitly approved on 2026-11-29. Push the reviewed RC, correct deployment configuration if necessary, publish to the confirmed Vercel-provided test domain, and verify production. Homepage composition and interaction architecture stay frozen. Scientific Research Edition remains paused; preserve all research artifacts and standards.
- Preserve existing work; inspect before editing. Use TypeScript strict, App Router, small typed modules and static data.
- Map is the primary visual. Use the documented tokens; avoid dashboard cards, neon and gratuitous animation.
- All historical/scientific records require provenance, evidence category, verification and rights status. Never invent coordinates, quotations or photo credits. Mark unknowns `unverified` or `placeholder`.
- Modern imagery must never represent 1915 sea ice. Illustrative geometry must be visibly labelled. No historical tracks until verified.
- Store geographic inputs as WGS84 longitude/latitude; transform at the map boundary. EPSG:3031 is regional, not a global route projection.
- Story owns time through scroll; Explore owns time through the timeline. Use ExpeditionStore actions; never maintain competing clocks.
- Keep OpenLayers browser-only and dispose map/listener/GSAP resources. Respect reduced motion, keyboard access and mobile layouts.
- Python research is isolated from npm. Do not commit raw large datasets, runtimes, secrets or generated build output.
- Before finishing run lint, typecheck, tests and production build. Report blocked checks honestly. Record significant choices in docs/ARCHITECTURE.md.
- Chapter reading progress, historical date/range and local visual controls are separate. Public Story/Explore state is selected by a single event ID. Keep 2022 outside the 1914–1916 calendar axis. Date ranges and absent paths must remain explicit; local ice/depth controls never change history.
- Deployment approval supersedes the former Phase 07 no-push/no-deploy hold. Authorized target: Ryanrenjr/ENDURANCE_1914 main and Ryan's projects / endurance-1914 on Vercel; use endurance-1914.vercel.app, no domain purchase. Stop after deployment validation; no new core features, scientific work, repository visibility change or Git history rewriting. Retain the existing account-free Three.js globe and OpenLayers fallback. Public schematic connections and ice/depth illustrations must be visibly labelled; never publish uncleared research coordinates. Modern terrain is cartographic context, never 1915 sea ice. The 2022 epilogue has no live 1916 party state. Unconfirmed target-region imagery must not ship in public/ or recordings cleared for promotion; use source links. Keep large captures local and preserve earlier evidence without publishing it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
