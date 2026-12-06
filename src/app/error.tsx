"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log unexpected errors
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#14171A] text-[#F4F5F7] flex flex-col items-center justify-center p-6 relative overflow-hidden select-none">
      {/* Background Radial Glow test*/}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/[0.04] blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-xs text-red-400 tracking-widest uppercase">
            500 // ANOMALY DETECTED
          </span>
        </div>

        <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto text-red-400">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            System Subroutine Interrupted
          </h1>
          <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
            An unexpected error occurred during execution. Our telemetry has logged this event.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF5400] via-[#FF6A00] to-[#FFA040] text-black font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(255,106,0,0.4)] hover:brightness-110 transition-all cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Retry Subroutine
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/[0.04] border border-white/15 text-white font-mono text-xs uppercase tracking-wider hover:bg-white/[0.08] transition-all"
          >
            <Home className="w-4 h-4" /> Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
