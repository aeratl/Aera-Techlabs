"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "../ui/SectionLabel";
import { Cpu, Bot, Compass, Code, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { TiltCard } from "../ui/TiltCard";

const techItems = [
  {
    number: "01",
    title: "Artificial intelligence",
    description:
      "Intelligent systems capable of perception, reasoning and multi-agent decision making operating on edge hardware and cloud clusters.",
    icon: Cpu,
    tags: ["Neural Networks", "Computer Vision", "Agent Architecture"],
  },
  {
    number: "02",
    title: "Robotics",
    description:
      "Engineering bio-inspired robotic systems, soft exoskeleton dynamics, and precision mechatronics that operate reliably in the physical world.",
    icon: Bot,
    tags: ["Mechatronics", "Bio-Exoskeleton", "Embedded Control"],
  },
  {
    number: "03",
    title: "Autonomous systems",
    description:
      "Systems capable of sensing, mapping environments, understanding spatial context, and acting with minimal human intervention.",
    icon: Compass,
    tags: ["SLAM Navigation", "Sensor Fusion", "Real-time Telemetry"],
  },
  {
    number: "04",
    title: "Intelligent software",
    description:
      "Modern software platforms powered by AI, workflow automation, real-time sync, and connected cloud-edge infrastructure.",
    icon: Code,
    tags: ["Microservices", "Event-Driven", "High-Throughput"],
  },
];

export const TechnologySection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/8">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel number="01" title="Technology" />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-6xl font-black font-fraunces tracking-tight text-white leading-none"
            >
              Built for <br />
              <span className="text-stone-300">what&apos;s next.</span>
            </motion.h2>
          </div>

          <p className="text-stone-400 max-w-md font-inter text-sm sm:text-base leading-relaxed">
            Our multi-disciplinary engineering approach unifies hardware precision with neural software intelligence.
          </p>
        </div>

        {/* Grid of 4 Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techItems.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <TiltCard className="h-full" maxTilt={8}>
                <div className="group relative bg-neutral-950 border border-white/10 p-8 clip-organic hover:border-white/30 transition-all duration-500 hover:bg-neutral-900 flex flex-col justify-between min-h-[320px] h-full"
                  style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
                >
                  {/* Top Card Bar */}
                  <div className="flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
                    <span className="font-inter text-xl font-bold text-stone-700 group-hover:text-stone-400 transition-colors">
                      {item.number}
                    </span>

                    <div className="p-3 bg-white/5 border border-white/10 text-stone-300 group-hover:border-white/20 group-hover:text-white transition-all duration-300 rounded-lg">
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="my-6 space-y-3" style={{ transform: "translateZ(50px)" }}>
                    <h3 className="text-2xl font-fraunces font-bold text-white group-hover:text-stone-200 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-400 leading-relaxed font-inter">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer with Tags and Arrow */}
                  <div className="pt-4 border-t border-white/8 flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-inter text-stone-500 bg-black px-2 py-0.5 border border-white/10 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/technology"
                      className="p-2 text-stone-500 group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
