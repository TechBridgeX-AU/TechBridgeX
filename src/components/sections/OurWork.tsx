"use client";

import React, { useState } from "react";
import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { PortfolioProject } from "@/data/projects";
import { ArrowUpRight, ChevronDown, ChevronUp, FolderKanban, Globe } from "lucide-react";

interface OurWorkProps {
  projects?: PortfolioProject[];
  initialCount?: number;
}

export function OurWork({ projects = [], initialCount = 6 }: OurWorkProps) {
  const [showAll, setShowAll] = useState(false);

  const hasPublishedProjects = projects.length > 0;
  const visibleProjects = showAll ? projects : projects.slice(0, initialCount);
  const hasMoreProjects = projects.length > initialCount;

  // Use 3 columns when 3 or 5+ projects are shown so rows stay visually balanced
  const gridColsClass =
    visibleProjects.length === 3 || visibleProjects.length >= 5
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <section
      id="our-work"
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="OUR WORK"
          title="Real Businesses."
          highlight="Real Solutions."
          description="Examples of websites and digital solutions we've created for businesses across different industries."
        />

        {hasPublishedProjects ? (
          <>
            <div className={`grid ${gridColsClass} gap-5 sm:gap-6 mt-8 sm:mt-10`}>
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col hover:shadow-[0_0_30px_rgba(255,106,0,0.08)]"
                >
                  {project.screenshotUrl && (
                    <div className="relative w-full aspect-[16/10] bg-[#14171A] border-b border-white/10 overflow-hidden">
                      <Image
                        src={project.screenshotUrl}
                        alt={`${project.name} website preview`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-sans text-xs font-medium text-[#FF6A00]">
                          {project.industry}
                        </span>
                        {project.status && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-sans text-[11px] font-medium border ${
                              project.status === "Completed"
                                ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                                : "bg-[#FF6A00]/10 text-[#FF6A00] border-[#FF6A00]/30"
                            }`}
                          >
                            {project.status}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3.5">
                        {project.logoUrl ? (
                          <div
                            className={`w-11 h-11 rounded-xl border border-white/15 overflow-hidden flex items-center justify-center shrink-0 ${
                              project.logoBg === "light" ? "bg-white p-1" : "bg-[#14171A]"
                            }`}
                          >
                            <Image
                              src={project.logoUrl}
                              alt={`${project.name} official logo`}
                              width={44}
                              height={44}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00] shrink-0">
                            <Globe className="w-4 h-4" />
                          </div>
                        )}
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#FF6A00] transition-colors">
                          {project.name}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.services.map((service) => (
                          <span
                            key={service}
                            className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-sans text-xs text-[#F4F5F7]"
                          >
                            {service}
                          </span>
                        ))}
                      </div>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-[#FF6A00] hover:text-[#FFA040] transition-colors shrink-0"
                          data-cursor-label="VISIT"
                        >
                          Visit Website <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Expand/Collapse + "More Coming" Footer Bar */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
              <p className="text-sm text-[#A0A6B2] font-sans">
                More client projects are being added regularly. Have a specific industry in mind?{" "}
                <a href="#contact" className="text-[#FF6A00] hover:underline font-medium">
                  Let&apos;s chat
                </a>
                .
              </p>

              {hasMoreProjects && (
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#FF6A00]/50 text-xs sm:text-sm font-sans font-medium text-white transition-colors cursor-pointer shrink-0"
                >
                  {showAll ? (
                    <>
                      Show Fewer Projects <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View All {projects.length} Projects <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="mt-8 sm:mt-10 rounded-2xl bg-[#1E2228] border border-white/10 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-xl bg-[#FF6A00]/10 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00] shrink-0">
                <FolderKanban className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Want to see examples relevant to your industry?
                </h3>
                <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
                  Get in touch and we&apos;ll happily walk you through relevant client work during a quick chat.
                </p>
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto">
              <MagneticButton
                href="#contact"
                variant="secondary"
                size="md"
                cursorLabel="LET'S TALK"
                className="w-full lg:w-auto justify-center"
              >
                Request Examples <ArrowUpRight className="w-4 h-4 ml-1" />
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
