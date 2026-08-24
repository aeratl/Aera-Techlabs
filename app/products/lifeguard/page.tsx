"use client";

import React from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { ShieldAlert, Zap, Radio, PhoneCall, CheckCircle2, AlertTriangle } from "lucide-react";

export default function LifeGuardPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero */}
        <div className="space-y-6 border-b border-zinc-900 pb-12">
          <div className="flex items-center gap-3">
            <SectionLabel number="SYS-03" title="EMERGENCY SYSTEM" statusDot />
            <span className="text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
              ACTIVE DEPLOYMENT
            </span>
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white uppercase">
            AERA LIFEGUARD<span className="text-[#00f0ff]">.</span>
          </h1>

          <p className="text-xl text-zinc-300 font-sans max-w-3xl leading-relaxed">
            An intelligent emergency assistance platform that detects high-threat environmental hazards, coordinates rapid first-responder dispatch, and routes automated emergency distress signals.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <NeonButton href="/contact" variant="primary">
              DEPLOY EMERGENCY MESH →
            </NeonButton>
            <NeonButton href="/products" variant="secondary">
              SYSTEM CATALOG
            </NeonButton>
          </div>
        </div>

        {/* Core Capabilities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4">
            <ShieldAlert className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-2xl font-mono font-bold text-white uppercase">Automated Crash {"&"} Incident Detection</h3>
            <p className="text-zinc-400 font-sans leading-relaxed text-sm">
              Combines multi-axis accelerometer telemetry with audio acoustic classification to confirm high-impact events instantly without manual trigger.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4">
            <Radio className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-2xl font-mono font-bold text-white uppercase">Mesh Satellite Uplink</h3>
            <p className="text-zinc-400 font-sans leading-relaxed text-sm">
              Operates over dual cellular, LoRaWAN, and satellite links ensuring signal transmission even in complete cellular outage conditions.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
