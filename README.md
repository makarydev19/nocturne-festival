# NOCTURNE 27: Festival Site

> Three nights inside a decommissioned power station. A fictional electronic music festival site, built as an animation-led front-end piece.

NOCTURNE is a marketing site for an imaginary festival, held 6–8 August 2027 at Kessler Works, Rotterhaven. The art direction is near-black and stadium-scale. Condensed type and acid-lime signals cut through an ultraviolet haze. The motion reacts to the visitor: headlines decode like a corrupted broadcast, marquees lean into your scroll speed, and generative artist posters follow your cursor like flyers pasted on the dark.

All copy, names and brands are fictional. Every visual is generated in code (canvas, SVG, CSS), and the site loads no remote images.

| Desktop | Mobile |
| --- | --- |
| ![Home, desktop](screenshots/desktop.png) | ![Home, mobile](screenshots/mobile.png) |

| Lineup: cursor poster | Tickets |
| --- | --- |
| ![Lineup with a hovered artist and its generative poster](screenshots/lineup.png) | ![Ticket tiers](screenshots/tickets.png) |

## Motion highlights

- **Hero load sequence (1.8 s, one GSAP timeline).** The canvas signal field fades in and the UV haze blooms. The eyebrow scrambles, `NOCTURNE` rises from a mask while each character glitch-decodes in random order, and the copy lines reveal. The countdown, CTAs and header follow. An idle glitch fires every 6–9 s and touches at most 2 characters.
- **HeroField.** A canvas of 48 sine and noise "signal lines" that bulge around the pointer. It runs at DPR ≤ 2 and pauses offscreen or in a hidden tab. Mobile draws fewer lines at 30 fps.
- **Velocity marquee.** Rotated ticker bands speed up and skew with scroll velocity, and reverse direction when you scroll up.
- **Lineup cursor poster.** Each artist gets a deterministic generative poster (`mulberry32(seed)`) with one of 4 motifs. It follows the pointer on a spring with velocity sway and wipes between rows, while a glitch strip slides across it. The filter tabs use a Framer `layoutId` pill and `AnimatePresence` reflow.
- **Stage map.** An SVG site plan that draws itself: the outline, zones, pins, decoding labels and walking routes. Hovering or focusing a stage card lights up its pin.
- **Experience (desktop).** A single pinned section with 4 clip-path panels, scrubbed and snapped. Below 1024 px it falls back to simple fade-ups.
- **Ticket cards.** A 3D entry with Framer tilt and pointer glare, a price scramble on hover and slide-up CTA labels. On mobile they become a scroll-snap carousel.
- **Route transitions.** Five lime columns wipe up while the destination label decodes, then collapse to reveal the new page. Focus moves to the new `<h1>`.
- **Smooth scroll.** Lenis is driven by the GSAP ticker and synced with ScrollTrigger.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, `cacheComponents`, Turbopack), React 19, TypeScript (strict)
- Tailwind CSS 4
- GSAP 3: ScrollTrigger, SplitText, ScrambleTextPlugin, `@gsap/react`
- Motion (Framer Motion) for state-driven motion: cursor poster, tilt, countdown digits, FAQ, menu, filter reflow
- Lenis for smooth scroll
- `next/font` (Big Shoulders, plus a grotesk and a mono)

## Project structure

```
src/
  app/                 routes: / (home), /lineup, /tickets, not-found, OG image, icon
    template.tsx       page wrapper -> PageEnter (route enter + page-level reveal engines)
  animations/          all motion code: MotionRoot (Lenis, header, footer), PageEnter,
                       PageReady (hydration marker), useReveal, useScramble, useHeroIntro,
                       useHeroField, useVelocityMarquee, useStageMapReveal,
                       useExperiencePin, useTilt, useLineupHover, usePosterGlitch
  components/
    chrome/            header, mobile menu, footer, route transition, grain, cursor dot,
                       sticky ticket bar, Pause motion toggle
    hero/ marquee/ lineup/ stages/ experience/ tickets/ faq/ forms/
    posters/           ArtistPoster + motifs (generative SVG)
    ui/                Button, MediaSlot, ScrambleText, SectionHeader, Icon, Toast
  content/             typed content: artists, stages, tickets, faq, site, media
  lib/                 gsap registration, motion tokens, prng, noise, hooks
```

`DESIGN.md` is the full design spec: concept, tokens, sections, motion storyboard and accessibility, plus implementation notes.

## Getting started

Requires Node 22 and npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint
```

## Swapping in real media

Every visual sits in a `MediaSlot`. When no image is configured, it renders the generated fallback (canvas or SVG). To use real imagery, put files in `public/` and set `src` in **`src/content/media.ts`**:

```ts
export const media = {
  heroField: { src: "/media/hero.jpg", alt: "Crowd under the turbine hall lights" },
  stageMap: { src: undefined, alt: "Site plan of Kessler Works" },
  // ...
  posters: {
    "halcyon-dread": { src: "/media/posters/halcyon-dread.jpg", alt: "Halcyon Dread live" },
  },
};
```

Each change is one line. Entries left as `undefined` keep their generated artwork, and artist posters are keyed by artist id (see `src/content/artists.ts`).

## Accessibility

- **Reduced motion.** With `prefers-reduced-motion: reduce`, Lenis is not created and there are no pins, scrub, scramble, tilt, cursor poster, marquee or canvas animation. Content renders in its final state, and route changes become a 150 ms crossfade.
- **Pause motion toggle.** A `Pause motion` button in the footer applies the same reduced-motion fallbacks site-wide, and the choice persists in `localStorage`.
- **Flashing safety.** Nothing flashes more than 3 times per second. The glitches shift characters and position only, with no colour inversion and no large lime flashes. The idle hero glitch fires at most once every 6 s, and the route wipe is a single cover followed by one reveal.
- **No JS, no problem.** Initial hidden states are applied only by JavaScript, with a failsafe, so all content is visible without JS.
- **Keyboard.** A skip link and visible lime focus rings. Content that has not revealed yet stays in the tab order, and focusing it completes the reveal. Focusing a lineup row shows the same highlight and poster as hovering it. The mobile menu traps focus and closes on Esc. The day filter is an arrow-key tablist. After a route change, focus lands on the page `<h1>`.
- **Semantics.** Landmarks, one `<h1>` per page and `aria-labelledby` sections. Split and scrambled text keeps its real string for screen readers. The countdown uses a static sentence instead of live announcements, and the FAQ uses disclosure buttons.

## Credits

Design & development: Your Name

Fictional festival created for a portfolio. Typefaces via Google Fonts.
