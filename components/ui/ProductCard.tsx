"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, Activity, ShieldAlert, Compass, Layers, Sprout, Shirt } from "lucide-react";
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
  tryon: Shirt,
};

export const ProductCard: React.FC<{ product: ProductProps; index?: number }> = ({
  product,
  index = 0,
}) => {
  const IconComponent = iconMap[product.id] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <TiltCard className="h-full" maxTilt={8}>
        <Link href={product.href} className="group block relative h-full">
          <div
            className="relative h-full bg-neutral-950 border border-white/10 p-6 md:p-8 transition-all duration-500 group-hover:border-white/30 group-hover:bg-neutral-900 flex flex-col justify-between clip-organic overflow-hidden"
            style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d" }}
          >
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/20 transition-all duration-500" />

            {/* Top category bar */}
            <div className="flex items-center justify-between mb-6" style={{ transform: "translateZ(30px)" }}>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-black border border-white/10 group-hover:border-white/20 text-[10px] font-inter text-stone-400 uppercase tracking-wider rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                {product.category}
              </div>

              <span className="font-inter text-xs text-stone-500 group-hover:text-stone-400">
                0{index + 1}
              </span>
            </div>

            {/* Main Card Content */}
            <div className="space-y-4 my-auto" style={{ transform: "translateZ(50px)" }}>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 text-stone-300 group-hover:border-white/20 group-hover:text-white transition-all duration-300 rounded-lg">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold font-fraunces text-white group-hover:text-stone-200 transition-colors duration-300 tracking-tight">
                  {product.name}
                </h3>
              </div>

              <p className="text-sm text-stone-400 leading-relaxed group-hover:text-stone-300 transition-colors font-inter">
                {product.description}
              </p>

              {product.specs && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {product.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-inter text-stone-500 group-hover:text-stone-400 bg-black px-2 py-0.5 border border-white/10 rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Card Footer */}
            <div className="pt-6 mt-6 border-t border-white/8 flex items-center justify-end" style={{ transform: "translateZ(20px)" }}>
              <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-stone-400 group-hover:border-white/30 group-hover:bg-white group-hover:text-black transition-all duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Link>
      </TiltCard>
    </motion.div>
  );
};
