"use client";

import React from "react";
import { motion } from "framer-motion";

interface ServiceVisualProps {
  type: "web" | "software" | "mobile" | "marketing" | "seo";
  isActive?: boolean;
}

export function ServiceVisual({ type, isActive = true }: ServiceVisualProps) {
  switch (type) {
    case "web":
      return (
        <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#0E1017] border border-white/10 p-4 flex flex-col justify-between overflow-hidden group">
          {/* Browser Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
            </div>
            <div className="font-mono text-[10px] text-white/40 px-3 py-0.5 rounded bg-white/[0.03]">
              techbridgex.com.au/engine
            </div>
            <div className="w-4 h-4 rounded border border-white/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-ping" />
            </div>
          </div>

          {/* Wireframe Layout Matrix */}
          <div className="grid grid-cols-12 gap-2 flex-1">
            {/* Left Sidebar */}
            <motion.div
              animate={{ opacity: isActive ? 1 : 0.4 }}
              className="col-span-3 rounded-lg bg-white/[0.03] border border-white/5 p-2 flex flex-col gap-1.5"
            >
              <div className="h-2 w-3/4 rounded bg-white/20" />
              <div className="h-1.5 w-1/2 rounded bg-[#00F0FF]/40" />
              <div className="h-1.5 w-full rounded bg-white/10" />
              <div className="h-1.5 w-4/5 rounded bg-white/10" />
              <div className="mt-auto h-3 w-full rounded bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center">
                <span className="font-mono text-[8px] text-[#00F0FF]">LIVE</span>
              </div>
            </motion.div>

            {/* Main Stage */}
            <div className="col-span-9 flex flex-col gap-2">
              <motion.div
                animate={{
                  borderColor: isActive ? "rgba(0,240,255,0.4)" : "rgba(255,255,255,0.06)",
                }}
                className="h-16 rounded-lg bg-gradient-to-r from-white/[0.04] to-[#00F0FF]/[0.05] border border-white/10 p-2 flex items-center justify-between"
              >
                <div className="space-y-1">
                  <div className="h-2.5 w-24 rounded bg-white/40" />
                  <div className="h-1.5 w-36 rounded bg-white/20" />
                </div>
                <div className="w-10 h-10 rounded-md bg-[#00F0FF]/10 border border-[#00F0FF]/40 flex items-center justify-center">
                  <span className="font-mono text-[10px] text-[#00F0FF]">60fps</span>
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-2 flex-1">
                {[1, 2, 3].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ y: isActive ? [0, -3, 0] : 0 }}
                    transition={{ repeat: Infinity, duration: 3, delay: i * 0.3 }}
                    className="rounded-md bg-white/[0.02] border border-white/5 p-2 space-y-1"
                  >
                    <div className="h-1.5 w-full rounded bg-white/20" />
                    <div className="h-1 w-2/3 rounded bg-white/10" />
                    <div className="h-1 w-1/2 rounded bg-[#00F0FF]/30" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "software":
      return (
        <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#0E1017] border border-white/10 p-3 sm:p-5 flex items-center justify-center overflow-hidden">
          {/* Micro Grid Background */}
          <div className="absolute inset-0 bg-tech-grid-dense opacity-25" />

          {/* Central Distributed Core */}
          <div className="relative z-10 w-full flex items-center justify-between sm:justify-around gap-1 sm:gap-2">
            {/* Node 1: API Gateway */}
            <motion.div
              animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="flex flex-col items-center gap-1.5 shrink-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#141722] border border-white/15 flex items-center justify-center shadow-lg">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#9DA3AE]">API</span>
              </div>
              <span className="font-mono text-[8px] sm:text-[9px] text-white/50">GATEWAY</span>
            </motion.div>

            {/* Connecting Pulse Line */}
            <div className="relative flex-1 max-w-[4rem] min-w-[16px] h-[2px] bg-white/10 overflow-hidden">
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="w-6 sm:w-8 h-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
              />
            </div>

            {/* Node 2: Core Microservices Engine */}
            <motion.div
              animate={{
                boxShadow: isActive
                  ? ["0 0 20px rgba(0,240,255,0.2)", "0 0 35px rgba(0,240,255,0.4)", "0 0 20px rgba(0,240,255,0.2)"]
                  : "none",
              }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="flex flex-col items-center gap-1.5 shrink-0"
            >
              <div className="w-13 h-13 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-[#141722] to-[#1A1E2C] border border-[#00F0FF]/60 flex items-center justify-center relative">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-[#00F0FF]/15 border border-[#00F0FF] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#00F0FF] animate-ping" />
                </div>
                <div className="absolute -top-1 -right-1 px-1 py-0.2 bg-[#00F0FF] text-black font-mono text-[7px] font-bold rounded">
                  v2.4
                </div>
              </div>
              <span className="font-mono text-[8px] sm:text-[9px] text-[#00F0FF] font-semibold">CORE ENGINE</span>
            </motion.div>

            {/* Connecting Pulse Line */}
            <div className="relative flex-1 max-w-[4rem] min-w-[16px] h-[2px] bg-white/10 overflow-hidden">
              <motion.div
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.75, ease: "linear" }}
                className="w-6 sm:w-8 h-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
              />
            </div>

            {/* Node 3: Cloud Database & Telemetry */}
            <motion.div
              animate={{ scale: isActive ? [1, 1.05, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
              className="flex flex-col items-center gap-1.5 shrink-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#141722] border border-white/15 flex items-center justify-center shadow-lg">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#9DA3AE]">DATA</span>
              </div>
              <span className="font-mono text-[8px] sm:text-[9px] text-white/50">REDIS/SQL</span>
            </motion.div>
          </div>
        </div>
      );

    case "mobile":
      return (
        <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#0E1017] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
          {/* Layered Mobile Frames */}
          <div className="relative w-40 h-44 flex items-center justify-center">
            {/* Background Layer (Shadow frame) */}
            <motion.div
              animate={{ x: isActive ? -24 : 0, rotate: isActive ? -6 : 0, opacity: 0.4 }}
              transition={{ duration: 0.6 }}
              className="absolute w-28 h-40 rounded-2xl bg-[#141722] border border-white/10 p-2 pointer-events-none"
            >
              <div className="w-full h-2 rounded bg-white/10 mb-2" />
              <div className="w-3/4 h-2 rounded bg-white/5" />
            </motion.div>

            {/* Secondary Layer */}
            <motion.div
              animate={{ x: isActive ? 24 : 0, rotate: isActive ? 6 : 0, opacity: 0.4 }}
              transition={{ duration: 0.6 }}
              className="absolute w-28 h-40 rounded-2xl bg-[#141722] border border-white/10 p-2 pointer-events-none"
            >
              <div className="w-full h-2 rounded bg-white/10 mb-2" />
              <div className="w-3/4 h-2 rounded bg-white/5" />
            </motion.div>

            {/* Primary Front Device Frame */}
            <motion.div
              animate={{ scale: isActive ? 1.05 : 1 }}
              className="relative z-10 w-32 h-44 rounded-2xl bg-[#141722] border-2 border-[#00F0FF]/50 p-2.5 shadow-2xl flex flex-col justify-between"
            >
              {/* Dynamic Island */}
              <div className="w-8 h-1.5 rounded-full bg-black mx-auto mb-1" />

              <div className="space-y-1.5 my-auto">
                <div className="h-6 w-full rounded-lg bg-gradient-to-r from-[#00F0FF]/20 to-transparent border border-[#00F0FF]/30 p-1 flex items-center justify-between">
                  <div className="w-3 h-3 rounded-full bg-[#00F0FF]" />
                  <span className="font-mono text-[7px] text-[#00F0FF]">NATIVE iOS/AND</span>
                </div>
                <div className="h-2 w-full rounded bg-white/15" />
                <div className="h-2 w-4/5 rounded bg-white/10" />
                <div className="h-2 w-2/3 rounded bg-white/10" />
              </div>

              {/* Bottom Nav Bar */}
              <div className="flex justify-around pt-1 border-t border-white/10">
                <div className="w-2 h-2 rounded-full bg-[#00F0FF]" />
                <div className="w-2 h-2 rounded-full bg-white/20" />
                <div className="w-2 h-2 rounded-full bg-white/20" />
              </div>
            </motion.div>
          </div>
        </div>
      );

    case "marketing":
      return (
        <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#0E1017] border border-white/10 p-4 flex items-center justify-center overflow-hidden">
          {/* Expanding Radar Waves */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                animate={{
                  scale: [1, 1.8, 2.2],
                  opacity: [0.6, 0.2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                  delay: ring * 0.9,
                  ease: "easeOut",
                }}
                className="absolute inset-0 rounded-full border border-[#00F0FF]"
              />
            ))}

            {/* Center Beacon */}
            <div className="relative z-10 w-16 h-16 rounded-full bg-gradient-to-br from-[#141722] to-[#1A1E2C] border border-[#00F0FF] shadow-[0_0_25px_rgba(0,240,255,0.4)] flex flex-col items-center justify-center">
              <span className="font-mono text-[9px] text-[#00F0FF] font-bold">REACH</span>
              <span className="font-mono text-[8px] text-white/70">10x ROI</span>
            </div>

            {/* Surrounding Growth Signals */}
            <motion.div
              animate={{ y: [-3, 3, -3] }}
              transition={{ repeat: Infinity, duration: 2.2 }}
              className="absolute -top-1 -right-2 px-2 py-0.5 rounded-full bg-[#141722] border border-green-500/40 text-green-400 font-mono text-[8px]"
            >
              +240% CONV
            </motion.div>
            <motion.div
              animate={{ y: [3, -3, 3] }}
              transition={{ repeat: Infinity, duration: 2.6 }}
              className="absolute -bottom-1 -left-2 px-2 py-0.5 rounded-full bg-[#141722] border border-[#00F0FF]/40 text-[#00F0FF] font-mono text-[8px]"
            >
              AUDIENCE SYNC
            </motion.div>
          </div>
        </div>
      );

    case "seo":
      return (
        <div className="relative w-full h-full min-h-[220px] rounded-xl bg-[#0E1017] border border-white/10 p-4 flex flex-col justify-between overflow-hidden">
          {/* Telemetry Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[10px] text-white/50 uppercase">SERP TELEMETRY</span>
            <span className="font-mono text-[10px] text-[#00F0FF] font-bold">POS #1 RANKING</span>
          </div>

          {/* Ascending Vector Chart */}
          <div className="relative h-24 w-full flex items-end justify-between px-2 pt-4">
            {/* SVG Trend Line */}
            <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              <path
                d="M 0,45 Q 25,40 45,28 T 80,12 T 100,5"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="2"
              />
              <path
                d="M 0,45 Q 25,40 45,28 T 80,12 T 100,5 L 100,50 L 0,50 Z"
                fill="url(#chartGradient)"
              />
            </svg>

            {/* Telemetry markers */}
            <div className="relative z-10 w-full flex justify-between items-end font-mono text-[8px] text-white/40">
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
              <span className="text-[#00F0FF] font-bold">NOW</span>
            </div>
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <div className="rounded bg-white/[0.03] p-1.5">
              <div className="font-mono text-[8px] text-white/40">ORGANIC TRAFFIC</div>
              <div className="font-mono text-xs text-[#00F0FF] font-bold">+348.5%</div>
            </div>
            <div className="rounded bg-white/[0.03] p-1.5">
              <div className="font-mono text-[8px] text-white/40">CORE WEB VITALS</div>
              <div className="font-mono text-xs text-green-400 font-bold">100 / 100</div>
            </div>
          </div>
        </div>
      );
  }
}
