"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Lightbulb,
  Palette,
  Code2,
  Rocket,
  TrendingUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface StepItem {
  number: string;
  phase: string;
  shortName: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
}

export function TheBridge() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const steps: StepItem[] = [
    {
      number: "01",
      phase: "PHASE 01 // DISCOVERY",
      shortName: "Discovery",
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
      shortName: "Design",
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
      shortName: "Engineering",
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
      shortName: "Launch",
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
      shortName: "Growth",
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

  // Function to calculate horizontal scroll distance
  const getScrollDistance = useCallback(() => {
    if (!trackRef.current) return 0;
    const trackWidth = trackRef.current.scrollWidth;
    const windowWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
    const offset = windowWidth < 768 ? 24 : 64;
    return Math.max(0, trackWidth - windowWidth + offset);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const pinWrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!section || !pinWrapper || !track) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: pinWrapper,
          pinSpacing: true,
          scrub: 0.8,
          start: "top top",
          end: () => {
            const dist = getScrollDistance();
            return `+=${Math.max(window.innerHeight * 1.8, dist + 300)}`;
          },
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
            }
            const currentStep = Math.min(
              steps.length - 1,
              Math.floor(progress * steps.length)
            );
            setActiveStepIndex((prev) => (prev !== currentStep ? currentStep : prev));
          },
        },
      });
    }, section);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [getScrollDistance, steps.length]);

  // Navigate to a specific step on click
  const scrollToStep = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;

    const triggers = ScrollTrigger.getAll();
    const currentTrigger = triggers.find((t) => t.trigger === section);

    if (currentTrigger) {
      const start = currentTrigger.start;
      const end = currentTrigger.end;
      const targetProgress = index / (steps.length - 1);
      const targetScroll = start + targetProgress * (end - start);

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }
  };

  const handlePrev = () => {
    if (activeStepIndex > 0) {
      scrollToStep(activeStepIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeStepIndex < steps.length - 1) {
      scrollToStep(activeStepIndex + 1);
    }
  };

  return (
    <section
      id="the-bridge"
      ref={sectionRef}
      className="relative w-full bg-[#14171A] border-t border-white/10"
    >
      <div
        ref={pinWrapperRef}
        className="relative w-full h-[100dvh] min-h-[600px] max-h-[960px] py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden"
      >
        {/* Section Header */}
        <div className="max-w-7xl mx-auto w-full shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              {/* Monospace Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-2 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-pulse shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs text-[#FF6A00] tracking-widest uppercase">
                  03 / HOW WE WORK
                </span>
                <span className="text-white/30 text-xs hidden xs:inline">/</span>
                <span className="font-mono text-[10px] sm:text-xs text-[#A0A6B2] tracking-wider uppercase hidden xs:inline">
                  THE TECHBRIDGEX JOURNEY
                </span>
              </div>

              {/* Title */}
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-[#F4F5F7]">
                The 5-Step Bridge to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
                  Digital Dominance
                </span>
              </h2>
            </div>

            {/* Subtitle & Desktop Arrow Controls */}
            <div className="flex items-center gap-4 sm:max-w-sm shrink-0">
              <p className="text-xs sm:text-sm text-[#A0A6B2] leading-relaxed hidden md:block">
                Our battle-tested engineering cycle turning ideas into high-velocity digital realities.
              </p>

              {/* Prev / Next Click Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handlePrev}
                  disabled={activeStepIndex === 0}
                  aria-label="Previous step"
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all ${
                    activeStepIndex === 0
                      ? "border-white/10 text-white/20 cursor-not-allowed"
                      : "border-white/20 text-white hover:border-[#FF6A00] hover:text-[#FF6A00] hover:bg-[#FF6A00]/10 cursor-pointer"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeStepIndex === steps.length - 1}
                  aria-label="Next step"
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all ${
                    activeStepIndex === steps.length - 1
                      ? "border-white/10 text-white/20 cursor-not-allowed"
                      : "border-white/20 text-white hover:border-[#FF6A00] hover:text-[#FF6A00] hover:bg-[#FF6A00]/10 cursor-pointer"
                  }`}
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Sliding Cards Track */}
        <div className="w-full relative my-auto py-2 sm:py-4 overflow-hidden">
          <div
            ref={trackRef}
            className="flex flex-row gap-4 sm:gap-6 lg:gap-8 will-change-transform pl-2 sm:pl-6 lg:pl-12 pr-6 sm:pr-12 lg:pr-24"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStepIndex === index;

              return (
                <div
                  key={index}
                  onClick={() => scrollToStep(index)}
                  className={`w-[82vw] max-w-[340px] sm:max-w-[380px] lg:w-[410px] lg:max-w-none shrink-0 h-[340px] sm:h-[370px] lg:h-[390px] rounded-2xl sm:rounded-3xl bg-[#1E2228] border p-5 sm:p-6 lg:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-2xl cursor-pointer ${
                    isActive
                      ? "border-[#FF6A00]/80 shadow-[0_0_35px_rgba(255,106,0,0.2)] ring-1 ring-[#FF6A00]/40 scale-[1.01]"
                      : "border-white/10 hover:border-[#FF6A00]/40"
                  }`}
                >
                  {/* Glowing step watermark number */}
                  <div className="absolute top-2 right-4 sm:top-3 sm:right-6 font-display font-black text-5xl sm:text-6xl text-white/[0.04] select-none group-hover:text-[#FF6A00]/10 transition-colors pointer-events-none">
                    {step.number}
                  </div>

                  <div>
                    {/* Header: Icon + Phase Label */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00] group-hover:scale-105 group-hover:border-[#FF6A00]/50 transition-transform">
                        <Icon className="w-5 h-5 sm:w-5 sm:h-5" />
                      </div>
                      <span className="font-mono text-[10px] sm:text-xs text-[#FF6A00] tracking-wider uppercase font-semibold">
                        {step.phase}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2 group-hover:text-[#FF6A00] transition-colors">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-xs sm:text-sm text-[#A0A6B2] font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Key Highlights Checklist */}
                  <div className="pt-3 sm:pt-4 border-t border-white/10 space-y-1.5 sm:space-y-2">
                    {step.highlights.map((highlight, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-white/80"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                        <span className="truncate">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Progression Ribbon */}
        <div className="max-w-7xl mx-auto w-full shrink-0">
          <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-2.5 sm:gap-4 backdrop-blur-sm">
            
            {/* Live Progress Bar & Step Counter */}
            <div className="w-full md:w-5/12 flex items-center gap-3">
              <span className="font-mono text-[11px] sm:text-xs text-[#FF6A00] font-bold shrink-0">
                0{activeStepIndex + 1} / 05
              </span>
              <div className="w-full h-1.5 sm:h-2 rounded-full bg-white/10 overflow-hidden relative">
                <div
                  ref={progressBarRef}
                  className="h-full bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] rounded-full transition-all duration-75 ease-out shadow-[0_0_12px_#FF6A00]"
                  style={{ width: "20%" }}
                />
              </div>
            </div>

            {/* Clickable Step Pills */}
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto max-w-full py-1">
              {steps.map((step, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToStep(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] sm:text-xs font-mono transition-all uppercase whitespace-nowrap cursor-pointer ${
                    activeStepIndex === idx
                      ? "bg-[#FF6A00] text-white font-bold shadow-[0_0_12px_rgba(255,106,0,0.5)]"
                      : "bg-white/[0.04] text-[#A0A6B2] hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  {step.number} {step.shortName}
                </button>
              ))}
            </div>

            {/* Scroll Hint */}
            <div className="hidden lg:flex items-center gap-2 text-[11px] font-mono text-[#A0A6B2]">
              <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-ping" />
              <span>SCROLL DOWN TO PROGRESS</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
