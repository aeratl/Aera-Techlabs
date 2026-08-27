"use client";

import React, { useState, useEffect } from "react";
import { Palette, Shield, Wifi } from "lucide-react";

export const HudOverlay: React.FC = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toISOString().split("T")[1].slice(0, 8) + " UTC");
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between p-4 md:p-6 text-[10px] font-serif text-stone-600 select-none">
      {/* Top Corner elements */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-[#d4a574]/70 flex items-center gap-1.5 bg-[#1a1410]/60 px-2 py-0.5 border border-stone-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4a574] animate-ping" />
            STUDIO ONLINE
          </div>
          <span className="hidden sm:inline text-stone-700">|</span>
          <span className="hidden sm:inline text-stone-600">CRAFTED WITH CARE</span>
        </div>

        <div className="flex items-center gap-4 text-stone-500">
          <span className="hidden md:inline">EST. 2026</span>
          <span className="text-[#d4a574]/80 font-bold">{time}</span>
        </div>
      </div>

      {/* Screen Corner Flourishes */}
      <div className="absolute top-2 left-2 text-[#d4a574]/30 text-xs font-serif">✦</div>
      <div className="absolute top-2 right-2 text-[#d4a574]/30 text-xs font-serif">✦</div>
      <div className="absolute bottom-2 left-2 text-[#d4a574]/30 text-xs font-serif">✦</div>
      <div className="absolute bottom-2 right-2 text-[#d4a574]/30 text-xs font-serif">✦</div>

      {/* Bottom Corner */}
      <div className="flex items-center justify-between">
        <div className="hidden lg:flex items-center gap-3 text-stone-600">
          <Palette className="w-3.5 h-3.5 text-[#d4a574]/60" />
          <span>AERA STUDIO // CREATIVE NODE</span>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-stone-600">
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3 text-[#d4a574]/60" />
            <span>INSPIRATION: 100%</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-[#d4a574]/60" />
            <span>HANDCRAFTED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
