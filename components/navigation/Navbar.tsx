"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NeonButton } from "../ui/NeonButton";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Technology", href: "/technology" },
  { name: "Systems", href: "/products" },
  { name: "Innovation", href: "/innovation" },
  { name: "About", href: "/about" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1a1410]/85 backdrop-blur-md border-b border-[#d4a574]/20 shadow-[0_4px_20px_rgba(0,0,0,0.8)] py-3"
            : "bg-transparent border-b border-[#f5efe6]/5 py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2 relative">
            <span className="font-serif text-2xl font-black tracking-tighter text-[#f5efe6] group-hover:text-[#d4a574] transition-colors duration-300">
              AERA<span className="text-[#d4a574] animate-pulse">.</span>
            </span>
            <span className="hidden sm:inline-flex items-center text-[10px] font-serif text-stone-500 bg-stone-900 px-2 py-0.5 border border-stone-800 tracking-widest rounded-full">
              LABS
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-serif tracking-wide uppercase transition-all duration-300 ${
                    isActive
                      ? "text-[#d4a574] font-semibold"
                      : "text-stone-400 hover:text-[#f5efe6]"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#d4a574] shadow-[0_0_8px_#d4a574]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Contact CTA */}
          <div className="hidden md:flex items-center gap-4">
            <NeonButton href="/contact" size="sm" variant="outline">
              Contact
            </NeonButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-stone-400 hover:text-[#d4a574] focus:outline-none bg-stone-950 border border-stone-800 rounded-lg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-[#d4a574]" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <MobileMenu
            isOpen={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            navLinks={navLinks}
            pathname={pathname}
          />
        )}
      </AnimatePresence>
    </>
  );
};
