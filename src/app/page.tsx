"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Preloader } from "@/components/sections/Preloader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Capabilities } from "@/components/sections/Capabilities";
import { TheBridge } from "@/components/sections/TheBridge";
import { WhyTechBridgeX } from "@/components/sections/WhyTechBridgeX";
import { StatementMarquee } from "@/components/sections/StatementMarquee";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <>
      {/* 1.2s Rapid Geometric Initial Preloader */}
      <Preloader
        onComplete={() => {
          setPreloaderDone(true);
          if (typeof window !== "undefined") {
            import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
              ScrollTrigger.refresh();
            });
          }
        }}
      />

      {/* Desktop Dynamic Custom Cursor */}
      <CustomCursor />

      {/* Synchronized Lenis + GSAP Scroll Engine */}
      <SmoothScroll>
        <div className="relative min-h-screen bg-[#14171A] text-[#F4F5F7] flex flex-col">
          {/* Floating Glassmorphism Navbar */}
          <Navbar />

          {/* Main Experience Flow */}
          <main className="flex-1 w-full">
            {/* 01: Hero Section with 60fps GPU Canvas Bridge */}
            <Hero />

            {/* 02: Who We Are & Scroll Typography Reveal */}
            <WhoWeAre />

            {/* 03: Capabilities & Interactive Micro-Schematics */}
            <Capabilities />

            {/* 04: The Bridge (Pinned Horizontal Journey) */}
            <TheBridge />

            {/* 05: Why TechBridgeX & Agency Comparative Matrix */}
            <WhyTechBridgeX />

            {/* 06: Velocity-Responsive Statement Marquee */}
            <StatementMarquee />

            {/* 07: Project Inception Interactive Form */}
            <Contact />
          </main>

          {/* Minimalist Studio Footer with Real-Time Multi-Region World Clocks */}
          <Footer />
        </div>
      </SmoothScroll>
    </>
  );
}
