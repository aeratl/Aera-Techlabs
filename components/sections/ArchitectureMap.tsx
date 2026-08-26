"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Bot, Code, Compass, Microchip, Wrench } from "lucide-react";

interface NodeItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  icon: React.ElementType;
  x: number;
  y: number;
}

const mapNodes: NodeItem[] = [
  {
    id: "ai",
    name: "ARTIFICIAL INTELLIGENCE",
    category: "NEURAL ENGINE",
    desc: "Transformer reasoning models, spatial perception, multi-modal perception.",
    icon: Cpu,
    x: 20,
    y: 25,
  },
  {
    id: "robotics",
    name: "ROBOTICS",
    category: "MECHATRONICS",
    desc: "Actuator dynamics, bio-exoskeleton kinematics, torque control.",
    icon: Bot,
    x: 80,
    y: 25,
  },
  {
    id: "software",
    name: "SOFTWARE",
    category: "INTELLIGENT STACK",
    desc: "High-throughput cloud architecture, RPC streams, reactive control UI.",
    icon: Code,
    x: 85,
    y: 75,
  },
  {
    id: "autonomy",
    name: "AUTONOMY",
    category: "SPATIAL PATHING",
    desc: "LiDAR SLAM mapping, dynamic obstacle avoidance, path optimization.",
    icon: Compass,
    x: 15,
    y: 75,
  },
  {
    id: "embedded",
    name: "EMBEDDED",
    category: "EDGE COMPUTE",
    desc: "FPGA accelerators, microcontrollers, real-time CAN bus telemetry.",
    icon: Microchip,
    x: 50,
    y: 15,
  },
  {
    id: "engineering",
    name: "ENGINEERING",
    category: "PHYSICAL INNOVATION",
    desc: "Fluid mechanics, aerodynamic spirals, power distribution systems.",
    icon: Wrench,
    x: 50,
    y: 85,
  },
];

export const ArchitectureMap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<NodeItem>(mapNodes[0]);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <SectionLabel number="MAP" title="SYSTEM ARCHITECTURE" statusDot />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-white uppercase"
          >
            TECHNOLOGY <br />
            <span className="text-[#00f0ff] glow-cyan">NETWORK MAP.</span>
          </motion.h2>
          <p className="text-zinc-400 font-sans text-sm sm:text-base">
            Hover over peripheral nodes to inspect interconnected telemetry data and system throughput.
          </p>
        </div>

        {/* Interactive Node Graph Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[520px] sm:h-[600px] bg-[#030508] border border-zinc-800 clip-corner-tl-br p-6 box-glow-cyan flex items-center justify-center overflow-hidden"
        >

          {/* Background Grid */}
          <div className="absolute inset-0 hud-grid-dense opacity-20 pointer-events-none" />

          {/* SVG Animated Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {mapNodes.map((node) => (
              <g key={node.id}>
                {/* Static line to center */}
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke={selectedNode.id === node.id ? "#00f0ff" : "rgba(255,255,255,0.1)"}
                  strokeWidth={selectedNode.id === node.id ? "2" : "1"}
                  strokeDasharray={selectedNode.id === node.id ? "4 4" : "none"}
                />

                {/* Pulsing neon blue data beam */}
                {selectedNode.id === node.id && (
                  <circle r="4" fill="#00f0ff">
                    <animateMotion
                      path={`M 50%,50% L ${node.x}%,${node.y}%`}
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            ))}
          </svg>

          {/* CENTRAL NODE: AERA */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          >
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-black border-2 border-[#00f0ff] flex flex-col items-center justify-center text-center p-2 shadow-[0_0_30px_rgba(0,240,255,0.5)] animate-pulse-glow">
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                SYSTEM HUB
              </span>
              <span className="text-xl sm:text-2xl font-mono font-black text-white tracking-tighter">
                AERA<span className="text-[#00f0ff]">.</span>
              </span>
              <span className="text-[9px] font-mono text-[#00f0ff] mt-1">
                SYNAPSE ONLINE
              </span>
            </div>
          </motion.div>

          {/* PERIPHERAL NODES */}
          {mapNodes.map((node) => {
            const isSelected = selectedNode.id === node.id;
            return (
              <motion.div
                key={node.id}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                onMouseEnter={() => setSelectedNode(node)}
                onClick={() => setSelectedNode(node)}
                whileHover={{ scale: 1.15 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group transition-all duration-300 ${
                  isSelected ? "scale-110" : "opacity-80 hover:opacity-100"
                }`}
              >
                <div
                  className={`p-3 bg-black border ${
                    isSelected
                      ? "border-[#00f0ff] text-[#00f0ff] box-glow-cyan"
                      : "border-zinc-800 text-zinc-400 group-hover:border-zinc-600"
                  }`}
                >
                  <node.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-black border ${
                      isSelected
                        ? "text-[#00f0ff] border-[#00f0ff]"
                        : "text-zinc-400 border-zinc-800"
                    }`}
                  >
                    {node.name}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* BOTTOM TELEMETRY BAR */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/90 border border-zinc-800 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[#00f0ff] font-bold">SELECTED NODE:</span>
              <span className="text-white font-bold uppercase">{selectedNode.name}</span>
              <span className="text-zinc-600">[{selectedNode.category}]</span>
            </div>

            <p className="text-xs text-zinc-400 font-sans truncate max-w-md">
              {selectedNode.desc}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
