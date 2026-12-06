import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  Globe,
  Code2,
  Smartphone,
  Sparkles,
  Search,
  Cloud,
} from "lucide-react";

interface ServiceItem {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function Capabilities() {
  const services: ServiceItem[] = [
    {
      title: "Website Design & Development",
      description:
        "Professional websites designed to help your business stand out, build trust with visitors, and attract more genuine customer enquiries.",
      icon: Globe,
    },
    {
      title: "Custom Software Development",
      description:
        "Software built around the way your business works to simplify everyday tasks, reduce manual work, and save valuable time.",
      icon: Code2,
    },
    {
      title: "Mobile App Development",
      description:
        "Easy-to-use mobile apps for iPhone and Android that keep your customers connected and make doing business effortless.",
      icon: Smartphone,
    },
    {
      title: "Social Media Presence",
      description:
        "Consistent branding, visual content, and profile management that keep your business active, credible, and engaging across social platforms.",
      icon: Sparkles,
    },
    {
      title: "Search Engine Optimisation (SEO)",
      description:
        "Help potential customers find your business when they search on Google, bringing more relevant traffic straight to you.",
      icon: Search,
    },
    {
      title: "Cloud & Hosting Solutions",
      description:
        "Reliable cloud setup and website hosting that keeps your website and business systems running smoothly, securely, and fast.",
      icon: Cloud,
    },
  ];

  return (
    <section
      id="services"
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="OUR SERVICES"
          title="Digital Solutions for"
          highlight="Your Business."
          description="Practical, reliable technology services tailored to help your business grow and run more smoothly."
        />

        {/* Clean 3-Column Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-10">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative p-6 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_rgba(255,106,0,0.08)] flex flex-col"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-5 text-[#FF6A00] group-hover:scale-105 group-hover:border-[#FF6A00]/40 transition-transform duration-300">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-[#FF6A00] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
