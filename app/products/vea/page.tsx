"use client";

import React from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Compass, MapPin, Layers, CheckCircle2 } from "lucide-react";

export default function VeaPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero */}
        <div className="space-y-6 border-b border-zinc-900 pb-12">
          <div className="flex items-center gap-3">
            <SectionLabel number="SYS-04" title="INTELLIGENT SYSTEM" statusDot />
            <span className="text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
              SPATIAL AI
            </span>
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white uppercase">
            AERA VEA<span className="text-[#00f0ff]">.</span>
          </h1>

          <p className="text-xl text-zinc-300 font-sans max-w-3xl leading-relaxed">
            AI-powered venue assistance, spatial intelligence, indoor micro-location tracking, and autonomous asset navigation for complex environments.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <NeonButton href="/contact" variant="primary">
              REQUEST VENUE MAP →
            </NeonButton>
            <NeonButton href="/products" variant="secondary">
              SYSTEM CATALOG
            </NeonButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <Compass className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">Sub-Centimeter Positioning</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Precision ultra-wideband (UWB) and visual SLAM positional tracking inside buildings.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <MapPin className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">Dynamic Crowd Routing</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Predictive crowd flow mapping to prevent bottlenecks during high-capacity events.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <Layers className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">3D Digital Twin Sync</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Real-time synchronization with BIM 3D venue models for automated facility management.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
