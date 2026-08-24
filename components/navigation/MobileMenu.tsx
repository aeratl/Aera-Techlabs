"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Terminal, Shield, ArrowRight } from "lucide-react";
import { NeonButton } from "../ui/NeonButton";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { name: string; href: string }[];
  pathname: string;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  onClose,
  navLinks,
  pathname,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: "-100%" }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 border-b border-[#00f0ff]/30 md:hidden"
    >
      {/* Background HUD Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-800 text-xs font-mono text-zinc-500">
          <span>AERA / SYSTEM NAVIGATION</span>
          <span className="text-[#00f0ff]">● MENU ACTIVE</span>
        </div>

        <nav className="space-y-4">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className="group flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 hover:border-[#00f0ff] transition-all"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-zinc-600">0{idx + 1}</span>
                  <span
                    className={`font-mono text-xl uppercase tracking-wider ${
                      isActive ? "text-[#00f0ff] font-bold" : "text-white"
                    }`}
                  >
                    {link.name}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-600 group-hover:text-[#00f0ff] group-hover:translate-x-1 transition-all" />
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="relative z-10 pt-6 border-t border-zinc-900 space-y-4">
        <NeonButton href="/contact" onClick={onClose} className="w-full">
          SEND TRANSMISSION →
        </NeonButton>

        <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600 pt-2">
          <span>AERA TECHLABS 2026</span>
          <span>SECURE HUD OPERATIONAL</span>
        </div>
      </div>
    </motion.div>
  );
};
