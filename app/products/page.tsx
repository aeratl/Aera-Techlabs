"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/ui/ProductCard";
import { productsData } from "@/components/sections/Products";
import { Search, Filter } from "lucide-react";

const categories = ["ALL", "AI SYSTEM", "HEALTHTECH", "EMERGENCY SYSTEM", "INTELLIGENT SYSTEM", "SOFTWARE", "AI / AGRITECH"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = productsData.filter((p) => {
    const matchesCategory = selectedCategory === "ALL" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      {/* HUD Background Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="02" title="SYSTEMS CATALOG" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight">
            AERA <span className="text-[#00f0ff] glow-cyan">SYSTEMS.</span>
          </h1>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Explore Aera TechLabs' full suite of production and experimental intelligence systems, autonomous hardware platforms, and software solutions.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 p-6 bg-[#05070a] border border-zinc-800 clip-corner-tl-br">
          
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-mono tracking-wider transition-all duration-300 uppercase ${
                  selectedCategory === cat
                    ? "bg-[#00f0ff] text-black font-bold border border-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.4)]"
                    : "bg-black text-zinc-400 border border-zinc-800 hover:border-[#00f0ff]/50 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="SEARCH SYSTEMS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-zinc-800 focus:border-[#00f0ff] text-xs font-mono text-white pl-9 pr-4 py-2 focus:outline-none transition-colors"
            />
          </div>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 border border-dashed border-zinc-800 font-mono text-zinc-500">
            NO SYSTEMS MATCH THE QUERY METRICS.
          </div>
        )}

      </div>
    </div>
  );
}
