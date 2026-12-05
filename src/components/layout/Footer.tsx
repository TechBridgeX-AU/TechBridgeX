import React from "react";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#14171A] border-t border-white/10 pt-14 sm:pt-18 pb-10 sm:pb-12 overflow-hidden">
      {/* Background Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#FF6A00]/[0.04] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-14 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#252A32] to-[#2E343E] border border-[#FF6A00]/60 flex items-center justify-center shadow-[0_0_20px_rgba(255,106,0,0.25)]">
                <span className="font-display font-black text-base sm:text-lg text-[#FF6A00] tracking-tighter">
                  TB<span className="text-white">X</span>
                </span>
              </div>
              <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-white">
                TechBridge<span className="text-[#FF6A00]">X</span>
              </span>
            </div>

            <p className="text-[#A0A6B2] text-sm sm:text-base max-w-md font-sans leading-relaxed">
              Your digital technology partner. We design websites, build custom software, and help businesses grow online across Australia and worldwide.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FF6A00]">
              Navigation
            </h4>
            <ul className="space-y-2.5 font-sans text-sm text-[#A0A6B2]">
              <li>
                <a href="#hero" className="hover:text-[#FF6A00] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FF6A00] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#FF6A00] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#how-we-work" className="hover:text-[#FF6A00] transition-colors">
                  How We Work
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#FF6A00] transition-colors">
                  Our Work
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF6A00] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#FF6A00]">
              Contact
            </h4>
            <div className="space-y-2 text-sm font-sans text-[#A0A6B2]">
              <p className="text-white font-medium">Australia &amp; Worldwide</p>
              <p>Supporting small, medium and large businesses</p>
              <p className="pt-1">
                <a
                  href="mailto:info@techbridgex.com.au"
                  className="text-[#FF6A00] hover:underline inline-flex items-center gap-1 break-all font-medium"
                >
                  info@techbridgex.com.au <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 font-sans text-xs text-[#646C79] text-center sm:text-left">
          <div>
            © {currentYear} TechBridgeX. All rights reserved.
          </div>
          <div>
            Simple, reliable digital solutions for your business.
          </div>
        </div>
      </div>
    </footer>
  );
}
