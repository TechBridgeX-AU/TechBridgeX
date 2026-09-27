"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check, X, Layers, Cpu, TrendingUp } from "lucide-react";

export function WhyTechBridgeX() {
  const pillars = [
    {
      icon: Layers,
      title: "DESIGN EXCELLENCE",
      subtitle: "Crafted for Emotional Resonance",
      description:
        "We don't do boring cookie-cutter templates. Every interface is custom-sculpted with micro-interactions, flawless typography, and intuitive user psychology.",
    },
    {
      icon: Cpu,
      title: "ENGINEERING RIGOR",
      subtitle: "Built to Scale Under Load",
      description:
        "Modern TypeScript, server-side streaming, zero layout thrashing, and high-concurrency cloud databases designed to power millions of transactions.",
    },
    {
      icon: TrendingUp,
      title: "GROWTH INTELLIGENCE",
      subtitle: "Engineered for Conversion & Rank",
      description:
        "We optimize for real business outcomes: top SERP search positions, aggressive conversion funnel velocity, and actionable data telemetry.",
    },
  ];

  const comparison = [
    {
      feature: "Architecture & Stack",
      traditional: "Generic WordPress / Clunky CMS templates",
      techbridgex: "Modern Next.js 15, TypeScript & Custom Cloud APIs",
    },
    {
      feature: "Speed & Performance",
      traditional: "3.5s+ load times, low Google PageSpeed scores",
      techbridgex: "<100ms TTFB edge caching, 99+ Core Web Vitals",
    },
    {
      feature: "Team Structure",
      traditional: "Account managers, fragmented junior freelancers",
      techbridgex: "Direct collaboration with senior engineers & designers",
    },
    {
      feature: "Post-Launch Partnership",
      traditional: "Handoff and disappear, expensive maintenance fees",
      techbridgex: "Continuous growth telemetry, CRO & technical SEO scaling",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative w-full py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Background Accent Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6A00]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="04 / WHY TECHBRIDGEX"
          tagline="THE LAB ADVANTAGE"
          title="The Convergence of Design,"
          highlight="Technology & Growth"
          description="Most agencies excel in only one area. We unite all three into a single cohesive engineering force."
        />

        {/* 3 Pillars Tri-Convergence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 my-10 sm:my-16">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/50 transition-all duration-300 relative group overflow-hidden hover:shadow-[0_0_30px_rgba(255,106,0,0.1)]"
              >
                {/* Subtle top orange line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF6A00]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00] mb-4 sm:mb-6">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <span className="font-mono text-[11px] sm:text-xs text-[#FF6A00] tracking-wider uppercase block mb-1.5 sm:mb-2">
                  // PILLAR 0{i + 1}
                </span>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1.5 sm:mb-2">
                  {pillar.title}
                </h3>

                <h4 className="font-sans text-xs sm:text-sm text-[#FF6A00]/90 font-medium mb-3 sm:mb-4">
                  {pillar.subtitle}
                </h4>

                <p className="font-sans text-xs sm:text-sm md:text-base text-[#A0A6B2] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Comparative Matrix */}
        <div className="mt-12 sm:mt-20 rounded-2xl sm:rounded-3xl bg-[#1E2228] border border-white/10 p-5 sm:p-8 md:p-10 overflow-hidden">
          <div className="mb-6 sm:mb-8">
            <span className="font-mono text-[10px] sm:text-xs text-[#FF6A00] uppercase tracking-widest block mb-1">
              // BENCHMARK COMPARISON
            </span>
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
              How TechBridgeX Outperforms The Market
            </h3>
          </div>

          {/* Mobile Comparison Cards (Visible on < md screens) */}
          <div className="md:hidden space-y-4">
            {comparison.map((row, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3"
              >
                <div className="font-mono text-xs text-white font-semibold flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                  <span>{row.feature}</span>
                </div>

                <div className="space-y-2 text-xs">
                  {/* Traditional */}
                  <div className="p-2.5 rounded-lg bg-red-500/5 border border-red-500/15 flex items-start gap-2 text-[#A0A6B2]">
                    <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] text-red-400/80 block uppercase">Traditional Agencies</span>
                      <span>{row.traditional}</span>
                    </div>
                  </div>

                  {/* TechBridgeX */}
                  <div className="p-2.5 rounded-lg bg-[#FF6A00]/5 border border-[#FF6A00]/30 flex items-start gap-2 text-white">
                    <Check className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono text-[10px] text-[#FF6A00] block uppercase font-bold">TechBridgeX Labs</span>
                      <span>{row.techbridgex}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table (Visible on md+ screens) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs font-mono text-[#A0A6B2]">
                  <th className="py-4 pr-6">DIMENSION</th>
                  <th className="py-4 px-6 text-red-400/80">TRADITIONAL AGENCIES</th>
                  <th className="py-4 pl-6 text-[#FF6A00]">TECHBRIDGEX ENGINEERING LAB</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans text-sm">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-5 pr-6 font-mono text-xs text-white font-medium">
                      {row.feature}
                    </td>
                    <td className="py-5 px-6 text-[#A0A6B2]">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-red-400/80 shrink-0" />
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                    <td className="py-5 pl-6 text-[#F4F5F7] font-medium">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#FF6A00] shrink-0" />
                        <span className="text-white">{row.techbridgex}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
