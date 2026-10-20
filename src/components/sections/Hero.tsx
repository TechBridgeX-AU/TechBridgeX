import React from "react";
import { CanvasBridgeHero } from "@/components/animations/CanvasBridgeHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

export function Hero() {
  const serviceTicker = [
    "WEB DESIGN & DEVELOPMENT",
    "CUSTOM SOFTWARE ENGINEERING",
    "MOBILE APPLICATIONS",
    "DIGITAL MARKETING SYSTEMS",
    "SEARCH ENGINE GROWTH",
    "CLOUD ARCHITECTURE",
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 sm:pb-10 px-4 sm:px-6 md:px-8 bg-[#14171A] overflow-hidden"
    >
      {/* 60fps Interactive GPU Canvas Background */}
      <CanvasBridgeHero />

      {/* Top Technical Metadata Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-[#A0A6B2]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 max-w-full">
          <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse shrink-0" />
          <span className="text-white font-medium tracking-wide">WORLDWIDE LABS</span>
        </div>

        <div className="hidden md:inline-flex items-center gap-2 text-white/50">
          <Sparkles className="w-3.5 h-3.5 text-[#FF6A00]" />
          <span>TECHBRIDGEX GLOBAL CREATIVE ENGINEERING LAB</span>
        </div>
      </div>

      {/* Center Kinetic Headline & Narrative */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8 sm:py-12">
        <div className="max-w-4xl space-y-4 sm:space-y-6">
          <h1 className="font-display text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter text-[#F4F5F7] leading-[0.94] uppercase select-none">
            {/* Word 1: Technology */}
            <span className="block">
              Technology
            </span>

            {/* Word 2: Built For */}
            <span className="block text-[#A0A6B2]">
              Built For
            </span>

            {/* Word 3: Growth. */}
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
              Growth.
            </span>
          </h1>

          {/* Subtitle & Value Proposition */}
          <p className="text-base sm:text-lg md:text-2xl text-[#A0A6B2] max-w-2xl font-sans font-normal leading-relaxed pt-1 sm:pt-2">
            We bridge ideas, world-class design, custom software engineering, and revenue growth for ambitious enterprises worldwide — across America, Canada, Australia, and beyond.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-4 sm:pt-6 w-full sm:w-auto">
            <MagneticButton
              href="#contact"
              variant="primary"
              size="lg"
              cursorLabel="START"
              className="w-full sm:w-auto justify-center"
            >
              Start A Project <ArrowUpRight className="w-4 h-4 ml-1" />
            </MagneticButton>

            <MagneticButton
              href="#who-we-are"
              variant="secondary"
              size="lg"
              cursorLabel="EXPLORE"
              className="w-full sm:w-auto justify-center"
            >
              Explore Capabilities <ArrowDown className="w-4 h-4 ml-1" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Bottom Service Orbit Ticker */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 sm:pt-8 border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
            <span className="font-mono text-xs text-[#FF6A00] uppercase tracking-wider">
              CORE DISCIPLINES
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 font-mono text-[10px] sm:text-xs text-[#A0A6B2]">
            {serviceTicker.map((service, index) => (
              <span key={index} className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                <span>{service}</span>
                {index < serviceTicker.length - 1 && <span className="text-white/20">·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
