"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Lightbulb, Palette, Code2, Rocket, TrendingUp, CheckCircle2 } from "lucide-react";

interface StepItem {
  number: string;
  phase: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
}

export function TheBridge() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const horizontalTrackRef = useRef<HTMLDivElement | null>(null);

  const steps: StepItem[] = [
    {
      number: "01",
      phase: "PHASE 01 // DISCOVERY",
      title: "IDEA & STRATEGY",
      description:
        "We deconstruct your business model, customer psychology, and technical objectives into an unassailable roadmap for execution.",
      icon: Lightbulb,
      highlights: [
        "Product Requirement Scoping",
        "Technical Architecture Blueprints",
        "Competitor Gap Analysis",
        "User Journey Mapping",
      ],
    },
    {
      number: "02",
      phase: "PHASE 02 // ARCHITECTURE",
      title: "BESPOKE DESIGN",
      description:
        "Every interaction, kinetic transition, and layout is custom-tailored to captivate users and establish undeniable industry authority.",
      icon: Palette,
      highlights: [
        "Design System & Token Architecture",
        "Interactive High-Fidelity Prototypes",
        "60fps Motion Choreography",
        "A11y & Contrast Compliance",
      ],
    },
    {
      number: "03",
      phase: "PHASE 03 // ENGINEERING",
      title: "PRECISION BUILD",
      description:
        "Clean, maintainable, TypeScript-strict codebases built on Next.js and robust cloud architectures with zero bloat.",
      icon: Code2,
      highlights: [
        "Next.js App Router Engineering",
        "Headless CMS & API Integration",
        "Microservices & Database Setup",
        "Rigorous Automated Testing",
      ],
    },
    {
      number: "04",
      phase: "PHASE 04 // DEPLOYMENT",
      title: "ZERO-DOWNTIME LAUNCH",
      description:
        "Battle-tested production rollout with automated continuous integration, global edge CDN caching, and airtight security protocols.",
      icon: Rocket,
      highlights: [
        "Global CDN Edge Routing",
        "Automated CI/CD Pipelines",
        "Comprehensive Penetration Audits",
        "100/100 Core Web Vitals Benchmark",
      ],
    },
    {
      number: "05",
      phase: "PHASE 05 // EVOLUTION",
      title: "EXPONENTIAL GROWTH",
      description:
        "We don't leave you after launch. We continuously optimize search ranking, run data-driven experiments, and scale infrastructure as you grow.",
      icon: TrendingUp,
      highlights: [
        "Ongoing Technical SEO Dominance",
        "Conversion Rate Optimization (CRO)",
        "Real-Time Telemetry & Funnels",
        "Dedicated Engineering Support",
      ],
    },
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const horizontalTrack = horizontalTrackRef.current;
    const trigger = triggerRef.current;

    if (!horizontalTrack || !trigger) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned Horizontal Scroll
    mm.add("(min-width: 1024px)", () => {
      const totalWidth = horizontalTrack.scrollWidth - window.innerWidth + 120;

      const tween = gsap.to(horizontalTrack, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: trigger,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${totalWidth * 1.2}`,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="the-bridge"
      ref={sectionRef}
      className="relative w-full bg-[#08090C] border-t border-white/10"
    >
      <div ref={triggerRef} className="relative w-full py-16 sm:py-24 lg:py-32 lg:min-h-screen overflow-hidden flex flex-col justify-between">
        {/* Section Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 w-full mb-8 sm:mb-12">
          <SectionHeader
            indexBadge="03 / HOW WE WORK"
            tagline="THE TECHBRIDGEX JOURNEY"
            title="The 5-Step Bridge to"
            highlight="Digital Dominance"
            description="Our proven engineering cycle that turns ambitious visions into high-velocity digital realities."
          />
        </div>

        {/* Horizontal Track for Desktop / Vertical Grid for Mobile */}
        <div className="w-full relative px-4 sm:px-6 md:px-8 max-w-7xl mx-auto lg:max-w-none">
          <div
            ref={horizontalTrackRef}
            className="flex flex-col lg:flex-row gap-4 sm:gap-6 lg:gap-8 will-change-transform lg:pl-12 lg:pr-24"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={index}
                  className="w-full lg:w-[420px] lg:shrink-0 rounded-2xl bg-[#0E1017] border border-white/10 p-5 sm:p-8 flex flex-col justify-between group hover:border-[#00F0FF]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,240,255,0.08)] relative overflow-hidden"
                >
                  {/* Glowing step water-mark */}
                  <div className="absolute top-3 right-4 sm:top-4 sm:right-6 font-display font-black text-4xl sm:text-6xl text-white/[0.03] select-none group-hover:text-[#00F0FF]/10 transition-colors">
                    {step.number}
                  </div>

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#00F0FF] group-hover:scale-105 group-hover:border-[#00F0FF]/40 transition-transform">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <span className="font-mono text-[10px] sm:text-xs text-[#00F0FF] tracking-wider uppercase">
                        {step.phase}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2 sm:mb-3 group-hover:text-[#00F0FF] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm md:text-base text-[#9DA3AE] font-sans leading-relaxed mb-4 sm:mb-6">
                      {step.description}
                    </p>
                  </div>

                  {/* Key Highlights Checklist */}
                  <div className="pt-4 sm:pt-6 border-t border-white/10 space-y-2 sm:space-y-2.5">
                    {step.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 sm:gap-2.5 font-mono text-[11px] sm:text-xs text-white/80">
                        <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F0FF] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Drag / Scroll Tip */}
        <div className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-6 sm:px-8 w-full pt-12 text-xs font-mono text-[#525866]">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-ping" />
            <span>SCROLL DOWN TO PROGRESS ALONG THE BRIDGE</span>
          </div>
          <span>STEP 01 ────► STEP 05</span>
        </div>
      </div>
    </section>
  );
}
