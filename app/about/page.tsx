"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Target, Eye, ArrowLeft, Hop as Home } from "lucide-react";
import Link from "next/link";

const teamMembers = [
  {
    role: "Founder & Chief Systems Innovation Officer",
    name: "Adithyan V B",
    specialty: "Autonomous Systems & Systems Engineering",
    bio: "Pioneering the intersection of hardware dynamics and artificial intelligence platforms.",
  },
  {
    role: "Co-founder & Chief AI & Autonomy Engineer",
    name: "Hiba K V",
    specialty: "Neural Agent Architecture & Spatial AI",
    bio: "Leading research on zero-latency edge reasoning models and SLAM sensor fusion.",
  },
  {
    role: "Chief Creative Systems Architect",
    name: "Athulya S T",
    specialty: "HUD Interfaces & Spatial UI/UX",
    bio: "Crafting futuristic control surfaces, tactical user interfaces, and telemetry visualizers.",
  },
  {
    role: "Chief Intelligent Software Architect",
    name: "Abishek",
    specialty: "Distributed Systems & ROS2 Middleware",
    bio: "Building high-throughput microservice pipelines connecting physical hardware to cloud nodes.",
  },
  {
    role: "Digital Solutions Wing",
    name: "Keerthana & Shahma Nasrin",
    specialty: "Digital Solutions & Platform Engineering",
    bio: "Driving digital transformation initiatives and building scalable solution architectures.",
  },
  {
    role: "Innovation & Product Development Wing",
    name: "Adith",
    specialty: "Product Innovation & R&D",
    bio: "Transforming research breakthroughs into market-ready product solutions.",
  },
  {
    role: "Community Strategy & Engagement Wing",
    name: "Ajmal & Adil",
    specialty: "Community Building & Strategic Engagement",
    bio: "Building and nurturing the Aera ecosystem through strategic community-driven initiatives.",
  },
  {
    role: "Chief Artificial Intelligence Agent (CAIA)",
    name: "Aeira",
    specialty: "AI Orchestration & Multi-Agent Neural Architecture",
    bio: "Aera's intelligent AI core — orchestrating multi-modal reasoning, autonomous inference, and distributed agent operations.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto space-y-20 relative z-10">

        {/* Header */}
        <div className="space-y-6 max-w-4xl">
          <SectionLabel number="04" title="About Aera Techlabs" />
          <h1 className="text-5xl sm:text-7xl font-black font-fraunces tracking-tight text-white leading-tight">
            Technology <br />
            <span className="text-white">without limits.</span>
          </h1>
          <p className="text-stone-300 font-inter text-lg sm:text-xl leading-relaxed border-l-2 border-white/20 pl-4">
            Aera TechLabs is a technology and innovation company focused on developing intelligent software, autonomous systems, robotics and engineering technologies designed to solve real-world problems.
          </p>
        </div>

        {/* Back & Home Quick Nav */}
        <div className="flex items-center gap-3 font-inter text-xs">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-950 border border-white/10 text-stone-400 hover:text-white hover:border-white/30 transition-all duration-200 rounded-full"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-4 py-2.5 bg-neutral-950 border border-white/10 text-stone-400 hover:text-white hover:border-white/30 transition-all duration-200 rounded-full"
          >
            <Home className="w-3.5 h-3.5" />
            Home
          </Link>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Mission */}
          <div className="bg-neutral-950 border border-white/10 p-8 clip-organic space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 text-stone-300 border border-white/10 rounded-lg">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-fraunces font-bold text-white">
                Our mission
              </h2>
            </div>
            <p className="text-base text-stone-300 font-inter leading-relaxed">
              Build technology that turns ambitious ideas into useful real-world systems. We believe in physical execution, deep-tech research, and rigorous engineering precision.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-neutral-950 border border-white/10 p-8 clip-organic space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/5 text-stone-300 border border-white/10 rounded-lg">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-fraunces font-bold text-white">
                Our vision
              </h2>
            </div>
            <p className="text-base text-stone-300 font-inter leading-relaxed">
              Create intelligent systems that expand what people and machines can accomplish together, creating a safer, highly autonomous, and technologically advanced future.
            </p>
          </div>

        </div>

        {/* Core Principles */}
        <div className="space-y-6">
          <h2 className="text-xs font-inter text-stone-500 uppercase tracking-widest">
            Engineering principles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-black border border-white/10 p-6 space-y-2 rounded-2xl">
              <span className="text-white font-inter font-bold text-lg">01 / First principles</span>
              <p className="text-xs text-stone-400 font-inter">
                Deconstructing complex physical problems down to fundamental physics and mathematical truths.
              </p>
            </div>
            <div className="bg-black border border-white/10 p-6 space-y-2 rounded-2xl">
              <span className="text-white font-inter font-bold text-lg">02 / Unified hardware-software</span>
              <p className="text-xs text-stone-400 font-inter">
                Designing algorithms specifically optimized for the mechanical realities of physical hardware.
              </p>
            </div>
            <div className="bg-black border border-white/10 p-6 space-y-2 rounded-2xl">
              <span className="text-white font-inter font-bold text-lg">03 / Real-world reliability</span>
              <p className="text-xs text-stone-400 font-inter">
                Testing every line of code and mechatronic component against extreme stress conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Core Engineering Roster */}
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-xs font-inter text-stone-500 uppercase tracking-widest block">
                Leadership & R&D
              </span>
              <h2 className="text-3xl font-fraunces font-bold text-white">
                Core engineering roster
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((m, idx) => (
              <div
                key={m.role}
                className="bg-neutral-950 border border-white/10 p-8 clip-organic space-y-4 hover:border-white/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-inter text-stone-400 bg-black px-2 py-0.5 border border-white/10 font-bold rounded-full">
                    {m.role}
                  </span>
                  <span className="font-inter text-xs text-stone-600">0{idx + 1}</span>
                </div>

                <h3 className="text-2xl font-fraunces font-bold text-white">
                  {m.name}
                </h3>

                <span className="text-xs font-inter text-stone-400 block border-b border-white/10 pb-2">
                  Specialty: {m.specialty}
                </span>

                <p className="text-xs text-stone-400 font-inter leading-relaxed">
                  {m.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Callout */}
        <div className="p-8 bg-neutral-950 border border-white/10 clip-organic flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-fraunces font-bold text-white">
              Join or partner with Aera Techlabs
            </h3>
            <p className="text-sm text-stone-400 font-inter">
              We collaborate with research institutions, industrial partners, and ambitious engineers worldwide.
            </p>
          </div>

          <NeonButton href="/contact" variant="primary" size="lg">
            Contact team →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
