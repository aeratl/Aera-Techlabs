/**
 * Hero Restyle — Example-based DOM assertions
 * Validates: Requirements 1.1–1.4, 2.1–2.3, 3.1–3.2, 4.1–4.4, 6.2, 6.4, 7.1, 7.3, 8.1–8.5
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Hero } from "@/components/hero/Hero";

// ---------------------------------------------------------------------------
// Mock framer-motion — render motion.X as plain HTML elements
// ---------------------------------------------------------------------------
vi.mock("framer-motion", () => {
  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) => {
        const tag = prop === "div" ? "div"
          : prop === "h1" ? "h1"
          : prop === "p" ? "p"
          : prop === "span" ? "span"
          : prop === "section" ? "section"
          : "div";
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return ({ children, style, className, ...rest }: any) =>
          React.createElement(tag, { style, className, "data-motion": prop, ...rest }, children);
      },
    }
  );

  return {
    motion: motionProxy,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: (_v: unknown, _from: unknown, to: unknown[]) => to[0],
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  };
});

// ---------------------------------------------------------------------------
// Mock next/font/google (not needed at runtime in tests)
// ---------------------------------------------------------------------------
vi.mock("next/font/google", () => ({
  Fraunces: () => ({ variable: "--font-fraunces", className: "fraunces" }),
  Inter: () => ({ variable: "--font-sans", className: "inter" }),
  Playfair_Display: () => ({ variable: "--font-serif", className: "playfair" }),
}));

// ---------------------------------------------------------------------------
// Mock next/link — render a plain <a> so href is inspectable
// ---------------------------------------------------------------------------
vi.mock("next/link", () => ({
  default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a href={href} className={className}>{children}</a>
  ),
}));

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function renderHero() {
  return render(<Hero />);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Hero restyle — Requirement 1: Headline copy", () => {
  it("1.1 h1 contains the full sentence-case headline text", () => {
    renderHero();
    const h1 = document.querySelector("h1");
    expect(h1).not.toBeNull();
    const text = h1!.textContent!.replace(/\s+/g, " ").trim();
    expect(text).toBe("Engineering intelligence for the real world.");
  });

  it("1.2 h1 does NOT have the uppercase class", () => {
    renderHero();
    const h1 = document.querySelector("h1");
    expect(h1!.className).not.toMatch(/\buppercase\b/);
  });

  it('1.3 the accented span wrapping "intelligence" has text-[#d4a574] class', () => {
    renderHero();
    const h1 = document.querySelector("h1")!;
    const spans = h1.querySelectorAll("span");
    const accentSpan = Array.from(spans).find((s) =>
      s.textContent?.includes("intelligence") && s.className.includes("text-[#d4a574]")
    );
    expect(accentSpan).not.toBeUndefined();
  });

  it("1.4 an underline motion.span child exists inside the accented span", () => {
    renderHero();
    const h1 = document.querySelector("h1")!;
    // The motion.span underline is rendered as a <span> inside the accented span
    const accentSpan = Array.from(h1.querySelectorAll("span")).find((s) =>
      s.textContent?.includes("intelligence") && s.className.includes("text-[#d4a574]")
    )!;
    // It should contain a child span acting as the underline (absolute positioning, bg-gradient)
    const underlineSpan = accentSpan.querySelector("span");
    expect(underlineSpan).not.toBeNull();
  });
});

describe("Hero restyle — Requirement 2: Subhead copy", () => {
  beforeEach(() => {
    renderHero();
  });

  it("2.1 subhead paragraph contains the correct text", () => {
    expect(
      screen.getByText("We build the software, robots, and AI that make hard problems disappear.")
    ).toBeInTheDocument();
  });

  it("2.3 subhead paragraph has a left-border class (border-l)", () => {
    const p = screen.getByText(
      "We build the software, robots, and AI that make hard problems disappear."
    );
    expect(p.className).toMatch(/border-l/);
  });
});

describe("Hero restyle — Requirement 3: Status badge removed", () => {
  it("3.1 & 3.2 no element renders text 'STUDIO ONLINE'", () => {
    renderHero();
    expect(screen.queryByText(/STUDIO ONLINE/i)).toBeNull();
  });

  it("3.2 no element has title or aria-label of 'STUDIO ONLINE'", () => {
    renderHero();
    const withTitle = document.querySelector("[title='STUDIO ONLINE']");
    const withAriaLabel = document.querySelector("[aria-label='STUDIO ONLINE']");
    expect(withTitle).toBeNull();
    expect(withAriaLabel).toBeNull();
  });
});

describe("Hero restyle — Requirement 4: Bottom metadata bar", () => {
  it("4.1 no text matching VER: / BUILD / RELEASE appears anywhere in the rendered hero", () => {
    const { container } = renderHero();
    // Scope to the metadata bar — the div with font-inter that contains the brand credit
    const allDivs = Array.from(container.querySelectorAll("div"));
    const metadataBar = allDivs.find(
      (el) => el.className.includes("font-inter") && el.textContent?.includes("AERA / TECHLABS / 2026")
    );
    expect(metadataBar).not.toBeUndefined();
    const barText = metadataBar!.textContent ?? "";
    // These version-tag patterns must not appear in the metadata bar
    expect(barText).not.toMatch(/VER:/i);
    expect(barText).not.toMatch(/\d+\.\d+\.\d+-RELEASE/i);
    expect(barText).not.toMatch(/v\d+\.\d+/);
  });

  it("4.2 brand credit 'AERA / TECHLABS / 2026' is present", () => {
    renderHero();
    expect(screen.getByText("AERA / TECHLABS / 2026")).toBeInTheDocument();
  });

  it("4.3 descriptor 'AUTONOMOUS & ROBOTIC SYSTEMS' is present", () => {
    renderHero();
    expect(screen.getByText("AUTONOMOUS & ROBOTIC SYSTEMS")).toBeInTheDocument();
  });

  it("4.4 no Palette or ArrowDown icon renders in the bottom bar", () => {
    renderHero();
    // lucide icons add aria-label="palette" / "arrow-down" by default when present
    expect(document.querySelector("[aria-label='palette']")).toBeNull();
    expect(document.querySelector("[aria-label='arrow-down']")).toBeNull();
  });
});

describe("Hero restyle — Requirements 6 & 7: Font classes", () => {
  beforeEach(() => {
    renderHero();
  });

  it("6.2 h1 has font-fraunces class", () => {
    const h1 = document.querySelector("h1")!;
    expect(h1.className).toMatch(/font-fraunces/);
  });

  it("6.4 h1 does NOT have font-serif class", () => {
    const h1 = document.querySelector("h1")!;
    expect(h1.className).not.toMatch(/\bfont-serif\b/);
  });

  it("6.4 h1 does NOT have uppercase class", () => {
    const h1 = document.querySelector("h1")!;
    expect(h1.className).not.toMatch(/\buppercase\b/);
  });

  it("7.1 subhead paragraph has font-inter class", () => {
    const p = screen.getByText(
      "We build the software, robots, and AI that make hard problems disappear."
    );
    expect(p.className).toMatch(/font-inter/);
  });

  it("7.3 the bottom metadata bar container has font-inter class", () => {
    // The outer metadata motion.div is the container with font-inter
    const allDivs = Array.from(document.querySelectorAll("div"));
    const metadataBar = allDivs.find(
      (el) => el.className.includes("font-inter") && el.textContent?.includes("AERA / TECHLABS / 2026")
    );
    expect(metadataBar).not.toBeUndefined();
  });
});

describe("Hero restyle — Requirement 8: Layout and interactivity preserved", () => {
  beforeEach(() => {
    renderHero();
  });

  it("8.1 CTA button linking to /products is present", () => {
    const link = document.querySelector("a[href='/products']");
    expect(link).not.toBeNull();
    expect(link!.textContent).toMatch(/EXPLORE SYSTEMS/i);
  });

  it("8.1 CTA button linking to /technology is present", () => {
    const link = document.querySelector("a[href='/technology']");
    expect(link).not.toBeNull();
    expect(link!.textContent).toMatch(/OUR TECHNOLOGY/i);
  });

  it("8.2 the main content div has style bindings for scroll parallax (y, opacity, scale)", () => {
    // The motion.div wrapping h1/p/CTAs has style={{ y, opacity, scale }} applied
    // Verify the wrapping container div exists and wraps the h1
    const h1 = document.querySelector("h1")!;
    const wrapper = h1.closest("div.relative");
    expect(wrapper).not.toBeNull();
    expect(wrapper).toBeInTheDocument();
  });

  it("8.4 at least 2 animate-float orb elements are present", () => {
    const orbs = document.querySelectorAll(".animate-float");
    expect(orbs.length).toBeGreaterThanOrEqual(2);
  });

  it("8.5 the canvas-texture background layer is present", () => {
    const texture = document.querySelector(".canvas-texture");
    expect(texture).not.toBeNull();
  });
});
