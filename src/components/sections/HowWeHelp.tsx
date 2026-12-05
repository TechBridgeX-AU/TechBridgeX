import React from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ChallengeItem {
  challenge: string;
  solution: string;
}

export function HowWeHelp() {
  const challenges: ChallengeItem[] = [
    {
      challenge: "Need a professional website?",
      solution: "We can design and build one tailored to your business and customers.",
    },
    {
      challenge: "Want more customers?",
      solution: "We can help you reach the right audience online and turn visits into enquiries.",
    },
    {
      challenge: "Spending too much time on manual tasks?",
      solution: "We can build simple tools that streamline your everyday business operations.",
    },
    {
      challenge: "Struggling to appear on Google?",
      solution: "We can help improve your online visibility so local customers find you easily.",
    },
    {
      challenge: "Have an app idea?",
      solution: "We can help shape, design, and bring your mobile app idea to life.",
    },
    {
      challenge: "Have an outdated website?",
      solution: "We can give your business a fresh, modern online presence that works on every device.",
    },
  ];

  return (
    <section
      id="how-we-help"
      className="relative w-full py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-8 bg-[#14171A] border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          indexBadge="HOW WE CAN HELP"
          title="Your Challenges."
          highlight="Our Solutions."
          description="You don't need to know the technical terms — just tell us what you want to achieve, and we'll help you get there."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-8 sm:mt-10">
          {challenges.map((item) => (
            <div
              key={item.challenge}
              className="group p-5 sm:p-6 rounded-2xl bg-[#1E2228] border border-white/10 hover:border-[#FF6A00]/45 transition-all duration-300 flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-lg bg-[#FF6A00]/10 border border-[#FF6A00]/30 flex items-center justify-center text-[#FF6A00] shrink-0 mt-0.5">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-[#FF6A00] transition-colors">
                  {item.challenge}
                </h3>
                <p className="text-sm sm:text-base text-[#A0A6B2] font-sans leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex justify-start">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-sans font-semibold text-[#FF6A00] hover:text-[#FFA040] transition-colors group"
            data-cursor-label="LET'S TALK"
          >
            <span>Not sure what your business needs? Let&apos;s chat</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
