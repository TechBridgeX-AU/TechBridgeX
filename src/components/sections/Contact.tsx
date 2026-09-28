"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from "lucide-react";

export function Contact() {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(["Web Application"]);
  const [budget, setBudget] = useState<string>("$25k - $50k USD");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const availableScopes = [
    "Web Application",
    "Custom Software",
    "Mobile App (iOS/Android)",
    "Digital Marketing",
    "SEO & Search Growth",
    "Cloud Architecture",
  ];

  const budgetTiers = [
    "< $15k USD",
    "$15k - $35k USD",
    "$35k - $75k USD",
    "$75k+ USD",
  ];

  const toggleScope = (scope: string) => {
    if (selectedScopes.includes(scope)) {
      if (selectedScopes.length > 1) {
        setSelectedScopes(selectedScopes.filter((s) => s !== scope));
      }
    } else {
      setSelectedScopes([...selectedScopes, scope]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative w-full py-16 sm:py-24 md:py-36 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      {/* Background Radial Spotlight */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF6A00]/[0.05] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          indexBadge="05 / INITIATE PROJECT"
          tagline="LET'S BUILD"
          title="Have an idea? Let's engineer"
          highlight="What Comes Next"
          description="Tell us about your technical goals, product requirements, or business objectives. We partner with enterprises across America, Canada, Australia, and worldwide — typically responding within 12 business hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 sm:mt-12">
          {/* Studio Contact & Locations Sidebar */}
          <div className="lg:col-span-4 space-y-6 sm:space-y-8">
            <div className="p-5 sm:p-8 rounded-2xl bg-[#1E2228] border border-white/10 space-y-6">
              <span className="font-mono text-xs text-[#FF6A00] uppercase tracking-widest block">
                // WORLDWIDE REACH
              </span>

              <div className="space-y-4 font-mono text-xs text-[#A0A6B2]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/50 text-[10px] sm:text-xs">GLOBAL INQUIRIES</span>
                    <a
                      href="mailto:autechbridgex@gmail.com"
                      className="text-white hover:text-[#FF6A00] transition-colors break-all"
                    >
                      autechbridgex@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF6A00] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/50 text-[10px] sm:text-xs">CLIENT COVERAGE</span>
                    <p className="text-white font-sans text-xs sm:text-sm">
                      United States · Canada · Australia · United Kingdom · Worldwide
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                  <span className="font-mono text-[11px] sm:text-xs text-white">
                    ACCEPTING GLOBAL CLIENTS
                  </span>
                </div>
                <p className="text-xs text-[#A0A6B2] font-sans mt-1">
                  Sprint allocations open for worldwide development cycles across all timezones.
                </p>
              </div>
            </div>

            {/* Quick Guarantee */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2">
              <span className="font-mono text-xs text-[#FF6A00] block">
                ✓ 100% IP & CODEBASE OWNERSHIP
              </span>
              <p className="text-xs text-[#A0A6B2] font-sans leading-relaxed">
                You retain complete, unrestricted ownership of all design assets, Git repositories, and cloud deployment pipelines.
              </p>
            </div>
          </div>

          {/* Interactive Project Inception Form */}
          <div className="lg:col-span-8">
            <div className="p-5 sm:p-8 md:p-12 rounded-2xl sm:rounded-3xl bg-[#1E2228] border border-white/10 shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 sm:space-y-8"
                  >
                    {/* Step 1: Project Scope Multi-Pills */}
                    <div className="space-y-3">
                      <label className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#A0A6B2] block">
                        01 // WHAT DO YOU NEED ASSISTANCE WITH? (SELECT ALL THAT APPLY)
                      </label>
                      <div className="flex flex-wrap gap-2 sm:gap-2.5">
                        {availableScopes.map((scope) => {
                          const isSelected = selectedScopes.includes(scope);
                          return (
                            <button
                              key={scope}
                              type="button"
                              onClick={() => toggleScope(scope)}
                              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-mono text-[11px] sm:text-xs transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "bg-[#FF6A00] text-black font-semibold shadow-[0_0_15px_rgba(255,106,0,0.4)]"
                                  : "bg-white/[0.04] text-[#A0A6B2] border border-white/10 hover:border-white/30 hover:text-white"
                              }`}
                            >
                              {isSelected ? `✓ ${scope}` : `+ ${scope}`}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Budget Range Pills */}
                    <div className="space-y-3">
                      <label className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#A0A6B2] block">
                        02 // ESTIMATED BUDGET RANGE
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                        {budgetTiers.map((tier) => {
                          const isSelected = budget === tier;
                          return (
                            <button
                              key={tier}
                              type="button"
                              onClick={() => setBudget(tier)}
                              className={`py-2 px-2.5 sm:py-2.5 sm:px-3 text-center rounded-xl font-mono text-[11px] sm:text-xs transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "bg-[#FF6A00]/15 border border-[#FF6A00] text-[#FF6A00] font-bold shadow-[0_0_15px_rgba(255,106,0,0.25)]"
                                  : "bg-white/[0.03] text-[#A0A6B2] border border-white/10 hover:border-white/20 hover:text-white"
                              }`}
                            >
                              {tier}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3: Contact Details */}
                    <div className="space-y-4">
                      <label className="font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#A0A6B2] block">
                        03 // YOUR CONTACT DETAILS
                      </label>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div>
                          <input
                            type="text"
                            required
                            placeholder="Your Name *"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/30 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                          />
                        </div>

                        <div>
                          <input
                            type="email"
                            required
                            placeholder="Work Email *"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/30 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <input
                          type="text"
                          placeholder="Company / Organization Name"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/30 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                        />
                      </div>

                      <div>
                        <textarea
                          rows={4}
                          placeholder="Briefly describe your project, technical vision, or timeline..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/30 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors resize-none"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="font-mono text-[10px] sm:text-xs text-[#646C79] text-center sm:text-left">
                        🔒 256-BIT ENCRYPTED TRANSMISSION
                      </div>

                      <MagneticButton
                        variant="primary"
                        size="lg"
                        cursorLabel="SEND"
                        className="w-full sm:w-auto justify-center"
                      >
                        Transmit Brief <Send className="w-4 h-4 ml-1" />
                      </MagneticButton>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-16 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#FF6A00]/15 border-2 border-[#FF6A00] flex items-center justify-center mx-auto text-[#FF6A00]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-xs text-[#FF6A00] tracking-widest uppercase">
                        // TRANSMISSION CONFIRMED
                      </span>
                      <h3 className="font-display text-3xl sm:text-4xl font-bold text-white">
                        Brief Received, {formData.name || "Partner"}!
                      </h3>
                      <p className="text-[#A0A6B2] text-base max-w-lg mx-auto font-sans">
                        Our lead technical architects are reviewing your specifications. Expect a detailed initial roadmap to arrive at <span className="text-white font-medium">{formData.email}</span> shortly.
                      </p>
                    </div>

                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", company: "", message: "" });
                        }}
                        className="font-mono text-xs text-[#FF6A00] hover:underline"
                      >
                        ← Submit another inquiry
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
