"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Terminal, Send, CheckCircle2, ShieldCheck, Wifi, Radio, ArrowLeft, Home } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Artificial Intelligence",
    message: "",
  });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);

    setTimeout(() => {
      setIsTransmitting(false);
      setIsSent(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      {/* HUD Background Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="05" title="COMMUNICATIONS TERMINAL" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight">
            BUILD SOMETHING <br />
            <span className="text-[#00f0ff] glow-cyan">INTELLIGENT.</span>
          </h1>
          <p className="text-zinc-300 font-sans text-base sm:text-lg">
            Have an idea, problem, or system you want to build? Initiate a direct transmission with our engineering architecture team.
          </p>
        </div>

        {/* Form & Terminal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Futuristic Transmission Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-6 box-glow-cyan">
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#00f0ff]">
                <Terminal className="w-4 h-4" />
                <span>SECURE TRANSMISSION PROTOCOL</span>
              </div>
              <span className="text-zinc-500">AES-256 ENCRYPTED</span>
            </div>

            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4 font-mono"
              >
                <CheckCircle2 className="w-16 h-16 text-[#00f0ff] mx-auto animate-bounce" />
                <h3 className="text-2xl font-bold text-white uppercase">
                  TRANSMISSION SUCCESSFUL
                </h3>
                <p className="text-xs text-zinc-400 font-sans max-w-md mx-auto">
                  Your encrypted message packet has been routed to our core systems engineering queue. An architect will respond within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSent(false);
                    setFormData({ name: "", email: "", company: "", projectType: "Artificial Intelligence", message: "" });
                  }}
                  className="mt-4 px-4 py-2 bg-zinc-900 border border-zinc-700 text-xs text-[#00f0ff] hover:border-[#00f0ff]"
                >
                  SEND NEW TRANSMISSION
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-mono text-xs">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-zinc-400 uppercase tracking-wider block">
                    01 / OPERATOR NAME *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-sm text-white px-4 py-3 focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-zinc-400 uppercase tracking-wider block">
                    02 / TRANSMISSION EMAIL *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="operator@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-sm text-white px-4 py-3 focus:outline-none transition-colors"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label className="text-zinc-400 uppercase tracking-wider block">
                    03 / COMPANY / ORGANIZATION
                  </label>
                  <input
                    type="text"
                    placeholder="Organization name (optional)"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-sm text-white px-4 py-3 focus:outline-none transition-colors"
                  />
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label className="text-zinc-400 uppercase tracking-wider block">
                    04 / DOMAIN / SYSTEM CATEGORY
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-sm text-white px-4 py-3 focus:outline-none transition-colors"
                  >
                    <option value="Artificial Intelligence">Artificial Intelligence & Agent Matrix</option>
                    <option value="Robotics & Mechatronics">Robotics & Mechatronics</option>
                    <option value="Autonomous Systems">Autonomous Systems & SLAM</option>
                    <option value="Aera Respiratory Sensor / HealthTech">Aera Respiratory Sensor / HealthTech Systems</option>
                    <option value="Custom Hardware R&D">Custom Hardware & R&D Innovation</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-zinc-400 uppercase tracking-wider block">
                    05 / TRANSMISSION SPECIFICATION *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your system requirements, physical constraints, or project vision..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-sm text-white px-4 py-3 focus:outline-none transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <NeonButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    {isTransmitting ? (
                      <span className="flex items-center gap-2">
                        <Radio className="w-4 h-4 animate-spin text-black" />
                        ENCRYPTING PACKET...
                      </span>
                    ) : (
                      "SEND TRANSMISSION →"
                    )}
                  </NeonButton>
                </div>
              </form>
            )}

          </div>

          {/* Telemetry Sidebar & Direct Contact Info (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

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
            
            {/* Terminal Status Card */}
            <div className="bg-[#05070a] border border-zinc-800 p-6 clip-corner-tl-br space-y-4">
              <h3 className="text-xs font-mono text-[#00f0ff] uppercase tracking-widest">
                // SYSTEM UPLINK STATUS
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-3 bg-black border border-zinc-900">
                  <span className="text-zinc-500">SIGNAL RELAY:</span>
                  <span className="text-[#00f0ff] font-bold">100% NOMINAL</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-black border border-zinc-900">
                  <span className="text-zinc-500">QUEUE RESPONSE TIME:</span>
                  <span className="text-white font-bold">&lt; 24 HOURS</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-black border border-zinc-900">
                  <span className="text-zinc-500">SECURITY PROTOCOL:</span>
                  <span className="text-white font-bold">ZERO-TRUST</span>
                </div>
              </div>
            </div>

            {/* Direct Communication Channels */}
            <div className="bg-black border border-zinc-800 p-6 space-y-4 font-mono text-xs">
              <h3 className="text-white font-bold uppercase tracking-wider">
                DIRECT CHANNELS
              </h3>

              <div className="space-y-2 text-zinc-400">
                <div>
                  <span className="text-zinc-600 block text-[10px]">TEAM TRANSMISSIONS:</span>
                  <span className="text-[#00f0ff]">aeratl.team@gmail.com</span>
                </div>
                <div>
                  <span className="text-zinc-600 block text-[10px]">OFFICIAL / CEO OFFICE:</span>
                  <span className="text-white">aeraceo@gmail.com</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
