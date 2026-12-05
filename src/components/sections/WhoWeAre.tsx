"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function WhoWeAre() {
  const containerRef = useRef<HTMLElement | null>(null);
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const statement =
    "At TechBridgeX, we help businesses make the most of technology. From building your online presence to simplifying everyday operations, we create solutions that work for your business.";

  useEffect(() => {
    const words = textRef.current?.querySelectorAll(".scroll-word");
    if (!words || words.length === 0) return;

    if (prefersReducedMotion) {
      gsap.set(words, { opacity: 1, color: "#F4F5F7" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.25, color: "#646C79" },
        {
          opacity: 1,
          color: "#F4F5F7",
          stagger: 0.04,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "center 55%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle connecting accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-14 sm:h-16 bg-gradient-to-b from-[#FF6A00] to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="WHO WE ARE"
          title="Your Business."
          highlight="Our Expertise."
        />

        {/* Approachable Scroll-Illuminating Statement */}
        <div className="mt-6 sm:mt-8 max-w-4xl space-y-6">
          <p
            ref={textRef}
            className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.35] tracking-tight text-[#F4F5F7]"
          >
            {statement.split(" ").map((word, index) => (
              <span
                key={index}
                className="scroll-word inline-block mr-[0.25em] transition-colors duration-150"
              >
                {word}
              </span>
            ))}
          </p>

          <p className="text-base sm:text-lg md:text-xl text-[#A0A6B2] font-sans leading-relaxed max-w-2xl">
            We believe technology should make things easier, not more complicated.
          </p>
        </div>
      </div>
    </section>
  );
}
