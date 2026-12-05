"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  cursorLabel?: string;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  cursorLabel,
  onClick,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    const deltaX = (clientX - centerX) * 0.35;
    const deltaY = (clientY - centerY) * 0.35;
    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const sizeClasses = {
    sm: "px-4 py-2 text-xs tracking-wider",
    md: "px-6 py-3 text-sm tracking-wider",
    lg: "px-8 py-4 text-base tracking-wider",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-[#FF5400] via-[#FF6A00] to-[#FFA040] text-black font-semibold shadow-[0_0_25px_rgba(255,106,0,0.4)] hover:shadow-[0_0_35px_rgba(255,106,0,0.7)] hover:brightness-110 border border-[#FF6A00]/60",
    secondary:
      "bg-[#252A32] text-[#F4F5F7] font-medium border border-white/10 hover:border-[#FF6A00]/50 hover:bg-[#2E343E] hover:text-white shadow-lg",
    outline:
      "bg-transparent text-[#F4F5F7] font-medium border border-white/20 hover:border-[#FF6A00] hover:text-[#FF6A00] hover:shadow-[0_0_20px_rgba(255,106,0,0.25)]",
    ghost:
      "bg-transparent text-[#A0A6B2] hover:text-[#FF6A00] hover:bg-white/[0.04]",
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 250, damping: 18, mass: 0.5 }}
      className="inline-block"
      data-cursor-label={cursorLabel}
    >
      <div
        className={cn(
          "relative group inline-flex items-center justify-center rounded-full transition-all duration-300 overflow-hidden cursor-pointer select-none",
          sizeClasses[size],
          variantClasses[variant],
          className
        )}
      >
        {/* Glow sheen ripple effect on hover */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none" />
        
        <span className="relative z-10 flex items-center gap-2 font-mono uppercase">
          {children}
        </span>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="inline-block" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className="bg-transparent border-0 p-0 m-0 outline-none" {...props}>
      {content}
    </button>
  );
}
