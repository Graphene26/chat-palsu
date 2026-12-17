# antislop Delivery Gate reports

Mode: during. Design Read and owner overrides live in `CLAUDE.md`.

## M9 Landing page (Full report, 2026-12-17)

Design Read: product page for content creators. Dials ENERGY 2 / RHYTHM 2 / MOTION 1. Direction: DESIGN.md (R-37).

### Block 1: Hard Gate
- R-02 PASS: e2e `landing has no em dashes in copy`; grep of `src/**/*.tsx` finds none.
- R-03 PASS: at 375px `scrollWidth === innerWidth` (375); hero, catalog and script stack to one column.
- R-17 PASS: no statistics.
- R-18 PASS: no testimonials.
- R-23 PASS: logo is the documented placeholder gradient square; avatars are initials; previews are live renders of the labelled sample chat.
- R-24 PASS: nav links go to `#layouts`, `#script` (both exist) and `/studio`.
- R-25 PASS: muted text 4.74:1 on white, 7.85:1 on dark; planned-card text moved to `--text-secondary` (7.17:1 on stage) after muted measured 4.35:1; primary button 4.50:1.
- R-26 PASS: chips filter (e2e), cards open `/studio?platform=` (e2e), "Soon" cards are not links and say "Not built yet".
- R-27 PASS: page has no async data; studio loading/error states unchanged.
- R-28 PASS: no FAQ.
- R-32 PASS: e2e tabs through 13 controls, each `:focus-visible` with a ring; Enter on a card opens the studio.
- R-33 PASS: all changes in source.
- R-34 PASS: checked dark (desktop) and light (375px); toggle shared with the studio.
- R-35 PASS: clicked chips, all three cards, theme toggle, nav anchors, Studio and hero CTAs; 3 landing + 5 studio e2e tests pass; `pnpm build` passes; no new console errors.
- R-36 PASS: claims are true of the code: PNG up to 3x, no backend upload, free, no account, watermark switchable.
- R-37 PASS: built from DESIGN.md.
- R-38 PASS: no fabricated content; sample chat is labelled Sample in the studio.
- R-39 PASS: `lang="en"`, title, header/nav/main/footer landmarks, native links and buttons, chips use `aria-pressed`, cards have accessible names, previews `aria-hidden` + `inert`, cursor pointer on all 13 controls.
- R-40 PASS: previews reserve width/height inline; no images, no third-party scripts.

### Block 2: Purpose-Gate
- R-01 PASS: gradient only on the nav logo mark (one per viewport, DESIGN.md §3); hero underline removed.
- R-04 PASS: Lucide kept by owner (CLAUDE.md); landing uses only ↗ on cards and the theme icon.
- R-06 PASS: Geist kept by owner; mono only for the script sample and inline syntax.
- R-07 PASS: dot grid only inside catalog card previews (mini stages, DESIGN.md §6.18), reason in CLAUDE.md.
- R-08 PASS: hero CTA arrow removed; card ↗ marks whole-card links vs "Soon" cards (reason in CLAUDE.md).
- R-09 PASS: "Soon" badge states availability; no pill above the H1.
- R-10 PASS: blur only on the sticky nav (DESIGN.md §2.2).
- R-12 PASS: shadow only on card hover.
- R-13 PASS: no glow.
- R-14 PASS: cards differ by state (live preview vs planned text) and content.
- R-19 PASS: only 1.02 preview scale and border color on hover; MOTION 1.
- R-22 PASS: no illustrations; visuals are the product canvas.

### Block 3: Liveliness
- Dials declared: yes (ENERGY 2 / RHYTHM 2 / MOTION 1).
- Output matches dials: yes, hero two-column, catalog grid, script section mirrored (phone left).
- Focal point: yes, H1 + phone preview.
- Structural whitespace: yes, 80px section gaps desktop, 56px mobile, borders between sections.
- One accent: yes, violet only on "Open the studio".
- Identity motif: yes, a phone sitting on the grey stage, repeated in hero, cards and script section.
- Design Read declared first: yes (CLAUDE.md).

### Block 4: Craftsmanship
- C-1 PASS: each choice traces to DESIGN.md or a CLAUDE.md reason.
- C-2 PASS: no dead controls.
- C-3 PASS: three sections, each shows the product (output, layouts, input format).
- C-4 PASS: two themes, 375/1440 widths, keyboard only.
- C-5 PASS: no fabricated claims.
- R-05 PASS: no feature grid, stats, logo bar or testimonials; script block is the real input format on a plain card, not a terminal.
- R-11 PASS: radius varies: chips full, buttons 8px, cards 12px, preview frames 16px.
- R-15 PASS: CTAs "Open the studio", "See the three layouts".
- R-16 PASS: no buzzwords.
- R-20 PASS: content is specific to chat mockups.
- R-21 PASS: light default, toggle present.
- R-29 PASS: neutral scale + violet accent; platform colors stay inside the canvas.
- R-30 PASS: not modelled on another product's landing.
- R-31 PASS: reasons in CLAUDE.md and above.

Result: PASS after fixes (contrast on stage, Soon card opacity, hero arrow, hero gradient underline, section rhythm).
