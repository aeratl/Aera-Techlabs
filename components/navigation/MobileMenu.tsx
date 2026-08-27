"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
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
      className="fixed inset-0 z-40 bg-[#1a1410]/95 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 border-b border-[#d4a574]/30 md:hidden"
    >
      <div className="absolute inset-0 canvas-texture opacity-20 pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-stone-800 text-xs font-serif text-stone-500">
          <span>AERA / NAVIGATION</span>
          <span className="text-[#d4a574]">✦ MENU ACTIVE</span>
        </div>

        <nav className="space-y-4">
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={onClose}
                className="group flex items-center justify-between p-4 bg-stone-950 border border-stone-800 hover:border-[#d4a574] transition-all rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <span className="font-serif text-xs text-stone-600">0{idx + 1}</span>
                  <span
                    className={`font-serif text-xl uppercase tracking-wider ${
                      isActive ? "text-[#d4a574] font-bold" : "text-[#f5efe6]"
                    }`}
                  >
                    {link.name}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-stone-600 group-hover:text-[#d4a574] group-hover:translate-x-1 transition-all" />
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="relative z-10 pt-6 border-t border-stone-900 space-y-4">
        <NeonButton href="/contact" onClick={onClose} className="w-full">
          SEND TRANSMISSION →
        </NeonButton>

        <div className="flex items-center justify-between text-[11px] font-serif text-stone-600 pt-2">
          <span>AERA TECHLABS 2026</span>
          <span>HANDCRAFTED</span>
        </div>
      </div>
    </motion.div>
  );
};
