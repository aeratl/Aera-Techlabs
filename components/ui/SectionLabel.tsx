"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionLabelProps {
  number?: string;
  title: string;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  title,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`inline-flex items-center gap-3 px-3 py-1 bg-white/5 border border-white/10 rounded-full font-inter text-xs text-stone-400 uppercase tracking-widest ${className}`}
    >
      {number && <span className="text-stone-500 font-bold">{number}</span>}
      {number && <span className="text-stone-700">/</span>}
      <span className="font-semibold text-white/80">{title}</span>
    </motion.div>
  );
};
