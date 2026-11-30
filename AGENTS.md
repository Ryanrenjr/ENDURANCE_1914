# ENDURANCE 1914 · Agent contract

- Scope: Final Editorial Polish after Phase 07.5. Preserve twelve chapters, the separate 2022 epilogue, homepage architecture and shared timeline. Deepen chapters 07/08/10/11/12 only from consulted historical passages, improve modern geographic context and reading hierarchy, keep all legacy links. No core feature expansion, deployment, push, remote changes or scientific research. The existing live Beta is unchanged by local editing.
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
- Stop after Final Editorial Polish local validation, continuous reading checks and the historical-source increment report. Prior release approvals do not authorize deployment or push. Preserve rights isolation; never restore unlicensed historical images, invent tracks, or overwrite research. Keep captures local. Modern imagery and original explanatory diagrams must be visibly distinct from expedition-era evidence. Modern geodesic distances between documented place references are not sailed distances or historical tracks.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
