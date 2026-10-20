import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found | TechBridgeX",
  description: "The requested page could not be located on the TechBridgeX network.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#14171A] text-[#F4F5F7] flex flex-col items-center justify-center p-6 relative overflow-hidden select-none">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FF6A00]/[0.06] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full text-center space-y-6">
        {/* Monospace Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#FF6A00] animate-pulse" />
          <span className="font-mono text-xs text-[#FF6A00] tracking-widest uppercase">
            404 // SIGNAL LOST
          </span>
        </div>

        {/* Large 404 Headline */}
        <h1 className="font-display text-7xl sm:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#FF5400] via-[#FF7A00] to-[#FFA040] glow-orange">
          404
        </h1>

        <div className="space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Page Not Found
          </h2>
          <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
            The requested endpoint or coordinate does not exist on this network. It may have been relocated, refactored, or decommissioned.
          </p>
        </div>

        <div className="pt-4 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF5400] via-[#FF6A00] to-[#FFA040] text-black font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(255,106,0,0.4)] hover:shadow-[0_0_35px_rgba(255,106,0,0.7)] hover:brightness-110 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Safe Coordinates
          </Link>
        </div>
      </div>
    </div>
  );
}
