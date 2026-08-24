"use client";

import { Hero } from "@/components/hero/Hero";
import { AeraCore } from "@/components/hero/AeraCore";
import { TechnologySection } from "@/components/sections/Technology";
import { ProductsSection } from "@/components/sections/Products";
import { ArchitectureMap } from "@/components/sections/ArchitectureMap";
import { InnovationSection } from "@/components/sections/Innovation";
import { AboutPreview } from "@/components/sections/AboutPreview";

export default function HomePage() {
  return (
    <div className="relative bg-black text-white">
      <Hero />
      <AeraCore />
      <TechnologySection />
      <ProductsSection />
      <ArchitectureMap />
      <InnovationSection />
      <AboutPreview />
    </div>
  );
}
