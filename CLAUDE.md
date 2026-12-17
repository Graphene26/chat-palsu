@AGENTS.md

# Fake Chat Studio

Browser-only editor for mock chat screenshots (WhatsApp, Instagram DM, TikTok DM). Next.js 16 App Router, Tailwind v4, shadcn/ui (radix base), Zustand + zundo, IndexedDB. No backend.

## Commands
- `pnpm dev` (port 3000), `pnpm build`, `pnpm lint`, `pnpm typecheck`
- `pnpm test` (Vitest unit), `pnpm test:e2e` (Playwright; reuses the server on `PORT`, default 3000)
- `pnpm preview` (static build served by wrangler on 8787; `PORT=8787 pnpm test:e2e` tests it), `pnpm deploy` (build + `wrangler deploy`)

## Deploy
Static export (`output: "export"` → `out/`) served as Cloudflare Workers static assets (`wrangler.jsonc`, no Worker script). No server code is possible: no route handlers, server actions, `cookies()`/`headers()`, or `use cache`.

## UI work: read in this order
1. `DESIGN.md` is the direction (R-37). It governs **Layer A, the app shell only**.
2. `.claude/skills/antislop/SKILL.md` is the filter. **antislop mode: during (session override, chosen by the owner).** Run the Delivery Gate before every commit that touches UI.

## Two layers, never mixed
- **Layer A (shell):** shadcn components, Tailwind utilities, tokens in `src/app/globals.css`, Lucide icons.
- **Layer B (chat canvas):** everything inside `[data-chat-canvas]` (`#export-root`). Styled only by `src/platforms/<id>/<id>.css` with `--chat-*` tokens. No Tailwind classes, no `dark:`, no shadcn, no Lucide, no shell tokens. Icons are hand-built SVGs in `src/platforms/<id>/icons.tsx`; never copy official brand asset files.
- Shell theme is `data-app-theme` on `<html>`; chat theme is `data-chat-theme` on `#export-root`. They are independent.
- Selection outlines and handles render in `.stage-overlay`, never inside `#export-root` (export must not capture them).

## Platform plugins
Add a platform by creating `src/platforms/<id>/` (Renderer, css, icons) and registering it in `src/platforms/registry.ts`. The editor never branches on platform id; it reads `capabilities` from the registry.

## Next.js 16 gotchas in this repo
- `cacheComponents` is off (static export does not support it). Still never call `Date.now()`, `new Date()`, `Math.random()` or `nanoid()` during render in a client component. Generate ids and times in event handlers, effects or store actions. Seed data uses fixed ids and fixed times.
- Studio state loads from IndexedDB after mount; render a loading state until hydrated.

## antislop decisions (R-31 reasons, R-37 overrides)
Design Read: Studio = creative editing tool for content creators, neutral studio chrome, dial ENERGY 1 / RHYTHM 1 / MOTION 1 (the canvas carries the color). Landing = product page for the same audience, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

Owner kept these flagged patterns on 2026-12-17:
- **Dot-grid stage (R-07):** marks the stage as a workspace the device sits on; only on the studio stage and the landing catalog card previews (mini stages, DESIGN.md §6.18), never as a page background.
- **Lucide icons (R-04):** one consistent outline verb per editor action, each with tooltip and shortcut (DESIGN.md §8).
- **Geist + Geist Mono (R-06):** stays legible at the dense 13px control size; mono only for numbers (timestamps, zoom, sizes).
- **Rainbow brand gradient (R-01):** signature only: logo mark, Export hover ring, export spinner. Never a fill, never in the canvas.

Other reasons:
- Violet `#6161ff` is the single accent and marks state only (selected, on, focus) plus the one Export CTA.
- Selected message rows use a 2px left inset bar so selection is not shown by color alone (DESIGN.md §11), not as decoration.
- Shadows only on floating layers (toolbar, popover, modal) to mark elevation; panels use 1px borders.
- Placeholders: logo is a plain gradient square + wordmark until the owner supplies one; default avatars are initials; sample chat content is labelled "Sample".
- No em dashes in any UI copy (R-02).
- Landing: the catalog card ↗ (R-08) marks that the whole card opens the studio, and separates ready layouts from "Soon" ones; no other decorative arrows.
- Landing rhythm (R-05): hero, catalog grid, mirrored script section, footer. No feature grid, stats or testimonials; previews are live renders of the real canvas, never screenshots or skeletons.
- Landing gradient: only the nav logo mark, so the one-instance-per-viewport rule (DESIGN.md §3) holds.
