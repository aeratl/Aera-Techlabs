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
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-10 px-6 border-b border-white/10 md:hidden"
    >
      <nav className="space-y-3">
        {navLinks.map((link, idx) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="group flex items-center justify-between p-4 bg-neutral-950 border border-white/10 hover:border-white/30 transition-all rounded-2xl"
            >
              <div className="flex items-center gap-4">
                <span className="font-inter text-xs text-stone-600">0{idx + 1}</span>
                <span
                  className={`font-fraunces text-xl ${
                    isActive ? "text-white font-bold" : "text-white/80"
                  }`}
                >
                  {link.name}
                </span>
              </div>
              <ArrowRight
                className={`w-5 h-5 group-hover:translate-x-1 transition-all ${
                  isActive ? "text-white" : "text-stone-500 group-hover:text-white"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      <div className="pt-6 border-t border-white/10">
        <NeonButton href="/contact" onClick={onClose} className="w-full">
          Contact →
        </NeonButton>
      </div>
    </motion.div>
  );
};
