"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ProductCard } from "@/components/ui/ProductCard";
import { productsData } from "@/components/sections/Products";
import { Search } from "lucide-react";

const categories = ["All", "AI system", "Healthtech", "Emergency system", "Intelligent system", "Software", "AI / Fashion tech"];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = productsData.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto space-y-12 relative z-10">

        {/* Header */}
        <motion.div
          className="space-y-4 max-w-3xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionLabel number="02" title="Systems catalog" />
          <h1 className="text-5xl sm:text-7xl font-black font-fraunces tracking-tight text-white leading-tight">
            Aera Systems.
          </h1>
          <p className="text-stone-400 font-inter text-base sm:text-lg">
            Explore Aera TechLabs' full suite of production and experimental intelligence systems, autonomous hardware platforms, and software solutions.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 p-6 bg-neutral-950 border border-white/10">

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-inter tracking-wider transition-all duration-300 ${
                  selectedCategory === cat
                    ? "bg-white text-black font-bold border border-white"
                    : "bg-black text-stone-400 border border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search systems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black border border-white/10 focus:border-white/40 text-xs font-inter text-white pl-9 pr-4 py-2 focus:outline-none transition-colors"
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
          <div className="text-center py-16 border border-dashed border-white/10 font-inter text-stone-500">
            No systems match your search.
          </div>
        )}

      </div>
    </div>
  );
}
