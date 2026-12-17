# Fake Chat Studio

Build mock WhatsApp, Instagram DM and TikTok DM conversations in the browser and export them as PNG. Everything stays in your browser (IndexedDB); there is no backend.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm test         # unit tests (Vitest)
pnpm test:e2e     # browser tests (Playwright)
```

Design direction lives in `DESIGN.md`. Agent rules live in `CLAUDE.md` and `.claude/skills/antislop*` (vendored from miqdadbadjuber/anti-slop v4.1.1, MIT).
