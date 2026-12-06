import React from "react";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Preloader } from "@/components/sections/Preloader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { Capabilities } from "@/components/sections/Capabilities";
import { HowWeHelp } from "@/components/sections/HowWeHelp";
import { TheBridge } from "@/components/sections/TheBridge";
import { WhyTechBridgeX } from "@/components/sections/WhyTechBridgeX";
import { OurWork } from "@/components/sections/OurWork";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { portfolioProjects } from "@/data/projects";
import { jsonLdWebPage, jsonLdServices, siteConfig } from "@/lib/metadata";

export const metadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            jsonLdWebPage,
            jsonLdServices,
          ]),
        }}
      />

      {/* Rapid Geometric Initial Preloader */}
      <Preloader />

      {/* Desktop Dynamic Custom Cursor */}
      <CustomCursor />

      {/* Synchronized Lenis + GSAP Scroll Engine */}
      <SmoothScroll>
        <div className="relative min-h-screen bg-[#14171A] text-[#F4F5F7] flex flex-col">
          {/* Floating Glassmorphism Navbar */}
          <Navbar />

          {/* Main Experience Flow */}
          <main id="main-content" className="flex-1 w-full">
            {/* 01: Hero */}
            <Hero />

            {/* 02: Who We Are */}
            <WhoWeAre />

            {/* 03: What We Do */}
            <Capabilities />

            {/* 04: How We Can Help */}
            <HowWeHelp />

            {/* 05: How We Work */}
            <TheBridge />

            {/* 06: Why Choose Us */}
            <WhyTechBridgeX />

            {/* 07: Our Work */}
            <OurWork projects={portfolioProjects} />

            {/* 08: Contact Us */}
            <Contact />
          </main>

          {/* Clean Studio Footer */}
          <Footer />
        </div>
      </SmoothScroll>
    </>
  );
}
