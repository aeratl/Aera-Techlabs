"use client";

import React from "react";
import { SectionLabel } from "../ui/SectionLabel";
import { ProductCard, ProductProps } from "../ui/ProductCard";

export const productsData: ProductProps[] = [
  {
    id: "aeira",
    name: "Aeira",
    category: "AI SYSTEM",
    description: "Aera's intelligent AI ecosystem, multi-modal reasoning engine, and multi-agent neural architecture.",
    href: "/products/aeira",
    specs: ["Multi-Agent", "Neural Engine", "Edge AI"],
    status: "SYSTEM OPERATIONAL",
  },

  {
    id: "lifeguard",
    name: "Aera LifeGuard",
    category: "EMERGENCY SYSTEM",
    description: "An intelligent automated emergency assistance platform with real-time hazard detection and rapid response dispatch.",
    href: "/products/lifeguard",
    specs: ["Hazard AI", "Rapid Dispatch", "Telemetry"],
    status: "ACTIVE DEPLOYMENT",
  },
  {
    id: "vea",
    name: "Aera Vea",
    category: "INTELLIGENT SYSTEM",
    description: "AI-powered venue assistance, spatial intelligence, and indoor dynamic navigation for smart environments.",
    href: "/products/vea",
    specs: ["Spatial AI", "LiDAR Mapping", "Smart Venues"],
    status: "SYSTEM ONLINE",
  },
  {
    id: "office",
    name: "Aera Office",
    category: "SOFTWARE",
    description: "A connected workspace, task automation, and ambient intelligence productivity platform for modern teams.",
    href: "/products/office",
    specs: ["Workflow AI", "Team Mesh", "Cloud Hub"],
    status: "ENTERPRISE READY",
  },
  {
    id: "drsage",
    name: "Dr. Sage",
    category: "AI / AGRITECH",
    description: "Intelligent plant biometrics monitoring, disease detection, and precision agritech assistance platform.",
    href: "/products/aeira",
    specs: ["Plant Health AI", "Soil Telemetry", "Agritech ML"],
    status: "PILOT DEPLOYMENT",
  },
];

export const ProductsSection: React.FC = () => {
  return (
    <section id="systems" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#1a1410] border-t border-stone-900">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-stone-900">
          <div className="space-y-4 max-w-2xl">
            <SectionLabel number="02" title="SYSTEMS" statusDot />
            <h2 className="text-4xl sm:text-6xl font-black font-serif tracking-tight text-[#f5efe6] uppercase leading-none">
              AERA <br />
              <span className="text-[#d4a574] glow-gold">SYSTEMS.</span>
            </h2>
          </div>

          <p className="text-stone-400 max-w-md font-sans text-sm sm:text-base leading-relaxed">
            Purpose-built technology applications solving real-world challenges across healthcare, robotics, emergency response, and workspace intelligence.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productsData.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
};
