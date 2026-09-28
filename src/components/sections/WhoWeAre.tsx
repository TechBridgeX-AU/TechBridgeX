"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Cpu, ShieldCheck, Zap } from "lucide-react";

export function WhoWeAre() {
  const containerRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  const statement =
    "We connect technology, creativity and growth. We are not just another digital agency; we are a global creative engineering lab partnering with visionary enterprises worldwide — across America, Canada, Australia, and beyond — to build scalable digital engines, bulletproof custom software, and market-dominating web platforms.";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const words = textRef.current?.querySelectorAll(".scroll-word");
    if (!words || words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18, color: "#646C79" },
        {
          opacity: 1,
          color: "#F4F5F7",
          stagger: 0.05,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const metrics = [
    {
      icon: Zap,
      label: "PERFORMANCE TARGET",
      value: "< 100ms",
      desc: "Sub-second global CDN edge routing & microsecond TTFB.",
    },
    {
      icon: Cpu,
      label: "ENGINEERING STACK",
      value: "100% Native",
      desc: "Next.js App Router, TypeScript, Tailwind, and custom APIs.",
    },
    {
      icon: ShieldCheck,
      label: "PRODUCTION UPTIME",
      value: "99.99%",
      desc: "High-availability cloud infrastructure & monitored clusters.",
    },
  ];

  return (
    <section
      id="who-we-are"
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Laser connecting line down the center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-16 sm:h-20 bg-gradient-to-b from-[#FF6A00] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="01 / WHO WE ARE"
          tagline="THE MANIFESTO"
          title="Bridging the gap between"
          highlight="Vision & Execution"
        />

        {/* Scroll-Illuminating Statement */}
        <div className="my-8 sm:my-12 md:my-16 max-w-5xl">
          <p
            ref={textRef}
            className="font-display text-xl xs:text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.3] tracking-tight"
          >
            {statement.split(" ").map((word, index) => (
              <span key={index} className="scroll-word inline-block mr-[0.25em] transition-colors duration-150">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Engineering Pillars & Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 pt-8 sm:pt-12 border-t border-white/10">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div
                key={i}
                className="group relative p-6 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,106,0,0.1)]"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-4 sm:mb-6 text-[#FF6A00] group-hover:scale-110 group-hover:border-[#FF6A00]/40 transition-transform duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <div className="font-mono text-[11px] sm:text-xs text-[#FF6A00] tracking-wider uppercase mb-1 sm:mb-2">
                  {metric.label}
                </div>

                <div className="font-display text-2xl sm:text-4xl font-bold text-white mb-2">
                  {metric.value}
                </div>

                <p className="text-xs sm:text-sm text-[#A0A6B2] font-sans leading-relaxed">
                  {metric.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
