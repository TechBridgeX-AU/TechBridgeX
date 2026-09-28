"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Menu, X, ArrowUpRight, Sparkles, Mail, MapPin } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Section detection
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [mobileMenuOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navLinks = [
    { label: "Overview", href: "#who-we-are", id: "who-we-are" },
    { label: "Capabilities", href: "#capabilities", id: "capabilities" },
    { label: "The Bridge", href: "#the-bridge", id: "the-bridge" },
    { label: "Why Us", href: "#why-us", id: "why-us" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center p-2.5 xs:p-3 sm:p-6 pointer-events-none">
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-8 px-3.5 xs:px-4 sm:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 border w-full max-w-5xl ${
            scrolled || mobileMenuOpen
              ? "bg-[#1E2228]/95 backdrop-blur-xl border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-[#1E2228]/80 backdrop-blur-md border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.25)]"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 group cursor-pointer shrink-0"
            data-cursor-label="HOME"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#252A32] to-[#2E343E] border border-[#FF6A00]/50 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:border-[#FF6A00] shadow-[0_0_15px_rgba(255,106,0,0.2)] shrink-0">
              <span className="font-display font-black text-sm text-[#FF6A00] tracking-tighter">
                TB<span className="text-white">X</span>
              </span>
            </div>
            <span className="font-display font-bold text-sm sm:text-base tracking-wider text-white">
              TechBridge<span className="text-[#FF6A00]">X</span>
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
                    isActive ? "text-[#FF6A00]" : "text-[#A0A6B2] hover:text-white"
                  }`}
                  data-cursor-label={link.label.toUpperCase()}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/30"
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
              className={`lg:hidden w-9 h-9 xs:w-10 xs:h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                mobileMenuOpen
                  ? "bg-[#FF6A00]/20 border border-[#FF6A00] text-[#FF6A00] shadow-[0_0_15px_rgba(255,106,0,0.3)]"
                  : "bg-white/[0.06] border border-white/12 text-white hover:text-[#FF6A00] hover:border-[#FF6A00]/40"
              }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-[#FF6A00]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Full-Screen Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#14171A]/98 backdrop-blur-3xl flex flex-col justify-between p-5 xs:p-6 sm:p-8 pt-20 xs:pt-24 sm:pt-28 lg:hidden overflow-y-auto"
          >
            {/* Top Navigation Items */}
            <div className="flex flex-col gap-5 pt-2">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono text-xs text-[#FF6A00] tracking-widest uppercase flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-[#FF6A00]" />
                  // NAVIGATION
                </span>
                <span className="font-mono text-[10px] text-white/40">
                  GLOBAL // WORLDWIDE LABS
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {navLinks.map((link, i) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.05 + 0.05 }}
                      className={`py-3 px-3.5 rounded-xl font-display text-2xl xs:text-3xl font-bold transition-all flex items-center justify-between group ${
                        isActive
                          ? "bg-white/[0.05] text-[#FF6A00] border border-[#FF6A00]/30"
                          : "text-white hover:text-[#FF6A00] hover:bg-white/[0.03]"
                      }`}
                      data-cursor-label={link.label.toUpperCase()}
                    >
                      <span className="flex items-center gap-3">
                        {isActive && <span className="w-2 h-2 rounded-full bg-[#FF6A00]" />}
                        {link.label}
                      </span>
                      <span className="font-mono text-xs text-white/30 group-hover:text-[#FF6A00] transition-colors">
                        0{i + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions & Contact */}
            <div className="space-y-4 pt-6 border-t border-white/10 mt-6">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FF5400] via-[#FF6A00] to-[#FFA040] text-black font-mono font-bold text-sm tracking-wider uppercase shadow-[0_0_25px_rgba(255,106,0,0.4)] active:scale-[0.98] transition-all"
              >
                Start A Project <ArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex flex-col gap-2 pt-2 text-xs font-mono text-[#A0A6B2]">
                <div className="flex items-center gap-2 text-white">
                  <Mail className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                  <a
                    href="mailto:autechbridgex@gmail.com"
                    className="text-[#FF6A00] hover:underline"
                  >
                    autechbridgex@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6A00] shrink-0" />
                  <span>Worldwide Labs // Global Operations</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
