# Fake Chat Studio

Browser-only editor for mock chat screenshots in WhatsApp, Instagram DM and TikTok DM layouts. No backend and no account: projects are saved in the browser (IndexedDB) and exported as PNG.

## Features
- Three layouts, each in light and dark: WhatsApp, Instagram DM, TikTok DM. Switching layouts keeps the messages.
- Messages: text, photo, voice note, sticker, date chip, reply quote, reaction, read receipts, edited label, typing bubble.
- Contact: name, username, picture, status (online, typing, last seen, custom), verified badge.
- Device: iPhone, Android or no frame; status bar time, battery, charging, carrier.
- Two ways to write: List (composer, drag to reorder) or Script (one `me:` / `them:` line per message).
- PNG export at 1x, 2x or 3x, with or without the frame; small watermark on by default, removable.
- Undo/redo, autosave, keyboard shortcuts, studio light/dark theme.

## Script mode
```
-- Today --
them: Are we still on for Saturday? @09:32
me: Yes! I booked the court for 10. @09:35
me: [voice 0:07]
me: [photo] caption
them: [sticker 😂]
```

## Commands
- `pnpm dev`: dev server on http://localhost:3000 (`/` landing, `/studio` editor)
- `pnpm build`, `pnpm lint`, `pnpm typecheck`
- `pnpm test`: Vitest unit tests
- `pnpm test:e2e`: Playwright e2e (reuses a running dev server on port 3000, or starts one)

## Deploy (Cloudflare)
The app builds to plain static files in `out/` and is served as Cloudflare Workers static assets (`wrangler.jsonc`).
- From your machine: `pnpm deploy` (runs `pnpm build`, then `wrangler deploy`; the first time, `npx wrangler login`).
- From GitHub: Cloudflare dashboard, Workers & Pages, Create, Import a repository. Build command `pnpm build`, deploy command `npx wrangler deploy`.
- Local check of the deployed files: `pnpm preview` (http://localhost:8787).

## Project notes
- Design direction: `DESIGN.md`. Design rules: `.claude/skills/antislop` (gate reports in `docs/antislop-gate.md`).
- Add a platform: create `src/platforms/<id>/` and register it in `src/platforms/registry.ts`.

Mockups only. Not affiliated with WhatsApp, Instagram or TikTok. Do not use it to impersonate people or mislead.
