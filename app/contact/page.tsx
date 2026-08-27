"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Send, CircleCheck as CheckCircle2, Radio, ArrowLeft, Hop as Home } from "lucide-react";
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
      <div className="max-w-6xl mx-auto space-y-16 relative z-10">

        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="05" title="Communications" />
          <h1 className="text-5xl sm:text-7xl font-black font-fraunces tracking-tight text-white leading-tight">
            Build something <br />
            <span className="text-stone-300">intelligent.</span>
          </h1>
          <p className="text-stone-400 font-inter text-base sm:text-lg">
            Have an idea, problem, or system you want to build? Initiate a direct transmission with our engineering architecture team.
          </p>
        </div>

        {/* Form & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Main Form (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-950 border border-white/10 p-8 clip-organic space-y-6">

            {isSent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4 font-inter"
              >
                <CheckCircle2 className="w-16 h-16 text-white mx-auto" />
                <h3 className="text-2xl font-bold text-white">
                  Message sent
                </h3>
                <p className="text-xs text-stone-400 font-inter max-w-md mx-auto">
                  Your message has been routed to our engineering queue. An architect will respond within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setIsSent(false);
                    setFormData({ name: "", email: "", company: "", projectType: "Artificial Intelligence", message: "" });
                  }}
                  className="mt-4 px-4 py-2 bg-black border border-white/10 text-xs text-stone-400 hover:border-white/30 hover:text-white transition-colors rounded-full"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 font-inter text-xs">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-stone-400 uppercase tracking-wider block">
                    Your name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white/40 text-sm text-white px-4 py-3 focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-stone-400 uppercase tracking-wider block">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@organization.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white/40 text-sm text-white px-4 py-3 focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label className="text-stone-400 uppercase tracking-wider block">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    placeholder="Organization name (optional)"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white/40 text-sm text-white px-4 py-3 focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {/* Project Type */}
                <div className="space-y-2">
                  <label className="text-stone-400 uppercase tracking-wider block">
                    Domain
                  </label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white/40 text-sm text-white px-4 py-3 focus:outline-none transition-colors rounded-lg"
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
                  <label className="text-stone-400 uppercase tracking-wider block">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your system requirements, physical constraints, or project vision..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black border border-white/10 focus:border-white/40 text-sm text-white px-4 py-3 focus:outline-none transition-colors rounded-lg"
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
                        <Radio className="w-4 h-4 animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      "Send transmission →"
                    )}
                  </NeonButton>
                </div>
              </form>
            )}

          </div>

          {/* Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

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

            {/* Direct Communication Channels */}
            <div className="bg-black border border-white/10 p-6 space-y-4 font-inter text-xs rounded-2xl">
              <h3 className="text-white font-bold uppercase tracking-wider">
                Direct channels
              </h3>

              <div className="space-y-3 text-stone-400">
                <div>
                  <span className="text-stone-500 block text-[10px] mb-0.5">Team</span>
                  <span className="text-stone-300">aeratl.team@gmail.com</span>
                </div>
                <div>
                  <span className="text-stone-500 block text-[10px] mb-0.5">CEO</span>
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
