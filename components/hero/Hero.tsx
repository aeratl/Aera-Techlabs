"use client";

import React from "react";
import { motion } from "framer-motion";
import { NeonButton } from "../ui/NeonButton";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Terminal, ArrowDown } from "lucide-react";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden scanline-effect">
      {/* Dynamic Technical Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-20 pointer-events-none" />

      {/* Glow Center Ambient Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00f0ff]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating HUD particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-1 h-1 bg-[#00f0ff] animate-ping" />
        <div className="absolute top-1/3 right-12 w-1.5 h-1.5 bg-[#00f0ff]/60 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-[#00f0ff]/40" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left">
        {/* Status Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-block"
        >
          <SectionLabel statusDot title="SYSTEM ONLINE" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black font-mono tracking-tight text-white uppercase leading-[0.95] mb-8"
        >
          ENGINEERING <br />
          <span className="text-[#00f0ff] glow-cyan inline-block relative">
            INTELLIGENCE
            <span className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00f0ff] via-[#00f0ff]/50 to-transparent" />
          </span>{" "}
          <br />
          FOR THE REAL WORLD<span className="text-[#00f0ff]">.</span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg sm:text-xl text-zinc-400 font-sans font-light leading-relaxed mb-10 border-l-2 border-[#00f0ff]/40 pl-4"
        >
          Aera TechLabs develops intelligent software, autonomous systems, robotics and next-generation engineering technologies.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 sm:gap-6"
        >
          <NeonButton href="/products" size="lg" variant="primary">
            EXPLORE SYSTEMS
          </NeonButton>

          <NeonButton href="/technology" size="lg" variant="secondary">
            OUR TECHNOLOGY
          </NeonButton>
        </motion.div>
      </div>

      {/* Bottom Technical Metadata */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 max-w-6xl mx-auto w-full pt-12 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500"
      >
        <div className="flex items-center gap-4">
          <span className="text-[#00f0ff]">AERA / TECHLABS / 2026</span>
          <span className="text-zinc-800">|</span>
          <span className="hidden sm:inline">AUTONOMOUS {"&"} ROBOTIC SYSTEMS</span>
        </div>

        <div className="flex items-center gap-2 text-zinc-500">
          <Terminal className="w-4 h-4 text-[#00f0ff]/60" />
          <span>SYS_VER: 4.8.0-RELEASE</span>
        </div>
      </motion.div>
    </section>
  );
};
