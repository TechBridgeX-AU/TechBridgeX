import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactForm } from "@/components/sections/ContactForm";
import { Mail, MapPin, Clock } from "lucide-react";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Background Radial Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF6A00]/[0.05] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="CONTACT US"
          title="Let's Talk About"
          highlight="Your Business."
          description="Have an idea, need some advice or not sure where to start? We're here to help you find the right solution for your business."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 sm:mt-10">
          {/* Friendly Contact Details Sidebar */}
          <div className="lg:col-span-4 space-y-5 sm:space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 space-y-6">
              <div className="space-y-1">
                <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                  Get in Touch
                </h3>
                <p className="text-sm text-[#A0A6B2] font-sans leading-relaxed">
                  Tell us a little about what you&apos;re looking for and we&apos;ll get back to you promptly.
                </p>
              </div>

              <div className="space-y-4 font-sans text-sm text-[#A0A6B2]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0 mt-1" />
                  <div>
                    <span className="block text-white/60 text-xs mb-0.5">Email</span>
                    <a
                      href="mailto:info@techbridgex.com.au"
                      className="text-white hover:text-[#FF6A00] transition-colors break-all font-medium"
                    >
                      info@techbridgex.com.au
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-1" />
                  <div>
                    <span className="block text-white/60 text-xs mb-0.5">Where We Work</span>
                    <p className="text-white">
                      Australia &amp; Worldwide
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FF6A00] shrink-0 mt-1" />
                  <div>
                    <span className="block text-white/60 text-xs mb-0.5">Response Time</span>
                    <p className="text-white">
                      Friendly, clear replies within one business day
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <span className="font-sans text-xs font-semibold text-[#FF6A00] block">
                Plain-English Advice, No Pressure
              </span>
              <p className="text-xs sm:text-sm text-[#A0A6B2] font-sans leading-relaxed">
                Whether you&apos;re starting from scratch or improving an existing website or system, we&apos;ll give you honest guidance on the best next steps.
              </p>
            </div>
          </div>

          {/* Simplified Enquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
