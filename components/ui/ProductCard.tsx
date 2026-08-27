"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Activity, ShieldAlert, Compass, Layers, Sprout } from "lucide-react";
import { TiltCard } from "./TiltCard";

export interface ProductProps {
  id: string;
  name: string;
  category: string;
  description: string;
  href: string;
  iconName?: string;
  specs?: string[];
  status?: string;
}

const iconMap: Record<string, React.ElementType> = {
  aeira: Cpu,
  pulmoguard: Activity,
  lifeguard: ShieldAlert,
  vea: Compass,
  office: Layers,
  drsage: Sprout,
};

export const ProductCard: React.FC<{ product: ProductProps; index?: number }> = ({
  product,
  index = 0,
}) => {
  const IconComponent = iconMap[product.id] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <TiltCard className="h-full" maxTilt={8}>
        <Link href={product.href} className="group block relative h-full">
          <div
            className="relative h-full bg-[#2a2018] border border-stone-800 p-6 md:p-8 transition-all duration-500 group-hover:border-[#d4a574]/60 group-hover:bg-[#2e231a] group-hover:shadow-[0_0_30px_rgba(212,165,116,0.15)] flex flex-col justify-between clip-organic overflow-hidden"
            style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-stone-800 to-transparent group-hover:via-[#d4a574]/80 transition-all duration-500" />

            {/* Top category bar */}
            <div className="flex items-center justify-between mb-6" style={{ transform: "translateZ(30px)" }}>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-stone-900/80 border border-stone-800 group-hover:border-[#d4a574]/30 text-[10px] font-serif text-[#d4a574] uppercase tracking-wider rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4a574] animate-pulse" />
                {product.category}
              </div>

              <span className="font-serif text-xs text-stone-600 group-hover:text-stone-400">
                0{index + 1}
              </span>
            </div>

            {/* Main Card Content */}
            <div className="space-y-4 my-auto" style={{ transform: "translateZ(50px)" }}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-stone-900 border border-stone-800 text-[#d4a574] group-hover:border-[#d4a574]/40 group-hover:bg-[#d4a574]/10 transition-all duration-300 rounded-lg">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-[#f5efe6] group-hover:text-[#d4a574] transition-colors duration-300 tracking-tight">
                  {product.name}
                </h3>
              </div>

              <p className="text-sm text-stone-400 leading-relaxed group-hover:text-stone-300 transition-colors">
                {product.description}
              </p>

              {product.specs && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {product.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-serif text-stone-500 group-hover:text-stone-400 bg-stone-950 px-2 py-0.5 border border-stone-800/80 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="pt-6 mt-6 border-t border-stone-900 flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
              <span className="text-xs font-serif text-stone-500 uppercase tracking-widest group-hover:text-[#d4a574] transition-colors flex items-center gap-1">
                {product.status || "CRAFTED WITH CARE"}
              </span>

              <div className="w-8 h-8 rounded-full border border-stone-800 flex items-center justify-center text-stone-400 group-hover:border-[#d4a574] group-hover:bg-[#d4a574] group-hover:text-[#1a1410] transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            {/* Background Corner Flourish */}
            <span className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-stone-700 group-hover:border-[#d4a574] transition-colors" />
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
};
