"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Target, Eye, Shield, Cpu, Users, Terminal, Award, ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    role: "FOUNDER & CHIEF SYSTEMS INNOVATION OFFICER",
    name: "ADITHYAN V B",
    specialty: "Autonomous Systems & Systems Engineering",
    bio: "Pioneering the intersection of hardware dynamics and artificial intelligence platforms.",
  },
  {
    role: "CO-FOUNDER & CHIEF AI & AUTONOMY ENGINEER",
    name: "HIBA K V",
    specialty: "Neural Agent Architecture & Spatial AI",
    bio: "Leading research on zero-latency edge reasoning models and SLAM sensor fusion.",
  },
  {
    role: "CHIEF CREATIVE SYSTEMS ARCHITECT",
    name: "ATHULYA S T",
    specialty: "HUD Interfaces & Spatial UI/UX",
    bio: "Crafting futuristic control surfaces, tactical user interfaces, and telemetry visualizers.",
  },
  {
    role: "CHIEF INTELLIGENT SOFTWARE ARCHITECT",
    name: "ABISHEK",
    specialty: "Distributed Systems & ROS2 Middleware",
    bio: "Building high-throughput microservice pipelines connecting physical hardware to cloud nodes.",
  },
  {
    role: "DIGITAL SOLUTIONS WING",
    name: "KEERTHANA & SHAHMA NASRIN",
    specialty: "Digital Solutions & Platform Engineering",
    bio: "Driving digital transformation initiatives and building scalable solution architectures.",
  },
  {
    role: "INNOVATION & PRODUCT DEVELOPMENT WING",
    name: "ADITH",
    specialty: "Product Innovation & R&D",
    bio: "Transforming research breakthroughs into market-ready product solutions.",
  },
  {
    role: "COMMUNITY STRATEGY & ENGAGEMENT WING",
    name: "AJMAL & ADIL",
    specialty: "Community Building & Strategic Engagement",
    bio: "Building and nurturing the Aera ecosystem through strategic community-driven initiatives.",
  },
  {
    role: "CHIEF ARTIFICIAL INTELLIGENCE AGENT (CAIA)",
    name: "AEIRA",
    specialty: "AI Orchestration & Multi-Agent Neural Architecture",
    bio: "Aera's intelligent AI core — orchestrating multi-modal reasoning, autonomous inference, and distributed agent operations.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      {/* HUD Background Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-20 relative z-10">
        
        {/* Header */}
        <div className="space-y-6 max-w-4xl">
          <SectionLabel number="04" title="ABOUT AERA TECHLABS" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight">
            TECHNOLOGY <br />
            <span className="text-[#00f0ff] glow-cyan">WITHOUT LIMITS.</span>
          </h1>
          <p className="text-zinc-300 font-sans text-lg sm:text-xl leading-relaxed border-l-2 border-[#00f0ff] pl-4">
            Aera TechLabs is a technology and innovation company focused on developing intelligent software, autonomous systems, robotics and engineering technologies designed to solve real-world problems.
          </p>
        </div>

        {/* Back & Home Quick Nav */}
        <div className="flex items-center gap-3 font-mono text-xs">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#05070a] border border-zinc-800 text-zinc-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/60 transition-all duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            BACK
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2.5 bg-[#05070a] border border-zinc-800 text-zinc-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/60 transition-all duration-200"
          >
            <Home className="w-3.5 h-3.5" />
            HOME
          </Link>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4 box-glow-cyan">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-mono font-bold text-white uppercase">
                OUR MISSION
              </h2>
            </div>
            <p className="text-base text-zinc-300 font-sans leading-relaxed">
              Build technology that turns ambitious ideas into useful real-world systems. We believe in physical execution, deep-tech research, and rigorous engineering precision.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4 box-glow-cyan">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/30">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-mono font-bold text-white uppercase">
                OUR VISION
              </h2>
            </div>
            <p className="text-base text-zinc-300 font-sans leading-relaxed">
              Create intelligent systems that expand what people and machines can accomplish together, creating a safer, highly autonomous, and technologically advanced future.
            </p>
          </div>

        </div>

        {/* Core Principles */}
        <div className="space-y-6">
          <h2 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            // ENGINEERING PRINCIPLES
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-black border border-zinc-800 p-6 space-y-2">
              <span className="text-[#00f0ff] font-mono font-bold text-lg">01 / FIRST PRINCIPLES</span>
              <p className="text-xs text-zinc-400 font-sans">
                Deconstructing complex physical problems down to fundamental physics and mathematical truths.
              </p>
            </div>
            <div className="bg-black border border-zinc-800 p-6 space-y-2">
              <span className="text-[#00f0ff] font-mono font-bold text-lg">02 / UNIFIED HARDWARE-SOFTWARE</span>
              <p className="text-xs text-zinc-400 font-sans">
                Designing algorithms specifically optimized for the mechanical realities of physical hardware.
              </p>
            </div>
            <div className="bg-black border border-zinc-800 p-6 space-y-2">
              <span className="text-[#00f0ff] font-mono font-bold text-lg">03 / REAL-WORLD RELIABILITY</span>
              <p className="text-xs text-zinc-400 font-sans">
                Testing every line of code and mechatronic component against extreme stress conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Core Engineering Roster */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
            <div>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                LEADERSHIP & R&D
              </span>
              <h2 className="text-3xl font-mono font-bold text-white uppercase">
                CORE ENGINEERING ROSTER
              </h2>
            </div>
            <span className="text-xs font-mono text-[#00f0ff]">SYS_TEAM: ACTIVE</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((m, idx) => (
              <div
                key={m.role}
                className="bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-4 hover:border-[#00f0ff]/60 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#00f0ff] bg-zinc-950 px-2 py-0.5 border border-zinc-800 font-bold uppercase">
                    {m.role}
                  </span>
                  <span className="font-mono text-xs text-zinc-600">0{idx + 1}</span>
                </div>

                <h3 className="text-2xl font-mono font-bold text-white">
                  {m.name}
                </h3>

                <span className="text-xs font-mono text-zinc-400 block border-b border-zinc-900 pb-2">
                  SPECIALTY: {m.specialty}
                </span>

                <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Callout */}
        <div className="p-8 bg-[#05070a] border border-zinc-800 clip-corner-tl-br flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-mono font-bold text-white uppercase">
              JOIN OR PARTNER WITH AERA TECHLABS
            </h3>
            <p className="text-sm text-zinc-400 font-sans">
              We collaborate with research institutions, industrial partners, and ambitious engineers worldwide.
            </p>
          </div>

          <NeonButton href="/contact" variant="primary" size="lg">
            CONTACT TEAM →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
