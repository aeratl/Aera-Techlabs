"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { CircleCheck as CheckCircle2, Radio, ArrowLeft, Hop as Home, Mail, ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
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

  const getMailtoLink = () => {
    const subject = encodeURIComponent(`Inquiry: ${formData.projectType} - ${formData.name || "Partner"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || "N/A"}\nDomain: ${formData.projectType}\n\nMessage:\n${formData.message}`
    );
    return `mailto:aera.team@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);

    const mailtoUrl = getMailtoLink();

    // Trigger email client redirect
    try {
      window.location.href = mailtoUrl;
    } catch {
      // Fallback handled in confirmation UI
    }

    setTimeout(() => {
      setIsTransmitting(false);
      setIsSent(true);
    }, 1200);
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
                  Message transmission routed
                </h3>
                <p className="text-xs text-stone-400 font-inter max-w-md mx-auto leading-relaxed">
                  Your message has been redirected to our engineering queue at <span className="text-white font-medium">aera.team@gmail.com</span>. If your email client did not open automatically, click below to launch it directly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <a
                    href={getMailtoLink()}
                    className="px-5 py-2.5 bg-white text-black text-xs font-semibold hover:bg-stone-200 transition-colors rounded-full inline-flex items-center gap-2"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open in email client
                  </a>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFormData({ name: "", email: "", company: "", projectType: "Artificial Intelligence", message: "" });
                    }}
                    className="px-4 py-2.5 bg-black border border-white/10 text-xs text-stone-400 hover:border-white/30 hover:text-white transition-colors rounded-full cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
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
                        Routing to aera.team@gmail.com...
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
                className="flex items-center gap-2 px-4 py-2.5 bg-neutral-950 border border-white/10 text-stone-400 hover:text-white hover:border-white/30 transition-all duration-200 rounded-full cursor-pointer"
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

              <div className="space-y-3">
                {/* Team Email */}
                <a
                  href="mailto:aera.team@gmail.com"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-neutral-950 border border-white/10 hover:border-white/30 hover:bg-neutral-900 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px]">Team Inquiries</span>
                      <span className="text-white group-hover:text-stone-300 transition-colors font-medium">
                        aera.team@gmail.com
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-white transition-colors" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/theaera.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-neutral-950 border border-white/10 hover:border-white/30 hover:bg-neutral-900 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 group-hover:text-white transition-colors">
                      <InstagramIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px]">Instagram</span>
                      <span className="text-white group-hover:text-stone-300 transition-colors font-medium">
                        @theaera.in
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-white transition-colors" />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/aera-techlabs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-3.5 rounded-xl bg-neutral-950 border border-white/10 hover:border-white/30 hover:bg-neutral-900 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-stone-400 group-hover:text-white transition-colors">
                      <LinkedInIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-stone-500 block text-[10px]">LinkedIn</span>
                      <span className="text-white group-hover:text-stone-300 transition-colors font-medium">
                        Aera TechLabs
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-white transition-colors" />
                </a>

                {/* CEO Email */}
                <div className="p-3.5 rounded-xl bg-neutral-950 border border-white/5 space-y-1">
                  <span className="text-stone-500 block text-[10px]">Executive Contact</span>
                  <a
                    href="mailto:aeraceo@gmail.com"
                    className="text-stone-400 hover:text-white transition-colors font-medium block"
                  >
                    aeraceo@gmail.com
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
