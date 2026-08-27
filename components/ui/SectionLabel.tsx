"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionLabelProps {
  number?: string;
  title: string;
  className?: string;
  statusDot?: boolean;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  title,
  className = "",
  statusDot = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-3 px-3 py-1 bg-[#1a1410]/80 border border-[#d4a574]/20 rounded-full font-serif text-xs text-[#d4a574] uppercase tracking-widest ${className}`}
    >
      {statusDot && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4a574] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#d4a574]" />
        </span>
      )}

      {number && <span className="text-stone-500 font-bold">{number}</span>}
      {number && <span className="text-stone-700">/</span>}
      <span className="font-semibold text-[#f5efe6]/90">{title}</span>
    </motion.div>
  );
};
