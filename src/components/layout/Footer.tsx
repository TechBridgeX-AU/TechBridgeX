"use client";

import React, { useEffect, useState } from "react";
import { formatTimeAEST } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const [timeAEST, setTimeAEST] = useState<string>("00:00:00 AEST");
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setTimeAEST(formatTimeAEST());
    setCurrentYear(new Date().getFullYear());

    const interval = setInterval(() => {
      setTimeAEST(formatTimeAEST());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative bg-[#14171A] border-t border-white/10 pt-16 sm:pt-20 pb-10 sm:pb-12 overflow-hidden">
      {/* Background Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#FF6A00]/[0.04] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-12 sm:pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="md:col-span-6 space-y-4 sm:space-y-6">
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
              We design, build and grow high-performance digital products, web platforms, and custom software for ambitious Australian & global enterprises.
            </p>

            {/* Live Australian Time & Status */}
            <div className="inline-flex items-center gap-2.5 sm:gap-3 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/[0.03] border border-white/10 max-w-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
              <span className="font-mono text-[11px] sm:text-xs text-[#A0A6B2] truncate">
                AUSTRALIA (AEST): <strong className="text-white font-semibold">{timeAEST}</strong>
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#FF6A00]">
              // DIRECTORY
            </h4>
            <ul className="space-y-2.5 font-mono text-xs text-[#A0A6B2]">
              <li>
                <a href="#who-we-are" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                  01 / WHO WE ARE
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                  02 / CAPABILITIES
                </a>
              </li>
              <li>
                <a href="#the-bridge" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                  03 / THE BRIDGE PROCESS
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                  04 / WHY TECHBRIDGEX
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FF6A00] transition-colors flex items-center gap-1">
                  05 / START A PROJECT
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Presence & Direct Contact */}
          <div className="md:col-span-3 space-y-3 sm:space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#FF6A00]">
              // STUDIO PRESENCE
            </h4>
            <div className="space-y-2 text-xs font-mono text-[#A0A6B2]">
              <p className="text-white font-medium">AUSTRALIA LABS</p>
              <p>Melbourne · Sydney · Brisbane · Perth</p>
              <p className="pt-2">
                <a
                  href="mailto:hello@techbridgex.com.au"
                  className="text-[#FF6A00] hover:underline inline-flex items-center gap-1 break-all"
                >
                  hello@techbridgex.com.au <ArrowUpRight className="w-3 h-3 shrink-0" />
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2 sm:pt-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A0A6B2] hover:text-[#FF6A00] hover:border-[#FF6A00]/40 transition-colors"
                aria-label="GitHub"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A0A6B2] hover:text-[#FF6A00] hover:border-[#FF6A00]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#A0A6B2] hover:text-[#FF6A00] hover:border-[#FF6A00]/40 transition-colors"
                aria-label="X / Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 font-mono text-[10px] sm:text-[11px] text-[#646C79] text-center sm:text-left">
          <div>
            © {currentYear} TechBridgeX. All rights reserved. Built for Australian & Global Growth.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="hover:text-[#A0A6B2] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#A0A6B2] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#A0A6B2] cursor-pointer">Security SLA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
