"use client";

import React, { useState, useEffect } from "react";
import { Terminal, Shield, Wifi } from "lucide-react";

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
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between p-4 md:p-6 text-[10px] font-mono text-zinc-600 select-none">
      {/* Top Corner HUD elements */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-[#00f0ff]/60 flex items-center gap-1.5 bg-black/60 px-2 py-0.5 border border-zinc-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-ping" />
            SYS.ONLINE
          </div>
          <span className="hidden sm:inline text-zinc-700">|</span>
          <span className="hidden sm:inline text-zinc-600">ENCRYPTION: AES-256</span>
        </div>

        <div className="flex items-center gap-4 text-zinc-500">
          <span className="hidden md:inline">LOC: 37.7749° N, 122.4194° W</span>
          <span className="text-[#00f0ff]/80 font-bold">{time}</span>
        </div>
      </div>

      {/* Screen Corner Reticles */}
      <div className="absolute top-2 left-2 text-[#00f0ff]/30 text-xs font-sans">┌</div>
      <div className="absolute top-2 right-2 text-[#00f0ff]/30 text-xs font-sans">┐</div>
      <div className="absolute bottom-2 left-2 text-[#00f0ff]/30 text-xs font-sans">└</div>
      <div className="absolute bottom-2 right-2 text-[#00f0ff]/30 text-xs font-sans">┘</div>

      {/* Bottom Corner Telemetry */}
      <div className="flex items-center justify-between">
        <div className="hidden lg:flex items-center gap-3 text-zinc-600">
          <Terminal className="w-3.5 h-3.5 text-[#00f0ff]/50" />
          <span>AERA CORE // OPERATIONAL NODE</span>
        </div>

        <div className="hidden lg:flex items-center gap-4 text-zinc-600">
          <div className="flex items-center gap-1">
            <Wifi className="w-3 h-3 text-[#00f0ff]/60" />
            <span>SIGNAL: 100%</span>
          </div>
          <div className="flex items-center gap-1">
            <Shield className="w-3 h-3 text-[#00f0ff]/60" />
            <span>SECURE PROT: ENABLED</span>
          </div>
        </div>
      </div>
    </div>
  );
};
