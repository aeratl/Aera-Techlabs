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
    title: "ARTIFICIAL INTELLIGENCE",
    description:
      "Intelligent systems capable of perception, reasoning and multi-agent decision making operating on edge hardware and cloud clusters.",
    icon: Cpu,
    tags: ["Neural Networks", "Computer Vision", "Agent Architecture"],
  },
  {
    number: "02",
    title: "ROBOTICS",
    description:
      "Engineering bio-inspired robotic systems, soft exoskeleton dynamics, and precision mechatronics that operate reliably in the physical world.",
    icon: Bot,
    tags: ["Mechatronics", "Bio-Exoskeleton", "Embedded Control"],
  },
  {
    number: "03",
    title: "AUTONOMOUS SYSTEMS",
    description:
      "Systems capable of sensing, mapping environments, understanding spatial context, and acting with minimal human intervention.",
    icon: Compass,
    tags: ["SLAM Navigation", "Sensor Fusion", "Real-time Telemetry"],
  },
  {
    number: "04",
    title: "INTELLIGENT SOFTWARE",
    description:
      "Modern software platforms powered by AI, workflow automation, real-time sync, and connected cloud-edge infrastructure.",
    icon: Code,
    tags: ["Microservices", "Event-Driven", "High-Throughput"],
  },
];

export const TechnologySection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1410]">
      <div className="max-w-7xl mx-auto space-y-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-900">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel number="01" title="TECHNOLOGY" statusDot />
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-[#f5efe6] uppercase leading-none"
            >
              BUILT FOR <br />
              <span className="text-[#d4a574] glow-gold">WHAT'S NEXT.</span>
            </motion.h2>
          </div>

          <p className="text-stone-400 max-w-md font-sans text-sm sm:text-base leading-relaxed">
            Our multi-disciplinary engineering approach unifies hardware precision with neural software intelligence.
          </p>
        </div>

        {/* Grid of 4 Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {techItems.map((item, idx) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <TiltCard className="h-full" maxTilt={8}>
                <div className="group relative bg-[#2a2018] border border-stone-800 p-8 clip-organic hover:border-[#d4a574]/70 transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,165,116,0.15)] flex flex-col justify-between min-h-[320px] h-full"
                  style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
                >
                  {/* Top Card Bar */}
                  <div className="flex items-center justify-between" style={{ transform: "translateZ(30px)" }}>
                    <span className="font-serif text-xl font-bold text-stone-600 group-hover:text-[#d4a574] transition-colors">
                      {item.number}
                    </span>

                    <div className="p-3 bg-stone-900 border border-stone-800 text-[#d4a574] group-hover:border-[#d4a574] group-hover:bg-[#d4a574]/10 transition-all duration-300 rounded-lg">
                      <item.icon className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="my-6 space-y-3" style={{ transform: "translateZ(50px)" }}>
                    <h3 className="text-2xl font-serif font-bold text-[#f5efe6] uppercase group-hover:text-[#d4a574] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-stone-400 leading-relaxed font-sans">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer with Tags and Arrow */}
                  <div className="pt-4 border-t border-stone-900 flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-serif text-stone-500 bg-stone-950 px-2 py-0.5 border border-stone-800 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/technology"
                      className="p-2 text-stone-500 group-hover:text-[#d4a574] transition-colors"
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
