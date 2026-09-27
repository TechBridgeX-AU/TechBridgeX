import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  indexBadge: string;
  tagline?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  indexBadge,
  tagline,
  title,
  highlight,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-8 sm:mb-12 md:mb-16",
        align === "center" ? "items-center text-center max-w-3xl mx-auto" : "items-start text-left max-w-2xl",
        className
      )}
    >
      {/* Monospace Index Badge */}
      <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3 sm:mb-4 backdrop-blur-sm max-w-full">
        <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-pulse shrink-0" />
        <span className="font-mono text-[10px] sm:text-xs text-[#FF6A00] tracking-widest uppercase">
          {indexBadge}
        </span>
        {tagline && (
          <>
            <span className="text-white/30 text-xs hidden xs:inline">/</span>
            <span className="font-mono text-[10px] sm:text-xs text-[#A0A6B2] tracking-wider uppercase hidden xs:inline">
              {tagline}
            </span>
          </>
        )}
      </div>

      {/* Editorial Headline */}
      <h2 className="font-display text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5F7] leading-[1.15]">
        {title}{" "}
        {highlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
            {highlight}
          </span>
        )}
      </h2>

      {/* Descriptive Lead */}
      {description && (
        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#A0A6B2] leading-relaxed font-sans max-w-xl">
          {description}
        </p>
      )}
    </div>
  );
}
