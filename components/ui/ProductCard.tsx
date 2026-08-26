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
            className="relative h-full bg-[#05070a] border border-zinc-800 p-6 md:p-8 transition-all duration-500 group-hover:border-[#00f0ff]/60 group-hover:bg-[#070b12] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col justify-between clip-corner-tl-br overflow-hidden"
            style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
          >
            {/* Top HUD Line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent group-hover:via-[#00f0ff]/80 transition-all duration-500" />

            {/* Top telemetry bar */}
            <div className="flex items-center justify-between mb-6" style={{ transform: "translateZ(30px)" }}>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-zinc-900/80 border border-zinc-800 group-hover:border-[#00f0ff]/30 text-[10px] font-mono text-[#00f0ff] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse" />
                {product.category}
              </div>

              <span className="font-mono text-xs text-zinc-600 group-hover:text-zinc-400">
                SYS-0{index + 1}
              </span>
            </div>

            {/* Main Card Content */}
            <div className="space-y-4 my-auto" style={{ transform: "translateZ(50px)" }}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 text-[#00f0ff] group-hover:border-[#00f0ff]/40 group-hover:bg-[#00f0ff]/10 transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-mono text-white group-hover:text-[#00f0ff] transition-colors duration-300 tracking-tight">
                  {product.name}
                </h3>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed group-hover:text-zinc-300 transition-colors">
                {product.description}
              </p>

              {product.specs && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {product.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-mono text-zinc-500 group-hover:text-zinc-400 bg-zinc-950 px-2 py-0.5 border border-zinc-800/80"
                    >
                      #{spec}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="pt-6 mt-6 border-t border-zinc-900 flex items-center justify-between" style={{ transform: "translateZ(20px)" }}>
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest group-hover:text-[#00f0ff] transition-colors flex items-center gap-1">
                {product.status || "SYSTEM DEPLOYED"}
              </span>

              <div className="w-8 h-8 rounded-none border border-zinc-800 flex items-center justify-center text-zinc-400 group-hover:border-[#00f0ff] group-hover:bg-[#00f0ff] group-hover:text-black transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>

            {/* Background Corner Technical Markers */}
            <span className="absolute bottom-1 right-1 w-2 h-2 border-b border-r border-zinc-700 group-hover:border-[#00f0ff] transition-colors" />
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
};
