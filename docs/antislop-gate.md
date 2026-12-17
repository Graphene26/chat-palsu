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

## M10 Studio polish and full verification (Full report, 2026-12-17)

Design Read: creative editing tool, neutral chrome, ENERGY 1 / RHYTHM 1 / MOTION 1. Direction: DESIGN.md (R-37).

### Block 1: Hard Gate
- R-02 PASS: no em dashes in `src/**/*.tsx` (grep) or landing text (e2e).
- R-03 PASS: studio at 375px has `scrollWidth` 375 and the toolbar inside the viewport (e2e); the zoom stepper hides below 640px, the title fills the free top-bar space, the theme toggle moves into More.
- R-17, R-18, R-28 PASS: no stats, testimonials or FAQ.
- R-23 PASS: placeholder logo, initials avatars, sample chat labelled "Sample".
- R-24 PASS: logo links to `/`; no other nav.
- R-25 PASS: shell tokens from DESIGN.md (muted 4.74:1 light, 7.85:1 dark; primary 4.50:1).
- R-26 PASS: every toolbar, inspector, composer, script and export control changes state; e2e covers add, swap, undo/redo, platform switch, export, blank chat, sheets.
- R-27 PASS: loading ("Loading", canvas placeholder until IndexedDB hydrates), empty ("No messages yet." + Add first message, e2e), error (storage failure toast + red "Not saved" status; export error state in dialog), script parse errors inline.
- R-32 PASS: list arrow keys and Alt+arrow reorder, segmented controls arrow keys, Escape closes dialog and sheets (e2e), shortcuts from DESIGN.md §8; landing focus rings verified by e2e.
- R-33 PASS: all in source.
- R-34 PASS: studio and landing checked in light and dark; canvas computed styles unchanged by the shell theme (e2e).
- R-35 PASS: 10 Playwright e2e + 15 Vitest pass; `pnpm build` passes; click-through at 1440, 1024 and 375 in the browser pane.
- R-36 PASS: no claims beyond what the code does.
- R-37 PASS: DESIGN.md.
- R-38 PASS: no fabricated content.
- R-39 PASS: IconButtons carry labels and tooltips; save status is `sr-only` below 1280px instead of `display:none`, so it is announced at every width; sheets are dialogs with titles; `lang`, title, landmarks present.
- R-40 PASS: canvas sizes are fixed in CSS; export measures natural size.

### Block 2: Purpose-Gate
- R-01, R-04, R-06, R-07 PASS: owner-kept overrides with reasons in CLAUDE.md.
- R-08 PASS: no decorative arrows in the studio.
- R-09 PASS: only the functional "Sample" badge.
- R-10 PASS: blur only on modal and sheet overlays.
- R-12 PASS: shadows only on toolbar, popovers, modal.
- R-13, R-14, R-22 PASS: none.
- R-19 PASS: motion limited to 120-180ms state transitions and the typing dots; reduced-motion rule in globals.css.

### Block 3: Liveliness
- Dials declared and matched (ENERGY 1, quiet chrome; the canvas carries color): yes.
- Focal point: the phone on the stage: yes.
- One accent: violet for state and the Export CTA: yes.
- Identity motif: phone on dot-grid stage, mono numbers for times and zoom: yes.
- Design Read declared first: yes.

### Block 4: Craftsmanship
- C-1..C-5 PASS: reasons recorded; no dead controls; every panel serves editing; tested across states, themes, breakpoints, keyboard; no fabricated claims.
- R-05 PASS: editor layout from DESIGN.md, not a marketing template.
- R-11 PASS: controls 8px, cards/popovers 12px, chips and avatars full.
- R-15, R-16 PASS: action verbs ("Export PNG", "Apply", "Add first message"); no buzzwords.
- R-20, R-21, R-29, R-30, R-31 PASS: specific to chat mockups; light default with toggle; neutral + one accent; original shell; reasons written.

Result: PASS after fixes (mobile toolbar overflow, cramped title, hidden save status, export zoom bug, undo grouping).
