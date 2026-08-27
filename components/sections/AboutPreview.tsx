"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { NeonButton } from "../ui/NeonButton";
import { Target, Eye } from "lucide-react";
import { TiltCard } from "../ui/TiltCard";

export const AboutPreview: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/8">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionLabel number="04" title="About Aera" />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl font-black font-fraunces tracking-tight text-white leading-none"
            >
              Technology <br />
              <span className="text-stone-300">without limits.</span>
            </motion.h2>

            <p className="text-stone-400 font-inter text-base sm:text-lg leading-relaxed border-l-2 border-white/20 pl-4">
              Aera TechLabs is a technology and innovation company focused on developing intelligent software, autonomous systems, robotics and engineering technologies designed to solve real-world problems.
            </p>

            <div className="pt-4">
              <NeonButton href="/about" size="md" variant="primary">
                Learn more about Aera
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
              transition={{ duration: 0.5 }}
            >
              <TiltCard className="w-full" maxTilt={6}>
                <div className="bg-neutral-950 border border-white/10 p-6 clip-organic space-y-3"
                  style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                >
                  <div className="flex items-center gap-3" style={{ transform: "translateZ(40px)" }}>
                    <div className="p-2 bg-white/5 text-stone-300 border border-white/10 rounded-lg">
                      <Target className="w-5 h-5" />
                    </div>
                    <h3 className="font-fraunces text-xl font-bold text-white">
                      Mission
                    </h3>
                  </div>
                  <p className="text-sm text-stone-400 font-inter leading-relaxed">
                    Build technology that turns ambitious ideas into useful real-world systems.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <TiltCard className="w-full" maxTilt={6}>
                <div className="bg-neutral-950 border border-white/10 p-6 clip-organic space-y-3"
                  style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                >
                  <div className="flex items-center gap-3" style={{ transform: "translateZ(40px)" }}>
                    <div className="p-2 bg-white/5 text-stone-300 border border-white/10 rounded-lg">
                      <Eye className="w-5 h-5" />
                    </div>
                    <h3 className="font-fraunces text-xl font-bold text-white">
                      Vision
                    </h3>
                  </div>
                  <p className="text-sm text-stone-400 font-inter leading-relaxed">
                    Create intelligent systems that expand what people and machines can accomplish.
                  </p>
                </div>
              </TiltCard>
            </motion.div>

          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-white/8 text-center">
          {[
            { val: "6+", label: "Deployed systems" },
            { val: "100%", label: "In-house R&D" },
            { val: "5+", label: "Products shipped" },
            { val: "2026", label: "Next gen architecture" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="space-y-1 group cursor-default"
            >
              <span className="text-3xl sm:text-4xl font-fraunces font-bold text-white">
                {stat.val}
              </span>
              <span className="block text-xs font-inter text-stone-500 uppercase">{stat.label}</span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
