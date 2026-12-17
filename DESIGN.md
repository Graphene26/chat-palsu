# DESIGN.md — Fake Chat Studio (App Shell)

> Neutral studio chrome around a native chat canvas.
> Base reference: Refero Styles "Ui" (shadcn/ui), adapted for a high-density editor.
> Stack: **Tailwind CSS v4 + shadcn/ui + lucide-react**. Default theme: **Light** (Dark via toggle).

---

## 0. Scope — read this first

This app has two UI layers. This file governs **only Layer A**.

| Layer | What it is | Governed by |
|---|---|---|
| **A. App Shell** | Landing page, catalog, top bar, left panel, right inspector, floating toolbar, modals, toasts | **This DESIGN.md** (`--app` / shadcn tokens) |
| **B. Chat Canvas** | The native replica of WhatsApp, iMessage, Instagram DM, TikTok DM, etc. inside the stage | Per-platform files (`/platforms/*.css`, `--chat-*` tokens). **Never** styled by this file |

Hard rules:
1. No shell token, font, utility class, or `dark:` variant may affect anything inside `[data-chat-canvas]`.
2. Shell theme (`data-app-theme`) and chat theme (`data-chat-theme`) are **independent**. A light studio can preview a dark WhatsApp, and vice versa.
3. Shell chrome stays achromatic. The only shell colors are the **brand violet** (`#6161ff`), the **brand gradient** (rare, see §3.3), and **destructive red**.

---

## 1. Design principles

- **The canvas is the hero.** Chrome is quiet, grey, and flat so native bubble colors (WhatsApp green, iMessage blue, Instagram gradient) read correctly.
- **Dense but calm.** 13px controls, 32px rows, 4px grid. Many controls, little noise.
- **One accent job.** Violet marks *state* (selected, on, active, focused) and the single primary CTA (Export). It never decorates.
- **Borders over shadows.** Panels separate with 1px hairlines; shadows only for floating layers (toolbar, popover, modal).
- **Icons are verbs.** Every editor action has one Lucide outline icon, a tooltip, and (where listed) a shortcut.

---

## 2. Layout

### 2.1 Studio Editor

```
┌──────────────────────────────────────────────────────────────────────┐
│ Top bar (52px)  logo · project name · platform │ undo redo · theme · Export │
├────────────┬───────────────────────────────────────────┬─────────────┤
│ Left panel │               Stage (dot grid)            │  Inspector  │
│ 280px      │                                           │  320px      │
│ Conversation│          ┌──────────────┐                │  sections   │
│ - People   │          │ Chat Canvas  │                 │  (accordion)│
│ - Messages │          │  (native UI) │                 │             │
│            │          └──────────────┘                 │             │
│            │     ┌─ floating toolbar (44px) ─┐         │             │
└────────────┴───────────────────────────────────────────┴─────────────┘
```

| Region | Size | Surface token | Notes |
|---|---|---|---|
| Top bar | h 52px | `--background` | bottom border `--border` |
| Left panel | w 280px (min 240) | `--sidebar` | right border |
| Inspector | w 320px (min 288) | `--sidebar` | left border, scrolls independently |
| Stage | flex 1 | `--stage` + dot grid | centers the device; padding 48px |
| Floating toolbar | h 44px | `--popover` | bottom-center of stage, 24px from bottom |

Responsive:
- `< 1280px`: inspector 288px, left panel 240px.
- `< 1024px`: left panel becomes a drawer (Sheet, left), toggled from the top bar.
- `< 768px`: inspector becomes a bottom Sheet (max 70vh); toolbar stays floating.

### 2.2 Landing page

- Top nav 56px, sticky, `--background` at 80% + `backdrop-blur-md`, bottom border.
- Content max-width **1200px**, side padding 24px (16px mobile).
- Hero: H1 + subtitle + 2 CTAs + one large static canvas preview. Section gap 80px (desktop) / 56px (mobile).
- Platform catalog: filter chips + card grid (4 / 3 / 2 / 1 columns at lg / md / sm / xs), gap 16px.

---

## 3. Color

### 3.1 Light (default) — `:root`, `[data-app-theme="light"]`

| Role | Token | Hex | Use |
|---|---|---|---|
| Page / top bar | `--background` | `#ffffff` | landing body, top bar |
| Panels | `--sidebar` | `#fafafa` | left panel, inspector |
| Raised | `--card`, `--popover` | `#ffffff` | cards, toolbar, popovers, modal, inputs |
| Stage | `--stage` | `#f5f5f5` | canvas background |
| Stage dots | `--stage-dot` | `#d4d4d4` | dot grid |
| Muted fill | `--muted` | `#f5f5f5` | segmented track, skeleton, kbd |
| Hover fill | `--accent` *(shadcn name)* | `#f2f2f2` | ghost/menu hover — **not brand** |
| Border | `--border`, `--input` | `#e5e5e5` | hairlines, input outline |
| Border strong | `--border-strong` | `#d4d4d4` | hover border, dividers in toolbar |
| Text | `--foreground` | `#0a0a0a` | primary text, icons |
| Text secondary | `--text-secondary` | `#525252` | field labels |
| Text muted | `--muted-foreground` | `#737373` | helper, placeholder, metadata |
| Text disabled | `--text-disabled` | `#a3a3a3` | disabled text/icons |
| **Brand** | `--primary` | `#6161ff` | Export CTA, switch on, slider range, checked |
| Brand hover | `--primary-hover` | `#5252f0` | |
| Brand pressed | `--primary-active` | `#4545d9` | |
| Brand soft | `--primary-soft` | `#efefff` | selected row, active chip bg |
| Brand text | `--primary-text` | `#5151f0` | violet text on white (≥ 4.5:1) |
| On brand | `--primary-foreground` | `#ffffff` | text on `--primary` |
| Focus ring | `--ring` | `#6161ff` | used at 40% alpha, 2px |
| Destructive | `--destructive` | `#e7000b` | delete actions |
| Destructive soft | `--destructive-soft` | `#fef2f2` | delete hover bg |
| Success | `--success` | `#15803d` | toast icon only |

### 3.2 Dark — `[data-app-theme="dark"]`

| Role | Token | Hex |
|---|---|---|
| Page / top bar | `--background` | `#0a0a0a` |
| Panels | `--sidebar` | `#111111` |
| Raised | `--card`, `--popover` | `#171717` |
| Stage | `--stage` | `#0a0a0a` |
| Stage dots | `--stage-dot` | `#262626` |
| Muted fill | `--muted` | `#1f1f1f` |
| Hover fill | `--accent` | `#222222` |
| Border / input | `--border`, `--input` | `#262626` |
| Border strong | `--border-strong` | `#333333` |
| Text | `--foreground` | `#fafafa` |
| Text secondary | `--text-secondary` | `#d4d4d4` |
| Text muted | `--muted-foreground` | `#a1a1a1` |
| Text disabled | `--text-disabled` | `#525252` |
| **Brand** | `--primary` | `#8181ff` |
| Brand hover | `--primary-hover` | `#9494ff` |
| Brand pressed | `--primary-active` | `#7070f5` |
| Brand soft | `--primary-soft` | `rgba(129,129,255,0.14)` |
| Brand text | `--primary-text` | `#9a9aff` |
| On brand | `--primary-foreground` | `#0a0a0a` *(dark text: white on #8181ff fails contrast)* |
| Focus ring | `--ring` | `#8181ff` |
| Destructive | `--destructive` | `#ff4d4f` |
| Destructive soft | `--destructive-soft` | `rgba(255,77,79,0.12)` |
| Success | `--success` | `#4ade80` |

### 3.3 Brand gradient

```css
--brand-gradient: conic-gradient(from 270deg,
  rgb(129,129,255) 15%, rgb(51,219,219) 40%, rgb(51,213,142) 55%,
  rgb(255,214,51) 65%, rgb(252,82,125) 85%, rgb(129,129,255) 100%);
```

The gradient contains green and blue that also appear in native chat bubbles, so it is a **signature, not a fill**.

Allowed (max one visible instance per viewport, except the export modal):
- Logo mark (small square/circle, ≤ 32px).
- Export button **border on hover/focus** (1.5px gradient ring, see §6.1).
- Export progress spinner (conic ring rotating).
- Landing hero: one small element (e.g. a badge border or 2px underline under one word).
- "Pro"/"New" badge border.

Forbidden:
- Inside `[data-chat-canvas]` or as the stage background.
- Behind text, as panel/sidebar/top-bar backgrounds, or as large fills.
- On more than one button.
- Animated outside the export progress state.

### 3.4 Accent vs. native-bubble collision rules

- Violet `#6161ff` sits near Instagram/Messenger purples. Keep violet **off the stage**: no violet overlays, no violet stage background, no violet shadows.
- Exception: the **selection outline** on a canvas element (1.5px `--primary`, 2px offset) lives in a separate overlay layer above the canvas and is excluded from export.
- No green or blue anywhere in shell chrome (success toast icon only).

---

## 4. Typography

Families:
- **Sans:** `Geist`, fallback `Inter, ui-sans-serif, system-ui, sans-serif`. Features: `"ss01", "cv11"`.
- **Mono:** `Geist Mono`, fallback `JetBrains Mono, ui-monospace, monospace`. For timestamps, zoom %, numeric slider values, kbd, file sizes.

Weights: 400, 500, 600 only. Never 700+.

### 4.1 Studio scale (editor — default)

| Token | Size / line-height | Weight | Tracking | Use |
|---|---|---|---|---|
| `text-micro` | 11 / 16 | 500 | +0.04em, uppercase | inspector section headers |
| `text-caption` | 12 / 16 | 400 | 0 | helper text, metadata, badges |
| `text-control` | 13 / 20 | 400–500 | 0 | **default UI size**: inputs, buttons, labels, menu items |
| `text-body` | 14 / 20 | 400 | 0 | modal body, empty states |
| `text-title` | 16 / 24 | 600 | -0.01em | panel titles, card titles |
| `text-modal-title` | 18 / 28 | 600 | -0.015em | modal/sheet titles |

### 4.2 Landing scale (landing page only)

| Token | Size / line-height | Weight | Tracking |
|---|---|---|---|
| `text-display` | 48 / 52 (mobile 36 / 40) | 600 | -0.04em |
| `text-h2` | 32 / 40 (mobile 26 / 32) | 600 | -0.03em |
| `text-h3` | 20 / 28 | 600 | -0.02em |
| `text-lead` | 16 / 26 | 400 | 0 |

Rules: never use landing sizes inside the studio. Body text never below 12px. Uppercase only for `text-micro`.

---

## 5. Spacing, radius, elevation, motion

### 5.1 Spacing — 4px base

Scale: `2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80`.

| Context | Value |
|---|---|
| Panel padding (x) | 16px |
| Inspector section padding | 12px 16px |
| Gap between fields | 12px |
| Label → control | 6px |
| Inline icon → text | 6px (8px in buttons ≥ 36px) |
| Toolbar item gap | 2px; group divider margin 6px |
| Modal padding | 24px (body), 16px 24px (footer) |
| Card padding (landing) | 16px |

### 5.2 Control heights

| Size | Height | Use |
|---|---|---|
| `xs` | 24px | inline chips, tiny icon buttons inside rows |
| `sm` | 28px | segmented items, list row actions, toolbar buttons (compact) |
| `md` | **32px** | **default** inputs, selects, buttons in panels |
| `lg` | 40px | modal CTA, landing CTA |
| toolbar | 36px icon buttons inside a 44px bar |

### 5.3 Radius

`--radius: 0.5rem` (8px). Derived (shadcn convention):

| Token | Value | Use |
|---|---|---|
| `rounded-sm` | 4px | kbd, badge, checkbox |
| `rounded-md` | 6px | segmented items, menu items, small icon buttons |
| `rounded-lg` | 8px | inputs, selects, buttons, textarea |
| `rounded-xl` | 12px | cards, popovers, toolbar, modal, toast |
| `rounded-2xl` | 16px | landing preview frame |
| `rounded-full` | 9999px | avatar, switch, slider thumb, filter chips |

No radius above 16px in the shell. (Device frames inside the canvas follow the platform spec, not this table.)

### 5.4 Elevation

| Token | Light | Dark | Use |
|---|---|---|---|
| `--shadow-xs` | `0 1px 2px rgba(0,0,0,0.05)` | `none` | active segmented item, inputs (optional) |
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.08)` | `0 1px 2px rgba(0,0,0,0.5)` | landing card hover |
| `--shadow-popover` | `0 8px 24px -6px rgba(0,0,0,0.12)` | `0 8px 24px -6px rgba(0,0,0,0.6)` | dropdowns, tooltips, popovers |
| `--shadow-toolbar` | `0 8px 28px -8px rgba(0,0,0,0.18)` | `0 8px 28px -8px rgba(0,0,0,0.7)` | floating toolbar |
| `--shadow-modal` | `0 24px 64px -16px rgba(0,0,0,0.25)` | `0 24px 64px -16px rgba(0,0,0,0.8)` | modal, sheet |

Every floating surface also has a 1px `--border`. Panels have **no** shadow.

### 5.5 Motion (shell UI only)

| Token | Value | Use |
|---|---|---|
| `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | everything |
| `--dur-fast` | 120ms | hover, press, color |
| `--dur-base` | 180ms | popover, accordion, switch |
| `--dur-slow` | 240ms | modal, sheet |

Respect `prefers-reduced-motion`: drop transforms, keep opacity fades ≤ 120ms.
Canvas animations (typing indicator, message pop-in, the "animation speed" slider) belong to Layer B and are not limited by these tokens.

---

## 6. Components

All components come from shadcn/ui unless marked *custom*. Default size is `md` (32px) inside the studio.

### 6.1 Buttons

| Variant | Light | Dark | Use |
|---|---|---|---|
| `primary` | bg `--primary`, text `--primary-foreground` | same tokens | **one per view**: Export, landing "Open Studio" |
| `secondary` | bg `--muted`, text `--foreground` | same | Cancel-ish neutral actions, "Add message" in panel |
| `outline` | transparent, 1px `--border`, text `--foreground`; hover border `--border-strong` + bg `--accent` | same | secondary actions in modals |
| `ghost` | transparent; hover bg `--accent` | same | toolbar, inline row actions |
| `destructive-ghost` | text `--destructive`; hover bg `--destructive-soft` | same | Delete message/participant |
| `link` | text `--primary-text`, underline on hover | same | inline links |

Specs: height 32px, padding-x 12px, radius 8px, `text-control` weight 500, icon 16px, gap 6px.
`lg` (40px): padding-x 16px, text 14px, icon 18px.

**Export button (custom recipe):** `primary` + gradient ring on hover/focus-visible:
```css
.btn-export { position: relative; }
.btn-export::before {
  content: ""; position: absolute; inset: -2px; border-radius: 10px; padding: 1.5px;
  background: var(--brand-gradient);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  opacity: 0; transition: opacity var(--dur-fast) var(--ease-out);
}
.btn-export:hover::before, .btn-export:focus-visible::before { opacity: 1; }
```

### 6.2 Icon button (*custom wrapper over Button ghost*)

- Sizes: 24 / 28 / 32 / 36px square; icon 14 / 16 / 16 / 18px.
- Radius 6px (≤ 28px) or 8px (≥ 32px).
- Always has `aria-label` + Tooltip (label + kbd shortcut).
- Toggle variant (`aria-pressed="true"`): bg `--primary-soft`, icon `--primary-text`.

### 6.3 Inputs

- **Text input / textarea:** h 32px (textarea min 72px, auto-grow to 160px), bg `--card`, 1px `--input`, radius 8px, padding 0 10px, `text-control`. Placeholder `--muted-foreground`. Hover border `--border-strong`. Focus: border `--primary` + ring `0 0 0 3px color-mix(in oklab, var(--ring) 25%, transparent)`.
- **Field label:** `text-control` 500, `--text-secondary`, 6px above control. Optional helper `text-caption` `--muted-foreground` 4px below.
- **Inline field row** (*custom*, for compact inspector): label left (w 96px, truncate) + control right, row height 32px, gap 8px.
- **Number input with unit:** right-aligned Geist Mono value, unit suffix in `--muted-foreground`.
- **Datetime / timestamp:** text input with `Clock` icon prefix, Geist Mono value, Popover picker; quick chips "Now", "-1m", "+1m".

### 6.4 Select / Dropdown / Combobox

- Trigger matches text input; `ChevronDown` 16px `--muted-foreground` on the right.
- Content: `--popover`, 1px border, radius 12px, padding 4px, `--shadow-popover`.
- Item: h 32px, radius 6px, padding 0 8px, `text-control`; hover bg `--accent`; selected shows `Check` 16px in `--primary-text`.
- Platform select shows each platform's logo at 16px (logos are the only multicolor marks allowed in the shell besides the brand gradient).

### 6.5 Segmented control (*custom over ToggleGroup*)

- Track: bg `--muted`, padding 2px, radius 8px, h 32px.
- Item: h 28px, radius 6px, padding 0 10px, `text-control` 500, text `--muted-foreground`; hover text `--foreground`.
- Active: bg `--card`, text `--primary-text`, `--shadow-xs`, 1px ring `color-mix(in oklab, var(--primary) 20%, transparent)`.
- Icon-only items: 28px square, icon 16px.
- Use for: Chat theme (Light/Dark), sender (Me/Them), export format (PNG/MP4), export scale (1x/2x/3x), read receipt (Sent/Delivered/Read).

### 6.6 Switch

- Track 32×18px, radius full. Off: bg `--border-strong`. On: bg `--primary`.
- Thumb 14px, white (dark mode: `#fafafa`), `--shadow-xs`, travels 14px in `--dur-base`.
- Always paired with a label on the left in an inline field row; whole row is clickable.

### 6.7 Slider

- Track h 4px, radius full, bg `--muted` (dark: `--border-strong`). Range bg `--primary`.
- Thumb 14px, bg `--card`, 1.5px border `--primary`, `--shadow-xs`; hover/focus adds ring 4px `--primary` at 20%.
- Value readout right of the label in Geist Mono `text-caption` (e.g. `1.2×`, `800ms`).
- Optional tick marks for presets (0.5× / 1× / 1.5× / 2×) in `--border-strong`.

### 6.8 Checkbox / Radio

- 16px, radius 4px (checkbox) / full (radio), 1px `--border-strong`. Checked: bg `--primary`, icon `--primary-foreground`.

### 6.9 Tabs (inspector top)

- Underline style. h 40px, items `text-control` 500, text `--muted-foreground`.
- Active: text `--foreground`, 2px bottom bar `--primary`.
- Inspector tabs: **Message · Chat · Device**.

### 6.10 Inspector section (*custom over Accordion*)

- Header h 36px, padding 0 16px, `text-micro` uppercase `--muted-foreground`, `ChevronDown` 14px rotates on open; optional right-aligned icon actions (ghost 24px).
- Body padding 4px 16px 16px, field gap 12px.
- Sections separated by 1px `--border`.

Recommended inspector content:
- **Message tab:** Sender (segmented / select), Text (textarea), Timestamp, Read receipt (segmented), Reaction (select), Reply-to (select), Delete (destructive-ghost).
- **Chat tab:** Platform (select), Contact name, Avatar (avatar picker), Status (online / last seen / typing), Chat theme (segmented Light/Dark), Wallpaper (select).
- **Device tab:** Device frame (select), Status bar time, Battery (slider), Carrier, Animation: typing indicator (switch), speed (slider), delay between messages (slider).

### 6.11 Avatar picker (*custom*)

- 40px circular avatar preview + "Upload" outline button (`ImageUp`) + "Remove" ghost icon button (`X`).
- Dropzone variant: dashed 1px `--border-strong`, radius 12px, h 96px; drag-over: border `--primary`, bg `--primary-soft`.

### 6.12 Message list (left panel, *custom*)

- Row h 40px (2-line variant 52px), padding 0 8px, radius 8px, gap 8px.
- Content: `GripVertical` (14px, `--text-disabled`, visible on hover) · sender avatar 20px · text preview (truncate, `text-control`) · timestamp (Geist Mono `text-caption`, `--muted-foreground`).
- Hover: bg `--accent`; row actions appear (Copy, Trash2) as 24px ghost icon buttons.
- Selected: bg `--primary-soft`, text `--foreground`, 2px left inset bar `--primary`.
- Dragging: `--shadow-popover`, bg `--card`, drop indicator 2px line `--primary`.
- "Them" vs "Me" sender is indicated by avatar + a small `text-caption` label, **never** by bubble colors.

### 6.13 Floating toolbar (*custom*)

- Container: h 44px, padding 4px, bg `--popover`, 1px `--border`, radius 12px, `--shadow-toolbar`.
- Items: 36px ghost icon buttons, icon 18px, gap 2px; groups separated by 1px × 20px `--border-strong` divider with 6px side margin.
- Groups (left → right): **Add message · Swap sender · Duplicate · Delete** | **Undo · Redo** | **Zoom out · zoom % (Geist Mono 12px, 48px wide, click to reset) · Zoom in · Fit** | **Play preview**.
- Disabled items: icon `--text-disabled`, no hover.

### 6.14 Top bar

- Left: logo mark (24px, brand gradient allowed) · wordmark `text-title` · project name (inline editable, `text-control` 500; hover shows 1px `--border` box).
- Center (optional): platform select.
- Right: Undo/Redo (32px ghost) · theme toggle (`SunMoon`) · divider · **Export** (primary, `Download` icon).

### 6.15 Tooltip & Kbd

- Tooltip: bg `--foreground`, text `--background`, `text-caption` 500, padding 4px 8px, radius 6px, delay 400ms.
- Kbd inside tooltip: Geist Mono 11px, bg white/15%, radius 4px, padding 0 4px.

### 6.16 Export modal (*custom over Dialog*)

- Width 480px, radius 12px, `--shadow-modal`, overlay `rgba(0,0,0,0.4)` (dark `0.6`) + `backdrop-blur-sm`.
- Header: `text-modal-title` "Export" + close (`X`, 32px ghost).
- Body (field gap 16px):
  - Format: segmented **PNG · MP4** (icons `Image`, `Film`).
  - PNG: Scale segmented 1x/2x/3x · Background segmented Transparent/With frame · output size readout (Geist Mono `text-caption`).
  - MP4: Resolution select · FPS segmented 30/60 · duration readout · "Include typing animation" switch.
  - Small live thumbnail of the export node (bg `--stage`, radius 8px).
- Footer: right-aligned **Cancel** (outline) + **Export PNG / Export Video** (primary `lg`).
- Progress state: replaces body with a 48px conic spinner (`--brand-gradient`, 4px stroke via mask, rotating 1s linear) + percentage (Geist Mono 14px) + "Cancel" ghost.
- Done state: `CheckCircle2` 20px `--success` + filename + "Download again" outline.

### 6.17 Toast (sonner)

- bg `--popover`, 1px border, radius 12px, `--shadow-popover`, `text-control`; icon 16px (success `--success`, error `--destructive`); bottom-right, 16px offset; 4s.

### 6.18 Landing components

- **Platform card:** bg `--card`, 1px `--border`, radius 12px, overflow hidden. Top: preview area 4:3, bg `--stage` with dot grid, chat screenshot centered. Bottom: padding 12px 16px; platform logo 16px + name `text-control` 500; meta `text-caption` muted. Hover: border `--border-strong`, `--shadow-sm`, preview image scale 1.02 (`--dur-base`). Whole card is a link.
- **Filter chips:** h 32px, radius full, padding 0 12px, 1px `--border`, `text-control`. Active: bg `--foreground`, text `--background` (neutral, not violet — keeps the grid calm).
- **Badge:** h 20px, radius 4px, padding 0 6px, `text-caption` 500; variants: neutral (`--muted`), outline, brand (`--primary-soft` + `--primary-text`).

---

## 7. Interaction states (apply to every interactive component)

| State | Treatment |
|---|---|
| Default | as specified per component |
| Hover | bg `--accent` (ghost/menu) · border `--border-strong` (outline/input) · `--primary-hover` (primary) — `--dur-fast` |
| Pressed | bg one step darker (`--primary-active` for primary; `color-mix(--accent, --foreground 4%)` for ghost); no scale transform |
| Focus-visible | 2px ring `--ring` at 40% alpha, 2px offset in `--background`; never remove outlines without this |
| Selected / On | `--primary-soft` bg + `--primary-text`, or `--primary` fill (switch, checkbox, slider range) |
| Disabled | opacity 0.5, `cursor-not-allowed`, no hover; text `--text-disabled` |
| Loading | button keeps width; icon swaps to `Loader2` spinning; label stays; `aria-busy="true"` |
| Error | border `--destructive`, helper text `--destructive` `text-caption`, `aria-invalid="true"` |
| Empty | centered `text-body` muted + one secondary action (e.g. "Add first message") |

---

## 8. Iconography

- Library: **lucide-react** only. Outline, `strokeWidth={1.75}`, `absoluteStrokeWidth`.
- Sizes: 14px (dense rows), **16px (default in panels/forms)**, 18px (toolbar, top bar), 20px (empty states/modals).
- Color: `currentColor`. Default `--foreground`; secondary `--muted-foreground`; disabled `--text-disabled`; destructive `--destructive`; active `--primary-text`.
- No filled icons, no duotone, no emoji as icons. Icons inside the chat canvas are platform replicas (Layer B) and **never** Lucide.

| Action | Icon | Shortcut |
|---|---|---|
| Add message | `MessageSquarePlus` | ⌘↵ |
| Add participant | `UserPlus` | — |
| Swap sender (Me ↔ Them) | `ArrowLeftRight` | S |
| Duplicate | `Copy` | ⌘D |
| Delete | `Trash2` | ⌫ |
| Undo / Redo | `Undo2` / `Redo2` | ⌘Z / ⇧⌘Z |
| Reorder handle | `GripVertical` | — |
| Export / Download | `Download` | ⌘E |
| PNG / Video | `Image` / `Film` | — |
| Upload avatar | `ImageUp` | — |
| Timestamp | `Clock` | — |
| Read receipt | `CheckCheck` | — |
| Typing indicator | `Ellipsis` | — |
| Play / Pause preview | `Play` / `Pause` | Space |
| Zoom in / out / fit | `ZoomIn` / `ZoomOut` / `Maximize` | ⌘= / ⌘− / ⇧1 |
| App theme | `SunMoon` | — |
| Chat theme | `Sun` / `Moon` (segmented) | — |
| Device | `Smartphone` | — |
| Show / hide | `Eye` / `EyeOff` | — |
| More | `Ellipsis` (in a 28px icon button) | — |
| Close | `X` | Esc |
| Settings | `Settings2` | — |

Shortcuts use `⌘` on macOS and `Ctrl` elsewhere; show them in tooltips with the Kbd component.

---

## 9. Stage & Chat Canvas contract

### 9.1 Stage (shell-owned)

```css
.stage {
  background-color: var(--stage);
  background-image: radial-gradient(var(--stage-dot) 1px, transparent 1px);
  background-size: 16px 16px;
  background-position: -8px -8px;
}
```
- Device is centered; zoom 25–200% via CSS `transform: scale()` on a wrapper (not on the export node).
- Selection outline, hover outline, and drag handles render in an **overlay layer** (`.stage-overlay`, `pointer-events` as needed) — never inside the export node.

### 9.2 Chat Canvas (platform-owned)

DOM contract:
```html
<div class="stage">
  <div class="stage-zoom" style="transform: scale(var(--zoom))">
    <div id="export-root"
         data-chat-canvas
         data-chat-platform="whatsapp"
         data-chat-theme="dark">
      <!-- native replica, styled only by /platforms/whatsapp.css -->
    </div>
  </div>
  <div class="stage-overlay"><!-- selection UI --></div>
  <Toolbar />
</div>
```

Isolation reset (required):
```css
[data-chat-canvas] {
  all: initial;            /* drop inherited shell font, color, line-height */
  display: block;
  isolation: isolate;
  contain: layout paint style;
  -webkit-font-smoothing: antialiased;
}
[data-chat-canvas] *, [data-chat-canvas] *::before, [data-chat-canvas] *::after {
  box-sizing: border-box;
}
```
- Platform fonts are set by platform CSS (e.g. iOS `-apple-system, "SF Pro Text"`; WhatsApp Android `Roboto`).
- Platform tokens use the `--chat-` prefix only (`--chat-bubble-out`, `--chat-bubble-in`, `--chat-wallpaper`, …) and are scoped to `[data-chat-platform="…"][data-chat-theme="…"]`.
- Inside the canvas: **no** Tailwind `dark:` variants, **no** shadcn components, **no** shell tokens (`--primary`, `--border`, …).
- Export captures `#export-root` only (at chosen scale), so stage dots, zoom, overlay, and toolbar never appear in output.

---

## 10. Tailwind v4 + shadcn implementation

```css
/* app/globals.css */
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:where([data-app-theme="dark"], [data-app-theme="dark"] *));

:root, [data-app-theme="light"] {
  --radius: 0.5rem;

  --background: #ffffff;
  --foreground: #0a0a0a;
  --card: #ffffff;
  --card-foreground: #0a0a0a;
  --popover: #ffffff;
  --popover-foreground: #0a0a0a;
  --primary: #6161ff;
  --primary-foreground: #ffffff;
  --secondary: #f5f5f5;
  --secondary-foreground: #0a0a0a;
  --muted: #f5f5f5;
  --muted-foreground: #737373;
  --accent: #f2f2f2;              /* shadcn hover fill, NOT brand */
  --accent-foreground: #0a0a0a;
  --destructive: #e7000b;
  --border: #e5e5e5;
  --input: #e5e5e5;
  --ring: #6161ff;

  --sidebar: #fafafa;
  --sidebar-foreground: #0a0a0a;
  --sidebar-primary: #6161ff;
  --sidebar-primary-foreground: #ffffff;
  --sidebar-accent: #f2f2f2;
  --sidebar-accent-foreground: #0a0a0a;
  --sidebar-border: #e5e5e5;
  --sidebar-ring: #6161ff;

  /* app-specific */
  --primary-hover: #5252f0;
  --primary-active: #4545d9;
  --primary-soft: #efefff;
  --primary-text: #5151f0;
  --destructive-soft: #fef2f2;
  --success: #15803d;
  --border-strong: #d4d4d4;
  --text-secondary: #525252;
  --text-disabled: #a3a3a3;
  --stage: #f5f5f5;
  --stage-dot: #d4d4d4;

  --brand-gradient: conic-gradient(from 270deg,
    rgb(129,129,255) 15%, rgb(51,219,219) 40%, rgb(51,213,142) 55%,
    rgb(255,214,51) 65%, rgb(252,82,125) 85%, rgb(129,129,255) 100%);

  --shadow-xs: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.08);
  --shadow-popover: 0 8px 24px -6px rgba(0,0,0,0.12);
  --shadow-toolbar: 0 8px 28px -8px rgba(0,0,0,0.18);
  --shadow-modal: 0 24px 64px -16px rgba(0,0,0,0.25);

  --ease-out: cubic-bezier(0.2, 0, 0, 1);
  --dur-fast: 120ms;
  --dur-base: 180ms;
  --dur-slow: 240ms;
}

[data-app-theme="dark"] {
  --background: #0a0a0a;
  --foreground: #fafafa;
  --card: #171717;
  --card-foreground: #fafafa;
  --popover: #171717;
  --popover-foreground: #fafafa;
  --primary: #8181ff;
  --primary-foreground: #0a0a0a;
  --secondary: #1f1f1f;
  --secondary-foreground: #fafafa;
  --muted: #1f1f1f;
  --muted-foreground: #a1a1a1;
  --accent: #222222;
  --accent-foreground: #fafafa;
  --destructive: #ff4d4f;
  --border: #262626;
  --input: #262626;
  --ring: #8181ff;

  --sidebar: #111111;
  --sidebar-foreground: #fafafa;
  --sidebar-primary: #8181ff;
  --sidebar-primary-foreground: #0a0a0a;
  --sidebar-accent: #222222;
  --sidebar-accent-foreground: #fafafa;
  --sidebar-border: #262626;
  --sidebar-ring: #8181ff;

  --primary-hover: #9494ff;
  --primary-active: #7070f5;
  --primary-soft: rgba(129,129,255,0.14);
  --primary-text: #9a9aff;
  --destructive-soft: rgba(255,77,79,0.12);
  --success: #4ade80;
  --border-strong: #333333;
  --text-secondary: #d4d4d4;
  --text-disabled: #525252;
  --stage: #0a0a0a;
  --stage-dot: #262626;

  --shadow-xs: none;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.5);
  --shadow-popover: 0 8px 24px -6px rgba(0,0,0,0.6);
  --shadow-toolbar: 0 8px 28px -8px rgba(0,0,0,0.7);
  --shadow-modal: 0 24px 64px -16px rgba(0,0,0,0.8);
}

@theme inline {
  --font-sans: "Geist", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "JetBrains Mono", ui-monospace, monospace;

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary-hover: var(--primary-hover);
  --color-primary-active: var(--primary-active);
  --color-primary-soft: var(--primary-soft);
  --color-primary-text: var(--primary-text);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-soft: var(--destructive-soft);
  --color-success: var(--success);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-text-secondary: var(--text-secondary);
  --color-text-disabled: var(--text-disabled);
  --color-stage: var(--stage);
  --color-stage-dot: var(--stage-dot);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);

  --radius-sm: calc(var(--radius) - 4px);  /* 4px */
  --radius-md: calc(var(--radius) - 2px);  /* 6px */
  --radius-lg: var(--radius);              /* 8px */
  --radius-xl: calc(var(--radius) + 4px);  /* 12px */
  --radius-2xl: calc(var(--radius) + 8px); /* 16px */

  --text-micro: 11px;    --text-micro--line-height: 16px;
  --text-caption: 12px;  --text-caption--line-height: 16px;
  --text-control: 13px;  --text-control--line-height: 20px;
  --text-body: 14px;     --text-body--line-height: 20px;
  --text-title: 16px;    --text-title--line-height: 24px;
  --text-modal-title: 18px; --text-modal-title--line-height: 28px;
  --text-display: 48px;  --text-display--line-height: 52px;
  --text-h2: 32px;       --text-h2--line-height: 40px;
  --text-h3: 20px;       --text-h3--line-height: 28px;
  --text-lead: 16px;     --text-lead--line-height: 26px;

  --shadow-xs: var(--shadow-xs);
  --shadow-sm: var(--shadow-sm);
  --shadow-popover: var(--shadow-popover);
  --shadow-toolbar: var(--shadow-toolbar);
  --shadow-modal: var(--shadow-modal);

  --ease-out: var(--ease-out);
}

@layer base {
  * { @apply border-border outline-ring/40; }
  body {
    @apply bg-background text-foreground font-sans text-control antialiased;
    font-feature-settings: "ss01", "cv11";
  }
}
```

Theme switching: set `data-app-theme` on `<html>` (persist in localStorage, default `light`). Set `data-chat-theme` only on `#export-root`.

shadcn setup notes:
- `components.json`: style `new-york`, `baseColor: neutral`, `cssVariables: true`, `iconLibrary: lucide`.
- After adding components, change default Button/Input/Select height from 36px (`h-9`) to **32px (`h-8`)** and text to `text-control`.
- shadcn's `accent` = neutral hover fill. Use `primary` / `primary-soft` / `primary-text` for anything violet.

---

## 11. Accessibility

- Contrast: body text ≥ 4.5:1 (all `--foreground` / `--text-secondary` / `--muted-foreground` pairs pass on their surfaces). `--primary-text` passes on white and on `--primary-soft`.
- White on `#6161ff` ≈ 4.5:1 — keep primary button text ≥ 13px weight 500. In dark mode use dark text on `#8181ff`.
- Every icon-only control: `aria-label` + tooltip. Toggle buttons use `aria-pressed`. Segmented controls use `role="radiogroup"`.
- Full keyboard path: Tab through top bar → left panel → stage toolbar → inspector. Arrow keys move selection in the message list; `Alt+↑/↓` reorders.
- Hit target ≥ 28px in dense areas, ≥ 40px on touch (< 768px).
- Never rely on color alone for selection: selected rows also get the left bar; active segments also get the raised surface.

---

## 12. Do / Don't

**Do**
- Keep shell chrome grey; let the canvas carry all color.
- Use violet only for state (selected / on / focus) and the single Export CTA.
- Use 13px `text-control` and 32px controls as the studio default.
- Separate panels with 1px borders; reserve shadows for floating layers.
- Use Lucide outline icons at 16/18px with tooltips and shortcuts.
- Keep shell and chat themes independent (`data-app-theme` vs `data-chat-theme`).
- Wrap the chat replica in `[data-chat-canvas]` with the isolation reset.

**Don't**
- Don't put the brand gradient on fills, backgrounds, text, or inside the canvas.
- Don't use green or blue anywhere in shell chrome.
- Don't use landing type sizes (≥ 20px) inside the studio.
- Don't use weights above 600 or radii above 16px.
- Don't use shadcn `accent` for brand color.
- Don't use Tailwind `dark:` utilities, shadcn components, or Lucide icons inside the canvas.
- Don't add decorative illustrations, gradients, or colored shadows to the shell.
- Don't place more than one primary (violet) button in a view.

---

## 13. Agent checklist (before finishing any UI task)

- [ ] Uses only tokens from §3 / §10; no raw hex in components.
- [ ] Controls are 32px, text 13px, radius 8px (cards/popovers 12px).
- [ ] Every interactive element has hover, focus-visible, disabled states (§7).
- [ ] Every icon-only button has `aria-label` + tooltip.
- [ ] Violet appears only on state indicators and one primary CTA.
- [ ] Brand gradient appears at most once per viewport and never in the canvas.
- [ ] Nothing in `[data-chat-canvas]` inherits shell fonts, colors, or `dark:` styles.
- [ ] Export captures `#export-root` only (no dots, overlay, or toolbar).
- [ ] Both `data-app-theme="light"` and `"dark"` were checked.
