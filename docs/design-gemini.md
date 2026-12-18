# Personal Portfolio Visual Design Directions (Second Opinion)

> **Scope**: Static Korean-language portfolio site (Astro), field-agnostic (adaptable for either a developer or a creative), styled with a single CSS file driven by CSS variables.  
> **Accessibility Baseline**: Every primary, secondary, muted, and accent text color pair below is verified at **≥ 5.0:1** contrast against both primary and card surfaces (WCAG AA compliant for normal text; primary copy ≥ 15:1).

---

## Direction 1: Quiet Editorial (아키비스트 페이퍼)

### 1. Concept & Mood
Warm archival paper meets modern Korean editorial publishing. Inspired by architectural monographs, independent design journals, and thoughtful personal essays, this direction strips away flashy interface chrome so work samples, case studies, and writing carry the authority. Because it relies on proportion, serif-sans tension, and calm whitespace rather than industry tropes, it feels equally natural for a senior software engineer documenting technical architecture or a visual creative curating photography, branding, or writing.

### 2. Color Palette (Light & Dark)

| Role | Light Mode | Dark Mode | Contrast Notes |
| --- | --- | --- | --- |
| Primary Background (`--color-bg`) | `#FAF8F5` | `#141311` | Warm alabaster / espresso charcoal |
| Surface / Card (`--color-surface`) | `#F2EFE9` | `#1D1B18` | Subtle linen / dark walnut |
| Elevated Surface (`--color-elevated`) | `#FFFFFF` | `#262320` | Modals, sticky header, hover lift |
| Primary Text (`--color-text`) | `#1C1B19` | `#F3EFEA` | `16.2:1` on bg, `15.0:1` on surface |
| Secondary Text (`--color-text-secondary`) | `#57534E` | `#B5AEA4` | `6.65–7.2:1` (light) / `7.8–8.45:1` (dark) |
| Muted / Meta Text (`--color-text-muted`) | `#6B655E` | `#948D84` | `5.02–5.43:1` (light) / `5.24–5.66:1` (dark) |
| Accent (`--color-accent`) | `#9A3E12` | `#E89B54` | Burnt sienna / warm amber (`≥ 5.96:1` on surfaces) |
| Text on Accent (`--color-on-accent`) | `#FAF8F5` | `#141311` | `6.45:1` (light) / `8.18:1` (dark) |
| Hairline Border (`--color-border`) | `#E4DFD6` | `#2E2A26` | `1px` editorial rules |

### 3. Typography
- **Display / Headings**: `'Noto Serif KR'`, `'Gowun Batang'`, `Georgia`, `serif` (Google Fonts — free, refined Hangul serif with literary weight).
- **Body / UI**: `'Pretendard Variable'`, `'Pretendard'`, `'Noto Sans KR'`, `sans-serif` (or `'IBM Plex Sans KR'` as fallback).
- **Metadata / Code / Dates**: `'JetBrains Mono'`, `'D2Coding'`, `monospace`.
- **Korean Readability & Scale**:
  - Apply `word-break: keep-all;` and `overflow-wrap: break-word;` on headings and body copy to prevent awkward mid-syllable-cluster wraps.
  - **Hero H1**: `clamp(2.125rem, 4.5vw, 3.5rem)` · `line-height: 1.22` · `letter-spacing: -0.025em` · `font-weight: 600`
  - **Section H2**: `clamp(1.5rem, 2.5vw, 2rem)` · `line-height: 1.3` · `letter-spacing: -0.02em`
  - **Card H3**: `1.25rem` (`20px`) · `line-height: 1.4` · `letter-spacing: -0.015em`
  - **Body**: `1.0625rem` (`17px`) · `line-height: 1.75` · `letter-spacing: -0.01em` · `max-width: 58ch`
  - **Meta / Caption**: `0.875rem` (`14px`) · `line-height: 1.5` · `letter-spacing: 0`

### 4. Layout, Hero, Cards & Motion
- **Layout & Hero**: Asymmetric 12-column editorial container (`max-width: 1120px`, generous `96px–128px` section spacing) separated by `1px` horizontal rules. The hero places a monospace eyebrow (`[분야 · 기반 지역]`) above a large left-aligned serif headline, followed by a `56ch` two-sentence intro and a quiet underlined text CTA (`작업 살펴보기 →`). An optional `3:4` portrait or typographic monogram block balances the right 4 columns on desktop.
- **Project Card Style**: Clean rectangular cards (`16:10` visual frame + `0px–4px` subtle corners) with no heavy drop shadows. Works smoothly with screenshots, photography, or an automatic typographic category cover when no thumbnail exists. Title, one-line problem/outcome summary, and 2–3 muted text tags sit below a hairline rule.
- **Motion & Interaction**: Unhurried, tactile transitions (`280ms cubic-bezier(0.22, 1, 0.36, 1)`). Links reveal an underline left-to-right; thumbnails zoom subtly (`scale(1.02)`) inside `overflow: hidden`. Disable transforms/transitions under `@media (prefers-reduced-motion: reduce)`.

### 5. Ready-to-Paste CSS Variables (`:root`)

```css
:root {
  /* Fonts */
  --font-display: "Noto Serif KR", "Gowun Batang", Georgia, serif;
  --font-sans: "Pretendard Variable", "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", "D2Coding", ui-monospace, monospace;

  /* Type Scale */
  --text-hero: clamp(2.125rem, 4.5vw, 3.5rem);
  --text-h2: clamp(1.5rem, 2.5vw, 2rem);
  --text-h3: 1.25rem;
  --text-body: 1.0625rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;

  /* Colors — Light (Default) */
  --color-bg: #FAF8F5;
  --color-surface: #F2EFE9;
  --color-elevated: #FFFFFF;
  --color-text: #1C1B19;
  --color-text-secondary: #57534E;
  --color-text-muted: #6B655E;
  --color-accent: #9A3E12;
  --color-accent-soft: rgba(154, 62, 18, 0.08);
  --color-on-accent: #FAF8F5;
  --color-border: #E4DFD6;

  /* Spacing & Layout */
  --container-max: 1120px;
  --section-gap: clamp(4.5rem, 8vw, 8rem);
  --gutter: clamp(1.25rem, 3vw, 2rem);
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 6px;

  /* Elevation & Motion */
  --shadow-card: none;
  --shadow-elevated: 0 8px 24px rgba(28, 27, 25, 0.06);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 180ms;
  --duration-base: 280ms;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --color-bg: #141311;
    --color-surface: #1D1B18;
    --color-elevated: #262320;
    --color-text: #F3EFEA;
    --color-text-secondary: #B5AEA4;
    --color-text-muted: #948D84;
    --color-accent: #E89B54;
    --color-accent-soft: rgba(232, 155, 84, 0.12);
    --color-on-accent: #141311;
    --color-border: #2E2A26;
    --shadow-elevated: 0 10px 28px rgba(0, 0, 0, 0.35);
  }
}

:root[data-theme="dark"] {
  --color-bg: #141311;
  --color-surface: #1D1B18;
  --color-elevated: #262320;
  --color-text: #F3EFEA;
  --color-text-secondary: #B5AEA4;
  --color-text-muted: #948D84;
  --color-accent: #E89B54;
  --color-accent-soft: rgba(232, 155, 84, 0.12);
  --color-on-accent: #141311;
  --color-border: #2E2A26;
  --shadow-elevated: 0 10px 28px rgba(0, 0, 0, 0.35);
}
```

---

## Direction 2: Swiss Grid Precision (스위스 모듈러 그리드)

### 1. Concept & Mood
Rooted in Swiss International Typographic Style and modern systems thinking, this direction communicates rigor, clarity, and dependability at first glance. Exposed `1px` structural grid lines, indexed section markers (`01`, `02`, `03`), and crisp cobalt accents organize complex work into scannable, logical modules. While naturally suited to software engineers and product designers, its clean gallery-like framing also serves architects, industrial designers, or multidisciplinary creatives who value precision over ornament.

### 2. Color Palette (Light & Dark)

| Role | Light Mode | Dark Mode | Contrast Notes |
| --- | --- | --- | --- |
| Primary Background (`--color-bg`) | `#FFFFFF` | `#0B0F17` | Pure white / deep carbon navy |
| Surface / Card (`--color-surface`) | `#F4F6F8` | `#121824` | Cool slate tint / midnight slate |
| Elevated Surface (`--color-elevated`) | `#EDF1F5` | `#1A2233` | Active cells, tags, hover headers |
| Primary Text (`--color-text`) | `#0F172A` | `#F8FAFC` | `17.85:1` (light) / `18.33:1` (dark) |
| Secondary Text (`--color-text-secondary`) | `#475569` | `#CBD5E1` | `6.99–7.58:1` (light) / `11.97–12.92:1` (dark) |
| Muted / Meta Text (`--color-text-muted`) | `#5B6779` | `#94A3B8` | `5.29–5.74:1` (light) / `6.93–7.48:1` (dark) |
| Accent (`--color-accent`) | `#1D4ED8` | `#60A5FA` | Cobalt blue / sky blue (`≥ 6.19:1` on surfaces) |
| Text on Accent (`--color-on-accent`) | `#FFFFFF` | `#0B0F17` | `6.7:1` (light) / `7.54:1` (dark) |
| Structural Grid Border (`--color-border`) | `#CBD5E1` | `#243044` | Crisp `1px` cell borders |

### 3. Typography
- **Display / Headings & Body**: `'Pretendard Variable'`, `'Pretendard'`, `'IBM Plex Sans KR'`, `sans-serif` (geometric Hangul clarity, uniform stroke contrast).
- **Indexes / Metadata / Code**: `'IBM Plex Mono'`, `'JetBrains Mono'`, `'D2Coding'`, `monospace` with `font-variant-numeric: tabular-nums;`.
- **Korean Readability & Scale**:
  - **Hero H1**: `clamp(2.25rem, 5vw, 4rem)` · `line-height: 1.16` · `letter-spacing: -0.03em` · `font-weight: 700`
  - **Section H2**: `clamp(1.375rem, 2.2vw, 1.75rem)` · `line-height: 1.25` · `letter-spacing: -0.02em` · `font-weight: 700`
  - **Card H3**: `1.1875rem` (`19px`) · `line-height: 1.35` · `letter-spacing: -0.015em` · `font-weight: 600`
  - **Body**: `1rem` (`16px`) · `line-height: 1.65` · `letter-spacing: -0.01em`
  - **Index / Tag Meta**: `0.8125rem` (`13px`) · `line-height: 1.4` · `letter-spacing: 0.02em`

### 4. Layout, Hero, Cards & Motion
- **Layout & Hero**: Max-width `1200px` framed grid using collapsed `1px` borders (`background: var(--color-border); gap: 1px;` or cell borders). Top navigation stays pinned with crisp section links (`01 소개`, `02 프로젝트`, `03 연락처`). The hero divides into a bold full-width headline row above a 2-column sub-row: left side holds the 2-sentence intro and primary CTA button; right side holds a compact key-value spec table (`역할`, `관심 분야`, `기반`, `상태`) that works for any profession.
- **Project Card Style**: Structured modular card with a top monospace header (`NO. 01` · `2026` · `[카테고리]`), crisp `4px`-radius media preview (or clean schematic/abstract placeholder), concise 2-line impact description, and bottom tag strip. Hover shifts the card border to `--color-accent` and nudges the action arrow `4px` right.
- **Motion & Interaction**: Snappy, zero-fluff mechanical responsiveness (`160ms cubic-bezier(0.2, 0, 0, 1)`). Instant border highlight, crisp color swaps, and `translateX(4px)` arrow cues—preserving Astro's instant static-page feel.

### 5. Ready-to-Paste CSS Variables (`:root`)

```css
:root {
  /* Fonts */
  --font-display: "Pretendard Variable", "Pretendard", "IBM Plex Sans KR", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-sans: "Pretendard Variable", "Pretendard", "IBM Plex Sans KR", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "IBM Plex Mono", "JetBrains Mono", "D2Coding", ui-monospace, monospace;

  /* Type Scale */
  --text-hero: clamp(2.25rem, 5vw, 4rem);
  --text-h2: clamp(1.375rem, 2.2vw, 1.75rem);
  --text-h3: 1.1875rem;
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.8125rem;

  /* Colors — Light (Default) */
  --color-bg: #FFFFFF;
  --color-surface: #F4F6F8;
  --color-elevated: #EDF1F5;
  --color-text: #0F172A;
  --color-text-secondary: #475569;
  --color-text-muted: #5B6779;
  --color-accent: #1D4ED8;
  --color-accent-soft: rgba(29, 78, 216, 0.08);
  --color-on-accent: #FFFFFF;
  --color-border: #CBD5E1;

  /* Spacing & Layout */
  --container-max: 1200px;
  --section-gap: clamp(3.5rem, 6vw, 6rem);
  --gutter: clamp(1rem, 2.5vw, 1.75rem);
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 6px;

  /* Elevation & Motion */
  --shadow-card: none;
  --shadow-elevated: 0 2px 0 var(--color-border);
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
  --duration-fast: 120ms;
  --duration-base: 160ms;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --color-bg: #0B0F17;
    --color-surface: #121824;
    --color-elevated: #1A2233;
    --color-text: #F8FAFC;
    --color-text-secondary: #CBD5E1;
    --color-text-muted: #94A3B8;
    --color-accent: #60A5FA;
    --color-accent-soft: rgba(96, 165, 250, 0.14);
    --color-on-accent: #0B0F17;
    --color-border: #243044;
  }
}

:root[data-theme="dark"] {
  --color-bg: #0B0F17;
  --color-surface: #121824;
  --color-elevated: #1A2233;
  --color-text: #F8FAFC;
  --color-text-secondary: #CBD5E1;
  --color-text-muted: #94A3B8;
  --color-accent: #60A5FA;
  --color-accent-soft: rgba(96, 165, 250, 0.14);
  --color-on-accent: #0B0F17;
  --color-border: #243044;
}
```

---

## Direction 3: Atmospheric Studio (스튜디오 아우라)

### 1. Concept & Mood
A contemporary digital studio aesthetic blending soft tonal depth, rounded bento surfaces, and a single luminous indigo-violet accent. Instead of rigid grids or austere print layouts, it introduces subtle ambient light (achieved purely with CSS radial gradients) and elevated cards that feel tactile, current, and memorable. It projects creative ambition without compromising legibility—ideal for a creative technologist, product designer, front-end specialist, or any maker who wants a distinct personal signature.

### 2. Color Palette (Light & Dark)

| Role | Light Mode | Dark Mode | Contrast Notes |
| --- | --- | --- | --- |
| Primary Background (`--color-bg`) | `#F7F8FA` | `#0D0F14` | Cool mist / obsidian night |
| Surface / Card (`--color-surface`) | `#FFFFFF` | `#151821` | Crisp card face / deep slate |
| Elevated Surface (`--color-elevated`) | `#EEF1F6` | `#1D2230` | Pill badges, hover states |
| Primary Text (`--color-text`) | `#14161F` | `#F2F4FA` | `16.97–18.04:1` (light) / `16.12–17.43:1` (dark) |
| Secondary Text (`--color-text-secondary`) | `#4B5166` | `#B8C0D4` | `7.41–7.87:1` (light) / `9.73–10.52:1` (dark) |
| Muted / Meta Text (`--color-text-muted`) | `#626980` | `#8E97B0` | `5.13–5.45:1` (light) / `6.08–6.58:1` (dark) |
| Accent (`--color-accent`) | `#5B3DF5` | `#A78BFA` | Electric indigo / luminous violet (`≥ 5.76:1`) |
| Text on Accent (`--color-on-accent`) | `#FFFFFF` | `#0D0F14` | `6.12:1` (light) / `7.04:1` (dark) |
| Border (`--color-border`) | `#E2E6EF` | `#252B3B` | Soft 1px hairline + inner highlight |

### 3. Typography
- **Display / Headings**: `'Wanted Sans Variable'`, `'Wanted Sans'`, `'Pretendard Variable'`, `'Noto Sans KR'`, `sans-serif` (open counters and expressive modern Hangul rhythm).
- **Body / UI**: `'Pretendard Variable'`, `'Pretendard'`, `'Noto Sans KR'`, `sans-serif`.
- **Metadata / Badges**: `'JetBrains Mono'`, `'D2Coding'`, `monospace`.
- **Korean Readability & Scale**:
  - **Hero H1**: `clamp(2.35rem, 5.2vw, 4.25rem)` · `line-height: 1.18` · `letter-spacing: -0.025em` · `font-weight: 700`
  - **Section H2**: `clamp(1.625rem, 3vw, 2.25rem)` · `line-height: 1.28` · `letter-spacing: -0.02em`
  - **Card H3**: `1.25rem` (`20px`) · `line-height: 1.38` · `letter-spacing: -0.015em`
  - **Body**: `1.0625rem` (`17px`) · `line-height: 1.7` · `letter-spacing: -0.01em`
  - **Badge / Pill**: `0.875rem` (`14px`) · `line-height: 1.4` · `font-weight: 500`

### 4. Layout, Hero, Cards & Motion
- **Layout & Hero**: Centered narrative column (`max-width: 1080px`) flowing into an asymmetric featured-first bento grid (the lead project spans full width `1 / -1`, subsequent projects sit in a 2-column grid). A subtle pure-CSS radial aura sits behind the hero (`radial-gradient(ellipse at 50% 0%, var(--color-accent-soft), transparent 70%)`). The hero opens with a status pill (`[현재 협업/채용 가능]`), expressive headline with a colored keyword accent, 2-sentence intro, and dual CTAs (solid primary + subtle outlined secondary).
- **Project Card Style**: Elevated rounded cards (`border-radius: var(--radius-lg)`, `16px`) with soft layered shadows, inset rounded thumbnail container, category pill, concise summary, and hover border tint (`border-color: var(--color-accent)`).
- **Motion & Interaction**: Smooth spring-like easing (`320ms cubic-bezier(0.16, 1, 0.3, 1)`). Cards lift `-4px` on hover with a gentle accent glow; optional CSS-only stagger fade-in on initial viewport entry (automatically bypassed when `prefers-reduced-motion: reduce` is set).

### 5. Ready-to-Paste CSS Variables (`:root`)

```css
:root {
  /* Fonts */
  --font-display: "Wanted Sans Variable", "Wanted Sans", "Pretendard Variable", "Noto Sans KR", sans-serif;
  --font-sans: "Pretendard Variable", "Pretendard", "Noto Sans KR", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", "D2Coding", ui-monospace, monospace;

  /* Type Scale */
  --text-hero: clamp(2.35rem, 5.2vw, 4.25rem);
  --text-h2: clamp(1.625rem, 3vw, 2.25rem);
  --text-h3: 1.25rem;
  --text-body: 1.0625rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;

  /* Colors — Light (Default) */
  --color-bg: #F7F8FA;
  --color-surface: #FFFFFF;
  --color-elevated: #EEF1F6;
  --color-text: #14161F;
  --color-text-secondary: #4B5166;
  --color-text-muted: #626980;
  --color-accent: #5B3DF5;
  --color-accent-soft: rgba(91, 61, 245, 0.09);
  --color-on-accent: #FFFFFF;
  --color-border: #E2E6EF;

  /* Spacing & Layout */
  --container-max: 1080px;
  --section-gap: clamp(4.5rem, 8vw, 7.5rem);
  --gutter: clamp(1.25rem, 3vw, 2rem);
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;

  /* Elevation & Motion */
  --shadow-card: 0 2px 10px rgba(20, 22, 31, 0.04), 0 1px 2px rgba(20, 22, 31, 0.04);
  --shadow-elevated: 0 16px 36px rgba(91, 61, 245, 0.10), 0 4px 12px rgba(20, 22, 31, 0.05);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 180ms;
  --duration-base: 320ms;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --color-bg: #0D0F14;
    --color-surface: #151821;
    --color-elevated: #1D2230;
    --color-text: #F2F4FA;
    --color-text-secondary: #B8C0D4;
    --color-text-muted: #8E97B0;
    --color-accent: #A78BFA;
    --color-accent-soft: rgba(167, 139, 250, 0.14);
    --color-on-accent: #0D0F14;
    --color-border: #252B3B;
    --shadow-card: 0 2px 12px rgba(0, 0, 0, 0.35);
    --shadow-elevated: 0 18px 40px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(167, 139, 250, 0.25);
  }
}

:root[data-theme="dark"] {
  --color-bg: #0D0F14;
  --color-surface: #151821;
  --color-elevated: #1D2230;
  --color-text: #F2F4FA;
  --color-text-secondary: #B8C0D4;
  --color-text-muted: #8E97B0;
  --color-accent: #A78BFA;
  --color-accent-soft: rgba(167, 139, 250, 0.14);
  --color-on-accent: #0D0F14;
  --color-border: #252B3B;
  --shadow-card: 0 2px 12px rgba(0, 0, 0, 0.35);
  --shadow-elevated: 0 18px 40px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(167, 139, 250, 0.25);
}
```

---

## Recommendation

**Recommended Default: Direction 1 — Quiet Editorial (아키비스트 페이퍼)**

1. **Maximum field-agnostic longevity**: Until the owner's discipline and project mix are finalized, *Quiet Editorial* adapts gracefully to every content mix—whether the portfolio ends up heavy on code/architecture case studies, product design visuals, or long-form essays. It neither over-indexes on "tech-bro terminal" aesthetics nor feels overly decorative for technical recruiters.
2. **Resilient with sparse or uneven assets**: Personal portfolios often launch with 2–4 projects where some lack polished screenshots. Warm paper surfaces, serif typography, and hairline rules make text-only or schematic project cards look intentional rather than empty.
3. **Zero-maintenance Astro performance**: With no blur filters, complex shadows, or heavy decorative animations, a single CSS variable sheet produces a sub-second static site that feels timeless across years without redesign fatigue.

**When to choose the alternatives instead**:
- Pick **Direction 2 (Swiss Grid Precision)** if the owner wants to emphasize analytical rigor, systems thinking, metrics, or clean technical documentation from day one.
- Pick **Direction 3 (Atmospheric Studio)** if the portfolio's primary goal is making a bold visual first impression in a product/creative studio or front-end showcase context with strong visual thumbnails.

---

## Sample Korean Hero Copy Options (Field-Agnostic)

### Option 1: 담백·신뢰형 (Calm & Credible)
- **Headline**:  
  복잡한 문제를 단단한 결과물로 바꿉니다.
- **2-Sentence Intro**:  
  안녕하세요, `[직무/분야]`를 중심으로 일하는 `[이름]`입니다. 본질에 집중한 구조와 세심한 디테일로 오래 쓰이는 결과물을 만듭니다.

### Option 2: 서사·관점형 (Perspective & Craft)
- **Headline**:  
  맥락을 읽고, 쓰임이 분명한 형태를 설계합니다.
- **2-Sentence Intro**:  
  `[이름]`의 작업실이자 아카이브입니다. `[주요 관심사/분야]`의 경계에서 사용자의 경험을 매끄럽게 잇는 실험과 프로젝트를 기록합니다.

### Option 3: 미니멀·임팩트형 (Minimal & Direct)
- **Headline**:  
  생각을 작동하는 경험으로, `[이름]`.
- **2-Sentence Intro**:  
  `[활동 지역/기반]`에서 활동하는 `[직무/분야]` 크리에이터입니다. 아이디어를 명확한 논리와 감각적인 완성도로 구현하는 과정을 이곳에 담았습니다.
