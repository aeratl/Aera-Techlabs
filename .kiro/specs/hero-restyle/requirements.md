# Requirements Document

## Introduction

The hero section of the Aera TechLabs homepage currently uses HUD/terminal-style copy and UI chrome — status indicators, version tags, loading sequence text, and ALL CAPS typography — that contradict the brand tone guidelines in `brandtone.md`. This feature is a copy and typography restyle of the hero section only. No component structure, layout, routing, or interactive functionality changes are in scope. The goal is a warm, confident, plain-spoken presentation that matches the Anthropic/Replit-style reference direction defined in `brandtone.md`.

## Glossary

- **Hero**: The full-screen opening section of the homepage, implemented in `components/hero/Hero.tsx`.
- **Intro**: The animated loading overlay rendered before the hero, implemented in `components/ui/Intro.tsx`.
- **HUD chrome**: Visual elements that mimic hardware/terminal readouts — status indicators, version strings, percentage readouts, live-clock labels, and decorative ✦ bullets.
- **Banned content**: Specific phrases and patterns listed under "Banned phrases / patterns" in `brandtone.md`.
- **SectionLabel**: The `<SectionLabel>` UI component used in the hero to render a status badge.
- **Bottom metadata bar**: The footer strip inside the hero section that currently contains `AERA / TECHLABS / 2026`, `AUTONOMOUS & ROBOTIC SYSTEMS`, and the `VER: 4.8.0-RELEASE` tag.
- **Fraunces**: The primary heading typeface specified in `brandtone.md`.
- **Inter**: The primary body/subhead typeface specified in `brandtone.md`.

## Requirements

### Requirement 1: Replace headline copy

**User Story:** As a site visitor, I want the hero headline to read as a confident, plain-spoken statement, so that I immediately understand what Aera TechLabs does without encountering system-log language.

#### Acceptance Criteria

1. THE Hero SHALL render the headline text as exactly: "Engineering intelligence for the real world."
2. THE Hero SHALL display the headline in sentence case (not ALL CAPS or title case).
3. THE Hero SHALL render the word "intelligence" in the accent color `#d4a574` to maintain the brand highlight treatment.
4. WHEN the Hero section loads, THE Hero SHALL trigger an animated underline sweep on the word "intelligence" using the same CSS animation that was previously applied to the accented span.

---

### Requirement 2: Replace subhead copy

**User Story:** As a site visitor, I want the supporting text beneath the headline to be concise and human, so that I can quickly grasp the company's value proposition.

#### Acceptance Criteria

1. THE Hero SHALL render the subhead text as "We build the software, robots, and AI that make hard problems disappear."
2. THE Hero SHALL display the subhead in sentence case, with only the first word and proper nouns capitalised.
3. THE Hero SHALL display a visible left-border accent on the subhead paragraph element.

---

### Requirement 3: Remove "STUDIO ONLINE" status badge

**User Story:** As a site visitor, I want the hero to omit live-status indicators, so that the page feels like a product landing page rather than a system dashboard.

#### Acceptance Criteria

1. THE Hero SHALL NOT render the `<SectionLabel statusDot title="STUDIO ONLINE" />` component or any element that combines a visual dot indicator (colored or animated) with a status label string.
2. WHEN the hero renders in any state, THE Hero SHALL NOT display the text "STUDIO ONLINE" in any visible node, DOM `title` attribute, or `aria-label` attribute within the hero section.

---

### Requirement 4: Remove "VER:" version tag from bottom metadata bar

**User Story:** As a site visitor, I want the bottom strip of the hero to show brand identity rather than a software build tag, so that it reads as a professional credit line, not a debug readout.

#### Acceptance Criteria

1. THE Hero SHALL NOT render any string matching the pattern `VER:`, `v[digit]`, `BUILD`, or `RELEASE` (case-insensitive) in the bottom metadata bar.
2. THE Hero SHALL retain the `AERA / TECHLABS / 2026` brand credit text in the bottom metadata bar.
3. THE Hero SHALL retain the `AUTONOMOUS & ROBOTIC SYSTEMS` descriptor text in the bottom metadata bar.
4. THE Hero SHALL remove the `<Palette>` icon and the `<ArrowDown>` icon from the bottom metadata bar, as both exist solely as chrome flanking the version tag element.

---

### Requirement 5: Remove banned boot-sequence text from the Intro overlay

**User Story:** As a site visitor, I want the loading overlay to omit terminal-style boot messages, so that the first impression of the site is warm rather than robotic.

#### Acceptance Criteria

1. THE Intro SHALL NOT render the text "AWAKENING THE STUDIO" (with or without the ✦ prefix) at any stage of the animation sequence.
2. THE Intro SHALL NOT render the text "GATHERING INSPIRATION" (with or without the ✦ prefix) at any stage of the animation sequence.
3. THE Intro SHALL NOT render the text "MIXING THE PALETTE" (with or without the ✦ prefix) at any stage of the animation sequence.
4. THE Intro SHALL NOT render any element that uses the ✦ character, whether as a text prefix on boot lines or as a standalone decorative corner element.
5. WHERE the banned boot lines are removed, THE Intro SHALL display the following replacement lines using the identical stage-indexed animation pattern (each line becomes visible at the same stage index as the banned line it replaces):
   - Stage 0: "Building something real..."
   - Stage 1: "Connecting the systems..."
   - Stage 2: "Almost there..."
   - Stage 3: "Ready."
6. THE Intro SHALL keep the logo reveal animation, progress bar, expanding rings, and "Engineering Intelligence" tagline unchanged.

---

### Requirement 6: Apply Fraunces typeface to the hero headline

**User Story:** As a site visitor, I want the hero headline to use the Fraunces typeface, so that the typographic treatment matches the brand tone guidelines.

#### Acceptance Criteria

1. THE project SHALL load the Fraunces font (variable or static, any weight) from Google Fonts or an equivalent CDN before the Hero renders, so that the font is available for use.
2. THE Hero SHALL apply `font-family: 'Fraunces'` (or the Tailwind equivalent `font-fraunces` class if configured) to the `<h1>` headline element.
3. IF the Fraunces font fails to load, THE Hero SHALL fall back to Cabinet Grotesk; IF Cabinet Grotesk is also unavailable, THE Hero SHALL fall back to the CSS generic `serif` keyword.
4. THE Hero SHALL NOT apply a CSS `text-transform: uppercase` style or `uppercase` Tailwind class to the `<h1>` element or any of its child spans.

---

### Requirement 7: Apply Inter typeface to the hero subhead and body copy

**User Story:** As a site visitor, I want all non-headline text in the hero to use the Inter typeface, so that the typographic hierarchy is consistent with the brand guidelines.

#### Acceptance Criteria

1. THE Hero SHALL apply the `font-inter` Tailwind class (or `font-family: 'Inter'`) to the subhead `<p>` element.
2. IF the Inter font fails to load, THE Hero SHALL fall back to Public Sans; IF Public Sans is also unavailable, THE Hero SHALL fall back to the CSS generic `sans-serif` keyword.
3. THE Hero SHALL apply the Inter font family (or its defined fallback) to all visible text nodes in the hero's bottom metadata bar.
4. THE Hero SHALL apply the Inter font family (or its defined fallback) to all hero body copy paragraphs other than the `<h1>` headline.

---

### Requirement 8: Preserve all existing layout, interactivity, and CTA buttons

**User Story:** As a developer, I want the restyle to be purely a copy and typography change, so that no existing layout, scroll behavior, parallax, mouse tracking, or button functionality is broken.

#### Acceptance Criteria

1. THE Hero SHALL render both CTA buttons — "EXPLORE SYSTEMS" and "OUR TECHNOLOGY" — as visible, interactive elements that navigate to `/products` and `/technology` respectively when clicked.
2. THE Hero SHALL preserve the scroll-driven parallax behavior by keeping the scroll event listener attached and the `yText`, `opacity`, and `scaleText` transform values applied to the main content block on every scroll event.
3. THE Hero SHALL preserve mouse-tracking parallax by keeping the `mousemove` event listener attached and the computed positional transforms applied to the glow and floating orb elements on every pointer movement event.
4. THE Hero SHALL preserve all animated floating particles and orb elements such that no particle or orb element is removed, hidden, or has its animation paused or removed.
5. THE Hero SHALL preserve the canvas-texture background layer and the deep glow center element such that neither element is removed, hidden, or has its CSS/style properties altered beyond the changes permitted by the restyle scope.
6. THE Hero SHALL NOT introduce any change to the component's exported name, file location, or prop interface that would cause existing consumers to fail — meaning no prop may be renamed, removed, or have its accepted type narrowed.
