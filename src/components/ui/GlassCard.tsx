import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  glowColor?: "pink" | "purple" | "cyan" | "amber" | "none";
}

export function GlassCard({ children, className = "", glowColor = "none", ...props }: GlassCardProps) {
  let glowClass = "";
  if (glowColor === "pink") glowClass = "shadow-[0_0_20px_rgba(244,63,94,0.25)] border-pink-500/30";
  if (glowColor === "purple") glowClass = "shadow-[0_0_20px_rgba(168,85,247,0.25)] border-purple-500/30";
  if (glowColor === "cyan") glowClass = "shadow-[0_0_20px_rgba(6,182,212,0.25)] border-cyan-500/30";
  if (glowColor === "amber") glowClass = "shadow-[0_0_20px_rgba(245,158,11,0.25)] border-amber-500/30";

  return (
    <div className={`glass rounded-2xl p-6 transition-all duration-300 ${glowClass} ${className}`} {...props}>
      {children}
    </div>
  );
}
