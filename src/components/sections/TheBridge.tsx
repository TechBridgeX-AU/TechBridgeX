"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  MessageSquare,
  Compass,
  PenTool,
  Rocket,
  HeartHandshake,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface StepItem {
  number: string;
  shortName: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function TheBridge() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  const steps: StepItem[] = [
    {
      number: "01",
      shortName: "Let's Talk",
      title: "Let's Talk",
      description:
        "We listen to your ideas and understand your business needs.",
      icon: MessageSquare,
    },
    {
      number: "02",
      shortName: "Make a Plan",
      title: "Make a Plan",
      description:
        "We recommend the right solution for your goals and budget.",
      icon: Compass,
    },
    {
      number: "03",
      shortName: "Design & Build",
      title: "Design & Build",
      description:
        "We bring your ideas to life and keep you updated.",
      icon: PenTool,
    },
    {
      number: "04",
      shortName: "Launch",
      title: "Launch",
      description:
        "We test everything and get your project ready to go live.",
      icon: Rocket,
    },
    {
      number: "05",
      shortName: "Support & Grow",
      title: "Support & Grow",
      description:
        "We provide ongoing support as agreed and help your business move forward.",
      icon: HeartHandshake,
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
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const pinWrapper = pinWrapperRef.current;
    const track = trackRef.current;
    if (!section || !pinWrapper || !track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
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
            return `+=${Math.max(window.innerHeight * 1.6, dist + 240)}`;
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
  }, [getScrollDistance, steps.length, prefersReducedMotion]);

  // Navigate to a specific step on click
  const scrollToStep = (index: number) => {
    setActiveStepIndex(index);
    if (prefersReducedMotion) return;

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

  if (prefersReducedMotion) {
    return (
      <section
        id="how-we-work"
        className="relative w-full py-16 sm:py-24 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
              <span className="font-mono text-xs text-[#FF6A00] tracking-widest uppercase">
                HOW WE WORK
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F4F5F7]">
              From Your Idea to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
                Reality.
              </span>
            </h2>
            <p className="mt-3 text-base text-[#A0A6B2] leading-relaxed">
              A simple, transparent process from our first chat through to launch and ongoing support.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="p-6 rounded-2xl bg-[#1E2228] border border-white/10 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs text-[#FF6A00] font-semibold">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#A0A6B2] font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      className="relative w-full bg-[#14171A] border-t border-white/10"
    >
      <div
        ref={pinWrapperRef}
        className="relative w-full h-[100dvh] min-h-[560px] max-h-[900px] py-6 sm:py-8 lg:py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden"
      >
        {/* Section Header */}
        <div className="max-w-7xl mx-auto w-full shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 mb-2.5 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00] animate-pulse shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs text-[#FF6A00] tracking-widest uppercase">
                  HOW WE WORK
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-[#F4F5F7]">
                From Your Idea to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
                  Reality.
                </span>
              </h2>
            </div>

            {/* Subtitle & Desktop Arrow Controls */}
            <div className="flex items-center gap-4 sm:max-w-sm shrink-0">
              <p className="text-xs sm:text-sm text-[#A0A6B2] leading-relaxed hidden md:block">
                A simple, transparent process from our first chat through to launch and beyond.
              </p>

              {/* Prev / Next Click Buttons */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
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
                  type="button"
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
        <div className="w-full relative my-auto py-3 sm:py-4 overflow-hidden">
          <div
            ref={trackRef}
            className="flex flex-row gap-4 sm:gap-6 lg:gap-8 will-change-transform pl-2 sm:pl-6 lg:pl-12 pr-6 sm:pr-12 lg:pr-24"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStepIndex === index;

              return (
                <div
                  key={step.number}
                  onClick={() => scrollToStep(index)}
                  className={`w-[80vw] max-w-[320px] sm:max-w-[360px] lg:w-[370px] lg:max-w-none shrink-0 h-[270px] sm:h-[290px] lg:h-[310px] rounded-2xl sm:rounded-3xl bg-[#1E2228] border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative overflow-hidden group shadow-2xl cursor-pointer ${
                    isActive
                      ? "border-[#FF6A00]/80 shadow-[0_0_35px_rgba(255,106,0,0.2)] ring-1 ring-[#FF6A00]/40 scale-[1.01]"
                      : "border-white/10 hover:border-[#FF6A00]/40"
                  }`}
                >
                  {/* Step watermark number */}
                  <div className="absolute top-3 right-5 font-display font-black text-5xl sm:text-6xl text-white/[0.04] select-none group-hover:text-[#FF6A00]/10 transition-colors pointer-events-none">
                    {step.number}
                  </div>

                  {/* Header: Icon + Step Number */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00] group-hover:scale-105 group-hover:border-[#FF6A00]/50 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-[#FF6A00] tracking-wider uppercase font-semibold">
                      Step {step.number}
                    </span>
                  </div>

                  {/* Title & Plain-English Description */}
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF6A00] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interactive Progression Ribbon */}
        <div className="max-w-7xl mx-auto w-full shrink-0">
          <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 backdrop-blur-sm">
            {/* Live Progress Bar & Step Counter */}
            <div className="w-full md:w-4/12 flex items-center gap-3">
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
                  key={step.number}
                  type="button"
                  onClick={() => scrollToStep(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-sans font-medium transition-all whitespace-nowrap cursor-pointer ${
                    activeStepIndex === idx
                      ? "bg-[#FF6A00] text-black font-semibold shadow-[0_0_12px_rgba(255,106,0,0.4)]"
                      : "bg-white/[0.04] text-[#A0A6B2] hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  {step.number} · {step.shortName}
                </button>
              ))}
            </div>

            {/* Scroll Hint */}
            <div className="hidden lg:flex items-center gap-2 text-[11px] font-sans text-[#A0A6B2]">
              <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />
              <span>Scroll or click a step</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
