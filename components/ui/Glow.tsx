"use client";

import React, { useEffect, useState } from "react";

export const Glow: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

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
    </div>
  );
};
