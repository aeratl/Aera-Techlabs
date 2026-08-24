"use client";

import React from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Activity, Heart, ShieldAlert, CheckCircle2, Zap, Radio } from "lucide-react";

export default function PulmoGuardPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Product Hero */}
        <div className="space-y-6 border-b border-zinc-900 pb-12">
          <div className="flex items-center gap-3">
            <SectionLabel number="SYS-02" title="HEALTHTECH" statusDot />
            <span className="text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
              CLINICAL BENCHMARK
            </span>
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white uppercase">
            PULMOGUARD<span className="text-[#00f0ff]">™</span>
          </h1>

          <p className="text-xl text-zinc-300 font-sans max-w-3xl leading-relaxed">
            Smart non-invasive respiratory monitoring and connected health technology utilizing acoustic biometrics and predictive ML anomaly detection.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <NeonButton href="/contact" variant="primary">
              REQUEST CLINICAL DEMO →
            </NeonButton>
            <NeonButton href="/products" variant="secondary">
              CATALOG OVERVIEW
            </NeonButton>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <Activity className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">Acoustic Biomarkers</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Captures high-frequency pulmonary waveforms to analyze bronchial flow patterns in real time.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <Radio className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">Predictive ML Engine</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Predicts acute respiratory exacerbation up to 48 hours prior to clinical onset with 97.4% precision.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3">
            <ShieldAlert className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-xl font-mono font-bold text-white uppercase">Emergency Sync</h3>
            <p className="text-sm text-zinc-400 font-sans leading-relaxed">
              Direct telemetry sync with ICU monitor consoles and mobile emergency medical teams.
            </p>
          </div>
        </div>

        {/* Visual Simulated Telemetry Monitor */}
        <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-6 box-glow-cyan">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-[#00f0ff] animate-ping" />
              <h3 className="font-mono text-lg font-bold text-white uppercase">
                PULMOGUARD LIVE SENSOR WAVEFORM
              </h3>
            </div>
            <span className="text-xs font-mono text-[#00f0ff]">PATIENT telemetry: NOMINAL</span>
          </div>

          {/* Animated SVG Waveform */}
          <div className="relative h-40 bg-black border border-zinc-900 overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 hud-grid opacity-30 pointer-events-none" />
            <svg className="w-full h-full text-[#00f0ff]" preserveAspectRatio="none" viewBox="0 0 500 100">
              <path
                d="M 0 50 Q 50 20, 100 50 T 200 50 T 250 10 T 270 90 T 290 30 T 320 50 T 400 50 T 500 50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="animate-pulse"
              />
            </svg>
            <div className="absolute top-3 right-4 font-mono text-xs text-[#00f0ff]">
              SPO2: 99% | RR: 14 BPM | WAVE: OPTIMAL
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
