"use client";

import React from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Layers, Cpu, ShieldCheck, Zap, Workflow } from "lucide-react";

export default function OfficePage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Hero */}
        <div className="space-y-6 border-b border-zinc-900 pb-12">
          <div className="flex items-center gap-3">
            <SectionLabel number="SYS-05" title="SOFTWARE" statusDot />
            <span className="text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
              ENTERPRISE READY
            </span>
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white uppercase">
            AERA OFFICE<span className="text-[#00f0ff]">.</span>
          </h1>

          <p className="text-xl text-zinc-300 font-sans max-w-3xl leading-relaxed">
            A connected workspace, autonomous task orchestration, and intelligent productivity platform for modern engineering teams.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <NeonButton href="/contact" variant="primary">
              ACCESS ENTERPRISE HUB →
            </NeonButton>
            <NeonButton href="/products" variant="secondary">
              SYSTEM CATALOG
            </NeonButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4">
            <Workflow className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-2xl font-mono font-bold text-white uppercase">Autonomous Agent Automation</h3>
            <p className="text-zinc-400 font-sans leading-relaxed text-sm">
              Deploy specialized background agents to automate documentation synthesis, code reviews, and cross-team hardware state synchronization.
            </p>
          </div>

          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4">
            <ShieldCheck className="w-8 h-8 text-[#00f0ff]" />
            <h3 className="text-2xl font-mono font-bold text-[#00f0ff]">Air-Gapped Privacy Mesh</h3>
            <p className="text-zinc-400 font-sans leading-relaxed text-sm">
              Run on-premise without external cloud connections for confidential military, biomedical, and aerospace engineering projects.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
