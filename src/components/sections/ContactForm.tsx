"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "Website Design & Development",
    message: "",
  });

  const serviceOptions = [
    "Website Design & Development",
    "Custom Software Development",
    "Mobile App Development",
    "Social Media Presence",
    "Search Engine Optimisation (SEO)",
    "Cloud & Hosting Solutions",
    "Not Sure Yet — Need Advice",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="p-6 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl bg-[#1E2228] border border-white/10 shadow-2xl relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!submitted ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-5 sm:space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-full-name"
                  className="font-sans text-xs sm:text-sm font-medium text-[#F4F5F7] block"
                >
                  Full Name <span className="text-[#FF6A00]">*</span>
                </label>
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/35 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="font-sans text-xs sm:text-sm font-medium text-[#F4F5F7] block"
                >
                  Email Address <span className="text-[#FF6A00]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  placeholder="you@yourbusiness.com.au"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/35 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="contact-phone"
                  className="font-sans text-xs sm:text-sm font-medium text-[#F4F5F7] block"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="04XX XXX XXX"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/35 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-service"
                  className="font-sans text-xs sm:text-sm font-medium text-[#F4F5F7] block"
                >
                  Service of Interest
                </label>
                <select
                  id="contact-service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-[#14171A] border border-white/10 text-white text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors cursor-pointer"
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option} className="bg-[#1E2228] text-white">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="font-sans text-xs sm:text-sm font-medium text-[#F4F5F7] block"
              >
                How Can We Help?
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us a little about your business, what you'd like to achieve, or any questions you have..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder-white/35 text-base sm:text-sm focus:outline-none focus:border-[#FF6A00] focus:ring-1 focus:ring-[#FF6A00] transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-sans text-xs text-[#A0A6B2] text-center sm:text-left">
                No obligation — we&apos;ll reply with clear, practical advice.
              </p>

              <MagneticButton
                type="submit"
                variant="primary"
                size="lg"
                cursorLabel="SEND"
                className="w-full sm:w-auto justify-center"
              >
                Send Enquiry <Send className="w-4 h-4 ml-1" />
              </MagneticButton>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-12 sm:py-16 text-center space-y-5"
          >
            <div className="w-16 h-16 rounded-full bg-[#FF6A00]/15 border-2 border-[#FF6A00] flex items-center justify-center mx-auto text-[#FF6A00]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="font-sans text-xs font-semibold text-[#FF6A00] tracking-wider uppercase block">
                Enquiry Received
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Thanks, {formData.fullName}!
              </h3>
              <p className="text-[#A0A6B2] text-sm sm:text-base max-w-md mx-auto font-sans leading-relaxed">
                We&apos;ve received your enquiry regarding{" "}
                <span className="text-white font-medium">{formData.service}</span> and will reply to{" "}
                <span className="text-white font-medium">{formData.email}</span> shortly.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: "",
                    email: "",
                    phone: "",
                    service: "Website Design & Development",
                    message: "",
                  });
                }}
                className="font-sans text-xs font-medium text-[#FF6A00] hover:underline cursor-pointer"
              >
                Send another enquiry
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
