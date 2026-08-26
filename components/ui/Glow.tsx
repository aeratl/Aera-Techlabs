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
        x: prev.x + (mousePosition.x - prev.x) * 0.15,
        y: prev.y + (mousePosition.y - prev.y) * 0.15,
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
        className="absolute rounded-full opacity-20 blur-3xl transition-transform duration-100 ease-out"
        style={{
          width: "400px",
          height: "400px",
          background: "radial-gradient(circle, rgba(0,240,255,0.25) 0%, rgba(0,0,0,0) 70%)",
          left: `${mousePosition.x - 200}px`,
          top: `${mousePosition.y - 200}px`,
        }}
      />

      {/* Custom cursor ring with trailing effect */}
      <div
        className="absolute rounded-full border border-[#00f0ff]/40"
        style={{
          width: "32px",
          height: "32px",
          left: `${ringPosition.x - 16}px`,
          top: `${ringPosition.y - 16}px`,
          transition: "width 0.2s, height 0.2s",
        }}
      />
      {/* Inner dot */}
      <div
        className="absolute w-1.5 h-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]"
        style={{
          left: `${mousePosition.x - 3}px`,
          top: `${mousePosition.y - 3}px`,
        }}
      />
    </div>
  );
};
