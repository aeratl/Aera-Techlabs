"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { NeonButton } from "../ui/NeonButton";
import { SectionLabel } from "../ui/SectionLabel";
import { Terminal, ArrowDown } from "lucide-react";

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleText = useTransform(scrollYProgress, [0, 0.7], [1, 0.85]);
  const yGrid = useTransform(scrollYProgress, [0, 1], [0, 120]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x, y });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden scanline-effect"
    >
      {/* Parallax grid layers */}
      <motion.div
        style={{ y: yGrid }}
        className="absolute inset-0 hud-grid opacity-20 pointer-events-none"
      />

      {/* Deep glow center */}
      <motion.div
        style={{
          x: mouse.x * -30,
          y: mouse.y * -30,
        }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00f0ff]/10 rounded-full blur-[150px] pointer-events-none"
      />

      {/* Floating 3D orbs */}
      <motion.div
        style={{ x: mouse.x * 40, y: mouse.y * 40 }}
        className="absolute top-[20%] right-[15%] w-24 h-24 rounded-full border border-[#00f0ff]/20 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        style={{ x: mouse.x * -50, y: mouse.y * 60 }}
        className="absolute bottom-[25%] left-[10%] w-16 h-16 rounded-full border border-[#00f0ff]/15 pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating HUD particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-1 h-1 bg-[#00f0ff] animate-ping" />
        <div className="absolute top-1/3 right-12 w-1.5 h-1.5 bg-[#00f0ff]/60 animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-1 h-1 bg-[#00f0ff]/40" />
      </div>

      <motion.div
        style={{ y: yText, opacity, scale: scaleText }}
        className="relative z-10 max-w-6xl mx-auto w-full my-auto text-left"
      >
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
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-[3px] bg-gradient-to-r from-[#00f0ff] via-[#00f0ff]/50 to-transparent"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            />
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
      </motion.div>

      {/* Bottom Technical Metadata */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ opacity }}
        className="relative z-10 max-w-6xl mx-auto w-full pt-12 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-500"
      >
        <div className="flex items-center gap-4">
          <span className="text-[#00f0ff]">AERA / TECHLABS / 2026</span>
          <span className="text-zinc-800">|</span>
          <span className="hidden sm:inline">AUTONOMOUS {"&"} ROBOTIC SYSTEMS</span>
        </div>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex items-center gap-2 text-zinc-500"
        >
          <Terminal className="w-4 h-4 text-[#00f0ff]/60" />
          <span>SYS_VER: 4.8.0-RELEASE</span>
          <ArrowDown className="w-3 h-3 ml-2 text-[#00f0ff]/60" />
        </motion.div>
      </motion.div>
    </section>
  );
};
