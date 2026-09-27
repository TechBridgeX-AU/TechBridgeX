"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple section detection
      const sections = ["hero", "who-we-are", "capabilities", "the-bridge", "why-us", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#who-we-are", id: "who-we-are" },
    { label: "Capabilities", href: "#capabilities", id: "capabilities" },
    { label: "The Bridge", href: "#the-bridge", id: "the-bridge" },
    { label: "Why Us", href: "#why-us", id: "why-us" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-3 sm:p-6 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-3 sm:gap-8 px-4 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 border w-full max-w-5xl ${
            scrolled
              ? "bg-[#0E1017]/90 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
              : "bg-[#0E1017]/60 backdrop-blur-md border-white/10"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 group cursor-pointer shrink-0"
            data-cursor-label="HOME"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#141722] to-[#1A1E2C] border border-[#00F0FF]/50 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="font-display font-black text-sm text-[#00F0FF] tracking-tighter">
                TB<span className="text-white">X</span>
              </span>
            </div>
            <span className="font-display font-bold text-sm tracking-wider text-white">
              TechBridge<span className="text-[#00F0FF]">X</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 bg-white/[0.03] p-1 rounded-full border border-white/5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-4 py-1.5 rounded-full font-mono text-xs tracking-wider transition-colors duration-200 ${
                    isActive ? "text-[#00F0FF]" : "text-[#9DA3AE] hover:text-white"
                  }`}
                  data-cursor-label={link.label.toUpperCase()}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right Action / Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <MagneticButton
              href="#contact"
              variant="primary"
              size="sm"
              cursorLabel="START"
              className="hidden sm:inline-flex"
            >
              Start Project <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#00F0FF]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#08090C]/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 pt-24 sm:pt-28 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase">
                  // NAVIGATION
                </span>
                <span className="font-mono text-[10px] text-white/40">
                  MELBOURNE · SYDNEY
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06 + 0.05 }}
                    className="py-3 px-3 rounded-xl hover:bg-white/[0.03] font-display text-2xl sm:text-3xl font-bold text-white hover:text-[#00F0FF] transition-all flex items-center justify-between group"
                    data-cursor-label={link.label.toUpperCase()}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-white/30 group-hover:text-[#00F0FF] transition-colors">0{i + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
              <MagneticButton
                href="#contact"
                variant="primary"
                size="lg"
                className="w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start A Project <ArrowUpRight className="w-4 h-4 ml-1" />
              </MagneticButton>
              <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-2 text-xs font-mono text-[#9DA3AE]">
                <span>AUSTRALIA (AEST)</span>
                <a href="mailto:hello@techbridgex.com.au" className="text-[#00F0FF] hover:underline">
                  hello@techbridgex.com.au
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
