"use client";

import React, { useEffect, useState } from "react";
import { getGlobalHubTimes, type WorldClockTime } from "@/lib/utils";
import { Globe2 } from "lucide-react";

export function WorldClockWidget() {
  const [hubTimes, setHubTimes] = useState<WorldClockTime[]>(() => getGlobalHubTimes());
  const [activeHubIndex, setActiveHubIndex] = useState<number>(0);

  useEffect(() => {
    const clockInterval = setInterval(() => {
      setHubTimes(getGlobalHubTimes());
    }, 1000);

    const rotationInterval = setInterval(() => {
      setActiveHubIndex((prev) => (prev + 1) % 4);
    }, 3500);

    return () => {
      clearInterval(clockInterval);
      clearInterval(rotationInterval);
    };
  }, []);

  const activeHub = hubTimes[activeHubIndex] || {
    hub: "WORLDWIDE",
    code: "UTC",
    time: "00:00:00",
  };

  return (
    <div className="space-y-2.5">
      <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/[0.03] border border-white/10 max-w-full">
        <Globe2 className="w-3.5 h-3.5 text-[#FF6A00] shrink-0 animate-spin-slow" />
        <span className="font-mono text-[11px] sm:text-xs text-[#A0A6B2]">
          {activeHub.hub} ({activeHub.code}):{" "}
          <strong className="text-white font-semibold">{activeHub.time}</strong>
        </span>
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse ml-1" />
      </div>

      {/* Multi-region pills */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {hubTimes.map((h, idx) => (
          <button
            key={h.hub}
            type="button"
            onClick={() => setActiveHubIndex(idx)}
            className={`px-2.5 py-1 rounded-md font-mono text-[10px] sm:text-[11px] transition-all cursor-pointer ${
              activeHubIndex === idx
                ? "bg-[#FF6A00]/20 border border-[#FF6A00] text-[#FF6A00] font-semibold"
                : "bg-white/[0.02] border border-white/5 text-white/50 hover:text-white"
            }`}
          >
            {h.hub.slice(0, 3)} {h.time}
          </button>
        ))}
      </div>
    </div>
  );
}
