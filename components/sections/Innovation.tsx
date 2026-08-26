"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { ArrowRight, Bot, Activity, Cpu } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "../ui/TiltCard";

const workflowSteps = [
  { step: "01", name: "IDEA", desc: "Formulating physical & computational hypotheses." },
  { step: "02", name: "DESIGN", desc: "CAD mechanical modeling & electrical schematics." },
  { step: "03", name: "PROTOTYPE", desc: "3D additive manufacturing & circuit synthesis." },
  { step: "04", name: "INTELLIGENCE", desc: "Embedded neural inference & ROS2 integration." },
  { step: "05", name: "DEPLOYMENT", desc: "Real-world physical field validation." },
];

const projects = [
  {
    title: "Soft Exoskeleton System",
    category: "BIO-ROBOTICS & MECHATRONICS",
    desc: "Ergonomic muscle augmentation wearable utilizing soft pneumatic actuators and dynamic intention prediction ML models.",
    icon: Bot,
    status: "BIOMECHANICAL TRIAL",
  },
  {
    title: "Aera Respiratory Sensor",
    category: "HEALTHTECH BIOMETRICS",
    desc: "Continuous respiratory wave analysis detecting acoustic lung anomalies before critical onset.",
    icon: Activity,
    status: "PRODUCTION STAGE",
  },
  {
    title: "Aeira Neural Agent Matrix",
    category: "EMBEDDED AI CORE",
    desc: "Distributed lightweight LLM reasoning engine optimized for micro-controller zero-cloud execution.",
    icon: Cpu,
    status: "LIVE CORE",
  },
];

export const InnovationSection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#020305] border-t border-zinc-900">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* Section Header & Large Statement */}
        <div className="space-y-6">
          <SectionLabel number="03" title="INNOVATION LAB" statusDot />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight"
          >
            WE DON'T JUST BUILD SOFTWARE<span className="text-[#00f0ff]">.</span> <br />
            <span className="text-[#00f0ff] glow-cyan">WE ENGINEER SYSTEMS.</span>
          </motion.h2>

          <p className="max-w-3xl text-zinc-400 font-sans text-base sm:text-lg leading-relaxed">
            Inside the Aera R&D Lab, we bridge physical mechanical engineering with artificial intelligence algorithms to build tangible technology solutions.
          </p>
        </div>

        {/* R&D Workflow Visualization */}
        <div className="space-y-6">
          <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            // INNOVATION PIPELINE & WORKFLOW
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflowSteps.map((ws, i) => (
              <motion.div
                key={ws.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative bg-black border border-zinc-800 p-5 clip-corner-tl-br space-y-3 group hover:border-[#00f0ff]/60 hover:bg-[#00f0ff]/5 transition-all duration-300"
              >
                <div className="flex items-center justify-between font-mono text-xs text-zinc-600">
                  <span className="text-[#00f0ff] font-bold">{ws.step}</span>
                  {i < workflowSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-zinc-700 group-hover:text-[#00f0ff]" />
                  )}
                </div>
                <h4 className="font-mono text-lg font-bold text-white group-hover:text-[#00f0ff]">
                  {ws.name}
                </h4>
                <p className="text-xs text-zinc-400 font-sans">
                  {ws.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Selected Experimental R&D Projects */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
              // FEATURED EXPERIMENTAL PROJECTS & HARDWARE
            </h3>

            <Link href="/innovation" className="text-xs font-mono text-[#00f0ff] hover:underline flex items-center gap-1">
              VIEW LAB ARCHIVE →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <TiltCard className="h-full" maxTilt={8}>
                  <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br hover:border-[#00f0ff]/50 hover:bg-[#070b12] transition-all duration-300 flex flex-col justify-between h-full"
                    style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                  >
                    <div className="space-y-4" style={{ transform: "translateZ(40px)" }}>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-[#00f0ff] bg-zinc-950 px-2 py-0.5 border border-zinc-800 uppercase tracking-wider">
                          {proj.category}
                        </span>
                        <proj.icon className="w-5 h-5 text-zinc-400" />
                      </div>

                      <h4 className="text-xl font-mono font-bold text-white tracking-tight">
                        {proj.title}
                      </h4>

                      <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                        {proj.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-zinc-900 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-zinc-600">STATUS:</span>
                      <span className="text-[#00f0ff]">{proj.status}</span>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
