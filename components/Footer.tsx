"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-black border-t border-white/8 pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-stone-400">
      <div className="relative z-10 max-w-7xl mx-auto space-y-12">
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/8">

          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/aera_logo.jpeg"
                alt="Aera TechLabs"
                width={40}
                height={40}
                className="w-10 h-10 object-contain rounded-lg"
              />
            </Link>
            <p className="text-sm text-stone-400 font-inter max-w-sm leading-relaxed">
              Engineering intelligent systems for the real world. Unifying artificial intelligence, bio-robotics, autonomous navigation, and intelligent software platforms.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 font-inter text-sm">
            <div className="space-y-3">
              <span className="text-xs text-stone-500 uppercase tracking-widest block">
                NAVIGATION
              </span>
              <ul className="space-y-2">
                <li>
                  <Link href="/technology" className="hover:text-white transition-colors">
                    Technology
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-white transition-colors">
                    Systems
                  </Link>
                </li>
                <li>
                  <Link href="/innovation" className="hover:text-white transition-colors">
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
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Aera
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-4 font-inter text-xs">
            <span className="text-xs text-stone-500 uppercase tracking-widest block">
              Contact
            </span>
            <div className="space-y-3">
              <p className="text-stone-400 text-sm font-inter">
                Ready for project inquiries and partnerships.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-white hover:text-stone-300 font-inter text-sm font-medium transition-colors"
              >
                Get in touch <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-inter text-stone-500">
          <div>
            © 2026 Aera TechLabs. All rights reserved.
          </div>

          <div className="uppercase tracking-wider text-[11px]">
            AI / ROBOTICS / AUTONOMY / SOFTWARE
          </div>

          <button
            onClick={scrollToTop}
            className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
          >
            TOP ▲
          </button>
        </div>
      </div>
    </footer>
  );
};
