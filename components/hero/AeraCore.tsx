"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Bot, Globe, Terminal } from "lucide-react";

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
    name: "Artificial intelligence",
    category: "Neural engine",
    position: "top",
    description: "Perception, deep reasoning, real-time spatial decision engines and edge ML models.",
    metrics: ["PRECISION: 99.8%", "MODEL: AERA-NEURAL-v4"],
    icon: Cpu,
  },
  {
    id: "software",
    name: "Software",
    category: "Intelligent platforms",
    position: "right",
    description: "High-throughput cloud architecture, microservices, and reactive user interfaces.",
    metrics: ["UPTIME: 99.999%", "BANDWIDTH: 100Gbps", "PROTOCOL: SECURE-RPC"],
    icon: Terminal,
  },
  {
    id: "autonomy",
    name: "Autonomous systems",
    category: "Navigation & pathing",
    position: "bottom",
    description: "Sensing, localization, obstacle avoidance, and path-planning algorithms.",
    metrics: ["FPS: 120 RADAR/LiDAR", "SAFETY: LEVEL 5", "FEED: REALTIME"],
    icon: Globe,
  },
  {
    id: "robotics",
    name: "Robotics",
    category: "Hardware & mechatronics",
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
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-y border-white/8 overflow-hidden">
      <div className="absolute inset-0 canvas-texture opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <SectionLabel title="Core" number="CORE" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-black font-fraunces tracking-tight text-white leading-tight"
          >
            One core.<br />
            <span className="text-stone-400">Infinite systems.</span>
          </motion.h2>

          <p className="text-stone-400 font-inter text-base sm:text-lg leading-relaxed">
            Aera Core acts as the unified neural backbone connecting artificial intelligence, mechatronic robotics, autonomous navigation, and high-performance software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div
            ref={containerRef}
            className="lg:col-span-7 grid grid-cols-3 grid-rows-3 gap-4 items-center justify-items-center min-h-[480px] sm:min-h-[540px]"
          >
            {/* Row 1 col 1: empty */}
            <div />
            {/* Row 1 col 2: AI node (top) */}
            <div
              onClick={() => setActiveSubsystem(subsystems[0])}
              onMouseEnter={() => setActiveSubsystem(subsystems[0])}
              className={`cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${activeSubsystem.id === "ai" ? "scale-110" : "opacity-75 hover:opacity-100"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${activeSubsystem.id === "ai" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xs font-inter text-white font-bold bg-black/90 px-3 py-1 border border-white/10 tracking-wider rounded-full whitespace-nowrap">
                Artificial intelligence
              </span>
              <div className="w-px h-6 bg-gradient-to-b from-white/20 to-transparent" />
            </div>
            {/* Row 1 col 3: empty */}
            <div />

            {/* Row 2 col 1: Robotics node (left) */}
            <div
              onClick={() => setActiveSubsystem(subsystems[3])}
              onMouseEnter={() => setActiveSubsystem(subsystems[3])}
              className={`cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${activeSubsystem.id === "robotics" ? "scale-110" : "opacity-75 hover:opacity-100"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${activeSubsystem.id === "robotics" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-xs font-inter text-white font-bold bg-black/90 px-3 py-1 border border-white/10 tracking-wider rounded-full whitespace-nowrap">
                Robotics
              </span>
            </div>

            {/* Row 2 col 2: spinning rings + central node */}
            <motion.div
              style={{ rotateX: mouse.y * -12, rotateY: mouse.x * 12, transformStyle: "preserve-3d" }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              className="relative flex items-center justify-center w-[180px] h-[180px] sm:w-[240px] sm:h-[240px]"
            >
              {/* Outer ring */}
              <div className="absolute w-full h-full rounded-full border border-dashed border-white/10 animate-spin-slow pointer-events-none" />
              {/* Inner ring */}
              <div className="absolute w-[75%] h-[75%] rounded-full border border-white/10 border-t-white/30 animate-spin-reverse-slow pointer-events-none" />
              {/* Orbiting dots ring */}
              <motion.div
                className="absolute w-[88%] h-[88%] rounded-full border border-white/5 pointer-events-none"
                animate={{ rotate: 360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
              >
                {[0, 120, 240].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-2 rounded-full bg-white/40"
                    style={{ top: "50%", left: "50%", transform: `rotate(${deg}deg) translateY(-44%) translateX(-4px)` }}
                  />
                ))}
              </motion.div>
              {/* Central node */}
              <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-black border-2 border-white/30 flex flex-col items-center justify-center text-center p-3">
                <span className="text-lg font-fraunces font-bold text-white tracking-tighter">Aera</span>
                <span className="text-xs font-inter text-stone-400 mt-0.5">Core AI</span>
              </div>
            </motion.div>

            {/* Row 2 col 3: Software node (right) */}
            <div
              onClick={() => setActiveSubsystem(subsystems[1])}
              onMouseEnter={() => setActiveSubsystem(subsystems[1])}
              className={`cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${activeSubsystem.id === "software" ? "scale-110" : "opacity-75 hover:opacity-100"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${activeSubsystem.id === "software" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Terminal className="w-5 h-5" />
              </div>
              <span className="text-xs font-inter text-white font-bold bg-black/90 px-3 py-1 border border-white/10 tracking-wider rounded-full whitespace-nowrap">
                Software
              </span>
            </div>

            {/* Row 3 col 1: empty */}
            <div />
            {/* Row 3 col 2: Autonomy node (bottom) */}
            <div
              onClick={() => setActiveSubsystem(subsystems[2])}
              onMouseEnter={() => setActiveSubsystem(subsystems[2])}
              className={`cursor-pointer flex flex-col items-center gap-2 transition-all duration-300 ${activeSubsystem.id === "autonomy" ? "scale-110" : "opacity-75 hover:opacity-100"}`}
            >
              <div className="w-px h-6 bg-gradient-to-t from-white/20 to-transparent" />
              <div className={`p-3 bg-black border rounded-lg ${activeSubsystem.id === "autonomy" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-xs font-inter text-white font-bold bg-black/90 px-3 py-1 border border-white/10 tracking-wider rounded-full whitespace-nowrap">
                Autonomous systems
              </span>
            </div>
            {/* Row 3 col 3: empty */}
            <div />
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
                className="bg-neutral-950 border border-white/10 p-6 sm:p-8 clip-organic space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/8">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 text-stone-300 border border-white/10 rounded-lg">
                      <activeSubsystem.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-inter text-stone-500 uppercase tracking-widest">
                        {activeSubsystem.category}
                      </span>
                      <h3 className="text-xl font-fraunces font-bold text-white">
                        {activeSubsystem.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-stone-300 font-inter leading-relaxed">
                  {activeSubsystem.description}
                </p>

                <div className="space-y-3 pt-2">
                  <span className="text-xs font-inter text-stone-500 uppercase tracking-wider block">
                    Specs
                  </span>
                  {activeSubsystem.metrics.map((metric, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-black border border-white/8 font-inter text-xs text-stone-300 rounded-lg"
                    >
                      <span>{metric.split(":")[0]}</span>
                      <span className="text-white font-bold">
                        {metric.split(":")[1]}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
