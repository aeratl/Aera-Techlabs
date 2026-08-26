"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Bot, Zap, Globe, Shield, Terminal, RefreshCw } from "lucide-react";

interface Subsystem {
  id: string;
  name: string;
  category: string;
  position: string;
  description: string;
  metrics: string[];
  icon: React.ElementType;
}

const subsystems: Subsystem[] = [
  {
    id: "ai",
    name: "ARTIFICIAL INTELLIGENCE",
    category: "NEURAL ENGINE",
    position: "top",
    description: "Perception, deep reasoning, real-time spatial decision engines and edge ML models.",
    metrics: ["LATENCY: 1.2ms", "PRECISION: 99.8%", "MODEL: AERA-NEURAL-v4"],
    icon: Cpu,
  },
  {
    id: "software",
    name: "SOFTWARE",
    category: "INTELLIGENT PLATFORMS",
    position: "right",
    description: "High-throughput cloud architecture, microservices, and reactive user interfaces.",
    metrics: ["UPTIME: 99.999%", "BANDWIDTH: 100Gbps", "PROTOCOL: SECURE-RPC"],
    icon: Terminal,
  },
  {
    id: "autonomy",
    name: "AUTONOMOUS SYSTEMS",
    category: "NAVIGATION & PATHING",
    position: "bottom",
    description: "Sensing, localization, obstacle avoidance, and path-planning algorithms.",
    metrics: ["FPS: 120 RADAR/LiDAR", "SAFETY: LEVEL 5", "FEED: REALTIME"],
    icon: Globe,
  },
  {
    id: "robotics",
    name: "ROBOTICS",
    category: "HARDWARE & MECHATRONICS",
    position: "left",
    description: "Actuator dynamics, bio-inspired exoskeleton systems, wind harvest generators.",
    metrics: ["CONTROL: ROS2 / CAN", "ACTUATORS: BRUSHLESS", "POWER: EFFICIENT"],
    icon: Bot,
  },
];

export const AeraCore: React.FC = () => {
  const [activeSubsystem, setActiveSubsystem] = useState<Subsystem>(subsystems[0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleMouse = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMouse({ x, y });
    };
    el.addEventListener("mousemove", handleMouse);
    return () => el.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#020305] border-y border-zinc-900 overflow-hidden">
      {/* Background HUD accents */}
      <div className="absolute inset-0 hud-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <SectionLabel title="CENTRAL ARCHITECTURE" number="CORE" statusDot />

          <h2 className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-white uppercase">
            ONE CORE<span className="text-[#00f0ff]">.</span> <br />
            <span className="text-zinc-500">INFINITE SYSTEMS.</span>
          </h2>

          <p className="text-zinc-400 font-sans text-base sm:text-lg leading-relaxed">
            Aera Core acts as the unified neural backbone connecting artificial intelligence, mechatronic robotics, autonomous navigation, and high-performance software.
          </p>
        </div>

        {/* Core Visualization Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Interactive Core SVG & Node Orbit Diagram (7 columns) */}
          <div
            ref={containerRef}
            className="lg:col-span-7 relative flex items-center justify-center min-h-[480px] sm:min-h-[540px]"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              style={{
                rotateX: mouse.y * -12,
                rotateY: mouse.x * 12,
                transformStyle: "preserve-3d",
              }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Outer Spinning Technical Ring */}
              <div className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-[#00f0ff]/30 animate-spin-slow pointer-events-none" />

              {/* Inner Counter-Rotating Ring */}
              <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full border border-zinc-800 border-t-[#00f0ff] animate-spin-reverse-slow pointer-events-none" />

              {/* Mid ring with orbiting dots */}
              <motion.div
                className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full border border-[#00f0ff]/10 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              >
                {[0, 120, 240].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_8px_#00f0ff]"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translateY(-140px) translateX(-4px)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Pulsing Central Aera Core Node */}
              <div
                className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-black border-2 border-[#00f0ff] flex flex-col items-center justify-center text-center p-4 box-glow-cyan animate-pulse-glow"
                style={{ transform: "translateZ(60px)" }}
              >
                <span className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
                  AERA ENGINE
                </span>
                <span className="text-xl sm:text-2xl font-mono font-bold text-white tracking-tighter">
                  CORE<span className="text-[#00f0ff]">.AI</span>
                </span>
                <span className="mt-1 text-[9px] font-mono text-[#00f0ff] bg-[#00f0ff]/10 px-2 py-0.5 border border-[#00f0ff]/30">
                  ACTIVE 100%
                </span>
              </div>

              {/* Subsystem Outer Nodes */}
              {/* Top Node: Artificial Intelligence */}
              <div
                onClick={() => setActiveSubsystem(subsystems[0])}
                onMouseEnter={() => setActiveSubsystem(subsystems[0])}
                className={`absolute top-2 sm:top-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "ai" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-black border ${activeSubsystem.id === "ai" ? "border-[#00f0ff] text-[#00f0ff] box-glow-cyan" : "border-zinc-800 text-zinc-400"}`}>
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-mono text-white font-bold bg-black/90 px-3 py-1 border border-zinc-800 tracking-wider">
                  ARTIFICIAL INTELLIGENCE
                </span>
                {/* Connecting line */}
                <div className="w-[1px] h-12 bg-gradient-to-b from-[#00f0ff]/60 to-transparent my-1" />
              </div>

              {/* Right Node: Software */}
              <div
                onClick={() => setActiveSubsystem(subsystems[1])}
                onMouseEnter={() => setActiveSubsystem(subsystems[1])}
                className={`absolute right-0 sm:right-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "software" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-black border ${activeSubsystem.id === "software" ? "border-[#00f0ff] text-[#00f0ff] box-glow-cyan" : "border-zinc-800 text-zinc-400"}`}>
                  <Terminal className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-mono text-white font-bold bg-black/90 px-3 py-1 border border-zinc-800 tracking-wider">
                  SOFTWARE
                </span>
              </div>

              {/* Bottom Node: Autonomous Systems */}
              <div
                onClick={() => setActiveSubsystem(subsystems[2])}
                onMouseEnter={() => setActiveSubsystem(subsystems[2])}
                className={`absolute bottom-2 sm:bottom-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "autonomy" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                {/* Connecting line */}
                <div className="w-[1px] h-12 bg-gradient-to-t from-[#00f0ff]/60 to-transparent my-1" />
                <div className={`p-3 bg-black border ${activeSubsystem.id === "autonomy" ? "border-[#00f0ff] text-[#00f0ff] box-glow-cyan" : "border-zinc-800 text-zinc-400"}`}>
                  <Globe className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-mono text-white font-bold bg-black/90 px-3 py-1 border border-zinc-800 tracking-wider">
                  AUTONOMOUS SYSTEMS
                </span>
              </div>

              {/* Left Node: Robotics */}
              <div
                onClick={() => setActiveSubsystem(subsystems[3])}
                onMouseEnter={() => setActiveSubsystem(subsystems[3])}
                className={`absolute left-0 sm:left-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "robotics" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-black border ${activeSubsystem.id === "robotics" ? "border-[#00f0ff] text-[#00f0ff] box-glow-cyan" : "border-zinc-800 text-zinc-400"}`}>
                  <Bot className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-mono text-white font-bold bg-black/90 px-3 py-1 border border-zinc-800 tracking-wider">
                  ROBOTICS
                </span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Subsystem Metrics Panel (5 columns) */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSubsystem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#05070a] border border-zinc-800 p-6 sm:p-8 clip-corner-tl-br space-y-6 box-glow-cyan"
              >
                {/* Panel Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                      <activeSubsystem.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                        {activeSubsystem.category}
                      </span>
                      <h3 className="text-xl font-mono font-bold text-white uppercase">
                        {activeSubsystem.name}
                      </h3>
                    </div>
                  </div>

                  <RefreshCw className="w-4 h-4 text-[#00f0ff] animate-spin-slow" />
                </div>

                {/* Description */}
                <p className="text-sm text-zinc-300 font-sans leading-relaxed">
                  {activeSubsystem.description}
                </p>

                {/* Live Telemetry Metrics */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-mono text-[#00f0ff] uppercase tracking-wider block">
                    TELEMETRY FEED:
                  </span>
                  {activeSubsystem.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-zinc-950 border border-zinc-900 font-mono text-xs text-zinc-300"
                    >
                      <span>{metric.split(":")[0]}</span>
                      <span className="text-[#00f0ff] font-bold">
                        {metric.split(":")[1]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 text-xs font-mono text-zinc-600 flex items-center justify-between">
                  <span>SUBSYSTEM LINK: ONLINE</span>
                  <span className="text-[#00f0ff]">PING: 0.4ms</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
