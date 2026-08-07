"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import React from "react";

interface NeonButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "accent";
  children: React.ReactNode;
}

export function NeonButton({ variant = "primary", children, className = "", ...props }: NeonButtonProps) {
  let colorStyles = "";

  switch (variant) {
    case "primary":
      colorStyles = "bg-[var(--color-love-neon)] text-white shadow-[0_0_15px_rgba(244,63,94,0.4)] hover:shadow-[0_0_25px_rgba(244,63,94,0.6)] border border-transparent";
      break;
    case "secondary":
      colorStyles = "bg-white/5 text-gray-200 border border-white/10 hover:bg-white/10 hover:text-white";
      break;
    case "accent":
      colorStyles = "bg-[var(--color-love-magic)] text-white shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] border border-transparent";
      break;
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 cursor-pointer ${colorStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
