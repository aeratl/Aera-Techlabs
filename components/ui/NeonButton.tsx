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
    "relative inline-flex items-center justify-center font-mono tracking-wider uppercase transition-all duration-300 group cursor-pointer focus:outline-none overflow-hidden select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base font-semibold",
  };

  const variantStyles = {
    primary:
      "bg-[#00f0ff] text-black font-bold hover:bg-[#33f3ff] shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] border border-[#00f0ff]",
    secondary:
      "bg-zinc-900 text-white border border-zinc-700 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.25)]",
    outline:
      "bg-black/60 text-[#00f0ff] border border-[#00f0ff]/50 hover:border-[#00f0ff] hover:bg-[#00f0ff]/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)]",
    ghost:
      "bg-transparent text-zinc-400 hover:text-[#00f0ff] hover:bg-zinc-900/50 border border-transparent",
  };

  const content = (
    <motion.span
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} clip-corner-tl-br ${className}`}
    >
      {/* HUD Corner markers for primary/outline */}
      {variant !== "ghost" && (
        <>
          <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00f0ff] opacity-80" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00f0ff] opacity-80" />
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
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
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
