"use client";

import React from "react";
import { motion } from "framer-motion";
import { NeonButton } from "../ui/NeonButton";

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-20 sm:pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden">
      {/* Subtle static glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-7xl sm:text-7xl lg:text-8xl xl:text-9xl font-black font-fraunces tracking-tight text-white mb-8"
        >
          Building What&apos;s{" "}
          <span className="text-stone-300 inline-block relative">
            Next.
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-white/60 via-white/20 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
          </span>
        </motion.h1>

        {/* Supporting Text */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="max-w-2xl text-lg sm:text-xl text-stone-400 font-inter font-light leading-relaxed mb-10 border-l-2 border-white/15 pl-4"
        >
          We build the software, robots, and AI that make hard problems disappear.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28, ease: "easeOut" }}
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

      {/* Bottom Metadata */}
      <div className="relative z-10 max-w-6xl mx-auto w-full pt-12 border-t border-white/[0.08] flex flex-wrap items-center gap-4 text-xs font-inter text-stone-500">
        <span className="text-white/50">AERA / TECHLABS / 2026</span>
        <span className="text-white/10">|</span>
        <span className="hidden sm:inline">AUTONOMOUS &amp; ROBOTIC SYSTEMS</span>
      </div>
    </section>
  );
};
