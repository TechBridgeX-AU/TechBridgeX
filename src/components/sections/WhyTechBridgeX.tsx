import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  MessageCircle,
  Sliders,
  Eye,
  Wallet,
  LifeBuoy,
  Briefcase,
} from "lucide-react";

interface BenefitItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function WhyTechBridgeX() {
  const benefits: BenefitItem[] = [
    {
      icon: MessageCircle,
      title: "Simple Communication",
      description: "Clear advice without confusing technical language.",
    },
    {
      icon: Sliders,
      title: "Tailored Solutions",
      description: "Built around your business needs.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "Stay informed throughout your project.",
    },
    {
      icon: Wallet,
      title: "Value for Money",
      description: "Solutions aligned with your goals and budget.",
    },
    {
      icon: LifeBuoy,
      title: "Ongoing Support",
      description: "Support options beyond your project launch.",
    },
    {
      icon: Briefcase,
      title: "Business Focused",
      description: "Technology designed with your business goals in mind.",
    },
  ];

  return (
    <section
      id="why-us"
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle Background Accent Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-[#FF6A00]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="WHY CHOOSE US"
          title="More Than a Service Provider."
          highlight="A Partner for Your Business."
          description="We focus on clear communication, practical solutions, and long-term relationships."
        />

        {/* Clean 6-Card Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="group relative p-6 sm:p-7 rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden hover:shadow-[0_0_30px_rgba(255,106,0,0.08)]"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF6A00]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#FF6A00] mb-4 sm:mb-5">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                  {benefit.title}
                </h3>

                <p className="font-sans text-sm sm:text-base text-[#A0A6B2] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
