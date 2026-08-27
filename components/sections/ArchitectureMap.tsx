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
    name: "Artificial intelligence",
    category: "Neural engine",
    desc: "Transformer reasoning models, spatial perception, multi-modal perception.",
    icon: Cpu,
    x: 20,
    y: 25,
  },
  {
    id: "robotics",
    name: "Robotics",
    category: "Mechatronics",
    desc: "Actuator dynamics, bio-exoskeleton kinematics, torque control.",
    icon: Bot,
    x: 80,
    y: 25,
  },
  {
    id: "software",
    name: "Software",
    category: "Intelligent stack",
    desc: "High-throughput cloud architecture, RPC streams, reactive control UI.",
    icon: Code,
    x: 85,
    y: 75,
  },
  {
    id: "autonomy",
    name: "Autonomy",
    category: "Spatial pathing",
    desc: "LiDAR SLAM mapping, dynamic obstacle avoidance, path optimization.",
    icon: Compass,
    x: 15,
    y: 75,
  },
  {
    id: "embedded",
    name: "Embedded",
    category: "Edge compute",
    desc: "FPGA accelerators, microcontrollers, real-time CAN bus telemetry.",
    icon: Microchip,
    x: 50,
    y: 15,
  },
  {
    id: "engineering",
    name: "Engineering",
    category: "Physical innovation",
    desc: "Fluid mechanics, aerodynamic spirals, power distribution systems.",
    icon: Wrench,
    x: 50,
    y: 85,
  },
];

export const ArchitectureMap: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<NodeItem>(mapNodes[0]);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/8 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <SectionLabel number="MAP" title="Architecture" />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl font-black font-fraunces tracking-tight text-white leading-tight"
          >
            Technology <br />
            <span className="text-stone-300">network map.</span>
          </motion.h2>
          <p className="text-stone-400 font-inter text-sm sm:text-base">
            Explore how our core disciplines connect.
          </p>
        </div>

        {/* Interactive Node Graph Box */}

        {/* Mobile grid layout */}
        <div className="sm:hidden">
          <div className="grid grid-cols-3 grid-rows-3 gap-3 items-center justify-items-center py-6">
            {/* Row 1: empty | Embedded (top) | empty */}
            <div />
            <button
              onClick={() => setSelectedNode(mapNodes[4])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "embedded" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "embedded" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Microchip className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">Embedded</span>
            </button>
            <div />

            {/* Row 2: AI (left) | center node | Robotics (right) */}
            <button
              onClick={() => setSelectedNode(mapNodes[0])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "ai" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "ai" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">AI</span>
            </button>

            {/* Center */}
            <div className="w-20 h-20 rounded-full bg-black border-2 border-white/30 flex items-center justify-center">
              <span className="text-base font-fraunces font-black text-white">Aera</span>
            </div>

            <button
              onClick={() => setSelectedNode(mapNodes[1])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "robotics" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "robotics" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Bot className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">Robotics</span>
            </button>

            {/* Row 3: Autonomy (left) | Engineering (bottom) | Software (right) */}
            <button
              onClick={() => setSelectedNode(mapNodes[3])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "autonomy" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "autonomy" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">Autonomy</span>
            </button>

            <button
              onClick={() => setSelectedNode(mapNodes[5])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "engineering" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "engineering" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">Engineering</span>
            </button>

            <button
              onClick={() => setSelectedNode(mapNodes[2])}
              className={`flex flex-col items-center gap-1.5 transition-all duration-300 ${selectedNode.id === "software" ? "scale-110" : "opacity-75"}`}
            >
              <div className={`p-3 bg-black border rounded-lg ${selectedNode.id === "software" ? "border-white/40 text-white" : "border-white/10 text-stone-400"}`}>
                <Code className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-inter text-stone-400 text-center">Software</span>
            </button>
          </div>

          {/* Mobile info bar */}
          <div className="bg-black/90 border border-white/10 p-3 rounded-2xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white font-bold text-sm font-fraunces">{selectedNode.name}</span>
              <span className="text-stone-500 text-xs">[{selectedNode.category}]</span>
            </div>
            <p className="text-xs text-stone-400 font-inter leading-relaxed">{selectedNode.desc}</p>
          </div>
        </div>

        {/* Desktop SVG map — unchanged */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="hidden sm:flex relative w-full h-[600px] bg-neutral-950 border border-white/10 clip-organic p-6 items-center justify-center overflow-hidden"
        >

          {/* SVG Animated Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {mapNodes.map((node) => (
              <g key={node.id}>
                <line
                  x1="50%"
                  y1="50%"
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke={selectedNode.id === node.id ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.06)"}
                  strokeWidth={selectedNode.id === node.id ? "2" : "1"}
                  strokeDasharray={selectedNode.id === node.id ? "4 4" : "none"}
                />
                {selectedNode.id === node.id && (
                  <circle r="4" fill="white">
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

          {/* CENTRAL NODE */}
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          >
            <div className="w-32 h-32 rounded-full bg-black border-2 border-white/30 flex flex-col items-center justify-center text-center p-2">
              <span className="text-2xl font-fraunces font-black text-white tracking-tighter">
                Aera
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
                  className={`p-3 bg-black border rounded-lg ${
                    isSelected
                      ? "border-white/40 text-white"
                      : "border-white/10 text-stone-400 group-hover:border-white/20"
                  }`}
                >
                  <node.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-inter font-bold uppercase tracking-wider bg-black border rounded-full ${
                      isSelected
                        ? "text-white border-white/20"
                        : "text-stone-500 border-white/10"
                    }`}
                  >
                    {node.name}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* BOTTOM INFO BAR */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/90 border border-white/10 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between text-xs font-inter text-stone-400 gap-2 rounded-2xl">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold uppercase">{selectedNode.name}</span>
              <span className="text-stone-500">[{selectedNode.category}]</span>
            </div>
            <p className="text-xs text-stone-400 font-inter truncate max-w-md">
              {selectedNode.desc}
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
