"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Wind, Bot, Pill, ShoppingCart, Activity, Cpu } from "lucide-react";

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
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-[#1a1410]">
      <div className="absolute inset-0 canvas-texture opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-6 max-w-4xl">
          <SectionLabel number="03" title="R&D LAB ARCHIVE" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-serif tracking-tight text-[#f5efe6] uppercase leading-tight">
            WE DON'T JUST BUILD SOFTWARE<span className="text-[#d4a574]">.</span> <br />
            <span className="text-[#d4a574] glow-gold">WE ENGINEER SYSTEMS.</span>
          </h1>
          <p className="text-stone-400 font-sans text-base sm:text-lg leading-relaxed">
            The Aera R&D Innovation Lab is where physical hardware, mechanical prototyping, and neural software intersect.
          </p>
        </div>

        {/* Workflow Diagram Banner */}
        <div className="bg-[#2a2018] border border-stone-800 p-8 clip-organic space-y-6">
          <div className="flex items-center justify-between border-b border-stone-900 pb-4">
            <span className="text-xs font-serif text-[#d4a574] font-bold uppercase">
              ✦ R&D SYSTEM WORKFLOW PIPELINE
            </span>
            <span className="text-xs font-serif text-stone-500">LAB PROTOCOL 2026</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center font-serif">
            {[
              { step: "01", label: "IDEA" },
              { step: "02", label: "DESIGN" },
              { step: "03", label: "PROTOTYPE" },
              { step: "04", label: "INTELLIGENCE" },
              { step: "05", label: "DEPLOYMENT" },
            ].map((s, idx) => (
              <div key={s.step} className="p-4 bg-[#1a1410] border border-stone-800 space-y-1 rounded-xl">
                <span className="text-xs text-stone-600 block">{s.step}</span>
                <span className="text-lg font-bold text-[#f5efe6] uppercase">{s.label}</span>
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
              className="bg-[#2a2018] border border-stone-800 p-8 clip-organic flex flex-col justify-between space-y-6 hover:border-[#d4a574]/60 hover:shadow-[0_0_30px_rgba(212,165,116,0.15)] transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-serif text-[#d4a574] bg-stone-950 px-2 py-0.5 border border-stone-800 uppercase rounded-full">
                    {proj.category}
                  </span>
                  <proj.icon className="w-6 h-6 text-[#d4a574]" />
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#f5efe6] tracking-tight">
                  {proj.name}
                </h3>

                <p className="text-sm text-stone-400 font-sans leading-relaxed">
                  {proj.desc}
                </p>

                <div className="space-y-1 pt-2">
                  <span className="text-[11px] font-serif text-stone-500 block">KEY SPECS:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techSpecs.map((spec) => (
                      <span key={spec} className="text-[10px] font-serif text-stone-400 bg-[#1a1410] px-2 py-0.5 border border-stone-800 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-900 flex items-center justify-between text-xs font-serif">
                <span className="text-stone-600">STAGE:</span>
                <span className="text-[#d4a574] font-bold">{proj.phase}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="p-8 bg-[#2a2018] border border-stone-800 clip-organic text-center space-y-4">
          <h2 className="text-3xl font-serif font-bold text-[#f5efe6] uppercase">
            HAVE A CUSTOM SYSTEM REQUIREMENT?
          </h2>
          <p className="text-stone-400 font-sans max-w-xl mx-auto text-sm">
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
