"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { useResponsive } from "@/hooks/useMediaQuery";

export function CustomCursor() {
  const { isTouch } = useResponsive();
  const [mounted, setMounted] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.1 };
  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  const dotConfig = { damping: 50, stiffness: 900, mass: 0.05 };
  const dotX = useSpring(-100, dotConfig);
  const dotY = useSpring(-100, dotConfig);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);

      // Check if target or parent has a custom cursor label
      const target = e.target as HTMLElement | null;
      const labelElement = target?.closest("[data-cursor-label]") as HTMLElement | null;
      if (labelElement) {
        setCursorLabel(labelElement.getAttribute("data-cursor-label"));
      } else {
        setCursorLabel(null);
      }

      // Check if hovering interactive element
      const interactive = target?.closest("a, button, input, textarea, select, [role='button']");
      setIsHoveringLink(!!interactive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [cursorX, cursorY, dotX, dotY]);

  if (!mounted || isTouch || !isVisible) return null;

  return (
    <>
      {/* Outer Follower Ring / Pill */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center will-change-transform"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      >
        <motion.div
          animate={{
            width: cursorLabel ? 80 : isHoveringLink ? 48 : 32,
            height: cursorLabel ? 32 : isHoveringLink ? 48 : 32,
            borderRadius: cursorLabel ? "9999px" : "50%",
            backgroundColor: cursorLabel
              ? "rgba(0, 240, 255, 0.9)"
              : isHoveringLink
              ? "rgba(0, 240, 255, 0.12)"
              : "rgba(255, 255, 255, 0.05)",
            borderColor: cursorLabel || isHoveringLink ? "#00F0FF" : "rgba(255, 255, 255, 0.25)",
            borderWidth: "1px",
            scale: isHoveringLink && !cursorLabel ? 1.2 : 1,
          }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="flex items-center justify-center backdrop-blur-[2px] transition-colors"
        >
          {cursorLabel && (
            <span className="font-mono text-[10px] font-bold text-black uppercase tracking-wider px-2 select-none">
              {cursorLabel}
            </span>
          )}
        </motion.div>
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{
          x: dotX,
          y: dotY,
        }}
      >
        <motion.div
          animate={{
            opacity: cursorLabel ? 0 : 1,
            scale: isHoveringLink ? 0.5 : 1,
          }}
          className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]"
        />
      </motion.div>
    </>
  );
}
