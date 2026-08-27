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
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1410] border-t border-stone-900 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <SectionLabel number="MAP" title="SYSTEM ARCHITECTURE" statusDot />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-[#f5efe6] uppercase"
          >
            TECHNOLOGY <br />
            <span className="text-[#d4a574] glow-gold">NETWORK MAP.</span>
          </motion.h2>
          <p className="text-stone-400 font-sans text-sm sm:text-base">
            Hover over peripheral nodes to inspect interconnected telemetry data and system throughput.
          </p>
        </div>

        {/* Interactive Node Graph Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[520px] sm:h-[600px] bg-[#211a14] border border-stone-800 clip-organic p-6 box-glow-gold flex items-center justify-center overflow-hidden"
        >

          {/* Background Texture */}
          <div className="absolute inset-0 canvas-texture-dense opacity-20 pointer-events-none" />

          {/* SVG Animated Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {mapNodes.map((node) => (
              <g key={node.id}>
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke={selectedNode.id === node.id ? "#d4a574" : "rgba(245,239,230,0.1)"}
                  strokeWidth={selectedNode.id === node.id ? "2" : "1"}
                  strokeDasharray={selectedNode.id === node.id ? "4 4" : "none"}
                />

                {selectedNode.id === node.id && (
                  <circle r="4" fill="#d4a574">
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
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#1a1410] border-2 border-[#d4a574] flex flex-col items-center justify-center text-center p-2 shadow-[0_0_30px_rgba(212,165,116,0.5)] animate-pulse-glow">
              <span className="text-[10px] font-serif text-stone-500 uppercase tracking-widest">
                SYSTEM HUB
              </span>
              <span className="text-xl sm:text-2xl font-serif font-black text-[#f5efe6] tracking-tighter">
                AERA<span className="text-[#d4a574]">.</span>
              </span>
              <span className="text-[9px] font-serif text-[#d4a574] mt-1">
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
                  className={`p-3 bg-[#1a1410] border rounded-lg ${
                    isSelected
                      ? "border-[#d4a574] text-[#d4a574] box-glow-gold"
                      : "border-stone-800 text-stone-400 group-hover:border-stone-600"
                  }`}
                >
                  <node.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="hidden sm:block absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-serif font-bold uppercase tracking-wider bg-[#1a1410] border rounded-full ${
                      isSelected
                        ? "text-[#d4a574] border-[#d4a574]"
                        : "text-stone-400 border-stone-800"
                    }`}
                  >
                    {node.name}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* BOTTOM TELEMETRY BAR */}
          <div className="absolute bottom-4 left-4 right-4 bg-[#1a1410]/90 border border-stone-800 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between text-xs font-serif text-stone-400 gap-2 rounded-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[#d4a574] font-bold">SELECTED NODE:</span>
              <span className="text-[#f5efe6] font-bold uppercase">{selectedNode.name}</span>
              <span className="text-stone-600">[{selectedNode.category}]</span>
            </div>

            <p className="text-xs text-stone-400 font-sans truncate max-w-md">
              {selectedNode.desc}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
