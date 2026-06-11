import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 ${
        hover ? "hover:border-[#4f8ef7]/30 hover:bg-[#0d1340]/80 transition-all duration-300" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
