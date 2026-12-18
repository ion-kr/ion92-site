# Reference Site Analysis: justinesoulie.fr

Purpose: learn layout and interaction patterns only. No images, copy or code from the original are stored in this repo. Everything below was observed on 2026-12-18 with a real browser (viewports 1440x900 desktop, 390x844 mobile) by reading the DOM, computed styles, the public CSS and the public JS bundle.

## 0. Stack found

| Item | Finding |
|---|---|
| Framework | Nuxt 3 (Vue), SSR/hydrated (`window.__NUXT__`, `#__nuxt`, `/_nuxt/*.js`) |
| CMS | Prismic (project "slices": `work_intro`, `work_full_media`, `work_image_parallax`, `work_stack_y`, `work_description`, `work_two_parallax_horizontal`) |
| Animation | GSAP 3.11.5 (`window.gsapVersions`) with the Observer plugin; no Lenis, Barba, Locomotive or Swiper found in the entry bundle |
| WebGL | OGL (small WebGL lib). One fixed full-screen `<canvas>` for the home carousel, one for about, one for the "next" poster on project pages |
| Video | video.js on project pages (5 `<video>` on the Hermes page) |
| Fonts | Google Fonts: Inter 400/500/700 (UI) and Modak 400 (About page display type) |
| Analytics | gtag |
| Credit | Footer of About: "Portfolio coded by Patrick Heng" (original developer). We must not reproduce his code. |

Root font size is `62.5%` (1rem = 10px). `body` is `position: fixed; height/width 100%`, `overscroll-behavior: none`, `user-select: none`. So the page never scrolls natively on desktop; all scrolling is JS-driven transforms.

## 1. Page structure and navigation

### Global
- `header.app-header` fixed, `top:20px; left/right:10px`, `z-index:100`, two text links: site name (left, `/`) and `ABOUT` (right, `/about`). 14px (1440 viewport), 500 weight, uppercase, `letter-spacing: .02rem`, colour `#8c8080`. Hover = colour change (`transition: color .2s`) plus a hand-drawn SVG underline stroke drawn in via `stroke-dashoffset`. Header fades/slides in after the preloader (`opacity .5s`, `translateY(-5px)` to 0, `.4s cubic-bezier(.215,.61,.355,1)`).
- Layers inside `.app-wrapper`: `.preloader` (z 10), `.webgl` canvas, `.page` (home / about / work), `.transition-blocks` (4 full-screen colour panels, z 10), a hidden `.debug` div.
- Preloader: centered SVG line drawn with `stroke-dashoffset` (a thin zig-zag "lightning" line, grey `#f2f2f2` track, `#ffcc8e` progress), cursor `wait`.

### Home (`/`)
- Full-viewport WebGL carousel of project posters, laid out horizontally, **infinite wrap-around**. 8 entries (project pages plus category pages such as `illustrations`, `typography`, `miscellaneous`). The visible links are an off-screen DOM list (`.home__links`, `font-size:.001rem`, `opacity:0`) kept only for SEO/accessibility; real interaction happens on the canvas.
- Centre item is the "active" one. Under it a caption block `.work-names` (fixed, `bottom: calc(9% - 20px)`, centered): project title (lowercase, bold, 21px at desktop, `letter-spacing -0.06rem`, char-by-char split animation), a 1px hand-drawn bar, and the project type in small grey text (e.g. "promotional film"). Colour `#8c8080`.
- While the user drags or moves, the caption hides (`visibility hidden / opacity 0`), then rolls back in once the carousel settles on a poster.
- Cursor: `grab` on the page, `grabbing` while dragging, `pointer` when over a poster (hit-testing done in JS on the canvas). Classes `cursor-grab / cursor-grabbing / cursor-pointer / cursor-wait` are toggled on `<body>`.
- Click a poster, or the caption, to open the project.

### About (`/about`)
- Single full-screen WebGL scene (illustrated self-portrait with parallax layers, clouds, trees, grain) with text overlays: title `About`, bio paragraph, a "Contact me" label, three small facts left/right/bottom, plus Mail / Twitter / Instagram links bottom right and the developer credit bottom left.
- Overlay text uses Modak (display), uppercase, light colour `#e7e6e5` with dark text-shadow outline (`-1px/1px 0 #000`). Credits and links fade/slide in with `transition: opacity .5s .5s, transform .7s cubic-bezier(.215,.61,.355,1) .5s`.
- Links hover: `skew(-8deg)` plus tomato text-shadow outline (`transition: transform .1s cubic-bezier(.19,1,.22,1)`). A small heart pulses with `@keyframes beat` (scale .9 to 1.1, .3s alternate).
- Page is not scrollable.

### Project detail (`/work/<slug>`)
- A **horizontal** story. Vertical wheel / touch / drag input is converted to horizontal translation. Structure: `.work__wrapper > .scroll-content > .work__inner` (white-space nowrap; each `.work__slice` is `inline-block`, 100% height).
- Measured on one project page: inner width 10413px at 1440 viewport; max translate -8973px (= inner width minus viewport width), eased and clamped. Extra wheel input at the end does nothing (no auto-advance).
- Slice order (from Prismic): `work__intro` spacer (78vh wide), `work_intro` (black info panel, 40vw, min 500 / max 900px: big title, subtitle, description, animated divider, optional pill button, credit list), `work_full_media`, `work_image_parallax` (100vw, image parallax inside), `work_stack_y` (two stacked images, 70px side padding), `work_description`, `work_two_parallax_horizontal`, and finally `work-next`.
- Fixed UI: progress bar at the bottom (`.work__x-progress`, 4px, track `#ddd`, bar `#999` default but recoloured per project, scaleX = progress) and a bottom-right indicator "SCROLL TO SEE MORE >>>" (11px uppercase, three chevron SVGs). The indicator fades out as soon as the user scrolls (measured opacity 1 to 0 within the first wheel steps).
- Per-project theming: the page background and the info panel get a colour per project (one page had a near-white panel, one pink, one black), and the progress bar colour follows.
- **Next project**: the last slice `.work-next` (width `63.75vh`) shows the word "next" (23px bold `#8c8080`, a short underline `53px x 2px` scales in on hover: `scaleX(0)` to 1, `.15s cubic-bezier(.19,1,.22,1)`), the next project's poster rendered in WebGL with the same cloth-bend effect as the home, and its title/type caption. Order follows the home order. Clicking it navigates to the next project URL (verified) with the page transition (below).
- No back button; the logo link returns home.

## 2. Visual system

### Layout and grid
- No column grid. Everything is full-viewport and position-fixed, with 10px/20px edge margins for chrome and 70px/150px paddings inside media slices.
- Slice heights are 100% of the viewport; widths are viewport-relative (`100vw` parallax images, `40vw` info panel, `72vw` two-image slice, `63.75vh` next panel, `78vh` intro spacer). Using `vh` for widths keeps poster aspect consistent across screens.
- Poster aspect: portrait about 3:4 to 4:5 (cards about 410 x 580 px at 1440x900; the active one is a little larger than the neighbours).

### Colours
| Role | Value |
|---|---|
| Page background | `#f4f0ed` (warm off-white) |
| Body text | `#000` (base) / `#252422` |
| UI grey (header, captions, next) | `#8c8080` |
| Preloader track / progress | `#f2f2f2` / `#ffcc8e` |
| Transition panels | `#ffdeb4` (peach) |
| Info panel | `#000` bg, `#fff` text (default; overridden per project) |
| Progress bar | `#ddd` track, `#999` default bar |
| About overlay text | `#e7e6e5` / `#fef5e8` |
| Hover accent | `tomato` |

Artwork carries the colour; the UI is deliberately neutral so the work pops.

### Typography (Inter unless noted; base 16px)
| Element | Size | Weight | Letter-spacing | Notes |
|---|---|---|---|---|
| Header links | 14px (13 at small) | 500 | .02rem (about 0.2px) | uppercase |
| Home caption title | 21px (19 / 18 at smaller) | 700 | -.06rem | lowercase |
| Caption type | about 13px | 400 | normal | `#8c8080` |
| Project title | 70px (60 under 1441, 55 under 1180, 90 for one long-title project) | 700 | -.4rem (-.3rem) | centred |
| Project subtitle | 20px | 400 | normal | uppercase, `perspective:1000px` |
| Project description | 14px / lh 1.5 | 400 | normal | max 600px, width 70% |
| Credit label / value | 14px bold / 12px | 700 / 400 | normal | capitalize |
| Next title | 23px | 700 | normal | |
| Scroll indicator | 11px | 400 | normal | uppercase |
| About display (Modak) | 3.4vh (2.1vw / 4vw at narrow ratios) | 400 | .2vw for title | uppercase, text-shadow |

Antialiasing: `-webkit-font-smoothing: antialiased`.

### Image treatment
- Home posters: WebGL textures with a soft cloth/fabric wrinkle overlay and bend driven by drag velocity (the plane curves toward the direction of travel, then relaxes). Edges stay crisp, no border/shadow.
- Project media: plain full-bleed or padded rectangles, no radius, no border; `object-fit: cover`; parallax slices hold the image slightly oversize and translate it relative to scroll. Images start at `opacity .01` and fade in when decoded.
- Backgrounds behind image slices use a neutral `#dedede` placeholder.

### Spacing
Edge chrome 10 to 20px; section padding 70px (150px for full media); stacked image gap 20px; info panel text stack gaps 25/30px.

## 3. Interactions and implementation in Astro

| # | Interaction | Original (likely) | Reproduce in Astro static |
|---|---|---|---|
| 1 | Preloader line draw | SVG `stroke-dasharray/offset` driven by GSAP + asset load progress | Pure CSS keyframes on an SVG path, remove on `window.load`. Easy |
| 2 | Header fade-in and underline-draw hover | CSS (`transition` on opacity/transform, `stroke-dashoffset`) | CSS only. Easy |
| 3 | Home infinite carousel + drag/wheel | GSAP Observer feeding OGL meshes; modular wrap-around | Medium. Phase 1 DOM version: flex track of `<a><img>` moved with `translateX` and a modulo wrap, driven by pointer events + wheel + inertia (hand-rolled lerp or GSAP Observer). Phase 2 (optional): OGL for the bend |
| 4 | Poster bend / cloth wrinkle | Vertex shader displacement by velocity + texture overlay | Hard-ish. CSS fallback: `skewY` and small `rotate` proportional to drag velocity via a CSS variable set from JS. Optional OGL plane + small shader later |
| 5 | Caption roll-in / hide on drag | GSAP per-char translateY with stagger | Split into spans at build time (Astro component), animate with CSS `transition-delay: calc(var(--i) * 20ms)`; toggle `.is-dragging`. Easy |
| 6 | Cursor states | Class switch on `<body>` (grab/grabbing/pointer/wait) | Same, CSS plus pointer events. Easy. No custom cursor sprite is used by the original |
| 7 | Page transition | Four `#ffdeb4` panels (`scaleY` 0 to 1, origin bottom) staggered, plus fade (`.home.animate-out {opacity:0; transition .2s}`) | Astro View Transitions (`<ClientRouter />`) with custom `::view-transition-old/new` animations, or the 4 panels as a fixed overlay animated by CSS on `astro:before-preparation` / `astro:after-swap`. Medium |
| 8 | Horizontal project scroll | Vertical wheel/touch to translateX with lerp easing, clamped; mobile switches to native vertical scroll | Medium. Wrapper with `transform: translateX(var(--x))`, wheel listener adding `deltaY` to a target, rAF lerp (`x += (t-x)*0.1`), clamp to `scrollWidth - innerWidth`. Simpler, accessible alternative: `overflow-x: auto` track plus a `wheel` listener translating `deltaY` into `scrollLeft` |
| 9 | Image parallax inside slices | translateX of inner image by (slice position - viewport centre) factor | JS: `IntersectionObserver` + the same rAF loop writing a CSS variable. Medium |
| 10 | Progress bar and "scroll to see more" | scaleX from scroll ratio; indicator fades at first input | CSS variable `--progress` + `transform: scaleX(var(--progress))`; one-time class on first wheel. Easy |
| 11 | "Next project" panel | Last slice, WebGL poster, click navigates | Static `<a>` slice with the next project's cover `<img>` (order from the content collection). Hover underline = CSS. Easy |
| 12 | Info panel text animation | Staggered line/char reveal (GSAP) | CSS keyframes with `animation-delay`, triggered by an `.enter-in` class after the transition. Easy to medium |
| 13 | About page scene | WebGL layered illustration with mouse parallax | Layered PNG/SVG with CSS `translate3d` driven by pointer position (small JS). Medium. The artwork must be your own |
| 14 | Video slices | video.js | Native `<video muted loop playsinline preload="metadata">`; no library. Easy |
| 15 | Loading state | `cursor: wait`, preloader, images fade from `opacity .01` | Native `loading="lazy"` + CSS fade on `load`. Easy |

Everything above is client-side, so no backend is needed. The original uses Prismic as a headless CMS; replace it with Astro content collections (Markdown/JSON in repo), fully static.

Caveat: the exact easing constants of the JS-driven parts (lerp factor, durations) live in minified bundles and were not extracted. The CSS easings listed (`cubic-bezier(.215,.61,.355,1)`, `.19,1,.22,1`, `.455,.03,.515,.955`) are the readable ones. Tune the rest by eye.

## 4. Responsive behaviour

Breakpoints found in CSS: 1920, 1441, 1200, 1180, 1000, 750, 700, 500, 360 px, plus aspect-ratio queries (`max-aspect-ratio: 34/25` and `1`) for About.

- Header: 13px on mobile, same left/right placement (20px inset).
- Home: same carousel; one poster fills most of the width and the neighbour peeks at the edge; touch drag. Caption about 50px above the bottom (`bottom: 6%`), title 18px.
- Project detail on mobile: `body.is-work-mobile` switches to `position: relative` and native **vertical** scroll (document height 4159px on the measured page). Slices stack (`display:block; width:100%; height:auto`); the intro spacer, scroll indicator and progress bar are `display:none`; the info panel becomes full width with padding `100px 0 60px`, title `12.5vw` under 750px, and small arrow icons appear (`work-infos__arrows`). Full-media padding drops to 20px.
- About on mobile: portrait composition, left/right fact labels move to the edges (hidden below 360px), bottom label hidden, link row centred above the credit.

## 5. Feasibility verdict

- **Easy (CSS / small JS)**: header, hover underline, preloader, caption text effects, cursor states, progress bar, next-panel link, video slices, mobile vertical stack, content from Astro collections.
- **Medium**: horizontal scroll engine with parallax and clamped inertia, page transition with 4 colour panels via View Transitions, infinite drag carousel (DOM version), pointer-parallax About scene.
- **Hard**: the WebGL cloth/bend posters (OGL shader + texture handling + hit-testing). Ship the DOM carousel first; treat WebGL as an optional upgrade.
- **Overall**: about 80% of the feel is reachable with Astro static + vanilla JS + CSS (+ optional GSAP). Nothing needs a backend.

### Must NOT be copied (belongs to the artist / developer)
- All artwork and photos: posters, the About illustration, project photos, videos.
- All text: bio, project descriptions, credits, client names, taglines, the artist's name.
- Brand logos of the artist's clients.
- The developer's source code and shaders (do not copy the minified bundle). Re-implement independently from the behaviour described here.
- Do not hotlink or download their Prismic/CDN assets.

### Placeholders needed
- 8 poster images (portrait ~3:4, e.g. 820x1160 px) with title, type and slug.
- Per project: theme colour (hex), title, subtitle, 1 to 2 sentence description, credit rows (role/client/etc.), optional button label + URL, and 5 to 8 media slices (full media, parallax, stack of 2, two-up, video).
- About: one layered illustration or portrait (3 to 5 layers), bio paragraph, three short facts, contact links (mail, social).
- A site wordmark for the header and our own palette (see `docs/design-gemini.md`) to replace `#f4f0ed` / `#8c8080` / `#ffdeb4`.
- Korean UI strings, e.g. "다음" (next), "스크롤하여 더 보기" (scroll to see more), "소개" (about). Inter has no Hangul, so pair it with Pretendard or Noto Sans KR and re-check letter-spacing (the original uses tight negative tracking that does not suit Hangul).

## 6. Proposed implementation task list (priority order)

1. Content model: Astro content collection `projects` (slug, title, subtitle, type, themeColor, cover, credits, slices[]) with placeholder data. (Easy)
2. Base layout and design tokens: fixed header, CSS variables (colours, 62.5% root, type scale), page shell, Korean font stack. (Easy)
3. Project detail page, mobile first: stacked slices, info panel, next link. Ship before the desktop engine so content works everywhere. (Easy)
4. Desktop horizontal scroll engine: wheel/touch to translateX with lerp, clamp, progress bar, "scroll to see more" indicator; disable below 750px. (Medium)
5. Home DOM carousel: infinite wrap, drag + wheel + inertia, active-poster caption, cursor states, click to open. (Medium)
6. Page transition: View Transitions (`<ClientRouter />`) plus 4 colour panels, with a `prefers-reduced-motion` fallback. (Medium)
7. Polish animations: caption per-char roll, info panel stagger, preloader, underline draw, image fade-in. (Easy to medium)
8. Slice parallax (IntersectionObserver + rAF) and velocity-based skew on home posters. (Medium)
9. About page with layered pointer-parallax scene and contact links. (Medium)
10. Accessibility and performance pass: keyboard navigation (arrow keys for carousel/scroll), visible focus, real `<a>` links, image `width/height`, lazy loading, Lighthouse. (Medium)
11. Optional: OGL cloth shader for home and next poster. (Hard)
12. Deploy check against `docs/deploy-aws.md` (static output to S3 + CloudFront, long cache for hashed assets). (Easy)
