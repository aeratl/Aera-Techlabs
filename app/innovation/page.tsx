"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Wind, Bot, Pill, ShoppingCart, Activity, Cpu, ArrowRight, Layers, Wrench, Shield } from "lucide-react";

const rAndDProjects = [
  {
    id: "wind-turbine",
    name: "Omni-Directional Spiral Wind Turbine",
    category: "RENEWABLE ENERGY & FLUID DYNAMICS",
    phase: "PHASE 3 / PROTOTYPE",
    desc: "Bio-inspired vertical-axis turbine capturing multidirectional wind vectors with minimal noise footprint, optimized for urban micro-grids.",
    techSpecs: ["Aerodynamic Spiral Blade", "Magnetically Levitated Bearing", "Sub-2m/s Cut-in Speed"],
    icon: Wind,
  },
  {
    id: "exoskeleton",
    name: "Soft Pneumatic Exoskeleton",
    category: "BIO-ROBOTICS",
    phase: "PHASE 4 / CLINICAL",
    desc: "Lightweight textile wearable with dynamic fluidic actuators that augment human limb strength during heavy industrial torque tasks.",
    techSpecs: ["Pneumatic Artificial Muscle", "EMG Intent Recognition", "Carbon Composite Frame"],
    icon: Bot,
  },
  {
    id: "med-dispenser",
    name: "Automated Medicine Dispenser Robot",
    category: "HEALTHCARE ROBOTICS",
    phase: "PHASE 5 / FIELD TEST",
    desc: "Autonomous mobile robotic unit with 6-DOF precision arm for sterile pharmaceutical handling, RFID validation, and bedside delivery.",
    techSpecs: ["6-DOF Mechatronic Arm", "Dual Camera RFID Scan", "Sterile HEPA Enclosure"],
    icon: Pill,
  },
  {
    id: "smart-cart",
    name: "Smart Cart Logistics Fleet",
    category: "AUTONOMOUS VEHICLES",
    phase: "PHASE 5 / DEPLOYED",
    desc: "Heavy-payload autonomous transport platform featuring LiDAR SLAM, dynamic collision vectors, and swarm fleet routing.",
    techSpecs: ["500kg Payload Capacity", "Multi-LiDAR Sensor Mesh", "Swarm Mesh Relay"],
    icon: ShoppingCart,
  },
  {
    id: "pulmoguard",
    name: "PulmoGuard Respiratory Sensor",
    category: "HEALTHTECH BIOMETRICS",
    phase: "PHASE 5 / CLINICAL",
    desc: "Non-invasive acoustic sensor array detecting early signs of pulmonary failure via continuous ML spectrogram classification.",
    techSpecs: ["Acoustic Waveguide", "Edge Spectrogram ML", "Continuous Cloud Telemetry"],
    icon: Activity,
  },
  {
    id: "aeira-core",
    name: "Aeira Distributed Neural Matrix",
    category: "AI SYSTEM CORE",
    phase: "PHASE 5 / PRODUCTION",
    desc: "Multi-agent autonomous decision framework operating across edge microcontroller networks and cloud servers.",
    techSpecs: ["Quantized LLM Engine", "Distributed RPC Mesh", "Sub-1ms Agent Handoff"],
    icon: Cpu,
  },
];

export default function InnovationPage() {
  const [activeTab, setActiveTab] = useState("ALL");

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      {/* Background HUD Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-6 max-w-4xl">
          <SectionLabel number="03" title="R&D LAB ARCHIVE" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight">
            WE DON'T JUST BUILD SOFTWARE<span className="text-[#00f0ff]">.</span> <br />
            <span className="text-[#00f0ff] glow-cyan">WE ENGINEER SYSTEMS.</span>
          </h1>
          <p className="text-zinc-400 font-sans text-base sm:text-lg leading-relaxed">
            The Aera R&D Innovation Lab is where physical hardware, mechanical prototyping, and neural software intersect.
          </p>
        </div>

        {/* Workflow Diagram Banner */}
        <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <span className="text-xs font-mono text-[#00f0ff] font-bold uppercase">
              // R&D SYSTEM WORKFLOW PIPELINE
            </span>
            <span className="text-xs font-mono text-zinc-500">LAB PROTOCOL 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center font-mono">
            {[
              { step: "01", label: "IDEA" },
              { step: "02", label: "DESIGN" },
              { step: "03", label: "PROTOTYPE" },
              { step: "04", label: "INTELLIGENCE" },
              { step: "05", label: "DEPLOYMENT" },
            ].map((s, idx) => (
              <div key={s.step} className="p-4 bg-black border border-zinc-800 space-y-1">
                <span className="text-xs text-zinc-600 block">{s.step}</span>
                <span className="text-lg font-bold text-white uppercase">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rAndDProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br flex flex-col justify-between space-y-6 hover:border-[#00f0ff]/60 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#00f0ff] bg-zinc-950 px-2 py-0.5 border border-zinc-800 uppercase">
                    {proj.category}
                  </span>
                  <proj.icon className="w-6 h-6 text-[#00f0ff]" />
                </div>

                <h3 className="text-2xl font-mono font-bold text-white tracking-tight">
                  {proj.name}
                </h3>

                <p className="text-sm text-zinc-400 font-sans leading-relaxed">
                  {proj.desc}
                </p>

                <div className="space-y-1 pt-2">
                  <span className="text-[11px] font-mono text-zinc-500 block">KEY SPECS:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techSpecs.map((spec) => (
                      <span key={spec} className="text-[10px] font-mono text-zinc-400 bg-black px-2 py-0.5 border border-zinc-800">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-900 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-600">STAGE:</span>
                <span className="text-[#00f0ff] font-bold">{proj.phase}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="p-8 bg-[#05070a] border border-zinc-800 clip-corner-tl-br text-center space-y-4">
          <h2 className="text-3xl font-mono font-bold text-white uppercase">
            HAVE A CUSTOM SYSTEM REQUIREMENT?
          </h2>
          <p className="text-zinc-400 font-sans max-w-xl mx-auto text-sm">
            Partner with Aera TechLabs R&D engineers to prototype, test, and deploy intelligent hardware solutions.
          </p>
          <NeonButton href="/contact" variant="primary" size="lg">
            PROPOSE EXPERIMENTAL PROJECT →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
