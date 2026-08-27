"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface NeonButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  icon?: boolean;
  type?: "button" | "submit" | "reset";
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  icon = true,
  type = "button",
}) => {
  const baseStyles =
    "relative inline-flex items-center justify-center font-serif tracking-wider uppercase transition-all duration-300 group cursor-pointer focus:outline-none overflow-hidden select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base font-semibold",
  };

  const variantStyles = {
    primary:
      "bg-[#d4a574] text-[#1a1410] font-bold hover:bg-[#e0b88a] shadow-[0_0_20px_rgba(212,165,116,0.4)] hover:shadow-[0_0_30px_rgba(212,165,116,0.6)] border border-[#d4a574]",
    secondary:
      "bg-stone-900 text-[#f5efe6] border border-stone-700 hover:border-[#d4a574] hover:text-[#d4a574] hover:shadow-[0_0_15px_rgba(212,165,116,0.25)]",
    outline:
      "bg-[#1a1410]/60 text-[#d4a574] border border-[#d4a574]/50 hover:border-[#d4a574] hover:bg-[#d4a574]/10 hover:shadow-[0_0_20px_rgba(212,165,116,0.3)]",
    ghost:
      "bg-transparent text-stone-400 hover:text-[#d4a574] hover:bg-stone-900/50 border border-transparent",
  };

  const content = (
    <motion.span
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} clip-organic ${className}`}
    >
      {/* Corner flourishes for primary/outline */}
      {variant !== "ghost" && (
        <>
          <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#d4a574] opacity-80" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#d4a574] opacity-80" />
        </>
      )}

      {/* Button text */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-current" />
        )}
      </span>

      {/* Subtle hover sweep line */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f5efe6]/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block">
      {content}
    </button>
  );
};
