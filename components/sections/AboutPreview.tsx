"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { NeonButton } from "../ui/NeonButton";
import { ShieldCheck, Target, Eye, Cpu, Zap } from "lucide-react";

export const AboutPreview: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionLabel number="04" title="ABOUT AERA" statusDot />
            
            <h2 className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-white uppercase leading-none">
              TECHNOLOGY <br />
              <span className="text-[#00f0ff] glow-cyan">WITHOUT LIMITS.</span>
            </h2>

            <p className="text-zinc-300 font-sans text-base sm:text-lg leading-relaxed border-l-2 border-[#00f0ff]/50 pl-4">
              Aera TechLabs is a technology and innovation company focused on developing intelligent software, autonomous systems, robotics and engineering technologies designed to solve real-world problems.
            </p>

            <div className="pt-4">
              <NeonButton href="/about" size="md" variant="primary">
                LEARN MORE ABOUT AERA
              </NeonButton>
            </div>
          </div>

          {/* Mission & Vision Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3 box-glow-cyan"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-mono text-xl font-bold text-white uppercase">
                  MISSION
                </h3>
              </div>
              <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                Build technology that turns ambitious ideas into useful real-world systems.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-3 box-glow-cyan"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-mono text-xl font-bold text-white uppercase">
                  VISION
                </h3>
              </div>
              <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                Create intelligent systems that expand what people and machines can accomplish.
              </p>
            </motion.div>

          </div>
        </div>

        {/* Tech Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-zinc-900 text-center">
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-[#00f0ff]">6+</span>
            <span className="block text-xs font-mono text-zinc-500 uppercase">Deployed Systems</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-[#00f0ff]">100%</span>
            <span className="block text-xs font-mono text-zinc-500 uppercase">In-House R&D</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-[#00f0ff]">&lt;1ms</span>
            <span className="block text-xs font-mono text-zinc-500 uppercase">Edge Telemetry</span>
          </div>
          <div className="space-y-1">
            <span className="text-3xl sm:text-4xl font-mono font-bold text-[#00f0ff]">2026</span>
            <span className="block text-xs font-mono text-zinc-500 uppercase">Next Gen Architecture</span>
          </div>
        </div>

      </div>
    </section>
  );
};
