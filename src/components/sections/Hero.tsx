import React from "react";
import { CanvasBridgeHero } from "@/components/animations/CanvasBridgeHero";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[100svh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 md:px-8 bg-[#14171A] overflow-hidden"
    >
      {/* 60fps Interactive GPU Canvas Background */}
      <CanvasBridgeHero />

      {/* Center Headline & Clear Value Proposition */}
      <div className="relative z-10 max-w-7xl mx-auto w-full py-8 sm:py-12">
        <div className="max-w-4xl space-y-5 sm:space-y-7">
          <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-[#F4F5F7] leading-[1.02]">
            <span className="block">Technology Made Simple.</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange mt-1 sm:mt-2">
              Business Made Better.
            </span>
          </h1>

          {/* Clear Everyday Description */}
          <p className="text-base sm:text-lg md:text-2xl text-[#A0A6B2] max-w-2xl font-sans font-normal leading-relaxed">
            We build websites, develop software and help businesses reach more customers online. We take care of the technology, so you can focus on your business.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-2 sm:pt-4 w-full sm:w-auto">
            <MagneticButton
              href="#contact"
              variant="primary"
              size="lg"
              cursorLabel="LET'S TALK"
              className="w-full sm:w-auto justify-center"
            >
              Let&apos;s Talk <ArrowUpRight className="w-4 h-4 ml-1" />
            </MagneticButton>

            <MagneticButton
              href="#services"
              variant="secondary"
              size="lg"
              cursorLabel="SERVICES"
              className="w-full sm:w-auto justify-center"
            >
              Explore Our Services <ArrowDown className="w-4 h-4 ml-1" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
