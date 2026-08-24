"use client";

import React from "react";
import Link from "next/link";
import { Terminal, Shield, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#020305] border-t border-zinc-900 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-zinc-400">
      {/* HUD Background Grid */}
      <div className="absolute inset-0 hud-grid opacity-10 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-zinc-900">
          
          {/* Brand Info (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-mono text-3xl font-black tracking-tighter text-white">
                AERA<span className="text-[#00f0ff] animate-pulse">.</span>
              </span>
            </Link>
            <p className="text-sm text-zinc-400 font-sans max-w-sm leading-relaxed">
              Engineering intelligent systems for the real world. Unifying artificial intelligence, bio-robotics, autonomous navigation, and intelligent software platforms.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-950 border border-zinc-800 text-xs font-mono text-[#00f0ff]">
              <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
              SYSTEM STATUS: 100% NOMINAL
            </div>
          </div>

          {/* Navigation Links (4 cols) */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 font-mono text-sm">
            <div className="space-y-3">
              <span className="text-xs text-zinc-500 uppercase tracking-widest block">
                NAVIGATION
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/technology" className="hover:text-[#00f0ff] transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-[#00f0ff] transition-colors">
                    Systems
                  </Link>
                </li>
                <li>
                  <Link href="/innovation" className="hover:text-[#00f0ff] transition-colors">
                    Innovation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-xs text-zinc-500 uppercase tracking-widest block">
                COMPANY
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="hover:text-[#00f0ff] transition-colors">
                    About Aera
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#00f0ff] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Transmission Terminal (3 cols) */}
          <div className="md:col-span-3 space-y-4 font-mono text-xs">
            <span className="text-xs text-zinc-500 uppercase tracking-widest block">
              SYSTEM COMMAND
            </span>
            <div className="bg-black border border-zinc-800 p-4 clip-corner-tl-br space-y-3">
              <div className="flex items-center gap-2 text-[#00f0ff]">
                <Terminal className="w-4 h-4" />
                <span>TRANSMISSION HUB</span>
              </div>
              <p className="text-zinc-500 text-[11px]">
                Ready for project inquiries, partnerships, and hardware research.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-[#00f0ff] hover:underline font-bold"
              >
                INITIATE CONTACT <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Telemetry Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-600">
          <div>
            © 2026 Aera TechLabs. All rights reserved.
          </div>

          <div className="text-zinc-500 uppercase tracking-wider text-[11px]">
            AI / ROBOTICS / AUTONOMY / SOFTWARE
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-[#00f0ff] transition-colors flex items-center gap-1 cursor-pointer"
          >
            TOP OF SYSTEM ▲
          </button>
        </div>
      </div>
    </footer>
  );
};
