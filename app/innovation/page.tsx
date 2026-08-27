"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Wind, Bot, Pill, ShoppingCart, Activity, Cpu } from "lucide-react";

const rAndDProjects = [
  {
    id: "wind-turbine",
    name: "Omni-directional spiral wind turbine",
    category: "Renewable energy & fluid dynamics",
    phase: "Phase 3 / Prototype",
    desc: "Bio-inspired vertical-axis turbine capturing multidirectional wind vectors with minimal noise footprint, optimized for urban micro-grids.",
    techSpecs: ["Aerodynamic spiral blade", "Magnetically levitated bearing", "Sub-2m/s cut-in speed"],
    icon: Wind,
  },
  {
    id: "exoskeleton",
    name: "Soft pneumatic exoskeleton",
    category: "Bio-robotics",
    phase: "Phase 4 / Clinical",
    desc: "Lightweight textile wearable with dynamic fluidic actuators that augment human limb strength during heavy industrial torque tasks.",
    techSpecs: ["Pneumatic artificial muscle", "EMG intent recognition", "Carbon composite frame"],
    icon: Bot,
  },
  {
    id: "med-dispenser",
    name: "Automated medicine dispenser robot",
    category: "Healthcare robotics",
    phase: "Phase 5 / Field test",
    desc: "Autonomous mobile robotic unit with 6-DOF precision arm for sterile pharmaceutical handling, RFID validation, and bedside delivery.",
    techSpecs: ["6-DOF mechatronic arm", "Dual camera RFID scan", "Sterile HEPA enclosure"],
    icon: Pill,
  },
  {
    id: "smart-cart",
    name: "Smart cart logistics fleet",
    category: "Autonomous vehicles",
    phase: "Phase 5 / Deployed",
    desc: "Heavy-payload autonomous transport platform featuring LiDAR SLAM, dynamic collision vectors, and swarm fleet routing.",
    techSpecs: ["500kg payload capacity", "Multi-LiDAR sensor mesh", "Swarm mesh relay"],
    icon: ShoppingCart,
  },
  {
    id: "pulmoguard",
    name: "PulmoGuard respiratory sensor",
    category: "Healthtech biometrics",
    phase: "Phase 5 / Clinical",
    desc: "Non-invasive acoustic sensor array detecting early signs of pulmonary failure via continuous ML spectrogram classification.",
    techSpecs: ["Acoustic waveguide", "Edge spectrogram ML", "Continuous cloud telemetry"],
    icon: Activity,
  },
  {
    id: "aeira-core",
    name: "Aeira distributed neural matrix",
    category: "AI system core",
    phase: "Phase 5 / Production",
    desc: "Multi-agent autonomous decision framework operating across edge microcontroller networks and cloud servers.",
    techSpecs: ["Quantized LLM engine", "Distributed RPC mesh", "Sub-1ms agent handoff"],
    icon: Cpu,
  },
];

export default function InnovationPage() {
  const [activeTab, setActiveTab] = useState("ALL");

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">

        {/* Header */}
        <div className="space-y-6 max-w-4xl">
          <SectionLabel number="03" title="R&D lab archive" />
          <h1 className="text-5xl sm:text-7xl font-black font-fraunces tracking-tight text-white leading-tight">
            We don&apos;t just build software. We engineer systems.
          </h1>
          <p className="text-stone-400 font-inter text-base sm:text-lg leading-relaxed">
            The Aera R&D Innovation Lab is where physical hardware, mechanical prototyping, and neural software intersect.
          </p>
        </div>

        {/* Pipeline Banner */}
        <div className="bg-neutral-950 border border-white/10 p-8 clip-organic space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="text-xs font-inter text-stone-400 font-bold uppercase">
              Innovation pipeline
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center font-inter">
            {[
              { step: "01", label: "Idea" },
              { step: "02", label: "Design" },
              { step: "03", label: "Prototype" },
              { step: "04", label: "Intelligence" },
              { step: "05", label: "Deployment" },
            ].map((s) => (
              <div key={s.step} className="p-4 bg-black border border-white/8 space-y-1 rounded-xl">
                <span className="text-xs text-stone-600 block">{s.step}</span>
                <span className="text-lg font-bold text-white">{s.label}</span>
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
              className="bg-neutral-950 border border-white/10 p-8 clip-organic flex flex-col justify-between space-y-6 hover:border-white/30 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-inter text-stone-400 bg-black px-2 py-0.5 border border-white/10 rounded-full">
                    {proj.category}
                  </span>
                  <proj.icon className="w-6 h-6 text-stone-300" />
                </div>

                <h3 className="text-2xl font-fraunces font-bold text-white tracking-tight">
                  {proj.name}
                </h3>

                <p className="text-sm text-stone-400 font-inter leading-relaxed">
                  {proj.desc}
                </p>

                <div className="space-y-1 pt-2">
                  <span className="text-[11px] font-inter text-stone-500 block">Key specs:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techSpecs.map((spec) => (
                      <span key={spec} className="text-[10px] font-inter text-stone-400 bg-black px-2 py-0.5 border border-white/8 rounded-full">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-end text-xs font-inter">
                <span className="text-stone-400">{proj.phase}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="p-8 bg-neutral-950 border border-white/10 clip-organic text-center space-y-4">
          <h2 className="text-3xl font-fraunces font-bold text-white">
            Have a custom system requirement?
          </h2>
          <p className="text-stone-400 font-inter max-w-xl mx-auto text-sm">
            Partner with Aera TechLabs R&D engineers to prototype, test, and deploy intelligent hardware solutions.
          </p>
          <NeonButton href="/contact" variant="primary" size="lg">
            Propose experimental project →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
