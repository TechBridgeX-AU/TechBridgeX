import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Background Radial Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF6A00]/[0.05] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="05 / INITIATE PROJECT"
          tagline="LET'S BUILD"
          title="Have an idea? Let's engineer"
          highlight="What Comes Next"
          description="Tell us about your technical goals, product requirements, or business objectives. We partner with enterprises across America, Canada, Australia, and worldwide — typically responding within 12 business hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 sm:mt-12">
          {/* Studio Contact & Locations Sidebar */}
          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            <div className="p-5 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 space-y-6">
              <span className="font-mono text-xs text-[#FF6A00] uppercase tracking-widest block">
                {"// WORLDWIDE REACH"}
              </span>

              <div className="space-y-4 font-mono text-xs text-[#A0A6B2]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/50 text-[10px] sm:text-xs">GLOBAL INQUIRIES</span>
                    <a
                      href="mailto:info@techbridgex.com.au"
                      className="text-white hover:text-[#FF6A00] transition-colors break-all"
                    >
                      info@techbridgex.com.au
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/50 text-[10px] sm:text-xs">CLIENT COVERAGE</span>
                    <p className="text-white font-sans text-xs sm:text-sm">
                      United States · Canada · Australia · United Kingdom · Worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                  <span className="font-mono text-[11px] sm:text-xs text-white">
                    ACCEPTING GLOBAL CLIENTS
                  </span>
                </div>
                <p className="text-xs text-[#A0A6B2] font-sans mt-1">
                  Sprint allocations open for worldwide development cycles across all timezones.
                </p>
              </div>
            </div>

            {/* Quick Guarantee */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <span className="font-mono text-xs text-[#FF6A00] block">
                ✓ 100% IP & CODEBASE OWNERSHIP
              </span>
              <p className="text-xs text-[#A0A6B2] font-sans leading-relaxed">
                You retain complete, unrestricted ownership of all design assets, Git repositories, and cloud deployment pipelines.
              </p>
            </div>
          </div>

          {/* Interactive Project Inception Form Client Component */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
