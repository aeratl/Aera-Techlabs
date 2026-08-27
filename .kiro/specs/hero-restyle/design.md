# Design Document — Hero Restyle

## Overview

This is a **copy and typography restyle** of the Aera TechLabs homepage hero section and loading overlay. No components are added, removed, or structurally changed. No routes, props, or exported interfaces are modified. The goal is to replace HUD/terminal-style language and ALL CAPS typography with warm, confident, plain-spoken copy that matches the brand tone defined in `brandtone.md`.

Three files change:

| File | What changes |
|---|---|
| `app/layout.tsx` | Add Fraunces font import; expose it as a CSS variable alongside the existing Inter variable |
| `components/hero/Hero.tsx` | Update headline copy and casing, update subhead copy, remove status badge, remove version tag and flanking icons, update font classes |
| `components/ui/Intro.tsx` | Replace boot-sequence lines with warm-tone equivalents, remove ✦ corner flourishes |

`components/ui/HudOverlay.tsx` and all other files are **explicitly out of scope** for this restyle phase.

---

## Architecture

The restyle touches only the presentation layer — static strings, CSS class names, and font variable wiring. There are no new data flows, API calls, state machines, or side effects introduced.

```mermaid
graph TD
    A[app/layout.tsx] -->|CSS variable --font-fraunces| B[html element]
    A -->|CSS variable --font-sans / Inter already set| B
    B --> C[globals.css @theme: font-fraunces, font-inter utilities]
    C --> D[Hero.tsx: font-fraunces on h1, font-inter on p / metadata]
    A --> E[Intro.tsx: uses font-serif / no font change needed]
```

### Font loading strategy

The project uses **Tailwind v4** (`@import "tailwindcss"` in `globals.css`, `@tailwindcss/postcss` plugin). Tailwind v4 registers custom utilities via `@theme` blocks in CSS rather than a `tailwind.config.js` file. The correct pattern is:

1. `next/font/google` loads the font at build time and exposes a CSS variable on the `<html>` element.
2. An `@theme` block in `globals.css` maps that CSS variable to a Tailwind font-family utility class.
3. Components use the utility class (`font-fraunces`, `font-inter`).

`layout.tsx` already loads Inter as `--font-sans`. That variable is reused for the `font-inter` utility — no second Inter import is needed. Fraunces is the only new font import required.

---

## Components and Interfaces

### `app/layout.tsx`

**Current state:** Imports `Playfair_Display` (→ `--font-serif`) and `Inter` (→ `--font-sans`) from `next/font/google`. Both variables are applied to `<html>` via template literals in the `className`.

**Change:** Add `Fraunces` import, expose it as `--font-fraunces`, and include the variable in the `<html>` className. No other layout changes.

```tsx
// New import (add alongside existing Playfair_Display and Inter)
import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  // weight not pinned — variable font; omit weight for full range
});

// html className addition
<html className={`${playfairDisplay.variable} ${inter.variable} ${fraunces.variable} dark scroll-smooth`}>
```

**`globals.css` addition (inside existing `@theme` or a new `@theme` block):**

```css
@theme {
  --font-fraunces: "Fraunces", "Cabinet Grotesk", serif;
  --font-inter: "Inter", "Public Sans", sans-serif;
}
```

This registers the `font-fraunces` and `font-inter` Tailwind utility classes. The `--font-sans` variable already points to Inter but does not expose a `font-inter` utility by name — the explicit mapping ensures both the utility name and fallback chain are correct.

> **Rationale:** `next/font/google` prevents FOUC by inlining font-face declarations at build time and serving fonts locally. Exposing the loaded font through a CSS variable (rather than hard-coding the family name) keeps the Tailwind class decoupled from the CDN URL, so the fallback chain is guaranteed to resolve even if the font file is not yet available on first paint.

---

### `components/hero/Hero.tsx`

No props, no state, no event handlers change. Changes are limited to JSX string content and `className` strings.

#### Status badge — remove

```tsx
// REMOVE entirely:
<motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 inline-block">
  <SectionLabel statusDot title="STUDIO ONLINE" />
</motion.div>
```

The `SectionLabel` import can be removed if it is not used elsewhere in this file.

#### Headline `<h1>` — copy, casing, and font class

| Attribute | Before | After |
|---|---|---|
| Text content | `ENGINEERING INTELLIGENCE FOR THE REAL WORLD` | `Engineering intelligence for the real world.` |
| `className` contains `uppercase` | Yes | Remove `uppercase` |
| `className` contains `font-serif` | Yes | Replace with `font-fraunces` |
| Accented span | `INTELLIGENCE` (all caps, text-[#d4a574]) | `intelligence` (same class, sentence case) |
| Animated underline sweep | Already present as `motion.span` child | Unchanged — keep as-is |

The `<h1>` structure with the two-line break and trailing period is preserved; only the text strings change.

#### Subhead `<p>` — copy and font class

| Attribute | Before | After |
|---|---|---|
| Text | `Aera TechLabs develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.` | `We build the software, robots, and AI that make hard problems disappear.` |
| `className` contains `font-sans` | Yes | Replace with `font-inter` |
| Left border | Already present (`border-l-2 border-[#d4a574]/40 pl-4`) | Unchanged |

#### Bottom metadata bar — remove version tag block

The bottom metadata bar has two children:

1. Brand credit div: `AERA / TECHLABS / 2026` and `AUTONOMOUS & ROBOTIC SYSTEMS` — **keep unchanged**.
2. Animated `<motion.div>` containing `<Palette />`, `VER: 4.8.0-RELEASE`, and `<ArrowDown />` — **remove entirely**.

After removal, apply `font-inter` to the outer metadata bar container element (replace `font-serif`).

Remove unused imports: `Palette` and `ArrowDown` from `lucide-react`. If `SectionLabel` is also only used in this file, remove that import too.

#### Summary diff (structural)

```mermaid
graph LR
    subgraph Hero.tsx after restyle
        A[canvas-texture layer] --> Z
        B[deep glow center] --> Z
        C[floating orbs x2] --> Z
        D[floating particles] --> Z
        E[motion.div: yText/opacity/scaleText] --> Z
        E --> F[h1: font-fraunces, sentence case, no uppercase]
        E --> G[p subhead: font-inter, new copy, border-l kept]
        E --> H[CTA buttons: unchanged]
        I[bottom metadata bar: font-inter, brand credit only] --> Z
        Z[section root]
    end
```

---

### `components/ui/Intro.tsx`

No timing, animation, or structure changes. Only the boot-line string array and the corner flourish block are modified.

#### Boot line array replacement

```tsx
// BEFORE:
[
  { t: "✦ AWAKENING THE STUDIO...", s: 0 },
  { t: "✦ GATHERING INSPIRATION...", s: 1 },
  { t: "✦ MIXING THE PALETTE...", s: 2 },
  { t: "✦ READY.", s: 3 },
]

// AFTER:
[
  { t: "Building something real...", s: 0 },
  { t: "Connecting the systems...", s: 1 },
  { t: "Almost there...", s: 2 },
  { t: "Ready.", s: 3 },
]
```

Stage indexes are preserved exactly so all `stage > line.s` animation guards continue to fire at the original timing.

#### Corner flourish block — remove

```tsx
// REMOVE entirely:
{["✦", "✦", "✦", "✦"].map((c, i) => (
  <span key={i} className="absolute text-[#d4a574]/40 font-serif text-lg" style={{...}}>
    {c}
  </span>
))}
```

Everything else in `Intro.tsx` — expanding rings, center logo reveal, `motion.span` pulsing dot on the period, underline sweep, progress bar, "Engineering Intelligence" tagline, `AnimatePresence` exit fade — is untouched.

---

## Data Models

This restyle has no data models. There are no new types, interfaces, API payloads, or database schemas. The only "data" in scope is static string literals and CSS class names, both of which are compile-time constants.

---

## Error Handling

Because the changes are limited to static strings and font loading, the only failure mode worth designing for is font unavailability.

### Font load failure

`next/font/google` fetches fonts at build time and bundles them locally (no client-side CDN request at runtime). In development with no internet access, the build may fall back to a system font. The fallback chains in `globals.css` handle this gracefully:

```
--font-fraunces: "Fraunces", "Cabinet Grotesk", serif
--font-inter:    "Inter", "Public Sans", sans-serif
```

- If Fraunces is unavailable, Cabinet Grotesk (if installed) or the browser's default serif renders.
- If Inter is unavailable, Public Sans (if installed) or the browser's default sans-serif renders.
- In both cases, text remains legible; only the brand-specific optical style is lost.

No runtime error handling code is needed. This is resolved entirely at the CSS level.

### Regression guard

The primary risk is accidental deletion of preserved elements (particles, orbs, CTA buttons, parallax listeners). This is guarded by the testing strategy below, not by runtime error handling.

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

> **Note on property-based testing:** This feature is a static rendering restyle — all rendered output is a deterministic constant derived from zero runtime inputs. There is no input space to explore, so properties are verified by example-based DOM assertions rather than random generators. Each property below is an invariant that must hold on every render.

### Property 1: Headline text is exactly fixed

The hero `<h1>` text content is always exactly `"Engineering intelligence for the real world."` — it does not vary based on props, state, time, or any other runtime input.

**Validates: Requirements 1.1, 1.2**

### Property 2: No banned phrases appear in rendered output

No text node anywhere in the Hero or Intro rendered output matches the pattern `/(STUDIO ONLINE|AWAKENING THE STUDIO|GATHERING INSPIRATION|MIXING THE PALETTE|VER:|ACTIVE \d+%|INSPIRATION: \d+%)/i`. This holds at every animation stage (0–4) for Intro and for the fully-rendered Hero.

**Validates: Requirements 3.1, 4.1, 5.1**

### Property 3: Headline always uses correct font class and never uses banned classes

The `<h1>` element always has `font-fraunces` in its class list, and never has `uppercase` or `font-serif` in its class list.

**Validates: Requirements 1.2, 6.1**

### Property 4: Subhead always uses correct font class

The subhead `<p>` element always has `font-inter` in its class list.

**Validates: Requirements 2.1, 7.1**

### Property 5: Bottom metadata bar never contains version strings

The bottom metadata bar never contains a string matching `/(VER:|v\d|BUILD|RELEASE)/i`. The only text present is the preserved brand credit (`AERA / TECHLABS / 2026` and `AUTONOMOUS & ROBOTIC SYSTEMS`).

**Validates: Requirements 4.1, 4.2**

---

## Testing Strategy

> **Note on property-based testing:** After running prework analysis across all 35 acceptance criteria in Requirements 1–8, every criterion classified as **EXAMPLE** or **SMOKE**. The feature is a static rendering restyle — all rendered output is a deterministic constant derived from zero runtime inputs. There is no input space to explore, no transformation logic to stress, and no universal invariant that 100 iterations would reveal over 1 iteration. Property-based testing is not appropriate for this feature. All tests are example-based unit/snapshot tests.

### Test approach

**Tooling:** Vitest + React Testing Library (already standard for Next.js + Tailwind projects at this stack level).

**Test organization:** Two test files mirror the two main changed components.

```
__tests__/
  hero-restyle/
    Hero.restyle.test.tsx
    Intro.restyle.test.tsx
```

---

### `Hero.restyle.test.tsx`

Each test group maps to a requirement.

**Requirement 1 — Headline copy**

- Assert `h1` text content is `"Engineering intelligence for the real world."` (exact match, sentence case)
- Assert `h1` does not contain the `uppercase` class
- Assert the span wrapping `intelligence` has class `text-[#d4a574]`
- Assert the `motion.span` underline child of that span is present

**Requirement 2 — Subhead copy**

- Assert the subhead `p` text is `"We build the software, robots, and AI that make hard problems disappear."`
- Assert the subhead `p` has `border-l` in its className

**Requirement 3 — Status badge removed**

- Assert no element with text `"STUDIO ONLINE"` exists in the rendered hero
- Assert no element has a `title` or `aria-label` attribute of `"STUDIO ONLINE"`

**Requirement 4 — Bottom metadata bar**

- Assert no text matching `/(VER:|v\d|BUILD|RELEASE)/i` appears in the bottom bar
- Assert `"AERA / TECHLABS / 2026"` is present
- Assert `"AUTONOMOUS & ROBOTIC SYSTEMS"` is present
- Assert no `<Palette>` or `<ArrowDown>` icon element renders in the bottom bar

**Requirements 6 & 7 — Font classes**

- Assert `h1` has `font-fraunces` class (not `font-serif`, not `uppercase`)
- Assert the subhead `p` has `font-inter` class
- Assert the bottom metadata bar container has `font-inter` class

**Requirement 8 — Layout and interactivity preserved**

- Assert `NeonButton` with `href="/products"` exists
- Assert `NeonButton` with `href="/technology"` exists
- Assert the parallax `motion.div` with `style` bindings for `y`, `opacity`, and `scale` is present
- Assert orb elements (`.animate-float`) are present (count ≥ 2)
- Assert particle elements are present
- Assert `.canvas-texture` background layer is present

---

### `Intro.restyle.test.tsx`

**Requirement 5 — Boot lines replaced, flourishes removed**

- Assert `"AWAKENING THE STUDIO"` does not appear in rendered output at any stage (render at stage 0–4, check each)
- Assert `"GATHERING INSPIRATION"` does not appear
- Assert `"MIXING THE PALETTE"` does not appear
- Assert no text node contains the `✦` character
- Assert `"Building something real..."` appears at stage 0
- Assert `"Connecting the systems..."` appears at stage 1
- Assert `"Almost there..."` appears at stage 2
- Assert `"Ready."` appears at stage 3

**Requirement 5.6 — Preserved elements**

- Assert `"AERA"` logo span is present
- Assert progress bar div is present
- Assert `"Engineering Intelligence"` tagline span is present
- Assert ring elements (expanding circles) are present (count ≥ 3)

---

### Running tests

```bash
# Single run (no watch mode)
npx vitest --run hero-restyle
```

No property test configuration needed — all tests are example-based and run once.
