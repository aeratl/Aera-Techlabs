"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { ArrowRight, Bot, Activity, Cpu } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "../ui/TiltCard";

const workflowSteps = [
  { step: "01", name: "Idea", desc: "Formulating physical & computational hypotheses." },
  { step: "02", name: "Design", desc: "CAD mechanical modeling & electrical schematics." },
  { step: "03", name: "Prototype", desc: "3D additive manufacturing & circuit synthesis." },
  { step: "04", name: "Intelligence", desc: "Embedded neural inference & ROS2 integration." },
  { step: "05", name: "Deployment", desc: "Real-world physical field validation." },
];

const projects = [
  {
    title: "Soft Exoskeleton System",
    category: "Bio-robotics & mechatronics",
    desc: "Ergonomic muscle augmentation wearable utilizing soft pneumatic actuators and dynamic intention prediction ML models.",
    icon: Bot,
    status: "Biomechanical trial",
  },
  {
    title: "Aera Respiratory Sensor",
    category: "Healthtech biometrics",
    desc: "Continuous respiratory wave analysis detecting acoustic lung anomalies before critical onset.",
    icon: Activity,
    status: "Production stage",
  },
  {
    title: "Aeira Neural Agent Matrix",
    category: "Embedded AI core",
    desc: "Distributed lightweight LLM reasoning engine optimized for micro-controller zero-cloud execution.",
    icon: Cpu,
    status: "Live core",
  },
];

export const InnovationSection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black border-t border-white/8">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* Section Header & Large Statement */}
        <div className="space-y-6">
          <SectionLabel number="03" title="Innovation lab" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black font-fraunces tracking-tight text-white leading-tight"
          >
            We don&apos;t just build software.<span className="text-stone-300">.</span> <br />
            <span className="text-stone-300">We engineer systems.</span>
          </motion.h2>

          <p className="max-w-3xl text-stone-400 font-inter text-base sm:text-lg leading-relaxed">
            Inside the Aera R&D Lab, we bridge physical mechanical engineering with artificial intelligence algorithms to build tangible technology solutions.
          </p>
        </div>

        {/* R&D Workflow Visualization */}
        <div className="space-y-6">
          <h3 className="text-xs font-inter text-stone-500 uppercase tracking-widest">
            Innovation pipeline
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflowSteps.map((ws, i) => (
              <motion.div
                key={ws.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative bg-black border border-white/10 p-5 clip-organic space-y-3 group hover:border-white/30 hover:bg-white/[0.03] transition-all duration-300"
              >
                <div className="flex items-center justify-between font-inter text-xs text-stone-500">
                  <span className="text-stone-400 font-bold">{ws.step}</span>
                  {i < workflowSteps.length - 1 && (
                    <ArrowRight className="hidden lg:block w-4 h-4 text-stone-700 group-hover:text-stone-400" />
                  )}
                </div>
                <h4 className="font-fraunces text-lg font-bold text-white group-hover:text-stone-300">
                  {ws.name}
                </h4>
                <p className="text-xs text-stone-400 font-inter">
                  {ws.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Selected Experimental R&D Projects */}
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-inter text-stone-500 uppercase tracking-widest">
              Featured projects
            </h3>

            <Link href="/innovation" className="text-xs font-inter text-stone-400 hover:text-white flex items-center gap-1 transition-colors">
              View lab archive →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <motion.div
                key={proj.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltCard className="h-full" maxTilt={8}>
                  <div className="bg-neutral-950 border border-white/10 p-6 clip-organic hover:border-white/30 hover:bg-neutral-900 transition-all duration-300 flex flex-col justify-between h-full"
                    style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
                  >
                    <div className="space-y-4" style={{ transform: "translateZ(40px)" }}>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-inter text-stone-400 bg-black px-2 py-0.5 border border-white/10 uppercase tracking-wider rounded-full">
                          {proj.category}
                        </span>
                        <proj.icon className="w-5 h-5 text-stone-400" />
                      </div>

                      <h4 className="text-xl font-fraunces font-bold text-white tracking-tight">
                        {proj.title}
                      </h4>

                      <p className="text-xs text-stone-400 leading-relaxed font-inter">
                        {proj.desc}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-white/8 flex items-center justify-end text-[11px] font-inter">
                      <span className="text-stone-400">{proj.status}</span>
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
