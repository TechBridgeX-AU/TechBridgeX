import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export interface WorldClockTime {
  hub: string;
  code: string;
  timeZone: string;
  time: string;
}

export function formatWorldTime(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "00:00:00";
  }
}

export function getGlobalHubTimes(): WorldClockTime[] {
  return [
    { hub: "NEW YORK", code: "EST", timeZone: "America/New_York", time: formatWorldTime("America/New_York") },
    { hub: "TORONTO", code: "EST", timeZone: "America/Toronto", time: formatWorldTime("America/Toronto") },
    { hub: "LONDON", code: "GMT", timeZone: "Europe/London", time: formatWorldTime("Europe/London") },
    { hub: "SYDNEY", code: "AEST", timeZone: "Australia/Sydney", time: formatWorldTime("Australia/Sydney") },
  ];
}

export function formatTimeAEST(): string {
  return `${formatWorldTime("Australia/Sydney")} AEST`;
}
