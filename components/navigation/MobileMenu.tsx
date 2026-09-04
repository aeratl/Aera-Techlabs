"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { NeonButton } from "../ui/NeonButton";
import { InstagramIcon, LinkedInIcon } from "../ui/SocialIcons";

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

      <div className="pt-6 border-t border-white/10 space-y-4">
        <NeonButton href="/contact" onClick={onClose} className="w-full">
          Contact →
        </NeonButton>

        <div className="flex items-center justify-center gap-4 pt-1">
          <a
            href="https://www.instagram.com/theaera.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-10 h-10 rounded-xl bg-neutral-950 border border-white/10 flex items-center justify-center text-stone-400 hover:text-white hover:border-white/30 transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/company/aera-techlabs/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-xl bg-neutral-950 border border-white/10 flex items-center justify-center text-stone-400 hover:text-white hover:border-white/30 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:aera.team@gmail.com"
            aria-label="Email"
            className="w-10 h-10 rounded-xl bg-neutral-950 border border-white/10 flex items-center justify-center text-stone-400 hover:text-white hover:border-white/30 transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};
