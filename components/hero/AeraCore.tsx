"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Bot, Globe, Terminal, RefreshCw } from "lucide-react";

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
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1410] border-y border-stone-900 overflow-hidden">
      <div className="absolute inset-0 canvas-texture opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <SectionLabel title="CENTRAL ARCHITECTURE" number="CORE" statusDot />

          <h2 className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-[#f5efe6] uppercase">
            ONE CORE<span className="text-[#d4a574]">.</span> <br />
            <span className="text-stone-500">INFINITE SYSTEMS.</span>
          </h2>

          <p className="text-stone-400 font-sans text-base sm:text-lg leading-relaxed">
            Aera Core acts as the unified neural backbone connecting artificial intelligence, mechatronic robotics, autonomous navigation, and high-performance software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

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
              {/* Outer Spinning Ring */}
              <div className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full border border-dashed border-[#d4a574]/30 animate-spin-slow pointer-events-none" />

              {/* Inner Counter-Rotating Ring */}
              <div className="absolute w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-full border border-stone-800 border-t-[#d4a574] animate-spin-reverse-slow pointer-events-none" />

              {/* Mid ring with orbiting dots */}
              <motion.div
                className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] rounded-full border border-[#d4a574]/10 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              >
                {[0, 120, 240].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full bg-[#d4a574] shadow-[0_0_8px_#d4a574]"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${deg}deg) translateY(-140px) translateX(-4px)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Pulsing Central Node */}
              <div
                className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#1a1410] border-2 border-[#d4a574] flex flex-col items-center justify-center text-center p-4 box-glow-gold animate-pulse-glow"
                style={{ transform: "translateZ(60px)" }}
              >
                <span className="text-[10px] font-serif text-stone-500 tracking-widest uppercase">
                  AERA ENGINE
                </span>
                <span className="text-xl sm:text-2xl font-serif font-bold text-[#f5efe6] tracking-tighter">
                  CORE<span className="text-[#d4a574]">.AI</span>
                </span>
                <span className="mt-1 text-[9px] font-serif text-[#d4a574] bg-[#d4a574]/10 px-2 py-0.5 border border-[#d4a574]/30 rounded-full">
                  ACTIVE 100%
                </span>
              </div>

              {/* Subsystem Nodes */}
              <div
                onClick={() => setActiveSubsystem(subsystems[0])}
                onMouseEnter={() => setActiveSubsystem(subsystems[0])}
                className={`absolute top-2 sm:top-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "ai" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-[#1a1410] border rounded-lg ${activeSubsystem.id === "ai" ? "border-[#d4a574] text-[#d4a574] box-glow-gold" : "border-stone-800 text-stone-400"}`}>
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-serif text-[#f5efe6] font-bold bg-[#1a1410]/90 px-3 py-1 border border-stone-800 tracking-wider rounded-full">
                  ARTIFICIAL INTELLIGENCE
                </span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-[#d4a574]/60 to-transparent my-1" />
              </div>

              <div
                onClick={() => setActiveSubsystem(subsystems[1])}
                onMouseEnter={() => setActiveSubsystem(subsystems[1])}
                className={`absolute right-0 sm:right-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "software" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-[#1a1410] border rounded-lg ${activeSubsystem.id === "software" ? "border-[#d4a574] text-[#d4a574] box-glow-gold" : "border-stone-800 text-stone-400"}`}>
                  <Terminal className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-serif text-[#f5efe6] font-bold bg-[#1a1410]/90 px-3 py-1 border border-stone-800 tracking-wider rounded-full">
                  SOFTWARE
                </span>
              </div>

              <div
                onClick={() => setActiveSubsystem(subsystems[2])}
                onMouseEnter={() => setActiveSubsystem(subsystems[2])}
                className={`absolute bottom-2 sm:bottom-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "autonomy" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className="w-[1px] h-12 bg-gradient-to-t from-[#d4a574]/60 to-transparent my-1" />
                <div className={`p-3 bg-[#1a1410] border rounded-lg ${activeSubsystem.id === "autonomy" ? "border-[#d4a574] text-[#d4a574] box-glow-gold" : "border-stone-800 text-stone-400"}`}>
                  <Globe className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-serif text-[#f5efe6] font-bold bg-[#1a1410]/90 px-3 py-1 border border-stone-800 tracking-wider rounded-full">
                  AUTONOMOUS SYSTEMS
                </span>
              </div>

              <div
                onClick={() => setActiveSubsystem(subsystems[3])}
                onMouseEnter={() => setActiveSubsystem(subsystems[3])}
                className={`absolute left-0 sm:left-4 cursor-pointer group flex flex-col items-center transition-all duration-300 ${
                  activeSubsystem.id === "robotics" ? "scale-110 z-20" : "opacity-75 hover:opacity-100"
                }`}
                style={{ transform: "translateZ(40px)" }}
              >
                <div className={`p-3 bg-[#1a1410] border rounded-lg ${activeSubsystem.id === "robotics" ? "border-[#d4a574] text-[#d4a574] box-glow-gold" : "border-stone-800 text-stone-400"}`}>
                  <Bot className="w-5 h-5" />
                </div>
                <span className="mt-2 text-xs font-serif text-[#f5efe6] font-bold bg-[#1a1410]/90 px-3 py-1 border border-stone-800 tracking-wider rounded-full">
                  ROBOTICS
                </span>
              </div>
            </motion.div>
          </div>

          {/* Metrics Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSubsystem.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#2a2018] border border-stone-800 p-6 sm:p-8 clip-organic space-y-6 box-glow-gold"
              >
                <div className="flex items-center justify-between pb-4 border-b border-stone-900">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#d4a574]/10 text-[#d4a574] border border-[#d4a574]/30 rounded-lg">
                      <activeSubsystem.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-serif text-stone-500 uppercase tracking-widest">
                        {activeSubsystem.category}
                      </span>
                      <h3 className="text-xl font-serif font-bold text-[#f5efe6] uppercase">
                        {activeSubsystem.name}
                      </h3>
                    </div>
                  </div>

                  <RefreshCw className="w-4 h-4 text-[#d4a574] animate-spin-slow" />
                </div>

                <p className="text-sm text-stone-300 font-sans leading-relaxed">
                  {activeSubsystem.description}
                </p>

                <div className="space-y-3 pt-2">
                  <span className="text-xs font-serif text-[#d4a574] uppercase tracking-wider block">
                    TELEMETRY FEED:
                  </span>
                  {activeSubsystem.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-stone-950 border border-stone-900 font-serif text-xs text-stone-300 rounded-lg"
                    >
                      <span>{metric.split(":")[0]}</span>
                      <span className="text-[#d4a574] font-bold">
                        {metric.split(":")[1]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 text-xs font-serif text-stone-600 flex items-center justify-between">
                  <span>SUBSYSTEM LINK: ONLINE</span>
                  <span className="text-[#d4a574]">PING: 0.4ms</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
