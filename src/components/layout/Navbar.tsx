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
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-6 sm:gap-8 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 border ${
            scrolled
              ? "bg-[#0E1017]/85 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
              : "bg-[#0E1017]/40 backdrop-blur-md border-white/10"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 group cursor-pointer"
            data-cursor-label="HOME"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#141722] to-[#1A1E2C] border border-[#00F0FF]/50 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-[#00F0FF]">
              <span className="font-display font-black text-sm text-[#00F0FF] tracking-tighter">
                TB<span className="text-white">X</span>
              </span>
            </div>
            <span className="font-display font-bold text-sm tracking-wider text-white hidden md:inline-block">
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
          <div className="flex items-center gap-3">
            <MagneticButton
              href="#contact"
              variant="primary"
              size="sm"
              cursorLabel="TALK"
              className="hidden sm:inline-flex"
            >
              Start Project <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white hover:text-[#00F0FF] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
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
            className="fixed inset-0 z-40 bg-[#08090C]/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              <span className="font-mono text-xs text-[#00F0FF] tracking-widest uppercase">
                // NAVIGATION
              </span>
              <div className="flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ x: -30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.08 + 0.1 }}
                    className="font-display text-2xl sm:text-3xl font-bold text-white hover:text-[#00F0FF] transition-colors flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-8 border-t border-white/10">
              <MagneticButton
                href="#contact"
                variant="primary"
                size="lg"
                className="w-full justify-center"
                onClick={() => setMobileMenuOpen(false)}
              >
                Start A Project <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <div className="flex justify-between items-center text-xs font-mono text-[#9DA3AE]">
                <span>AUSTRALIA (AEST)</span>
                <span>hello@techbridgex.com.au</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
