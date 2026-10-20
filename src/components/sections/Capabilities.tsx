"use client";

import React, { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceVisual } from "@/components/ui/ServiceVisuals";
import { ArrowUpRight } from "lucide-react";

interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  visualType: "web" | "software" | "mobile" | "marketing" | "seo";
  tags: string[];
  deliverables: string[];
}

export function Capabilities() {
  const [activeId, setActiveId] = useState<string>("01");

  const capabilities: CapabilityItem[] = [
    {
      id: "01",
      index: "01",
      title: "Web Design & Development",
      subtitle: "High-performance web applications & modern digital flagships",
      description:
        "We build award-caliber, blazing fast web applications engineered for conversions. From modern headless frontends to bespoke enterprise web platforms, every pixel is tuned for 60fps smoothness and maximum engagement.",
      visualType: "web",
      tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "GSAP ScrollTrigger", "Headless CMS", "WebGL/Canvas"],
      deliverables: ["Custom Web Architecture", "Awwwards-Level Design", "Global Edge Deployment", "100% Core Web Vitals"],
    },
    {
      id: "02",
      index: "02",
      title: "Custom Software Engineering",
      subtitle: "Scalable cloud architectures, microservices & bespoke business engines",
      description:
        "We architect robust, secure custom software that automates mission-critical operations. Designed with clean modular codebases, fault-tolerant infrastructure, and high-throughput database design.",
      visualType: "software",
      tags: ["Distributed Systems", "PostgreSQL / Redis", "REST / GraphQL APIs", "Microservices", "Docker & Kubernetes"],
      deliverables: ["Cloud-Native Backends", "Custom SaaS Platforms", "ERP & Workflow Automation", "Automated CI/CD Pipelines"],
    },
    {
      id: "03",
      index: "03",
      title: "Mobile Applications",
      subtitle: "Fluid iOS & Android native apps engineered for sticky retention",
      description:
        "Crafting intuitive mobile experiences with buttery-smooth 120Hz gesture physics, seamless offline synchronization, push notification telemetry, and rock-solid native device integrations.",
      visualType: "mobile",
      tags: ["React Native", "iOS & Android", "Biometric Auth", "Offline Sync", "Real-Time WebSockets"],
      deliverables: ["App Store & Play Store Submissions", "Native Module Bridging", "In-App Purchases & Subscriptions", "Analytics Dashboards"],
    },
    {
      id: "04",
      index: "04",
      title: "Digital Marketing & Growth",
      subtitle: "Data-driven acquisition engines & multi-channel conversion funnels",
      description:
        "Turn visitors into loyal enterprise customers with high-converting landing architectures, automated lead routing, targeted paid search and social campaigns, and granular telemetry.",
      visualType: "marketing",
      tags: ["Conversion Funnels", "Paid Media / Ads", "CRM Integrations", "Multi-Touch Attribution", "Lifecycle Automation"],
      deliverables: ["High-Conversion Landing Pages", "Lead Scoring Systems", "Full-Funnel Analytics Setup", "Growth Retargeting"],
    },
    {
      id: "05",
      index: "05",
      title: "SEO & Search Engine Dominance",
      subtitle: "Technical search authority & programmatic search scaling",
      description:
        "Rank #1 on Google for high-intent search queries. We engineer deep technical SEO infrastructure, semantic JSON-LD graph structures, automated schema pipelines, and lightning load speeds.",
      visualType: "seo",
      tags: ["Technical SEO", "Schema.org / JSON-LD", "Core Web Vitals 100", "Programmatic SEO", "Keyword Topology"],
      deliverables: ["Complete Technical Audits", "SERP Top 3 Positioning", "Content Strategy Blueprints", "Competitor Gap Telemetry"],
    },
  ];

  return (
    <section
      id="capabilities"
      className="relative w-full py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="02 / CAPABILITIES"
          tagline="WHAT WE DO"
          title="Everything you need to build &"
          highlight="Scale Digitally"
          description="A complete multi-disciplinary engineering suite designed to take ambitious ideas from across the US, Canada, Australia, and worldwide to global market leadership."
        />

        {/* Expandable Capabilities Stack */}
        <div className="divide-y divide-white/10 border-y border-white/10 mt-8 sm:mt-12">
          {capabilities.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setActiveId(isOpen ? "" : item.id)}
                className={`group cursor-pointer transition-colors duration-300 ${
                  isOpen ? "bg-white/[0.02]" : "hover:bg-white/[0.01]"
                }`}
                data-cursor-label={isOpen ? "CLOSE" : "OPEN"}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveId(isOpen ? "" : item.id);
                  }
                }}
              >
                {/* Collapsed Row Header */}
                <div className="py-5 sm:py-8 md:py-10 flex items-start sm:items-center justify-between gap-4">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-6 md:gap-10">
                    <span className="font-mono text-xs sm:text-base text-[#FF6A00] font-semibold mt-1 sm:mt-0">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="font-display text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white group-hover:text-[#FF6A00] transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-base text-[#A0A6B2] mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center shrink-0">
                    <div
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "bg-[#FF6A00] border-[#FF6A00] text-black rotate-45 shadow-[0_0_15px_rgba(255,106,0,0.4)]"
                          : "border-white/20 text-white group-hover:border-[#FF6A00] group-hover:text-[#FF6A00]"
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Expanded Content Drawer - Server-rendered and accessible in DOM for crawlability */}
                <div
                  className="capabilities-drawer"
                  data-state={isOpen ? "open" : "closed"}
                  aria-hidden={!isOpen}
                >
                  <div className="capabilities-drawer-inner">
                    <div className="pb-8 sm:pb-12 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center border-t border-white/5">
                      {/* Description & Technical Specs */}
                      <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                        <p className="text-sm sm:text-base md:text-lg text-[#A0A6B2] leading-relaxed font-sans">
                          {item.description}
                        </p>

                        {/* Technology Badges */}
                        <div className="space-y-2">
                          <span className="font-mono text-xs text-[#FF6A00] uppercase tracking-wider block">
                            {"// TECHNOLOGIES & TOOLS"}
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {item.tags.map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-xs text-[#F4F5F7]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Key Deliverables */}
                        <div className="space-y-2 pt-2">
                          <span className="font-mono text-xs text-[#FF6A00] uppercase tracking-wider block">
                            {"// KEY DELIVERABLES"}
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {item.deliverables.map((deliv, dIdx) => (
                              <div
                                key={dIdx}
                                className="flex items-center gap-2 font-mono text-xs text-[#A0A6B2]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6A00]" />
                                <span>{deliv}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Interactive Dynamic Schematic Preview */}
                      <div className="lg:col-span-6 w-full h-full min-h-[240px]">
                        <ServiceVisual type={item.visualType} isActive={isOpen} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
