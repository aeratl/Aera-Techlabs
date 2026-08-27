"use client";

import { useState } from "react";
import { Hero } from "@/components/hero/Hero";
import { AeraCore } from "@/components/hero/AeraCore";
import { TechnologySection } from "@/components/sections/Technology";
import { ProductsSection } from "@/components/sections/Products";
import { ArchitectureMap } from "@/components/sections/ArchitectureMap";
import { InnovationSection } from "@/components/sections/Innovation";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Intro } from "@/components/ui/Intro";

export default function HomePage() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <div className="relative bg-black text-white">
      {!introDone && <Intro onDone={() => setIntroDone(true)} />}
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
