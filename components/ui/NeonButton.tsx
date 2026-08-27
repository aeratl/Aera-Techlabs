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
    "relative inline-flex items-center justify-center font-inter tracking-wider uppercase transition-all duration-300 group cursor-pointer focus:outline-none overflow-hidden select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base font-semibold",
  };

  const variantStyles = {
    primary:
      "bg-white text-black font-bold hover:bg-stone-100 border border-white",
    secondary:
      "bg-transparent text-white border border-white/20 hover:border-white/50 hover:bg-white/5",
    outline:
      "bg-transparent text-white/70 border border-white/20 hover:border-white/40 hover:text-white hover:bg-white/5",
    ghost:
      "bg-transparent text-stone-400 hover:text-white hover:bg-white/5 border border-transparent",
  };

  const content = (
    <motion.span
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} clip-organic ${className}`}
    >
      {/* Button text */}
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && (
          <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 text-current" />
        )}
      </span>

      {/* Subtle hover sweep line */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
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
