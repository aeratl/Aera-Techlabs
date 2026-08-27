"use client";

import React from "react";
import Link from "next/link";
import { Palette, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#1a1410] border-t border-stone-900 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-stone-400">
      <div className="absolute inset-0 canvas-texture opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-stone-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl font-black tracking-tighter text-[#f5efe6]">
                AERA<span className="text-[#d4a574] animate-pulse">.</span>
              </span>
            </Link>
            <p className="text-sm text-stone-400 font-sans max-w-sm leading-relaxed">
              Engineering intelligent systems for the real world. Unifying artificial intelligence, bio-robotics, autonomous navigation, and intelligent software platforms.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-950 border border-stone-800 text-xs font-serif text-[#d4a574] rounded-full">
              <span className="w-2 h-2 rounded-full bg-[#d4a574] animate-ping" />
              STUDIO STATUS: 100% NOMINAL
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 font-serif text-sm">
            <div className="space-y-3">
              <span className="text-xs text-stone-500 uppercase tracking-widest block">
                NAVIGATION
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/technology" className="hover:text-[#d4a574] transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-[#d4a574] transition-colors">
                    Systems
                  </Link>
                </li>
                <li>
                  <Link href="/innovation" className="hover:text-[#d4a574] transition-colors">
                    Innovation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-xs text-stone-500 uppercase tracking-widest block">
                COMPANY
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="hover:text-[#d4a574] transition-colors">
                    About Aera
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#d4a574] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Hub */}
          <div className="md:col-span-3 space-y-4 font-serif text-xs">
            <span className="text-xs text-stone-500 uppercase tracking-widest block">
              STUDIO COMMAND
            </span>
            <div className="bg-[#1a1410] border border-stone-800 p-4 clip-organic space-y-3">
              <div className="flex items-center gap-2 text-[#d4a574]">
                <Palette className="w-4 h-4" />
                <span>TRANSMISSION HUB</span>
              </div>
              <p className="text-stone-500 text-[11px]">
                Ready for project inquiries, partnerships, and hardware research.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-[#d4a574] hover:underline font-bold"
              >
                INITIATE CONTACT <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-serif text-stone-600">
          <div>
            © 2026 Aera TechLabs. All rights reserved.
          </div>

          <div className="text-stone-500 uppercase tracking-wider text-[11px]">
            AI / ROBOTICS / AUTONOMY / SOFTWARE
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-[#d4a574] transition-colors flex items-center gap-1 cursor-pointer"
          >
            TOP ▲
          </button>
        </div>
      </div>
    </footer>
  );
};
