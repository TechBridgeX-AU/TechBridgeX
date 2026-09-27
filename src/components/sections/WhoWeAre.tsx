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
    "We connect technology, creativity and growth. We are not just another digital agency; we are an Australian creative engineering lab partnering with visionary businesses to build scalable digital engines, bulletproof custom software, and market-dominating web platforms.";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const words = textRef.current?.querySelectorAll(".scroll-word");
    if (!words || words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.18, color: "#525866" },
        {
          opacity: 1,
          color: "#F7F8F8",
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
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 bg-[#08090C] border-t border-white/10"
    >
      {/* Laser connecting line down the center */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-b from-[#00F0FF] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="01 / WHO WE ARE"
          tagline="THE MANIFESTO"
          title="Bridging the gap between"
          highlight="Vision & Execution"
        />

        {/* Scroll-Illuminating Statement */}
        <div className="my-12 md:my-16 max-w-5xl">
          <p
            ref={textRef}
            className="font-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.25] tracking-tight"
          >
            {statement.split(" ").map((word, index) => (
              <span key={index} className="scroll-word inline-block mr-[0.28em] transition-colors duration-150">
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Engineering Pillars & Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-white/10">
          {metrics.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <div
                key={i}
                className="group relative p-8 rounded-2xl bg-[#0E1017] border border-white/10 hover:border-[#00F0FF]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)]"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6 text-[#00F0FF] group-hover:scale-110 group-hover:border-[#00F0FF]/40 transition-transform duration-300">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="font-mono text-xs text-[#00F0FF] tracking-wider uppercase mb-2">
                  {metric.label}
                </div>

                <div className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
                  {metric.value}
                </div>

                <p className="text-sm text-[#9DA3AE] font-sans leading-relaxed">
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
