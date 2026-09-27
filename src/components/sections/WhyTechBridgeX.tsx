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
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 bg-[#08090C] border-t border-white/10"
    >
      {/* Background Accent Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F0FF]/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="04 / WHY TECHBRIDGEX"
          tagline="THE LAB ADVANTAGE"
          title="The Convergence of Design,"
          highlight="Technology & Growth"
          description="Most agencies excel in only one area. We unite all three into a single cohesive engineering force."
        />

        {/* 3 Pillars Tri-Convergence Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-16">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="p-8 rounded-2xl bg-[#0E1017] border border-white/10 hover:border-[#00F0FF]/50 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Subtle top cyan line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#00F0FF] mb-6">
                  <Icon className="w-6 h-6" />
                </div>

                <span className="font-mono text-xs text-[#00F0FF] tracking-wider uppercase block mb-2">
                  // PILLAR 0{i + 1}
                </span>

                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {pillar.title}
                </h3>

                <h4 className="font-sans text-sm text-[#00F0FF]/80 font-medium mb-4">
                  {pillar.subtitle}
                </h4>

                <p className="font-sans text-sm sm:text-base text-[#9DA3AE] leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Comparative Matrix Table */}
        <div className="mt-20 rounded-2xl bg-[#0E1017] border border-white/10 p-6 sm:p-10 overflow-x-auto">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-[#00F0FF] uppercase tracking-widest block mb-1">
                // BENCHMARK COMPARISON
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                How TechBridgeX Outperforms The Market
              </h3>
            </div>
          </div>

          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-[#9DA3AE]">
                <th className="py-4 pr-6">DIMENSION</th>
                <th className="py-4 px-6 text-red-400/80">TRADITIONAL AGENCIES</th>
                <th className="py-4 pl-6 text-[#00F0FF]">TECHBRIDGEX ENGINEERING LAB</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans text-sm">
              {comparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-5 pr-6 font-mono text-xs text-white font-medium">
                    {row.feature}
                  </td>
                  <td className="py-5 px-6 text-[#9DA3AE]">
                    <div className="flex items-center gap-2">
                      <X className="w-4 h-4 text-red-400/80 shrink-0" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  <td className="py-5 pl-6 text-[#F7F8F8] font-medium">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#00F0FF] shrink-0" />
                      <span className="text-white">{row.techbridgex}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
