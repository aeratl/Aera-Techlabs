"use client";

import React, { useEffect, useState } from "react";

export const Glow: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    let raf: number;
    const animate = () => {
      setRingPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.12,
        y: prev.y + (mousePosition.y - prev.y) * 0.12,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [mousePosition]);

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Dynamic Cursor Spotlight */}
      <div
        className="absolute rounded-full opacity-15 blur-3xl transition-transform duration-100 ease-out"
        style={{
          width: "500px",
          height: "500px",
          background: "radial-gradient(circle, rgba(212,165,116,0.25) 0%, rgba(0,0,0,0) 70%)",
          left: `${mousePosition.x - 250}px`,
          top: `${mousePosition.y - 250}px`,
        }}
      />

      {/* Custom cursor ring with trailing effect */}
      <div
        className="absolute rounded-full border border-[#d4a574]/40"
        style={{
          width: "36px",
          height: "36px",
          left: `${ringPosition.x - 18}px`,
          top: `${ringPosition.y - 18}px`,
          transition: "width 0.2s, height 0.2s",
        }}
      />
      {/* Inner dot */}
      <div
        className="absolute w-2 h-2 rounded-full bg-[#d4a574] shadow-[0_0_8px_#d4a574]"
        style={{
          left: `${mousePosition.x - 4}px`,
          top: `${mousePosition.y - 4}px`,
        }}
      />
    </div>
  );
};
