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
      className={`inline-flex items-center gap-3 px-3 py-1 bg-black/80 border border-[#00f0ff]/20 rounded-none font-mono text-xs text-[#00f0ff] uppercase tracking-widest ${className}`}
    >
      {statusDot && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]" />
        </span>
      )}

      {number && <span className="text-zinc-500 font-bold">{number}</span>}
      {number && <span className="text-zinc-700">/</span>}
      <span className="font-semibold text-white/90">{title}</span>
    </motion.div>
  );
};
