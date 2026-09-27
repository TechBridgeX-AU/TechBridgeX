"use client";

import React from "react";
import { motion } from "framer-motion";

export function StatementMarquee() {
  const words = [
    "DESIGN",
    "DEVELOP",
    "LAUNCH",
    "OPTIMISE",
    "SCALE",
    "GROW",
  ];

  return (
    <section className="relative w-full py-8 sm:py-14 md:py-16 bg-[#14171A] border-y border-white/10 overflow-hidden select-none">
      {/* Subtle Orange Glow Beam */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#14171A] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#14171A] to-transparent z-10 pointer-events-none" />

      {/* Infinite Horizontal Running Ribbon */}
      <div className="flex whitespace-nowrap overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 25,
            ease: "linear",
          }}
          className="flex items-center gap-6 sm:gap-10 shrink-0 will-change-transform"
        >
          {[...Array(4)].map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              {words.map((word, wIdx) => (
                <div key={wIdx} className="flex items-center gap-6 sm:gap-10">
                  <span
                    className={`font-display text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-black tracking-tight uppercase ${
                      wIdx % 2 === 0
                        ? "text-white"
                        : "text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] hover:[-webkit-text-stroke:1px_#FF6A00] transition-all"
                    }`}
                  >
                    {word}
                  </span>
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#FF6A00] shadow-[0_0_12px_#FF6A00]" />
                </div>
              ))}
            </React.Fragment>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
