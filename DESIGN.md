# 03 — NOCTURNE · Design Spec

> Electronic music festival · 06–08 August 2027 · Kessler Works, Rotterhaven
> Owner: Design agent. This file is the single source of truth for the Code, Animation and QA agents.
> Everything here is decided. If something is missing, follow the nearest rule in this file and do not invent new colours, fonts or easings.

---

## 1. Concept, audience, tone

**Concept.** NOCTURNE is three nights inside a decommissioned power station. The site should feel like the moment the lights cut and the bass drops: a near-black void, condensed type at stadium scale, and acid-lime signals cutting through ultraviolet haze. Motion is rhythmic and reacts to the visitor. Text decodes like a corrupted broadcast, marquees lean into your scroll speed, and artist posters follow your cursor like flyers pasted on the dark.

**Mood words:** voltage, after-midnight, industrial, hypnotic, decoded.

**Audience.** People aged 21–38 who follow club music. They are used to Resident Advisor-style listings and buy on their phones, often late at night, and around 70% visit on mobile. They want three answers fast: who is playing, when and where, and how much. Secondary audiences are press and partners, who need dates, venue and contact details without hunting.

**Tone of voice.** Short, imperative and nocturnal. Sentences stay under 12 words. Headlines are uppercase with no exclamation marks. Write with confidence and a little mystery, and never sound corporate. Write numbers as digits. Times use 24h format with a leading zero (e.g. `23:40`). Dates in labels use `06.08.27`, and dates in prose use `6 August 2027`.

---

## 2. Design tokens

All tokens live in `src/app/globals.css` as CSS custom properties inside a Tailwind v4 `@theme` block, so utilities like `bg-void`, `text-lime` and `font-display` exist.

### 2.1 Colour (60 / 30 / 10)

| Token | Hex | Role | Share |
|---|---|---|---|
| `--color-void` | `#07070A` | Page background. The dominant surface. | **60%** |
| `--color-ink` | `#0E0E13` | Alternate section background (Stages, FAQ). | (part of 60) |
| `--color-surface` | `#15151C` | Cards, ticket tiers, menu overlay, inputs. | **30%** (with bone) |
| `--color-line` | `#2A2A35` | 1px borders, dividers, table rules. | 30 |
| `--color-bone` | `#EDEBF2` | Primary text, large outlined type. | 30 |
| `--color-mute` | `#8A8798` | Secondary text, meta labels. | 30 |
| `--color-lime` | `#C6FF1A` | **The accent.** CTAs, focus ring, active states, countdown digits, cursor. | **10%** |
| `--color-uv` | `#7B3BFF` | Ultraviolet haze and glow in graphics and poster fills. Use it as a large shape or gradient, never as body text. | (supports 10) |
| `--color-uv-300` | `#A57CFF` | Ultraviolet when used as *text* (tags, genre labels). | (supports 10) |
| `--color-danger` | `#FF4D6D` | Form error text and "Sold out" stamp only. | rare |

Rules:
- Lime is the only interactive colour. If it is lime, it is clickable or live. The one exception is the decorative posters.
- Ultraviolet appears only as light: radial glows, poster gradients, haze. It never fills a button.
- Never set lime text on a UV background, and never put lime and UV side by side at the same size. UV is always blurred or behind.
- Selection: `::selection { background: var(--color-lime); color: var(--color-void); }`.

Gradients:
- `--grad-haze`: `radial-gradient(60% 50% at 70% 30%, rgba(123,59,255,.55) 0%, rgba(123,59,255,.0) 70%)`
- `--grad-haze-low`: `radial-gradient(80% 60% at 20% 100%, rgba(123,59,255,.35) 0%, transparent 70%)`
- `--grad-lime-edge`: `linear-gradient(90deg, transparent, rgba(198,255,26,.6), transparent)` (1px hairlines under active items)

### 2.2 Typography

All fonts are loaded with `next/font/google` in `src/app/fonts.ts` and exposed as CSS variables.

| Role | Google font (next/font import) | Weights | Variable | Usage |
|---|---|---|---|---|
| Display | `Big_Shoulders_Display` | 700, 800, 900 | `--font-display` | All headlines, artist names, numbers. Always uppercase. |
| Body | `Space_Grotesk` | 400, 500, 700 | `--font-body` | Paragraphs, buttons, nav links. |
| Mono | `JetBrains_Mono` | 400, 500 | `--font-mono` | Labels, timestamps, meta, countdown units, coordinates. Always uppercase. |

`display: 'swap'`, `subsets: ['latin']`. Display letter-spacing is `-0.01em` at mega/display-1 and `0` below that. Mono letter-spacing is `0.12em`.

**Fluid type scale** (min at 390px, max at 1440px):

| Token | clamp() | ≈390 / ≈1440 | Line-height | Font / weight |
|---|---|---|---|---|
| `--fs-mega` | `clamp(4.75rem, 1.2rem + 20vw, 19rem)` | 97px / 304px | 0.8 | display 900 |
| `--fs-d1` | `clamp(3rem, 1.6rem + 7.2vw, 9rem)` | 54px / 129px | 0.85 | display 900 |
| `--fs-d2` | `clamp(2.25rem, 1.4rem + 4vw, 5.5rem)` | 38px / 80px | 0.9 | display 800 |
| `--fs-h3` | `clamp(1.5rem, 1.1rem + 1.6vw, 2.5rem)` | 24px / 40px | 1.0 | display 800 |
| `--fs-lead` | `clamp(1.125rem, 1rem + 0.5vw, 1.5rem)` | 18px / 23px | 1.4 | body 400 |
| `--fs-body` | `clamp(1rem, 0.95rem + 0.2vw, 1.125rem)` | 16px / 18px | 1.55 | body 400 |
| `--fs-small` | `0.875rem` | 14px | 1.5 | body 400/500 |
| `--fs-label` | `0.75rem` | 12px | 1.2 | mono 500, uppercase, `0.12em` |

Body copy is capped at `max-width: 60ch`. Lineup row artist names use `--fs-d2`.

### 2.3 Spacing (4/8 base)

`--space-1: 4px` · `--space-2: 8px` · `--space-3: 12px` · `--space-4: 16px` · `--space-5: 24px` · `--space-6: 32px` · `--space-7: 48px` · `--space-8: 64px` · `--space-9: 96px` · `--space-10: 128px` · `--space-11: 192px`

Section vertical padding: `--section-y: clamp(96px, 6rem + 6vw, 192px)`. The hero has its own padding rules.

### 2.4 Grid

| Breakpoint | Range | Columns | Gutter | Side margin | Max content width |
|---|---|---|---|---|---|
| Mobile | < 768 | 4 | 12px | 16px | 100% |
| Tablet (`md`) | 768–1023 | 8 | 20px | 32px | 100% |
| Desktop (`lg`) | 1024–1535 | 12 | 24px | 40px | 1600px |
| Wide (`2xl`) | ≥ 1536 | 12 | 32px | 64px | 1600px, centred |

Implement this as a `.grid-site` utility: `display:grid; grid-template-columns: repeat(var(--cols), minmax(0,1fr)); column-gap: var(--gutter); padding-inline: var(--margin); max-width: calc(1600px + 2*var(--margin)); margin-inline:auto`. Mega type and marquees deliberately break out of the grid and run full-bleed (`width:100vw`). That overflow must be clipped by `overflow-x: clip` on `<main>`, not by page scroll.

### 2.5 Radii, borders, elevation

- `--radius-0: 0` is the default. The aesthetic is hard-edged.
- `--radius-sm: 4px` for inputs and tags.
- `--radius-pill: 999px` for primary buttons and the countdown chip only.
- Elevation uses borders, not shadows: `1px solid var(--color-line)`. Hovered cards get `border-color: var(--color-bone)` at 40% opacity. The lime "glow" on the primary button hover is `box-shadow: 0 0 0 6px rgba(198,255,26,.15)`. This is the only shadow on the site.

### 2.6 Motion tokens

```css
--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);      /* GSAP: "expo.out"   – reveals, wipes */
--ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);     /* GSAP: "power3.out" – UI, hovers */
--ease-in-out-quint: cubic-bezier(0.83, 0, 0.17, 1); /* GSAP: "expo.inOut" – route wipe, pins */
--ease-in-quart: cubic-bezier(0.5, 0, 0.75, 0);      /* GSAP: "power3.in"  – exits */

--dur-instant: 90ms;   /* colour/opacity micro feedback */
--dur-fast: 200ms;     /* hovers, focus, chip states */
--dur-base: 400ms;     /* accordions, menu items */
--dur-slow: 800ms;     /* section reveals */
--dur-epic: 1200ms;    /* hero load, mega type */
```

Framer Motion springs: `springSnappy = { type:'spring', stiffness: 400, damping: 32, mass: 0.6 }` (poster follow, tilt), `springSoft = { type:'spring', stiffness: 160, damping: 22 }` (cursor ring).
Stagger tokens: `--stagger-xs: 0.03s` (chars), `--stagger-sm: 0.06s` (lines/rows), `--stagger-md: 0.12s` (cards/pins).

Only `transform`, `opacity`, `clip-path` and `filter: blur()` (blur on the hero glow only) may animate. Never animate width, height, top or left. The FAQ is the one exception: Framer Motion animates `height: auto` there.

---

## 3. Sitemap & sections

```
/            Home     Hero+Countdown → Marquee → Lineup (preview) → Stages → Experience → Tickets (preview) → FAQ → Footer
/lineup      Lineup   Page header → Day filter → Full lineup list (cursor poster) → Stage-times note → Footer
/tickets     Tickets  Page header → Tier cards → Compare table → Good to know → FAQ (tickets subset) → Footer
```

Global chrome on every route: `<SkipLink>`, `<SiteHeader>`, `<GrainOverlay>`, `<CursorDot>` (fine pointers only), `<RouteTransition>`, `<SiteFooter>`.

### 3.0 Global header (`SiteHeader`)

- **Purpose:** Wayfinding and a persistent ticket CTA.
- **Copy:**
  - Wordmark: `NOCTURNE` with a superscript `®`-style `27` (rendered `NOCTURNE²⁷` using `<sup>27</sup>`). Links to `/`.
  - Centre meta (desktop only, mono label): `06—08.08.27 · KESSLER WORKS · RHV`
  - Nav links: `Lineup` → `/lineup`, `Stages` → `/#stages`, `Experience` → `/#experience`, `FAQ` → `/#faq`
  - CTA button: `Get tickets` → `/tickets`
  - Mobile menu button: `Menu` / `Close` (text label, mono)
- **Desktop 1440:** Fixed, height 72px, transparent over the hero. After 80px of scroll it gets a `void` background at 80% with `backdrop-filter: blur(12px)` and a 1px bottom `line` border. Wordmark (display 900, 28px) sits left. The meta is absolutely centred. Nav links (body 500, 15px, gap 32px) and the CTA (pill, lime, 44px tall) sit right. Active route link gets a 1px lime underline with the `grad-lime-edge` style.
- **Mobile 390:** Height 60px, with the wordmark (24px) on the left and the `Menu` button on the right (44×44 hit area). The `Get tickets` CTA moves into the menu and into a **sticky bottom ticket bar** (see 3.7).
- **Menu overlay (mobile):** Full-screen `surface` panel. Links appear stacked in display 900 at `--fs-d1`: `LINEUP`, `STAGES`, `EXPERIENCE`, `TICKETS`, `FAQ`, each prefixed by a mono index `01`–`05`. The bottom shows the date line and a full-width lime `Get tickets` button. Focus is trapped while open, and `Esc` closes it.

### 3.1 Home — Hero + Countdown (`Hero`, `Countdown`)

- **Purpose:** Immediate identity, dates, venue, urgency, and the primary ticket CTA.
- **Copy:**
  - Eyebrow (mono label): `Edition 07 · Three nights · One power station`
  - Mega headline (scramble): `NOCTURNE`
  - Sub-headline line (display 800, `--fs-h3`): `06—08 AUGUST 2027`
  - Venue line (mono label): `KESSLER WORKS — ROTTERHAVEN — 51.9137° N, 4.4718° E`
  - Lead (body, `--fs-lead`): `Forty-two artists. Four stages. Seventy-two hours of sound inside a dead power station brought back to life after dark.`
  - Primary CTA: `Get tickets` → `/tickets`
  - Secondary CTA (text link with arrow): `See the lineup →` → `/lineup`
  - Countdown label: `Doors open in`. Units are `Days`, `Hrs`, `Min`, `Sec`. Target: `2027-08-06T18:00:00+02:00`. After the target, show `WE ARE LIVE` in lime.
  - Scroll hint (mono label, bottom-right): `Scroll — it gets louder`
- **Desktop 1440:** Height `100svh` (min 760px). Layers, back to front: (1) `HeroField` canvas filling the area, (2) the UV haze blob at the upper right, (3) content. The eyebrow sits at the top of cols 1–6, 128px below the header. The mega `NOCTURNE` runs full-bleed across cols 1–12, bottom-aligned at 46% of viewport height, with the left edge optically aligned to the margin (shift it by `-0.04em`). Below it is a 3-column row: cols 1–4 hold the date sub-headline and venue line, cols 5–8 hold the lead (max 36ch), and cols 9–12 hold the countdown chip, right-aligned, with the CTAs below it. The scroll hint sits bottom-right at 32px from the edges.
- **Mobile 390:** Height `100svh` (min 640px). Stacked: the eyebrow at top (96px below the header), then mega `NOCTURNE` sized to fit the width (`--fs-mega` gives about 97px), then the date and venue, then the lead (3–4 lines). The countdown runs full-width as a 4-cell row, and the CTAs follow as two full-width stacked buttons, primary first. The scroll hint is hidden.
- **Countdown component:** A `surface` chip, pill on desktop and a square-cornered row on mobile, with a 1px `line` border. It has 4 cells. Each digit pair is display 900 at 56px desktop and 40px mobile in **lime** with tabular figures (`font-variant-numeric: tabular-nums`). Unit labels are mono below the digits in `mute`. Cells are separated by a 1px `line` divider. A 6px pulsing lime dot sits before the `Doors open in` label.
- **Visual:** `HeroField` (see 4.1) plus `--grad-haze`.

### 3.2 Home — Velocity marquee (`VelocityMarquee`)

- **Purpose:** Energy and rhythm, and a typographic break that teases headliners.
- **Copy:**
  - Row A (display 900, `--fs-d1`, bone, separators are a lime `✶` glyph rendered as inline SVG): `HALCYON DREAD ✶ ISOLDE KRAY ✶ VELVET MACHINERY ✶ NULL CHOIR ✶ OBLIQUE SAINT ✶ DUSKWERK ✶`
  - Row B (display 900, `--fs-d1`, **outlined**: `color: transparent; -webkit-text-stroke: 1.5px var(--color-bone)`, moving the opposite direction): `72 HOURS ✶ 4 STAGES ✶ 42 ARTISTS ✶ 1 POWER STATION ✶ NO SLEEP ✶`
- **Desktop 1440:** Two full-bleed rows with 8px between them and `--space-9` padding above and below the section. Both rows sit inside a band rotated `-3deg` (row A) and `+2deg` (row B), so the rows cross slightly. The band is clipped with `overflow:hidden` on a full-width wrapper that is 20% taller than its content to avoid edge gaps.
- **Mobile 390:** Same layout, with type at the `--fs-d1` minimum (54px) and rotations at -3deg and +2deg.
- **Semantics:** The whole section is `aria-hidden="true"` because the content is decorative and duplicated. A visually hidden `<p>` reads: `Featuring Halcyon Dread, Isolde Kray, Velvet Machinery, Null Choir, Oblique Saint and Duskwerk.`

### 3.3 Home — Lineup preview (`LineupList` with `limit={10}`)

- **Purpose:** Show the headliners and sell the bill. Showcases the cursor poster.
- **Copy:**
  - Section label (mono): `(01) Lineup`
  - Headline (scramble on enter, `--fs-d1`): `WHO'S PLAYING`
  - Intro (body): `From cathedral techno to dawn-lit ambient. The full bill, A to Z, across three nights.`
  - Rows: the first 10 artists from §3.10 by `order`, which is the headliners first.
  - Link below the list: `Full lineup — 42 artists →` → `/lineup`
- **Desktop 1440:** Header row: the label at cols 1–2, the headline at cols 3–12, and the intro at cols 8–12 under the headline. The list spans cols 1–12. Each **row** is 1px `line` top border, 28px vertical padding, as a 12-col sub-grid: index `01` (mono, mute) in col 1, artist name (display 800, `--fs-d2`, bone) in cols 2–8, genre (mono, `uv-300`) in cols 9–10, and day plus stage (mono, mute, `FRI · TURBINE HALL`) in cols 11–12, right-aligned. Row hover: the name shifts right 24px, the name turns lime, the other rows drop to 35% opacity, and the poster appears at the cursor. The list's last row gets a bottom border.
- **Mobile 390:** Each row shows the index and day/stage on one mono line on top, with the name (display 800, 38px) below it and the genre below the name. Tapping the row toggles an inline 4:5 poster (width 100%, max 320px) that expands below the row. This uses the same `ArtistPoster` component. Only one poster is open at a time. The row is a `<button aria-expanded>`.
- **Visual:** `ArtistPoster` (generative, §4.3) in the `CursorPoster` portal.

### 3.4 Home — Stages (`StagesSection`, `StageMap`, `StageCard`)

- **Purpose:** Orientation. Shows the venue zones and their character.
- **Copy:**
  - Label: `(02) Stages`
  - Headline: `FOUR ROOMS. NO DAYLIGHT.`
  - Intro: `Kessler Works ran on coal for ninety years. Now it runs on low end. Find your room.`
  - Stage cards (number, name, capacity, description, hours):
    1. `S1` · `TURBINE HALL` · `Cap. 9,000` · `The main event. A 40-metre roof, a wall of sub-bass and the biggest names after midnight.` · `20:00—06:00`
    2. `S2` · `THE VAULT` · `Cap. 1,800` · `Below ground, below sea level. Hard, fast and strobe-free techno in the old coal bunker.` · `22:00—10:00`
    3. `S3` · `COOLING TOWER` · `Cap. 1,200` · `A 360° sound system under a hollow concrete sky. Ambient, live sets and experiments.` · `18:00—04:00`
    4. `S4` · `THE YARD` · `Cap. 4,500` · `Open air, steel and sunrise. House and disco from late afternoon to first light.` · `16:00—07:00`
  - Map caption (mono): `SITE PLAN — NOT TO SCALE — ENTRY VIA GATE B, HAVENSTRAAT`
- **Desktop 1440:** Background `ink`. Label and headline at the top across cols 1–12, intro at cols 1–5. Below that, a 2-part layout: the `StageMap` SVG at cols 1–7 (aspect 4:3, 1px line frame) and four `StageCard`s stacked at cols 8–12. Each card is a 1px line top border with 24px padding, holding the stage number (mono, lime), the name (display 800, `--fs-h3`), capacity and hours (mono, mute) and a description (body small). Hovering or focusing a card highlights its pin on the map: the pin turns lime, a ring pulses once, and the other zones dim to 40%. Hovering a pin highlights its card the same way.
- **Mobile 390:** The map comes first at full width (aspect 4:3), followed by the cards as a vertical list. Tapping a card highlights its pin.
- **Visual:** `StageMap` SVG (§4.4).

### 3.5 Home — Experience (`ExperiencePinned`, `ExperiencePanel`)

- **Purpose:** Sell the feeling. Four atmospheric moments.
- **Copy:**
  - Label: `(03) Experience`
  - Panels (index, title, body, meta):
    1. `01/04` · `SOUND` · `A 220 kW system, tuned in the room for each night. Clarity at the front, pressure in your chest.` · `CUSTOM PA BY FIELDLINE AUDIO`
    2. `02/04` · `LIGHT` · `Lasers cut the turbine hall into planes of colour. Every show is designed live, never on loop.` · `LIGHT DIRECTION: STUDIO OBSCURA`
    3. `03/04` · `NIGHT` · `No phones on the floor of The Vault. Stickers at the door. Be in it.` · `PHONE-FREE ZONE · S2`
    4. `04/04` · `DAWN` · `At 05:40 the Yard roof opens to the east. The last record plays as the sun climbs the chimney.` · `SUNRISE SET · SUN 08.08 · 05:40`
- **Desktop 1440:** The section is pinned for `+=300%` scroll. The viewport shows a left column (cols 1–5) with the label, a large index counter (display 900, `--fs-d1`, outlined) that swaps with the active panel, and a 4-segment progress bar (each segment 1px, active segment lime). The right column (cols 6–12) holds a stack of 4 full-height panels in the same grid cell. Each panel has a generative visual at the top (aspect 16:10, `ExperienceVisual` variant) with the title (display 900, `--fs-d1`) below it, then the body (lead, max 40ch) and the meta (mono, uv-300).
- **Mobile 390:** No pin. Four stacked panels, each with the visual (full width, aspect 4:3), index, title (`--fs-d2`), body and meta, separated by `--space-8`.
- **Visual:** `ExperienceVisual` variants `sound | light | night | dawn` (§4.5).

### 3.6 Home — Tickets preview (`TicketTiers`)

- **Purpose:** Convert. The same component appears on `/tickets`.
- **Copy:**
  - Label: `(04) Tickets`
  - Headline: `PICK YOUR NIGHT`
  - Intro: `Phase 2 pricing. Prices rise when the counter hits zero or the phase sells out, whichever comes first.`
  - Phase line (mono, lime dot): `PHASE 2 OF 3 — 68% SOLD`
  - Tiers (see §3.12 for full data): `Night Pass €89`, `Weekend €189`, `Weekend+ €259`, `Nocturnal €420`
  - Footnote (small, mute): `All prices include fees and the €3 Rotterhaven night levy. Ages 18+, ID checked at the gate.`
  - Link: `Compare all tickets →` → `/tickets#compare`
- **Desktop 1440:** Header across cols 1–12. Four `TicketCard`s in a row, each 3 cols wide, aspect about 3:4.2 (min-height 520px). `Weekend` is **featured**: it has a lime 1px border, a `Most picked` tag (lime bg, void text, mono) at the top-left, and its CTA button is filled lime. On the other cards the CTA is outlined bone. Each card has a perforated divider: a dashed 1px line with two 20px semicircle notches cut via `mask` at the left and right edges at 62% height, like a physical ticket stub. Hover adds 3D tilt and glare (§5).
- **Mobile 390:** A horizontal scroll-snap carousel (`scroll-snap-type: x mandatory`). Cards are 82vw wide with 12px gaps, and `Weekend` is first and scrolled into view. 4 mono dot indicators (`01 02 03 04`) sit below and reflect the snapped card. Tilt is off.

### 3.7 Mobile sticky ticket bar (`StickyTicketBar`)

- Mobile only (<768). It appears after the hero leaves the viewport and hides while the Tickets section or footer is in view. It is 64px tall, `surface` with a top `line` border, and shows `From €89` (mono label plus display 800 22px) on the left and a lime pill `Get tickets` on the right. Its height is reserved with `padding-bottom` on `<body>` at mobile so it never covers content.

### 3.8 Home — FAQ (`Faq`, `FaqItem`)

- **Purpose:** Remove friction before purchase.
- **Copy:**
  - Label: `(05) FAQ`
  - Headline: `BEFORE YOU ASK`
  - Items:
    1. `Is there an age limit?` — `Yes. NOCTURNE is 18+. Bring a valid photo ID. Digital IDs are accepted.`
    2. `Can I re-enter the venue?` — `Weekend and higher passes allow re-entry until 02:00 each night. Night Passes are single entry.`
    3. `How do I get there?` — `Kessler Works is a 12-minute walk from Rotterhaven Centraal. Night trams run every 10 minutes until 07:00 on all three nights.`
    4. `Is the event cashless?` — `Fully. Pay by card or phone at every bar. Top-ups are not required.`
    5. `Are there strobes?` — `Yes, on Turbine Hall and Cooling Tower. The Vault and the Yard are strobe-free. Ask any steward for a quiet room pass.`
    6. `Can I resell my ticket?` — `Only through the official NOCTURNE resale page, at face value. Names can be changed free until 1 August 2027.`
    7. `What about accessibility?` — `Every stage has a raised viewing deck, step-free routes and accessible toilets. Companion tickets are free; email access@nocturne.example.`
- **Desktop 1440:** Background `ink`. The label and headline are sticky (`position: sticky; top: 120px`) in cols 1–4. The accordion sits in cols 6–12. Each item has a 1px top border and a question button full-width (display 800, `--fs-h3`, bone, left-aligned) with a `+` icon right that rotates 45° to `×` when open. Answers are body text, max 56ch, in mute, with 24px bottom padding.
- **Mobile 390:** Stacked: label, headline, then the accordion. Questions are at `--fs-h3` min (24px).
- **Default state:** All closed. Several items can be open at once.

### 3.9 Global footer (`SiteFooter`)

- **Purpose:** Closure, newsletter, legal.
- **Copy:**
  - Big line (display 900, `--fs-d2`): `SEE YOU AFTER DARK.`
  - Newsletter label: `Get set times first` · input placeholder: `you@email.com` · visible label: `Email address` · button: `Notify me` · success: `You're on the list. Check your inbox at night.` · error: `That email looks incomplete. Try name@domain.com.`
  - Columns:
    - `Festival`: `Lineup`, `Stages`, `Experience`, `Tickets`
    - `Info`: `FAQ`, `Getting there`, `Accessibility`, `Safer spaces`
    - `Follow`: `Instagram`, `SoundCloud`, `Telegram`, `Bandcamp` (plain placeholder links to `#`)
  - Giant wordmark: `NOCTURNE` (full-bleed, outlined, `--fs-mega`)
  - Legal line (mono label, mute): `© 2027 NOCTURNE Events B.V. — A fictional festival for a portfolio piece.` · `Privacy` · `Terms`
  - Back to top: `Back to top ↑`
- **Desktop 1440:** Top area: the big line at cols 1–7 and the newsletter at cols 8–12 (the input has a 1px bottom border and no box, with the button inline right). Below that, three link columns in cols 1–6. The giant outlined wordmark spans full-bleed, and its bottom half is clipped by the viewport edge (`margin-bottom: -0.18em`). The legal row is at the very bottom.
- **Mobile 390:** Stacked: big line, newsletter (the input and button stack, with the button full width), link columns in a 2-col grid, the wordmark, then legal.

### 3.10 /lineup page

- **Purpose:** The full bill, filterable by day.
- **Copy:**
  - Page title (`<h1>`, scramble, `--fs-mega` on desktop and `--fs-d1` on mobile): `LINEUP`
  - Sub: `42 artists. Three nights. Set times drop on 1 July 2027.`
  - Filter tabs (role tablist): `All`, `Fri 06.08`, `Sat 07.08`, `Sun 08.08`
  - Results count (mono, `aria-live="polite"`): `Showing 14 artists` (dynamic)
  - Below the list: the line `Lineup subject to change. Headliners in caps on the poster, not in life.` and a CTA `Get tickets` → `/tickets`
- **Layout:** Header area at the top (title full-bleed, sub at cols 1–5). The filter tabs form a row of pill-outline buttons. The active tab is lime-filled with void text. The list uses the same row spec as §3.3 for all artists. Mobile: tabs scroll horizontally inside a container that has `overflow-x:auto` (the page does not scroll horizontally). The rows use the tap-to-expand poster.
- **Artist data** (`src/content/artists.ts`). `seed` drives the poster. `tier` 1 = headliner, 2 = main, 3 = support. Day: F/S/U = Fri/Sat/Sun. Stages: TH, VA, CT, YA.

| # | Name | Genre | Day | Stage | Time | Tier | Seed |
|---|---|---|---|---|---|---|---|
| 1 | HALCYON DREAD | Industrial techno | F | TH | 01:30 | 1 | 1107 |
| 2 | ISOLDE KRAY | Hypnotic techno | S | TH | 02:00 | 1 | 2213 |
| 3 | VELVET MACHINERY | Live electronics | U | TH | 00:30 | 1 | 3319 |
| 4 | NULL CHOIR | Ambient / choral | F | CT | 23:00 | 1 | 4421 |
| 5 | OBLIQUE SAINT | Breaks | S | VA | 03:00 | 1 | 5527 |
| 6 | DUSKWERK | Deep house | U | YA | 05:40 | 1 | 6631 |
| 7 | Ama Lumen | Afro house | F | YA | 21:00 | 2 | 7741 |
| 8 | PHANTOM ARCADE | Electro | S | TH | 23:30 | 2 | 8849 |
| 9 | Teodor Vasque | Minimal | U | VA | 04:00 | 2 | 9953 |
| 10 | GLASSHOUSE ORACLE | Downtempo | F | CT | 20:30 | 2 | 1061 |
| 11 | RUIN SIGNAL | Hard techno | F | VA | 02:30 | 2 | 1171 |
| 12 | Okemi | Garage | S | YA | 19:00 | 2 | 1283 |
| 13 | HEX & HONEY | Disco edits | S | YA | 22:00 | 2 | 1399 |
| 14 | LOW ORBIT CLUB | Trance | U | TH | 22:30 | 2 | 1409 |
| 15 | Mara Quell | Acid | F | VA | 00:00 | 2 | 1511 |
| 16 | STATIC BLOOM | Shoegaze electronics | S | CT | 21:30 | 2 | 1627 |
| 17 | TUNDRA SYSTEM | Dub techno | U | VA | 01:00 | 2 | 1733 |
| 18 | Juno Marrow | Leftfield house | F | TH | 22:00 | 2 | 1847 |
| 19 | CINDER POOL | Bass | S | VA | 00:30 | 2 | 1951 |
| 20 | OUROBOROS FM | Modular live | U | CT | 23:00 | 2 | 2063 |
| 21 | PALE KINGDOM | Darkwave | F | TH | 20:00 | 3 | 2179 |
| 22 | Riven Sato | Electro-funk | S | YA | 16:00 | 3 | 2281 |
| 23 | DEEPFIELD | Ambient techno | U | CT | 19:30 | 3 | 2393 |
| 24 | Lux Fennimore | Balearic | U | YA | 17:00 | 3 | 2411 |
| 25 | AFTERHOURS UNION | Hard groove | S | VA | 06:00 | 3 | 2521 |
| 26 | Kestrel Moan | Experimental | F | CT | 18:30 | 3 | 2633 |
| 27 | SODIUM LAKE | Progressive | S | TH | 21:00 | 3 | 2749 |
| 28 | Ines Varro | Italo | F | YA | 17:30 | 3 | 2851 |
| 29 | GRAVEL SAINTS | Jungle | U | VA | 23:00 | 3 | 2963 |
| 30 | Bodhi Clare | Microhouse | S | YA | 13:30 | 3 | 3067 |
| 31 | NEON PSALM | Synthpop live | F | TH | 19:00 | 3 | 3181 |
| 32 | Wren Halloway | Dub | U | YA | 15:00 | 3 | 3299 |
| 33 | ECHO CARTEL | UK bass | S | VA | 22:00 | 3 | 3301 |
| 34 | Saba Ilhan | Melodic techno | F | VA | 22:00 | 3 | 3413 |
| 35 | MIRROR TENDER | Lo-fi house | U | YA | 13:00 | 3 | 3527 |
| 36 | Coda Reyne | Drone | S | CT | 19:00 | 3 | 3631 |
| 37 | FERAL ARCHIVE | Footwork | U | TH | 20:30 | 3 | 3739 |
| 38 | Otto Sundqvist | Deep techno | F | VA | 04:30 | 3 | 3851 |
| 39 | SILK TERMINAL | EBM | S | TH | 19:30 | 3 | 3967 |
| 40 | Noor Achter | Ambient | U | CT | 02:00 | 3 | 4073 |
| 41 | LATE BLOOMERS | B2B all night | U | VA | 06:00 | 3 | 4177 |
| 42 | Vesper Ilk | Minimal wave | S | CT | 23:30 | 3 | 4283 |

Ordering: sort by `tier` asc, then by the table #. Display names in uppercase via CSS. The data keeps mixed case for `aria-label` readability.

### 3.11 /tickets page

- **Purpose:** Choose and compare. (There is no real checkout. CTAs link to `#` and render a toast that reads `Checkout opens in the real world. This one's a demo.`)
- **Copy:**
  - `<h1>` (scramble): `TICKETS`
  - Sub: `Phase 2 of 3. When it's gone, it's gone.`
  - Phase meter: `PHASE 1 — SOLD OUT` · `PHASE 2 — 68% SOLD` · `PHASE 3 — FROM €109 / €229 / €299 / €480`
  - Tier cards: the same `TicketTiers` as §3.6.
  - Compare table heading (`id="compare"`): `WHAT'S IN THE BOX`
  - Good to know heading: `GOOD TO KNOW` with three blocks:
    - `Payment plans` — `Split Weekend and higher into 3 payments, 0% interest, until 1 June 2027.`
    - `Groups` — `Buy 6 Weekend passes, the 6th is on us. Applied automatically at checkout.`
    - `Refunds` — `Full refund if the festival is cancelled. Otherwise, use official face-value resale.`
  - FAQ: `Faq` with items 1, 2, 6 from §3.8.
- **Layout desktop:** Header, then the phase meter (3 segments in a full-width row: sold-out segment with the `Sold out` stamp in danger red, the active segment with a 68% lime fill bar, the future segment in mute), then the tier cards row, then the compare table (cols 1–12) and Good to know (3 cols each of 4). **Mobile:** The phase meter stacks vertically. The tier carousel is the same as §3.6. The compare table becomes 4 stacked definition lists (one per tier) and must not scroll horizontally. The Good to know blocks stack.

### 3.12 Ticket data (`src/content/tickets.ts`)

| id | Name | Price | Was/Next | Tagline | Includes | Featured | Status |
|---|---|---|---|---|---|---|---|
| `night` | Night Pass | €89 | next €109 | `One night. Your pick.` | Entry 1 night (choose Fri/Sat/Sun) · All 4 stages · Single entry | no | `available` |
| `weekend` | Weekend | €189 | next €229 | `All three nights. The way it's meant.` | Entry all 3 nights · All 4 stages · Re-entry until 02:00 · Free night tram | **yes** | `selling-fast` (tag `Most picked`) |
| `weekend-plus` | Weekend+ | €259 | next €299 | `Plus the hours after.` | Everything in Weekend · Sunday Afterhours at The Vault (06:00–14:00) · Fast lane Gate B · Locker for 3 nights | no | `available` |
| `nocturnal` | Nocturnal | €420 | next €480 | `The view from the gantry.` | Everything in Weekend+ · Turbine Hall gantry deck · Private bar & toilets · Festival tee + poster set | no | `limited` (tag `120 left`) |

Card anatomy, top to bottom: tag (optional), name (display 900, `--fs-h3`), tagline (body small, mute), price (display 900, 72px desktop / 56px mobile, bone, with `€` at 50% size top-aligned), next price (mono, mute, `Next phase €229`), perforation divider, includes list (body small, each item preceded by a 6px lime square), and CTA `Get Weekend` or `Get Night Pass` (verb + name) at full width.

Compare table rows (✓ / — per tier): `All 4 stages` · `Nights included` (1 / 3 / 3 / 3) · `Re-entry until 02:00` · `Free night tram` · `Sunday Afterhours` · `Fast lane Gate B` · `Locker` · `Gantry deck` · `Private bar` · `Merch pack`. Use real `<table>` markup with `<th scope>`. ✓ renders as a lime check SVG with `aria-label="Included"`, and — renders as mute with `aria-label="Not included"`.

---

## 4. Visual assets plan (all generated, no remote images)

Every visual lives in a `MediaSlot` wrapper: `<MediaSlot ratio="4/5" src={media.x?.src} alt="..." fallback={<Generated .../>} />`. If `src` is set in `src/content/media.ts`, it renders `next/image`. Otherwise it renders the generated component. All `media.ts` entries start empty (`src: undefined`), so swapping a visual is a one-line change.

### 4.1 `HeroField` (canvas 2D)

- Full-size `<canvas>`, DPR-capped at 2, resizes with a ResizeObserver.
- It draws **48 horizontal "signal lines"** spanning the width, evenly spaced across the lower 70% of the hero. Each line is a polyline with 120 points. y offset = `sin(x*0.004 + t*0.6 + i*0.35) * A(i) + noise`, where `A(i)` grows from 2px (top line) to 38px (bottom line). noise = a cheap 1D value noise with amplitude 6px.
- Stroke: lines 0–40 use `rgba(237,235,242, 0.06 + i/48*0.10)`, 1px. Lines 41–47 use **lime** `rgba(198,255,26, 0.35→0.8)`, 1.25px. The bright lines sit at the bottom, like a horizon.
- **Pointer interaction:** within a 220px radius of the pointer, lines bulge vertically by `+24px * falloff` with a smoothstep falloff. The pointer position is lerped at 0.08 per frame.
- The UV haze is a CSS layer behind the canvas, not drawn on it: a 900×900px div at top 10%, right -10%, with `background: var(--grad-haze)` and `filter: blur(40px)`.
- **Static fallback:** SSR, no JS, and reduced motion all get a single static frame at `t=0`. Mobile uses 28 lines and 80 points and runs at ≤30fps by skipping frames.

### 4.2 `GrainOverlay`

- A fixed, full-viewport `pointer-events:none` layer at `z-index: 50` with `opacity: .07` and `mix-blend-mode: overlay`.
- The background is an inline SVG data-URI: `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/>` at 240×240 tiles.
- Plus **scanlines**: a `::after` with `repeating-linear-gradient(to bottom, rgba(255,255,255,.025) 0 1px, transparent 1px 3px)`.

### 4.3 `ArtistPoster` (generative SVG, 320×400 viewBox, 4:5)

Deterministic from `seed` using a `mulberry32(seed)` PRNG (`src/lib/prng.ts`). The same seed gives the same poster on the server and the client, so there is no hydration mismatch.

**Common frame:** background rect `#07070A`, an inner 1px border inset at 12px in `#2A2A35`, and a top-left mono label `NOCTURNE 27` (9px, bone 60%). The top-right shows the day plus `06.08` / `07.08` / `08.08`. The bottom 96px hold the artist name in Big Shoulders Display 900. It is set uppercase and `textLength`-fitted to 296px with `lengthAdjust="spacingAndGlyphs"`, 2 lines max (split at the first space if longer than 12 chars), at 44px with line-height 40px. Below the name sits the stage plus time in mono 10px, in lime.

**Palette pair:** `rnd() < 0.5` picks `A = { fg: #C6FF1A, glow: #7B3BFF }` and otherwise `B = { fg: #EDEBF2, glow: #7B3BFF }`. A single `radialGradient` glow is drawn first, with its centre at `(rnd()*320, rnd()*260)`, r=`180+rnd()*80`, glow colour at 0.75 to 0 opacity.

**Motif:** `motif = Math.floor(rnd()*4)`. All motifs draw inside the area `y: 36→290`.
0. **Rings.** Concentric circles. 6–11 of them (`6+floor(rnd()*6)`), centre jittered ±40px from (160,160), radius step `14+rnd()*10`, stroke fg, stroke-width alternating 1 and 3, plus one filled fg circle of r 10–24 placed at a random ring intersection.
1. **Equaliser.** 18 vertical bars, x from 24 to 296, width 10, gap ~5. Height = `20 + rnd()*200`, anchored at the bottom of the area at y=290. Every 3rd bar is filled fg and the others are outlined fg at stroke 1. One random bar is capped with a glow-coloured 10×10 square.
2. **Halftone.** A 16×16 grid of dots spaced 18px. The radius of each dot is `max(0, 7 * (1 - d/dmax))`, where `d` is the distance to a random focal point. The dots are fg. A diagonal 2px fg line crosses the grid at angle `-20±15°`.
3. **Orbit.** 5–8 ellipses sharing a centre, each rotated `i * (180/n)` degrees, with rx 120 and ry `20+rnd()*40`, stroke fg 1px. A small filled circle (r 6) sits on each ellipse's path at a random angle.

**Glitch slice (hover-only, used by `CursorPoster`):** a `<g>` that duplicates the motif. It is clipped to a 12px horizontal strip and offset `x+6` in glow colour. The strip's y position is animated (§5). Props: `seed, name, day, stage, time, variant?: 'static' | 'live'`.

### 4.4 `StageMap` (SVG, 800×600 viewBox)

- Background: a 40px dot grid (`<pattern>`, 1px circles at `#2A2A35`).
- **Site outline:** an irregular polygon path for the site boundary (`M60 80 L520 60 L740 140 L760 520 L300 560 L40 470 Z`), stroke `#2A2A35` 1.5px, `stroke-dasharray: 6 6`.
- **Zones** (fill `#15151C`, stroke bone 30% 1px), each with an `id` matching the stage id:
  - `TH` Turbine Hall: rect `x=120 y=120 w=320 h=170`, plus 3 inner vertical lines (turbine bays).
  - `VA` The Vault: rect `x=470 y=330 w=200 h=130`, inner hatch pattern (45° lines, 8px spacing, line colour).
  - `CT` Cooling Tower: circle `cx=610 cy=190 r=78` with an inner ring at r=58.
  - `YA` The Yard: path `M90 340 L400 330 L420 500 L110 500 Z`.
  - Decorative: a chimney (rect 18×120 at x=455 y=40) and a rail line (2 parallel lines along the bottom edge with ticks every 20px).
- **Pins:** for each zone, a 14px lime circle with a 28px ring (stroke lime, 0 opacity until active) and a mono label `S1 TURBINE HALL` offset 18px right.
- **Entrance:** `GATE B` marked by a lime triangle at (300,560) pointing up, with a dashed lime walking route path from the gate to each zone (`stroke-dasharray` used for the draw animation).
- Compass rose top-right: an N arrow, mono label.

### 4.5 `ExperienceVisual` (SVG, 800×500 viewBox, one variant per panel)

- **sound:** 64 vertical bars mirrored about the horizontal centre line, forming a waveform. Heights follow `|sin(i*0.22)*cos(i*0.07)|*200 + 8`. Fill bone at 80%, and the centre 8 bars are lime. Behind them sits a UV glow circle centred, r 260.
- **light:** 9 lime lines radiating from a point at (400, -40) out to the bottom edge at evenly spaced x. stroke-width 1.5, opacity 0.2→0.9 alternating. Add 3 translucent UV triangles (opacity .35) between beams. The void background has a bone floor line at y=460.
- **night:** a field of 220 small bone dots (r 0.6–1.8, seeded positions, opacity .2–.8) like stars or crowd lights. A single crossed-out phone pictogram (rounded rect 60×110, stroke lime 3px, diagonal line) sits in the centre.
- **dawn:** horizontal bands 12px tall, filling from the bottom. The band colour interpolates from UV `#7B3BFF` to lime `#C6FF1A` across 14 bands, with a gap that grows upward (2px→12px). A half-circle "sun" (r 90, fill lime) sits at the horizon at y=380, masked by the bands. A chimney silhouette (void fill) stands at x=560.

### 4.6 Icons & glyphs

Inline SVG only, stroke 1.5px, using `currentColor`: `ArrowRight`, `ArrowUpRight`, `Plus` (rotates to ×), `Check`, `Star4` (the `✶` separator: a 4-point star path), and `Menu`. No icon library.

### 4.7 Open Graph / favicon

- `src/app/icon.svg`: a 32×32 void square with a lime `N` in a heavy condensed geometric form (polygon path `M7 25V7h4l10 11V7h4v18h-4L11 14v11z`).
- `src/app/opengraph-image.tsx`: uses `ImageResponse` to render 1200×630 with a void background, `NOCTURNE` in bone at 220px, `06—08.08.27 · KESSLER WORKS` in lime mono, and a UV radial glow at the right.

---

## 5. Motion storyboard

**Libraries & roles (no overlap):**
- **Lenis** handles smooth scroll site-wide (`lerp: 0.1`, `wheelMultiplier: 1`, `smoothTouch: false`). Its RAF is driven by `gsap.ticker` (`gsap.ticker.add(t => lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0)`), and `lenis.on('scroll', ScrollTrigger.update)`. Anchor links (`/#stages`) use `lenis.scrollTo(target, { offset: -72, duration: 1.2, easing: expoOut })`.
- **GSAP + ScrollTrigger** handle scroll-linked work: reveals, pins, scrub, the velocity marquee and the stage map draw.
- **GSAP SplitText** handles line, word and character splits for headings, with `autoSplit: true` and `mask: 'lines'`.
- **GSAP ScrambleTextPlugin** handles the scramble and decode effects.
- **Framer Motion** handles React-state motion: the cursor poster, ticket tilt, countdown digits, FAQ height, the mobile menu, route transitions and filter list reflow.
- Register plugins once in `src/lib/gsap.ts` (`gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)`). Every GSAP effect runs inside `useGSAP()` (from `@gsap/react`) scoped to a ref, so it cleans up automatically.

**Global reduced-motion rule:** `useReducedMotion()` (Framer) and `gsap.matchMedia()` with `(prefers-reduced-motion: reduce)` produce these fallbacks:
- Lenis is not initialised, and native scroll is used.
- No pins, scrub, scramble, skew, tilt, cursor poster follow or canvas animation.
- Reveals become `opacity 0→1` over 200ms with no translate, or no animation at all for above-the-fold content.
- All content is visible and in its final state without JS. Initial hidden states are applied by JS only (via a `.js-motion` class on `<html>` added before paint by an inline script, plus `[data-reveal]` selectors scoped to `.js-motion:not(.reduced)`).

### 5.0 Load sequence (Home hero), 0 → 1.8s total

| t (s) | Element | Animation | Library | From → To | Dur | Ease |
|---|---|---|---|---|---|---|
| 0.00 | HeroField canvas | fade in | GSAP | opacity 0→1 | 1.2 | power2.out |
| 0.00 | UV haze | scale + blur | GSAP | scale .6→1, opacity 0→1 | 1.6 | expo.out |
| 0.10 | Eyebrow | scramble decode | ScrambleText | chars `"01<>/_\\#"`, text revealed L→R | 0.9 | none (`revealDelay: .2`, `speed: .6`) |
| 0.15 | `NOCTURNE` chars | rise from mask | SplitText chars + GSAP | yPercent 110→0, rotate 6°→0 | 1.1 | expo.out, stagger 0.045 |
| 0.55 | `NOCTURNE` | **glitch scramble** | ScrambleText on each char span | Each char independently scrambles for 0.35s using `"NOCTURNE#%&/7"`, then settles. Stagger from "random". | 0.35 each | none |
| 0.90 | Date, venue, lead | line reveal | SplitText lines, mask | yPercent 100→0 | 0.8 | expo.out, stagger 0.06 |
| 1.10 | Countdown chip | rise + fade | Framer Motion | y 24→0, opacity 0→1 | 0.6 | `[0.16,1,0.3,1]` |
| 1.25 | CTAs | rise + fade | Framer Motion | y 16→0, opacity 0→1 | 0.5 | same, stagger 0.08 |
| 1.40 | Header | fade down | Framer Motion | y -20→0, opacity 0→1 | 0.5 | same |
| 1.60 | Scroll hint | fade + loop | CSS | opacity 0→1, then a 1px lime line inside scales `scaleY 0→1→0` with origin flip, 1.8s infinite | — | ease-in-out-quint |

**Idle glitch (hero mega type):** every 6–9s (randomised), pick 1–2 random chars of `NOCTURNE` and scramble them for 0.25s, then restore. Also apply a 120ms `clip-path` slice offset to one char: duplicate it with `::before` in UV, shifted x +4px, and clip it to a 10% horizontal band. **Safety:** at most 1 glitch event per 6s, no colour inversion, and no full-element flashing. The idle glitch pauses when the hero is out of view (ScrollTrigger `onToggle`) or the tab is hidden.

**Hero scroll-out:** ScrollTrigger on the hero, `start: 'top top'`, `end: 'bottom top'`, `scrub: true`. The mega type goes `yPercent 0→-30` and `letter-spacing` is NOT animated. Instead, the char spans spread `x: (i - 3.5) * 12px`. The canvas goes `opacity 1→0.2`. The countdown goes `y 0→-60`.

**Countdown ticking:** each digit is wrapped in `AnimatePresence mode="popLayout"`, keyed by its value. Exit is `y: '0%'→'-100%', opacity 1→0`. Enter is `y: '100%'→'0%'`. The transition is 0.45s with `[0.16,1,0.3,1]`, inside an `overflow:hidden` cell. Only changed digits animate. The live dot pulses via CSS: `scale 1→1.8, opacity .8→0` on a pseudo ring, 1.6s infinite. **Reduced:** digits swap with no animation, and the dot is static.

**Scramble text utility (`useScramble`)** is used by section headlines and page `<h1>`s. On ScrollTrigger enter (`start: 'top 80%'`, `once: true`), it runs `scrambleText: { text: original, chars: 'upperCase', revealDelay: 0.15, speed: 0.5, tweenLength: false }` over 0.9s. Hovering a headline replays it over 0.6s, with a 2s cooldown. **A11y:** the real text sits in the element's `aria-label`, and the animating span is `aria-hidden`. Reduced: the text is static.

### 5.1 Velocity marquee

- **Implementation:** each row contains the content duplicated 2× (enough to cover 2× viewport width, measured on resize). A GSAP `ticker` callback moves `x` by `baseSpeed * dir * delta`, and the position wraps via `gsap.utils.wrap(-contentWidth, 0)`.
- `baseSpeed` is 70px/s for row A (dir -1) and 55px/s for row B (dir +1).
- **Velocity coupling:** a single ScrollTrigger reads `self.getVelocity()` (px/s). `boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400)`. Scrolling direction flips the row direction (scrolling up reverses both rows). The boost is smoothed with `gsap.quickTo(state, 'boost', { duration: 0.6, ease: 'power3.out' })`.
- **Skew:** `skewX = clamp(-12, 12, v / -150)` deg, applied via `gsap.quickTo(row, 'skewX', { duration: 0.5, ease: 'power3.out' })`. It returns to 0 when scroll stops.
- **Hover (desktop):** slows to `0.25×` over 0.4s and the names in row A get lime fill. Mouse leave restores.
- **Reduced motion:** static rows with no movement and no skew. Row A shows its first 3 names with the overflow clipped.

### 5.2 Section reveals (generic, applied by `data-reveal` attributes)

| Attribute | What | From → To | Dur | Ease | Stagger | Trigger |
|---|---|---|---|---|---|---|
| `data-reveal="lines"` | SplitText lines, masked | yPercent 105→0 | 0.9 | expo.out | 0.06 | `top 85%`, once |
| `data-reveal="fade-up"` | element | y 40→0, opacity 0→1 | 0.8 | power3.out | — | `top 88%`, once |
| `data-reveal="stagger"` | direct children | y 32→0, opacity 0→1 | 0.7 | power3.out | 0.08 | `top 85%`, once |
| `data-reveal="label"` | mono labels | scramble decode | 0.6 | none | — | `top 90%`, once |
| `data-reveal="rule"` | 1px borders | scaleX 0→1, origin left | 1.0 | expo.inOut | 0.05 | `top 90%`, once |

Reduced: all of them become an opacity 0→1 fade over 0.2s, or are immediately visible.

### 5.3 Lineup list + cursor poster

- **Row entry:** the rows use `data-reveal="stagger"` and the top borders use `data-reveal="rule"`.
- **Row hover (desktop, `(hover:hover) and (pointer:fine)`):** the name goes `x 0→24px` over 0.4s with power3.out, colour shifts bone→lime (CSS 200ms), and the siblings go to `opacity → 0.35` (CSS 300ms via `:has()` on the list: `.lineup:has(.row:hover) .row:not(:hover) { opacity:.35 }`). The index number scrambles once over 0.3s.
- **CursorPoster** (Framer Motion, rendered once per list in a `position: fixed` portal, `pointer-events:none`, `z-index: 40`, 280×350px):
  - Position: `useMotionValue` x/y from `pointermove`, smoothed with `useSpring(springSnappy)`. The poster is offset so its centre sits 40px right of and 20px above the cursor. Rotation is `useTransform(velocityX, [-2000, 2000], [-12, 12])` with `useVelocity`, then spring smoothed, which gives the poster a natural sway.
  - Enter (row hover start): `scale 0.6→1`, `opacity 0→1`, `clipPath: inset(50% 0 50% 0) → inset(0% 0 0% 0)` over 0.45s with `[0.16,1,0.3,1]`.
  - Switching between rows: posters are keyed by artist id inside `AnimatePresence mode="popLayout"`. The new poster enters with `clipPath inset(0 0 100% 0)→inset(0)` (wipe down, 0.35s) on top of the previous one, and the previous one exits `opacity→0` over 0.2s.
  - Live glitch: while visible, the poster's glitch slice `<g>` animates its clip strip `y` through 3 random positions every 1.2s (0.08s per jump, steps). This is a slice shift only, never a luminance flash.
  - Leave list: `scale 1→0.8`, `opacity 1→0` over 0.25s with power3.in.
  - The poster also translates on scroll with the cursor, because the pointer coordinates are re-read on Lenis scroll.
- **Mobile tap-expand:** Framer Motion `height: 0 → auto` and `opacity 0→1` over 0.4s with `[0.16,1,0.3,1]`. The poster inside goes `scale .96→1`.
- **Filter change (/lineup):** the list is wrapped in a `LayoutGroup`. Rows use `layout` and `AnimatePresence`. Exiting rows go `opacity 1→0, x 0→-24` over 0.2s, and entering rows go `opacity 0→1, y 16→0` over 0.35s with a 0.03 stagger (capped at 12 rows animated, the rest instant). The tab's active pill slides via a shared `layoutId="tab-pill"` (spring stiffness 500, damping 40). The results count scrambles to the new number over 0.4s.
- **Reduced:** no cursor poster. Hovering a row shows a static poster thumbnail (96×120) that is always inline at the right edge of the row on desktop, with no movement. No filter animation.

### 5.4 Stages

- **Scroll reveal** uses a ScrollTrigger timeline on the `StageMap` with `start: 'top 75%'`, played once:
  1. The dot grid fades `opacity 0→1` over 0.6s.
  2. The site outline draws via `strokeDashoffset: len → 0` over 1.4s with power2.inOut. (After the draw, restore `stroke-dasharray: 6 6` by crossfading a second dashed copy.)
  3. Zones go `scale 0.92→1, opacity 0→1` with `transformOrigin: center` over 0.6s, expo.out, stagger 0.12 in order TH, CT, VA, YA.
  4. Pins go `scale 0→1` over 0.5s with `back.out(2)`, stagger 0.12, starting at -0.3s overlap.
  5. Labels scramble decode over 0.5s each with stagger 0.1.
  6. Walking routes draw `strokeDashoffset` over 1.0s with power2.out, stagger 0.15.
- The cards use `data-reveal="stagger"`.
- **Card/pin hover link:** shared state in React (`activeStage`). The active pin's ring goes `scale 1→2.2, opacity .8→0` over 0.9s (it pulses once per activation). The pin turns lime, the zone fill shifts to `rgba(198,255,26,.08)` over 0.2s, and the other zones go to opacity .4 over 0.3s. This uses Framer Motion `animate` on the SVG elements.
- **Reduced:** the map is fully drawn on render. Hover still changes colour and opacity (no movement), because that conveys information.

### 5.5 Experience (pinned panels), desktop ≥1024 only

- ScrollTrigger with `trigger: section`, `start: 'top top'`, `end: '+=300%'`, `pin: true`, `scrub: 0.8`, `anticipatePin: 1`.
- Timeline with 3 transitions (panel 1 is visible at start). For each next panel i:
  - The incoming panel's `clipPath` goes `inset(100% 0 0 0) → inset(0% 0 0 0)`, duration 1 (timeline units), ease none.
  - The incoming panel's visual goes `scale 1.15→1` and the title chars go `yPercent 100→0` (stagger 0.02), both in the same span.
  - The outgoing panel goes `scale 1→0.94, opacity 1→0.3` over the same span.
  - The left index counter swaps to the new value via ScrambleText (fired from the `onUpdate` progress thresholds 0.25 / 0.5 / 0.75, not scrubbed). Progress segment i fills lime with `scaleX 0→1`.
- `snap: { snapTo: 1/3, duration: { min: 0.2, max: 0.6 }, ease: 'power3.inOut' }`.
- Inside each active panel, its visual has a subtle idle loop: sound bars `scaleY` oscillate ±15% with a 0.04 stagger in a yoyo, 1.2s, sine.inOut. The light beams rotate ±2° yoyo over 4s. The night dots twinkle by changing opacity on 20 random dots every 0.6s. The dawn sun goes `y 0→-12` yoyo over 6s. Loops pause when the panel is not active.
- **Mobile/tablet:** no pin. Each panel uses `data-reveal="fade-up"` and the visual goes `scale 1.08→1` over 1.0s with expo.out on enter.
- **Reduced:** no pin and no loops. Panels are stacked statically (the mobile layout at every width).

### 5.6 Ticket cards

- **Entry:** cards go `y 60→0, opacity 0→1, rotateX 12°→0` (perspective 1000px on the parent) over 0.9s with expo.out, stagger 0.1, ScrollTrigger `top 80%`.
- **Hover tilt** (Framer Motion, fine pointer only): the pointer position relative to the card is normalised to -0.5…0.5. `rotateY = px * 14deg` and `rotateX = -py * 10deg`, each through `useSpring(springSnappy)`. The card goes `scale 1→1.02`, and the inner content gets `translateZ(30px)` (`transform-style: preserve-3d`). **Glare:** an absolutely positioned layer has `background: radial-gradient(400px circle at var(--gx) var(--gy), rgba(198,255,26,.12), transparent 60%)`, with `--gx/--gy` updated from motion values via `useMotionTemplate`. Its opacity goes 0→1 on enter over 0.3s. On leave, everything springs back to 0.
- **Price hover:** the price number scrambles once to its own value over 0.4s (digits only, chars `0123456789`).
- **CTA buttons (all primary pills):** the label slides up out of view and a duplicate slides in from below (`y 0→-100%` / `100%→0`) over 0.35s with power3.out. On hover the background stays lime and the glow ring appears (`box-shadow` via CSS transition 200ms).
- **Mobile carousel:** the active dot indicator width goes 8px→24px using `scaleX` with transform-origin left, via a Framer `layout` pill.
- **Reduced:** no tilt, glare or scramble. Hover changes only the border colour.

### 5.7 FAQ

- Framer Motion `AnimatePresence` on the answer: `height 0→auto, opacity 0→1` over 0.4s with `[0.25,1,0.5,1]`, and the answer's inner text goes `y -8→0`. Closing reverses over 0.3s. The `+` icon rotates `0→45°` over 0.3s. On the question row hover, a lime 1px line at the bottom does `scaleX 0→1` from the left over 0.4s.
- Reduced: open and close are instant, and the icon swaps without rotating.

### 5.8 Footer

- The big line `SEE YOU AFTER DARK.` uses `data-reveal="lines"`.
- The giant outlined wordmark: ScrollTrigger scrub from `top bottom` to `bottom bottom`. Chars go `yPercent 60→0` with a stagger of 0.04 across the scrub. When the footer is fully in view, a lime fill sweeps through the letters using `background-clip:text`, with a `linear-gradient(90deg, lime 0 50%, transparent 50%)` and `background-position-x: 100%→0%` scrubbed over the last 30% of the range.
- Newsletter submit success: the button morphs its label to `✓ Added` with a Framer layout transition, and the success message line-reveals.
- Reduced: the wordmark is static and outlined.

### 5.9 Header & menu

- **Hide on scroll down, show on scroll up** (desktop and mobile): `yPercent 0→-100` over 0.4s with power3.out once past 400px, driven by Lenis direction.
- The background change after 80px uses a CSS transition (200ms).
- **Mobile menu (Framer Motion):** the panel opens with `clipPath: circle(0% at calc(100% - 36px) 30px) → circle(150% at ...)` over 0.7s with `[0.83,0,0.17,1]`. The links go `yPercent 100→0` over 0.6s with expo.out, stagger 0.06, delay 0.25. Closing reverses at 0.5s. Body scroll is locked with `lenis.stop()`.
- **Nav link hover:** the text runs a quick 0.3s scramble with `chars: 'upperCase'`, and the underline scales from the left.

### 5.10 Cursor (`CursorDot`, fine pointer only)

- A 10px lime dot with `mix-blend-mode: difference`, following the pointer through `useSpring(springSoft)`. Over links and buttons it scales to 3.2× with 0.2s on the spring. Over the lineup list it **hides** (scale 0) because the poster takes over. Over text inputs it becomes a 2×24px bar.
- The native cursor stays visible (we never hide `cursor`), so this is decorative and accessible.
- Reduced motion: not rendered.

### 5.11 Route transitions (`/` ↔ `/lineup` ↔ `/tickets`)

Pattern: a `RouteTransition` client provider in `layout.tsx` plus a `TransitionLink` component, with Framer Motion `AnimatePresence` for the overlay and `template.tsx` for the content enter.

1. **Leave:** `TransitionLink` click calls `preventDefault()` and sets the overlay state to `covering`. The overlay is a fixed full-viewport stack of **5 vertical columns** in lime. Each column goes `scaleY 0→1` with `transformOrigin: bottom` over 0.5s with `[0.83,0,0.17,1]`, staggered 0.05s from left to right. A centred label sits on top of the columns: the destination name (`LINEUP`, `TICKETS`, `NOCTURNE`) in display 900 `--fs-d1`, void colour, scramble-decoding over 0.4s.
2. **Navigate:** on cover complete, call `router.push(href)` and run `lenis.scrollTo(0, { immediate: true })`.
3. **Enter:** when the `pathname` changes and the new page has mounted, the columns go `scaleY 1→0` with `transformOrigin: top` over 0.5s with the same ease and stagger, after a 0.1s hold. `template.tsx` wraps the page in `motion.div` with `initial: { opacity: 0, y: 40 }` → `animate: { opacity: 1, y: 0 }` over 0.7s with `[0.16,1,0.3,1]` and a 0.25s delay. Then `ScrollTrigger.refresh()`.
4. The page `<h1>` runs its scramble on mount (after the 0.35s delay).
5. **Focus management:** after navigation, focus moves to the new page's `<h1>` (`tabIndex={-1}`). The `aria-live` region announces `Loaded Lineup page`.
6. Same-route hash links (`/#faq` from home) skip the overlay and use Lenis scrollTo. Cross-route hash links (`/#faq` from `/lineup`) run the transition and then scroll after mount.
7. **Luminance safety:** the lime cover takes 0.5s in and 0.5s out, so there is 1 transition per navigation. That is far below 3 flashes per second. The columns never strobe.
8. **Reduced motion:** no columns. Content does a 150ms opacity crossfade only.

### 5.12 Ambient

- Grain: the overlay shifts by `steps(1)` keyframes through 6 positions (translate ±2%) at 8fps, so the noise "boils". Reduced: static.
- The UV haze in the hero drifts with the pointer (desktop): `x/y = pointer * 30px` via `quickTo` over 1.2s with power3.out.

**Performance guardrails:** pause all ticker and canvas loops when their section is offscreen (IntersectionObserver) and when `document.hidden`. Use `will-change: transform` only during active animation. Use one shared ScrollTrigger for velocity. Cap DPR at 2.

---

## 6. Component inventory & file structure

### 6.1 Components (name → props)

```ts
// layout / chrome
SiteHeader          {}                                   // reads nav from content/site.ts
MobileMenu          { open: boolean; onClose: () => void }
StickyTicketBar     { fromPrice: number }
SiteFooter          {}
SkipLink            { href?: string }                    // default "#main"
GrainOverlay        {}
CursorDot           {}
RouteTransition     { children: React.ReactNode }        // context provider + overlay
TransitionLink      { href: string; label?: string; children: React.ReactNode; className?: string }

// primitives
Button              { href?: string; variant: 'primary' | 'outline' | 'text'; size?: 'md' | 'lg'; children; onClick?; ariaLabel? }
SectionHeader       { index: string; label: string; title: string; intro?: string; as?: 'h1' | 'h2' }
ScrambleText        { text: string; as?: keyof JSX.IntrinsicElements; trigger?: 'load' | 'inView' | 'hover'; className?: string }
MonoLabel           { children; tone?: 'mute' | 'lime' | 'uv' }
Icon                { name: 'arrow-right' | 'arrow-up-right' | 'plus' | 'check' | 'star4' | 'menu'; size?: number }
MediaSlot           { ratio: string; src?: string; alt: string; fallback: React.ReactNode; priority?: boolean }

// sections
Hero                {}
HeroField           { lines?: number; interactive?: boolean }
Countdown           { target: string /* ISO */; label?: string }
VelocityMarquee     { rows: { items: string[]; outline?: boolean; direction: 1 | -1; speed: number }[] }
LineupList          { artists: Artist[]; limit?: number; showFilter?: boolean }
LineupRow           { artist: Artist; index: number; active: boolean; onActivate: (id: string | null) => void }
CursorPoster        { artist: Artist | null }
ArtistPoster        { seed: number; name: string; day: Day; stage: StageId; time: string; variant?: 'static' | 'live'; className?: string }
DayFilter           { value: Day | 'all'; onChange: (d: Day | 'all') => void; counts: Record<Day | 'all', number> }
StagesSection       {}
StageMap            { stages: Stage[]; active: StageId | null; onActivate: (id: StageId | null) => void }
StageCard           { stage: Stage; active: boolean; onActivate: (id: StageId | null) => void }
ExperiencePinned    { panels: ExperiencePanelData[] }
ExperiencePanel     { panel: ExperiencePanelData; index: number; total: number }
ExperienceVisual    { variant: 'sound' | 'light' | 'night' | 'dawn' }
TicketTiers         { tiers: Tier[]; phase: Phase }
TicketCard          { tier: Tier }
PhaseMeter          { phases: Phase[] }
CompareTable        { tiers: Tier[]; rows: CompareRow[] }
Faq                 { items: FaqItem[]; title?: string; index?: string }
FaqItem             { item: FaqItem; open: boolean; onToggle: () => void; id: string }
NewsletterForm      {}
Toast               { message: string; open: boolean; onClose: () => void }
```

Content types (`src/content/types.ts`):

```ts
type Day = 'fri' | 'sat' | 'sun';
type StageId = 'TH' | 'VA' | 'CT' | 'YA';
interface Artist { id: string; name: string; genre: string; day: Day; stage: StageId; time: string; tier: 1|2|3; seed: number; }
interface Stage { id: StageId; code: 'S1'|'S2'|'S3'|'S4'; name: string; capacity: number; hours: string; description: string; }
interface Tier { id: string; name: string; price: number; nextPrice: number; tagline: string; includes: string[]; featured: boolean; status: 'available'|'selling-fast'|'limited'|'sold-out'; tag?: string; cta: string; }
interface Phase { id: 1|2|3; label: string; status: 'sold-out'|'active'|'upcoming'; sold?: number; }
interface ExperiencePanelData { id: 'sound'|'light'|'night'|'dawn'; index: string; title: string; body: string; meta: string; }
interface FaqItem { q: string; a: string; }
```

### 6.2 File structure

```
src/
  app/
    layout.tsx            // fonts, <html class>, SmoothScroll, RouteTransition, Header, Grain, Cursor, Footer
    template.tsx          // Framer Motion page-enter wrapper
    page.tsx              // Home
    lineup/page.tsx
    tickets/page.tsx
    globals.css           // @theme tokens, base, utilities (.grid-site, .text-outline, .sr-only)
    fonts.ts
    icon.svg
    opengraph-image.tsx
    not-found.tsx         // "LOST IN THE DARK" + link "Back to the floor"
  components/
    chrome/   SiteHeader.tsx MobileMenu.tsx StickyTicketBar.tsx SiteFooter.tsx SkipLink.tsx GrainOverlay.tsx CursorDot.tsx RouteTransition.tsx TransitionLink.tsx
    ui/       Button.tsx SectionHeader.tsx ScrambleText.tsx MonoLabel.tsx Icon.tsx MediaSlot.tsx Toast.tsx
    hero/     Hero.tsx HeroField.tsx Countdown.tsx
    marquee/  VelocityMarquee.tsx
    lineup/   LineupList.tsx LineupRow.tsx CursorPoster.tsx DayFilter.tsx
    posters/  ArtistPoster.tsx motifs.tsx
    stages/   StagesSection.tsx StageMap.tsx StageCard.tsx
    experience/ ExperiencePinned.tsx ExperiencePanel.tsx ExperienceVisual.tsx
    tickets/  TicketTiers.tsx TicketCard.tsx PhaseMeter.tsx CompareTable.tsx
    faq/      Faq.tsx FaqItem.tsx
    forms/    NewsletterForm.tsx
  animations/
    useLenis.ts SmoothScroll.tsx   // Lenis + gsap.ticker bridge, exposes context
    useScramble.ts
    useReveal.ts                   // scans data-reveal within a scope
    useVelocityMarquee.ts
    useHeroIntro.ts
    useExperiencePin.ts
    useStageMapReveal.ts
    useTilt.ts
  lib/
    gsap.ts               // plugin registration, defaults: gsap.defaults({ ease: 'power3.out', duration: 0.8 })
    prng.ts               // mulberry32
    noise.ts              // 1D value noise for HeroField
    motion.ts             // easing arrays, springs, durations mirrored from CSS tokens
    useMediaQuery.ts usePrefersReducedMotion.ts
  content/
    types.ts site.ts artists.ts stages.ts experience.ts tickets.ts faq.ts media.ts marquee.ts
```

**Hooks contract for the Code agent:** add these attributes so the Animation agent can attach without changing markup: `data-hero-mega`, `data-hero-eyebrow`, `data-hero-line`, `data-countdown`, `data-marquee-row`, `data-lineup-row`, `data-stage-zone="TH"`, `data-stage-pin="TH"`, `data-stage-route`, `data-exp-section`, `data-exp-panel`, `data-exp-index`, `data-exp-progress`, `data-ticket-card`, `data-footer-wordmark`, plus the `data-reveal` variants in §5.2.

---

## 7. Accessibility

### 7.1 Contrast (WCAG 2.1, computed relative luminance)

| Foreground | Background | Ratio | Use | Result |
|---|---|---|---|---|
| Bone `#EDEBF2` | Void `#07070A` | **≈17.1 : 1** | Body, headings | AAA |
| Bone | Surface `#15151C` | ≈15.4 : 1 | Card text | AAA |
| Mute `#8A8798` | Void | **≈5.8 : 1** | Secondary text, labels | AA (normal) |
| Mute | Surface | ≈5.2 : 1 | Card meta | AA |
| Mute | Ink `#0E0E13` | ≈5.5 : 1 | FAQ answers | AA |
| Lime `#C6FF1A` | Void | **≈17.0 : 1** | Accent text, countdown, links | AAA |
| Void | Lime | ≈17.0 : 1 | Primary button label, tags | AAA |
| UV-300 `#A57CFF` | Void | **≈6.6 : 1** | Genre tags | AA |
| UV `#7B3BFF` | Void | ≈3.7 : 1 | **Graphics only**, never text | Passes 3:1 for non-text |
| Danger `#FF4D6D` | Void | ≈6.3 : 1 | Errors, sold-out stamp | AA |
| Line `#2A2A35` | Void | ≈1.4 : 1 | Decorative dividers only. Inputs get a bone 40% bottom border (≈6:1) to meet 3:1 for UI components. | — |

Outlined (stroked) mega type is decorative (`aria-hidden`) or duplicated by a real heading. Never put body text over the HeroField or posters without the void background beneath.

### 7.2 Focus

- Global: `:focus-visible { outline: 2px solid var(--color-lime); outline-offset: 3px; border-radius: inherit; }`. On lime-filled elements (primary buttons, the active tab), use `outline-color: var(--color-bone)` plus a `box-shadow: 0 0 0 5px var(--color-void)` gap ring so the ring stays visible.
- Never `outline: none` without a replacement. Focus styles do not animate under reduced motion.
- Keyboard focus on a lineup row on desktop shows the same highlight as hover, and the poster appears anchored to the row's right edge at 60% height (not to the cursor). On a stage card, focus highlights its pin.
- Skip link `Skip to content` is the first focusable element: visually hidden until focused, then shown top-left as a lime pill.
- The mobile menu traps focus, closes with `Esc`, and returns focus to the `Menu` button. The overlay route transition sets `inert` on `<main>` while covering.

### 7.3 Semantics

- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, `<footer>`. Each section is a `<section aria-labelledby>` pointing to its `<h2>`. There is one `<h1>` per page: home `NOCTURNE` (with the visually hidden suffix ` — electronic music festival, 6 to 8 August 2027, Kessler Works`), `/lineup` `LINEUP`, `/tickets` `TICKETS`.
- Scrambled and split text: the real string goes in `aria-label` on the heading, and split spans are `aria-hidden="true"`. SplitText must not break screen-reader reading (use `aria: 'auto'` in SplitText options).
- The lineup is a `<ul>` of `<li>`. On mobile each row is a `<button aria-expanded aria-controls>`, and on desktop the row is a focusable `<li tabindex="0">` with `aria-describedby` pointing to the genre/day/stage text. Posters are `role="img"` with `aria-label="Generative poster for Halcyon Dread, Friday, Turbine Hall"`. `CursorPoster` is `aria-hidden` (duplicate info).
- Day filter: `role="tablist"` with `role="tab"` / `aria-selected`, arrow-key navigation, and the list as `role="tabpanel"`.
- The countdown is a `<p>` with a static visually hidden sentence `Doors open 6 August 2027 at 18:00.` The ticking digits are `aria-hidden` (no live announcements every second).
- FAQ: `<h3><button aria-expanded aria-controls>` with an answer `role="region"` and `aria-labelledby`.
- The StageMap SVG has `role="img"`, `<title>Site plan of Kessler Works</title>` and `<desc>` listing the 4 stages and Gate B. The interactive cards (not the pins) are the accessible controls. Pins are `aria-hidden` mirrors.
- The compare table uses `<caption>` (visually hidden: `Ticket comparison`), `<th scope="col">` for tiers and `<th scope="row">` for features.
- The newsletter form has a visible `<label>`, `type="email"`, `autocomplete="email"`, validates on blur, and clears the error on input. The error is linked via `aria-describedby`, and success is announced via `role="status"`.
- Touch targets are ≥ 44×44px. Minimum text size is 12px (mono labels only), and body is never below 16px.

### 7.4 Motion & flashing safety

- No content flashes more than 3 times per second anywhere. The glitch effects shift position and characters only. They never invert colour, and none flashes a large lime area.
- No full-screen luminance flash. The lime route wipe is a single 0.5s cover with a 0.5s reveal.
- The idle hero glitch fires at most once per 6s and affects ≤ 2 characters.
- Copy notes strobes at the venue (FAQ), but the site itself never simulates strobe.
- Every auto-moving element (marquee, grain, canvas, idle loops) stops under `prefers-reduced-motion: reduce`. The marquee also stops while hovered or focused within. Nothing autoplays for more than 5s without that control, which satisfies WCAG 2.2.2 via reduced-motion plus pause on hover/focus. Also add a small mono `Pause motion` toggle in the footer legal row that sets `html.reduced` (persisted to `localStorage`, wrapped in try/catch). It applies the same fallbacks as the media query.
- Scroll-jacking is limited to one pin (Experience, desktop) with snap. Lenis keeps native keyboard scrolling (Space, PgDn, arrows) working, and the pin never traps focus: panel content stays in DOM order.

---

## Implementation notes (code agent)

Static build is complete: all three routes, every section, all generated visuals, and the typed content in `src/content/*` (media slots live in `src/content/media.ts`). No GSAP, Framer or Lenis code runs yet (`gsap`, `@gsap/react`, `motion` and `lenis` are installed). `src/lib/gsap.ts` registers ScrollTrigger, SplitText and ScrambleText but nothing imports it. `src/lib/motion.ts` mirrors the eases, springs and durations. `src/lib/usePrefersReducedMotion.ts` returns true for the OS setting **or** `html.reduced`. An inline script in `layout.tsx` adds `html.js-motion` before paint and restores `html.reduced` from `localStorage` (`nocturne:reduced-motion`). No CSS hides anything yet, so the animation layer must scope its own initial states to `.js-motion:not(.reduced)`.

### Animation hooks (selector → intended animation)
- `[data-hero]` → hero scroll-out trigger. `[data-hero-field]` canvas → RAF loop: reuse `drawHeroField(ctx,w,h,t,{lines,points,pointer})` from `src/lib/heroField.ts`. Today it draws one static frame at t=0. `[data-hero-haze]` → scale/blur intro + pointer drift.
- `[data-hero-eyebrow]` → scramble. `[data-hero-mega] [data-char]` → char rise, glitch and idle glitch (each char span carries `data-char="N"`, usable for a `::before` duplicate). `[data-hero-line]` → line reveal. `[data-countdown]` → rise. `[data-digit-cell] > [data-digit]` → AnimatePresence digit roll (each cell is already `overflow:hidden`). `[data-hero-cta]` → stagger. `[data-scroll-hint]` → fade (the CSS line loop already exists).
- `[data-marquee]` section, `[data-marquee-band]` rotated bands, `[data-marquee-row]` track (`data-direction`, `data-speed`), with 2× `[data-marquee-copy]` → velocity ticker + skew. `[data-marquee-item]` → lime on hover.
- `[data-scramble-root] > [data-scramble="inView|load"]` (`data-text` holds the string; the sr-only sibling keeps the accessible name) → `useScramble`.
- `[data-reveal="lines|fade-up|stagger|label|rule"]` placed per §5.2. Row and border rules are separate `<span data-reveal="rule">` elements, so they can `scaleX`.
- Lineup: `.lineup` / `[data-lineup-list]`, `[data-lineup-row]`, `[data-lineup-hit]` (desktop focusable row), `[data-lineup-index]`, `[data-lineup-name]`, `[data-lineup-expand]` (mobile poster, toggled via `hidden`), and `[data-lineup-count]`. `CursorPoster` (`[data-cursor-poster]`, inner `[data-cursor-poster-inner]` keyed by id) is portalled and currently follows raw pointer coordinates with no spring → swap in Framer springs, velocity rotation and AnimatePresence. Posters with `variant="live"` include `[data-poster-glitch]` and a clip rect `[data-poster-glitch-strip]` (animate its `y`). Filter tabs: `[data-day-tab]`, with active fill `[data-tab-pill]` → `layoutId="tab-pill"`.
- Stages: `[data-stage-map]`, `[data-map-grid]`, `[data-map-outline]`, `[data-stage-zone="TH|VA|CT|YA"]`, `[data-stage-pin]` with `[data-stage-pin-ring]`, `[data-stage-label]`, `[data-stage-route]`, `[data-map-gate]`, `[data-stage-card]`. Hover and focus links already work through React state, using CSS opacity and fill transitions.
- Experience: `[data-exp-section]` (trigger), `[data-exp-pin]` (pin target), `[data-exp-stack]` (stack the panels into one grid cell at ≥1024), `[data-exp-panel="0..3"]`, `[data-exp-media]`, `[data-exp-title]` (split chars), `[data-exp-index]`, `[data-exp-progress-seg="i"]` (scaleX), and `[data-exp-anim="bars|beams|dots|sun"]` (idle loops). Static fallback: the left column is CSS sticky and the panels flow vertically. An IntersectionObserver updates the counter and progress.
- Tickets: `[data-ticket-tiers]` (perspective parent), `[data-ticket-card]`, `[data-ticket-inner]`, `[data-ticket-glare]` (reads `--gx/--gy`), `[data-ticket-price]`, `[data-ticket-dot]`, `[data-phase-fill]`. All pill buttons contain `[data-btn-label]` and an `[data-btn-label-clone]` positioned at translateY(100%) for the slide-up.
- FAQ: `[data-faq-item]`, `[data-faq-icon]`, `[data-faq-answer]` (currently toggled with `hidden` → AnimatePresence height), `[data-faq-line]`.
- Chrome: `[data-site-header]` (hide/show on scroll; it also carries `data-scrolled`), `[data-nav-link]`, `[data-menu-panel]` and `[data-menu-link]` (MobileMenu returns `null` when closed → wrap it in AnimatePresence), `[data-footer-wordmark] [data-char]`, `[data-footer-line]`, `[data-newsletter-submit]`, `[data-grain]` (boil), and `[data-cursor-dot]` (rendered with `hidden opacity-0`; the animation layer shows and drives it on fine pointers).
- Route transition: `RouteTransition` (`src/components/chrome/RouteTransition.tsx`) exposes `navigate(href, label)`. It currently does a plain `router.push`. Replace its body with the column wipe. The overlay is already in the DOM: `[data-route-overlay]` with 5 `[data-route-col]` elements (`scale-y-0`, `origin-bottom`) and `[data-route-label]`. All internal links go through `TransitionLink`. Same-route hash links fall through to native scrolling. Focusing the `<h1>` and announcing via aria-live after navigation already work. `src/app/template.tsx` is a plain `<div data-page-enter>` → convert it to a `motion.div`.

### Deviations
- Google Fonts now serves "Big Shoulders Display" as the variable **`Big_Shoulders`** family with an `opsz` axis. It is loaded with `axes:['opsz']` and gives the Display cut at large sizes. `Big_Shoulders_Display` no longer exists in `next/font`.
- Next 16 runs with `cacheComponents`. The countdown computes time on the client only, so SSR shows `--` until hydration.
- Map pins are bone by default and turn lime when active (§3.4 behaviour wins over the "lime circle" in §4.4).
- The Experience section has no headline in the copy, so its `<h2>` is the mono label `(03) Experience`.
- Ticket cards have a fixed height of 600px, with inner rows at 62%/38% so the dashed divider sits exactly at the mask notches. On mobile the featured tier comes first through CSS `order`. The desktop order follows the data.
- The poster motif uses a forked PRNG stream (seeded from the main stream), so the glitch duplicate matches exactly.
- Stage cards are focusable `<li tabindex=0>` elements. FAQ answers use `hidden` when closed.

---

## Implementation notes (animation agent)

All motion code lives in `src/animations/`. GSAP plugins (ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP) are registered once in `src/lib/gsap.ts`. Every hook reads `isReducedNow()` synchronously and depends on `usePrefersReducedMotion()`. When the OS setting or the footer **Pause motion** toggle (`html.reduced`) flips, the hook reverts its gsap context and rebuilds in the reduced state.

### Lifecycle (cacheComponents / Activity)
- `MotionRoot` sits in the root layout, so it is created exactly once. It owns Lenis (`lerp .1`, driven by `gsap.ticker` with `lagSmoothing(0)`, and `lenis.on('scroll', ScrollTrigger.update)`), same-page anchor scrolling with offset -72, `ScrollTrigger.refresh()` on `document.fonts.ready`, header hide/show, nav-link scramble, footer reveals and the footer wordmark scrub. Lenis is never created under reduced motion. The singleton is in `lenis.ts` (`getLenis`, `scrollToTarget`).
- `app/template.tsx` renders `PageEnter`. It runs the page-level `data-reveal` and `data-scramble` engines and the page-enter animation, then calls `ScrollTrigger.refresh()` after mount and after the enter finishes. Next keeps up to 3 routes alive in `<Activity>`. Effects clean up when a page is hidden and re-run when it is shown, so triggers, loops and Lenis listeners exist only for the visible page.
- Section hooks: `useHeroIntro` (via the `HeroMotion` marker), `useHeroField` (RAF), `useVelocityMarquee` (via `MarqueeMotion`), `useStageMapReveal`, `useExperiencePin`, `useTilt`, `useLineupHover`, `usePosterGlitch`.
- `useExperiencePin` deliberately uses a plain `useLayoutEffect` with a **top-level** `gsap.matchMedia()`. With the matchMedia nested inside a useGSAP context, hiding and re-showing the page through Activity produced a context cycle (`Maximum call stack` in `getTweens`). Deferred callbacks (ScrollTrigger `onEnter`, batch, idle `delayedCall`) are wrapped in `detached()` (`scramble.ts`), so the tweens they create are never recorded into whichever context happens to be running.

### No hidden content without JS
- Pre-hide CSS (`globals.css`, "Animation layer") applies only under `html.js-motion:not(.reduced):not(.motion-booted)` and `prefers-reduced-motion: no-preference`. That window lasts from first paint until `MotionRoot` adds `.motion-booted` in a layout effect, which happens before the first client paint. After that, GSAP owns every initial state, so content rendered later (filtered rows, re-shown pages) is never hidden by CSS.
- The preflight script drops `.js-motion` if the layer has not booted within 4s.
- Finished reveals are marked `data-revealed` and are never hidden again. `revealNow(el)` completes pending reveals (rows and rules) before Framer Motion takes over the lineup filter.

### Storyboard mapping
- **Hero (§5.0):** one GSAP timeline. Canvas and haze fade/scale in. The eyebrow scrambles (`01<>/_\#`). Chars rise from a clip-path mask while each char glitch-scrambles in random order (`NOCTURNE#%&/7`). Lines use SplitText masked lines with autoSplit. Countdown, CTAs, header and scroll hint follow. Idle glitch: every 6–9s, 1–2 chars plus one UV `::before` slice for 120ms, paused offscreen or when the tab is hidden. Scroll-out scrub: mega `yPercent -30`, chars spread `(i-3.5)*12px`, canvas opacity to .2, countdown `yPercent -55`. The UV haze drifts with the pointer (quickTo 1.2s).
- **HeroField:** RAF loop with DPR ≤ 2. Pauses offscreen (IntersectionObserver), on `document.hidden` and under reduced motion. Reduced shows a static frame at t=0. Mobile draws 28×80 points at ≤30fps. The pointer bulge is lerped at .08.
- **Marquee:** a ticker moves rows by speed × dir × boost and wraps at the copy width. A single ScrollTrigger reads velocity: boost `clamp(1,6,1+|v|/400)` via quickTo .6, skew `clamp(±12, v/-150)` via quickTo .5. Scrolling up reverses direction, and boost and skew relax 140ms after scrolling stops. Hover slows to .25× and row A turns lime (CSS). The ticker runs only while the section is on screen.
- **Lineup:** Framer `CursorPoster` follows the pointer through `useSpring(springSnappy)` with velocity sway (±12°). It enters with scale and clip, row switches wipe down, and leaving scales and fades (power3.in). The glitch strip jumps through 3 positions every 1.2s. Hovering a row scrambles its index. Mobile tap-expand animates height to auto. Filter: `LayoutGroup` plus `AnimatePresence popLayout`, entering rows stagger .03 (capped at 12), the tab pill uses `layoutId` (spring 500/40), and the count scrambles. The sibling dim now targets `[data-lineup-hit]`, not the `<li>`, so Framer and GSAP own the `<li>` opacity.
- **Stages:** a once-only timeline at top 75%: grid, outline draw (crossfades to a dashed clone), zones TH/CT/VA/YA, pins `back.out(2)`, label decode, then routes draw and crossfade to their dashes. The pin ring pulses once per activation (Framer, mounted on activate).
- **Experience (≥1024):** pin `+=300%`, scrub .8, snap 1/3. Panels stack in one cell (`[data-exp-pinned]` CSS, visual max 42svh). Clip-path wipes, visual scale 1.15→1, SplitText title chars rise, the outgoing panel goes to .94 / .3. The counter decodes on each index (a keyed span). Idle loops (bars, beams, dots, sun) run only for the active panel while the section is on screen. Below 1024 there is no pin: fade-up plus visual scale 1.08→1. Reduced: static.
- **Tickets:** entry y 60, rotateX 12, stagger .1 at top 80% on the `<li>` wrappers. Framer tilt and glare (`useTilt`, fine pointer and ≥768 only) on the card. Price scramble on hover. Pill CTA label slide-up (CSS). The mobile dot indicator uses scaleX instead of width.
- **Countdown:** each digit sits in `AnimatePresence mode="popLayout"` keyed by value (.45s roll). Reduced swaps instantly.
- **FAQ:** Framer height 0→auto (.4s in, .3s out) with inner text y -8→0. The region keeps `hidden` until the exit finishes.
- **Footer:** big line uses `data-reveal="lines"`. The wordmark chars scrub `yPercent 60→0`. The lime sweep is a duplicate fill layer revealed with clip-path (not background-position) over the last ~30% of the range.
- **Header and menu:** hides on scroll down past 400px and shows on scroll up or focus. The mobile menu uses a Framer clip-path circle (.7s in, .5s out) and links rise with stagger .06. `lenis.stop()` runs while the menu is open.
- **Cursor dot:** Framer `springSoft`. Scales 3.2× over links, hides over the lineup list, becomes a 2×24 bar over inputs. Fine pointer only, not rendered under reduced motion.
- **Route transition:** 5 lime columns `scaleY` 0→1 from the bottom (.5s expo.inOut, stagger .05) while the label decodes, and `<main>` is `inert`. Then `router.push` with an instant scroll to top. After 2 frames and a .1s hold, the columns collapse to the top. `PageEnter` fades and rises the page (.7s, delay .25). Focus moves to the visible `<h1>` once `inert` is removed. Cross-route hashes scroll after the reveal. A safety reveal fires after 2.5s. Reduced: no columns, 150ms crossfade.
- **Grain:** a CSS `steps(1)` boil at 8fps (`inset:-5%`), stopped by the reduced rules.

### Deviations
- The hero countdown, CTA and header intro use the GSAP intro timeline instead of Framer, so the whole load sequence stays on one clock.
- The route overlay is driven by GSAP (the overlay was already in the DOM) instead of Framer AnimatePresence.
- The footer lime sweep uses a clip-path duplicate layer instead of animating `background-position` (transform/opacity/clip-path only).
- The marquee slows to 0.25× on hover (per §5.1) instead of stopping. Pause motion stops it fully.
- Below-fold reveals and Experience mobile fades replay when a cached page is shown again via Activity. Above-the-fold content is never hidden after boot.

### Verification
`npm run lint` and `npm run build` are clean. Playwright on the prod server (:3113) at 1440×900 and 390×844 covered: hero load (mid and end), a full scroll, every section, lineup hover poster, ticket tilt, Experience mid-pin, lineup filter mid-reflow, and the 5-column wipe across `/` → `/lineup` → `/tickets` → `/`. After each wipe the page sits at scroll 0 and the `<h1>` has focus. There were no console errors and no horizontal overflow, and nothing stayed invisible after scrolling. With `reducedMotion: 'reduce'` and with Pause motion on (also after a reload): no Lenis, no marquee or canvas motion, no cursor poster, no overlay columns, and all content visible.

## QA notes

- **Hydration (dev):** poster motifs now take a `seed` and create their own `mulberry32` stream, so rendering is pure under the StrictMode double render. `PageEnter` waits for a `<PageReady />` marker rendered at the end of each page before its DOM-mutating reveal and scramble engines start, because in `next dev` the page segment hydrates in a later commit than the template. `next dev` and the prod build both hydrate with no warnings on all routes.
- **Keyboard:** pending reveals (`fade-up`, `stagger`, ticket entry) hide with `opacity` only, not `autoAlpha`, so links and rows stay in the tab order. Focusing inside a pending reveal completes it. The cursor poster keeps its position on exit instead of flying to the pointer (off-screen for keyboard users), and the focus anchor is re-measured after the browser scrolls the row into view.
- **Scramble:** `scrambleTo` puts the original word spaces back on every frame, so wrapped headings (e.g. the FAQ title) no longer overflow into neighbouring columns while decoding.
- **Countdown:** auto-sized columns and a 44/52/56px digit scale at lg/xl/1440, so 3-digit days no longer overflow their cell between 1024 and 1440.
- **Media:** `media.heroField` and `media.posters` are now wired up (`Hero`, `PosterArt`). Every entry in `media.ts` is swappable.

## Mobile reliability + performance pass
Tested on the prod build with Playwright (iPhone 13 / Pixel 7, `page.tap`, CPU ×4, CDP touch flicks, rAF frame log + long-task observer).
- **Menu links to a section on the same page stopped short** (`/#stages`, `/#experience`, `/#faq` from `/`): the target landed 280–350px below the header. Cause: the menu released its scroll lock only once its 0.5s exit animation ended, and `lenis.start()` calls `reset()`, which cancelled the scroll the link had just started. The panel now releases the lock in a click-capture handler before the link scrolls (the cleanup is idempotent). It also has `data-lenis-prevent` and `overscroll-contain`.
- **Lenis is skipped on touch devices** (`(hover: none) and (pointer: coarse)`, `isTouchDevice()` in `prefs.ts`). With `syncTouch: false` it never smoothed touch; it only added non-passive touch listeners and rewrote the `<html>` class at each scroll start and stop. Without Lenis, `scrollToTarget` uses native smooth scrolling, or an instant jump when reduced or when the scroll is `immediate`.
- **The grain overlay has no `mix-blend-mode` on touch devices** (plain alpha 0.035). The overlay is a fixed, full-viewport layer that also boils at 8fps.
- **Footer wordmark scrub below 1024px** now runs `top bottom` → `max` with `scrub: 0.6`. The old range was about 80px on a phone, so the chars and the lime sweep popped in during a single flick. Desktop is unchanged.
- Checked and left as is: the hero canvas and Experience idle loops already pause off screen, and the marquee ticker runs only while it is on screen. The menu is a sibling of the transformed header, not a child. The header's `backdrop-filter` showed no measurable main-thread cost.
