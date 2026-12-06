"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Preloader({ onComplete }: { onComplete?: () => void }) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const delay = prefersReducedMotion ? 150 : 900;
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
      if (typeof window !== "undefined") {
        import("gsap/ScrollTrigger")
          .then(({ ScrollTrigger }) => {
            ScrollTrigger.refresh();
          })
          .catch(() => {});
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <>
      <noscript>
        <style>{`.tbx-preloader { display: none !important; }`}</style>
      </noscript>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="tbx-preloader fixed inset-0 z-[99999] bg-[#14171A] flex flex-col items-center justify-center pointer-events-none"
          >
          {/* Central Geometric Convergence */}
          <div className="relative flex flex-col items-center gap-6">
            <div className="relative w-24 h-24 flex items-center justify-center">
              {/* Spinning geometric rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-dashed border-[#FF6A00]/40"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-white/20"
              />

              {/* T - B - X Dynamic Trace */}
              <div className="relative z-10 flex items-center font-display font-black text-2xl tracking-tighter text-white">
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                  className="text-white"
                >
                  T
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: 0.2 }}
                  className="text-[#A0A6B2]"
                >
                  ·B·
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: 0.35 }}
                  className="text-[#FF6A00] glow-orange"
                >
                  X
                </motion.span>
              </div>
            </div>

            {/* Resolving Wordmark */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.4 }}
              className="flex flex-col items-center gap-1.5"
            >
              <span className="font-display font-bold text-sm tracking-[0.25em] text-white">
                TECHBRIDGEX
              </span>
              <span className="font-mono text-[10px] text-[#FF6A00] tracking-widest uppercase">
                YOUR DIGITAL TECHNOLOGY PARTNER
              </span>
            </motion.div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
