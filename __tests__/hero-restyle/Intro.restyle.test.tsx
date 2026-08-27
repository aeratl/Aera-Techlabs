/**
 * Intro Restyle — Example-based DOM assertions
 * Validates: Requirements 5.1–5.6
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Intro } from "@/components/ui/Intro";

// ---------------------------------------------------------------------------
// Mock framer-motion — render motion.X as plain HTML elements
// ---------------------------------------------------------------------------
vi.mock("framer-motion", () => {
  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) => {
        const tag =
          prop === "div" ? "div"
          : prop === "p" ? "p"
          : prop === "span" ? "span"
          : "div";
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return ({ children, style, className, ...rest }: any) =>
          React.createElement(tag, { style, className, ...rest }, children);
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
// Mock next/font/google (not used directly in Intro but avoids import errors)
// ---------------------------------------------------------------------------
vi.mock("next/font/google", () => ({
  Fraunces: () => ({ variable: "--font-fraunces", className: "fraunces" }),
  Inter: () => ({ variable: "--font-sans", className: "inter" }),
  Playfair_Display: () => ({ variable: "--font-serif", className: "playfair" }),
}));

// ---------------------------------------------------------------------------
// Helper — render Intro in its initial state (stage=0, not hidden)
// ---------------------------------------------------------------------------
function renderIntro() {
  return render(<Intro onDone={() => {}} />);
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Intro restyle — Requirement 5.1–5.4: Banned content absent", () => {
  it("5.1 'AWAKENING THE STUDIO' does not appear anywhere in the rendered output", () => {
    renderIntro();
    expect(screen.queryByText(/AWAKENING THE STUDIO/i)).toBeNull();
    const body = document.body.textContent ?? "";
    expect(body).not.toMatch(/AWAKENING THE STUDIO/i);
  });

  it("5.2 'GATHERING INSPIRATION' does not appear anywhere in the rendered output", () => {
    renderIntro();
    const body = document.body.textContent ?? "";
    expect(body).not.toMatch(/GATHERING INSPIRATION/i);
  });

  it("5.3 'MIXING THE PALETTE' does not appear anywhere in the rendered output", () => {
    renderIntro();
    const body = document.body.textContent ?? "";
    expect(body).not.toMatch(/MIXING THE PALETTE/i);
  });

  it("5.4 no text node contains the ✦ character", () => {
    renderIntro();
    const body = document.body.textContent ?? "";
    expect(body).not.toContain("✦");
  });
});

describe("Intro restyle — Requirement 5.5: Replacement boot lines present in DOM", () => {
  it("stage 0 line 'Building something real...' is in the document", () => {
    renderIntro();
    // Lines are rendered with initial opacity:0 but are still present in the DOM
    expect(screen.getByText("Building something real...")).toBeInTheDocument();
  });

  it("stage 1 line 'Connecting the systems...' is in the document", () => {
    renderIntro();
    expect(screen.getByText("Connecting the systems...")).toBeInTheDocument();
  });

  it("stage 2 line 'Almost there...' is in the document", () => {
    renderIntro();
    expect(screen.getByText("Almost there...")).toBeInTheDocument();
  });

  it("stage 3 line 'Ready.' is in the document", () => {
    renderIntro();
    expect(screen.getByText("Ready.")).toBeInTheDocument();
  });
});

describe("Intro restyle — Requirement 5.6: Preserved elements intact", () => {
  it("5.6 'AERA' logo span is present", () => {
    renderIntro();
    // The logo text is split: "AERA" + "." — find the span containing AERA
    const body = document.body.textContent ?? "";
    expect(body).toMatch(/AERA/);
  });

  it("5.6 progress bar div is present", () => {
    renderIntro();
    // The progress bar is the motion.div inside the w-56 container
    // It has class h-full bg-[#d4a574]
    const progressBar = document.querySelector(".bg-\\[\\#d4a574\\]");
    expect(progressBar).not.toBeNull();
  });

  it("5.6 'Engineering Intelligence' tagline is present in the document", () => {
    renderIntro();
    expect(screen.getByText(/Engineering Intelligence/i)).toBeInTheDocument();
  });

  it("5.6 at least 3 expanding ring elements are present", () => {
    renderIntro();
    // Rings are motion.div elements with class rounded-full border border-[#d4a574]/30
    const rings = document.querySelectorAll(".rounded-full.border");
    expect(rings.length).toBeGreaterThanOrEqual(3);
  });
});
