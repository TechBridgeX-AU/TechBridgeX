"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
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
                {"// TRANSMISSION CONFIRMED"}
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
                className="font-mono text-xs text-[#FF6A00] hover:underline cursor-pointer"
              >
                ← Submit another inquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
