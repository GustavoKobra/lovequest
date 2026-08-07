"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number; // 0 to 100
  colorClass?: string;
  height?: number;
  color?: string;
  style?: React.CSSProperties;
}

export function ProgressBar({ progress, colorClass = "bg-[var(--color-love-xp)]", style }: ProgressBarProps) {
  return (
    <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden border border-white/5 relative" style={style}>
      <motion.div
        className={`h-full rounded-full relative shadow-[0_0_10px_currentColor] ${colorClass}`}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ type: "spring", stiffness: 50, damping: 15 }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[40%] bg-white/20 rounded-full" />
      </motion.div>
    </div>
  );
}
