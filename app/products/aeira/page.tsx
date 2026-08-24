"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Cpu, ShieldCheck, Zap, Terminal, Layers, ArrowRight, CheckCircle2 } from "lucide-react";

export default function AeiraPage() {
  const [terminalOutput, setTerminalOutput] = useState([
    "[SYSTEM_INIT] Aeira Neural Agent Matrix starting...",
    "[CORE_LLM] Context window: 1M tokens loaded.",
    "[REASONING] Multi-agent orchestration protocol engaged.",
    "[STATUS] Ready for autonomous spatial tasks.",
  ]);
  const [inputText, setInputText] = useState("");

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newLogs = [
      ...terminalOutput,
      `> ${inputText}`,
      `[AEIRA_CORE] Executing: "${inputText}" across distributed agent cluster...`,
      `[RESULT] Task status: OPTIMAL. Output generated in 0.4ms.`,
    ];
    setTerminalOutput(newLogs);
    setInputText("");
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Product Hero */}
        <div className="space-y-6 border-b border-zinc-900 pb-12">
          <div className="flex items-center gap-3">
            <SectionLabel number="SYS-01" title="AI SYSTEM" statusDot />
            <span className="text-xs font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
              OPERATIONAL CORE
            </span>
          </div>

          <h1 className="text-6xl sm:text-8xl font-black font-mono tracking-tight text-white uppercase">
            AEIRA<span className="text-[#00f0ff]">.</span>
          </h1>

          <p className="text-xl text-zinc-300 font-sans max-w-3xl leading-relaxed">
            Aera's flagship intelligent AI ecosystem and multi-agent neural architecture engineered for real-time perception, spatial reasoning, and continuous autonomous task execution.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <NeonButton href="/contact" variant="primary">
              DEPLOY AGENT MATRIX →
            </NeonButton>
            <NeonButton href="/technology" variant="secondary">
              SYSTEM ARCHITECTURE
            </NeonButton>
          </div>
        </div>

        {/* Technical Specs & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-mono font-bold text-white uppercase">
              // SYSTEM OVERVIEW
            </h2>
            <p className="text-zinc-400 font-sans leading-relaxed">
              Aeira powers the decision-making engine behind all Aera physical and digital assets. By combining lightweight multi-modal transformer models with zero-latency edge dispatchers, Aeira operates seamlessly on embedded robotics, localized IoT hubs, and cloud microservices.
            </p>

            <h3 className="text-xl font-mono font-bold text-white uppercase pt-4">
              // KEY CAPABILITIES
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Multi-Agent Consensus Network",
                "Zero-Latency Spatial Mapping",
                "Edge-Native Neural Inference",
                "Self-Healing Agent Protocols",
                "Sub-Millisecond Event Dispatch",
                "Encrypted Data Isolation",
              ].map((cap) => (
                <div key={cap} className="flex items-center gap-3 bg-[#05070a] p-4 border border-zinc-800">
                  <CheckCircle2 className="w-5 h-5 text-[#00f0ff]" />
                  <span className="text-sm font-mono text-zinc-200">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Telemetry Sidebar */}
          <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-6 box-glow-cyan">
            <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              SYSTEM SPECS
            </h3>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between pb-2 border-b border-zinc-900">
                <span className="text-zinc-500">VERSION:</span>
                <span className="text-white font-bold">v4.8.2-PROD</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-900">
                <span className="text-zinc-500">LATENCY:</span>
                <span className="text-[#00f0ff] font-bold">0.4ms</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-900">
                <span className="text-zinc-500">EDGE COMPUTE:</span>
                <span className="text-white font-bold">FPGA / CUDA / NPU</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-zinc-900">
                <span className="text-zinc-500">SECURITY:</span>
                <span className="text-white font-bold">AES-256 / ZERO TRUST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">STATUS:</span>
                <span className="text-[#00f0ff] font-bold">100% NOMINAL</span>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-900">
              <span className="text-[10px] font-mono text-zinc-600 block">
                DEPLOYED ACROSS 1,400+ ACTIVE NODES WORLDWIDE
              </span>
            </div>
          </div>
        </div>

        {/* Visual Interactive Terminal Simulation Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-mono font-bold text-white uppercase flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#00f0ff]" />
              AEIRA LIVE INTERACTION CONSOLE
            </h2>
            <span className="text-xs font-mono text-[#00f0ff]">SIMULATION MODE</span>
          </div>

          <div className="bg-black border border-zinc-800 clip-corner-tl-br p-6 font-mono text-xs text-zinc-300 space-y-4">
            <div className="h-48 overflow-y-auto space-y-2 pr-2 border-b border-zinc-900 pb-4">
              {terminalOutput.map((line, i) => (
                <div key={i} className={line.startsWith(">") ? "text-[#00f0ff] font-bold" : "text-zinc-400"}>
                  {line}
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} className="flex items-center gap-3">
              <span className="text-[#00f0ff] font-bold">&gt;</span>
              <input
                type="text"
                placeholder="Type command (e.g., 'run spatial diagnostic')..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 bg-transparent text-white focus:outline-none border-b border-zinc-800 focus:border-[#00f0ff] py-1 text-xs"
              />
              <button type="submit" className="px-3 py-1 bg-[#00f0ff] text-black font-bold uppercase text-[10px]">
                EXECUTE
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
