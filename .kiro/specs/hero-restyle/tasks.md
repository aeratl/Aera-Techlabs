# Implementation Plan: Hero Restyle

## Overview

Restyle the hero section and loading overlay by swapping copy, applying brand typefaces (Fraunces + Inter), and stripping HUD chrome. All changes are limited to static strings, CSS class names, and font wiring — no structure, routing, or interactivity is modified.

## Tasks

- [x] 1. Wire Fraunces font in `app/layout.tsx`
  - [x] 1.1 Add `Fraunces` import from `next/font/google` alongside the existing `Playfair_Display` and `Inter` imports
    - Call `Fraunces({ variable: "--font-fraunces", subsets: ["latin"] })` and assign to `fraunces`
    - Append `${fraunces.variable}` to the `<html>` element's `className` template literal
    - _Requirements: 6.1_

- [x] 2. Expose `font-fraunces` and `font-inter` Tailwind utilities in `app/globals.css`
  - [x] 2.1 Add an `@theme` block that maps `--font-fraunces` and `--font-inter` to their fallback chains
    - `--font-fraunces: "Fraunces", "Cabinet Grotesk", serif`
    - `--font-inter: "Inter", "Public Sans", sans-serif`
    - _Requirements: 6.1, 6.3, 7.1, 7.2_

- [x] 3. Update `components/ui/Intro.tsx` — boot lines and flourishes
  - [x] 3.1 Replace the boot-line array with warm-tone equivalents, preserving stage indexes
    - Stage 0 → `"Building something real..."`
    - Stage 1 → `"Connecting the systems..."`
    - Stage 2 → `"Almost there..."`
    - Stage 3 → `"Ready."`
    - _Requirements: 5.5_
  - [x] 3.2 Remove the corner flourish block (the `["✦","✦","✦","✦"].map(...)` render at the bottom of the component)
    - _Requirements: 5.4_

- [x] 4. Update `components/hero/Hero.tsx` — status badge
  - [x] 4.1 Delete the `<motion.div>` wrapper containing `<SectionLabel statusDot title="STUDIO ONLINE" />` in its entirety
    - Remove the `SectionLabel` import if it is no longer used in this file
    - _Requirements: 3.1, 3.2_

- [x] 5. Update `components/hero/Hero.tsx` — headline copy, casing, and font
  - [x] 5.1 Rewrite the `<h1>` text content to sentence-case copy and apply `font-fraunces`
    - New text: `"Engineering "` + accented span `"intelligence"` + `" for the real world."`
    - Replace `uppercase` with nothing; replace `font-serif` with `font-fraunces` in the `className`
    - Keep the `text-[#d4a574] glow-gold` classes on the accented span; keep the `motion.span` underline sweep child unchanged
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 6.2, 6.4_

- [x] 6. Update `components/hero/Hero.tsx` — subhead copy and font
  - [x] 6.1 Replace the subhead `<p>` text and swap `font-sans` for `font-inter`
    - New text: `"We build the software, robots, and AI that make hard problems disappear."`
    - Replace `font-sans` with `font-inter` in the `className`; leave `border-l-2 border-[#d4a574]/40 pl-4` untouched
    - _Requirements: 2.1, 2.2, 2.3, 7.1_

- [x] 7. Update `components/hero/Hero.tsx` — bottom metadata bar
  - [x] 7.1 Remove the animated `<motion.div>` containing `<Palette />`, `VER: 4.8.0-RELEASE`, and `<ArrowDown />` from the bottom metadata bar
    - Remove the `Palette` and `ArrowDown` imports from `lucide-react`
    - _Requirements: 4.1, 4.4_
  - [x] 7.2 Apply `font-inter` to the outer metadata bar container element by replacing `font-serif` with `font-inter`
    - Verify `"AERA / TECHLABS / 2026"` and `"AUTONOMOUS & ROBOTIC SYSTEMS"` spans are still present and unmodified
    - _Requirements: 4.2, 4.3, 7.3_

- [x] 8. Checkpoint — verify the build compiles clean
  - Run `next build` (or `next dev` in a terminal) and confirm no TypeScript or import errors
  - Ensure all tests pass, ask the user if questions arise.

- [x] 9. Write tests for Hero restyle
  - [x] 9.1 Create `__tests__/hero-restyle/Hero.restyle.test.tsx` using Vitest + React Testing Library
    - Req 1: assert `h1` text is `"Engineering intelligence for the real world."`, no `uppercase` class, accented span has `text-[#d4a574]`, underline `motion.span` is present
    - Req 2: assert subhead `p` text matches, `border-l` class is present
    - Req 3: assert no element renders text `"STUDIO ONLINE"`, no `title` or `aria-label` of `"STUDIO ONLINE"`
    - Req 4: assert no text matches `/(VER:|v\d|BUILD|RELEASE)/i` in the bottom bar; assert `"AERA / TECHLABS / 2026"` and `"AUTONOMOUS & ROBOTIC SYSTEMS"` are present; assert no `<Palette>` or `<ArrowDown>` renders
    - Req 6 & 7: assert `h1` has `font-fraunces`, not `font-serif`, not `uppercase`; subhead `p` has `font-inter`; metadata container has `font-inter`
    - Req 8: assert both `NeonButton` hrefs exist; assert parallax `motion.div` with `y`/`opacity`/`scale` style bindings; assert `.animate-float` orbs ≥ 2; assert particles present; assert `.canvas-texture` present
    - _Requirements: 1.1–1.4, 2.1–2.3, 3.1–3.2, 4.1–4.4, 6.2, 6.4, 7.1, 7.3, 8.1–8.5_
  - [x]* 9.2 Create `__tests__/hero-restyle/Intro.restyle.test.tsx` using Vitest + React Testing Library
    - Render `<Intro />` and advance stage state for each of stages 0–4
    - Assert `"AWAKENING THE STUDIO"`, `"GATHERING INSPIRATION"`, `"MIXING THE PALETTE"` never appear
    - Assert no text node contains `✦`
    - Assert `"Building something real..."` visible at stage 0, `"Connecting the systems..."` at stage 1, `"Almost there..."` at stage 2, `"Ready."` at stage 3
    - Assert `"AERA"` logo span, progress bar div, `"Engineering Intelligence"` tagline, and ≥ 3 ring elements are present
    - _Requirements: 5.1–5.6_

- [x] 10. Final checkpoint — Ensure all tests pass
  - Run `npx vitest --run hero-restyle` and confirm all assertions green
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Tasks 1 and 2 (`layout.tsx` + `globals.css`) must both be complete before task 5, 6, and 7 can be verified visually — the `font-fraunces` and `font-inter` classes have no effect until the CSS variable and `@theme` mapping are in place
- Task 8 (build checkpoint) should be run after all Hero.tsx edits (tasks 4–7) are complete to catch any lingering unused-import TypeScript errors
- The design has a Correctness Properties section with 5 properties; all are verified by example-based DOM assertions rather than random generators (see design.md Testing Strategy)

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "2.1", "3.1", "3.2"] },
    { "id": 1, "tasks": ["4.1", "5.1", "6.1", "7.1"] },
    { "id": 2, "tasks": ["7.2"] },
    { "id": 3, "tasks": ["9.1", "9.2"] }
  ]
}
```
