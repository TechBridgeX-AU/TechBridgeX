export type ProjectStatus = "Completed" | "Ongoing";

export interface PortfolioProject {
  /** Unique identifier (used as React key) */
  id: string;
  /** Client or project display name */
  name: string;
  /** Plain-English business industry (e.g. "Transport & Logistics") */
  industry: string;
  /** Set to "Completed" or "Ongoing" once verified */
  status?: ProjectStatus;
  /** Services provided (keep to 1-3 clear service names) */
  services: string[];
  /** Short 1-sentence plain-English summary (~15-20 words) */
  description: string;
  /** Optional 16:10 screenshot saved in /public/projects/ (e.g. "/projects/masutabros.webp") */
  screenshotUrl?: string;
  /** Optional square client logo saved in /public/projects/ */
  logoUrl?: string;
  /** Background surface behind the logo badge ("dark" default, "light" for logos with white backgrounds) */
  logoBg?: "dark" | "light";
  /** Live website URL */
  liveUrl?: string;
}

/**
 * To add a new client project:
 * 1. (Optional) Drop a screenshot and/or logo into `public/projects/`.
 * 2. Append a new object to `portfolioProjects` below.
 * The homepage grid and "Show More" toggle update automatically.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "masuta-bros",
    name: "Masuta Bros Logistics",
    industry: "Transport & Logistics",
    // status: "Completed",
    services: ["Website Design & Development"],
    description:
      "Business website built for Masuta Bros Logistics to present their Australian freight and logistics services clearly online.",
    logoUrl: "/projects/masutabros-logo.jpg",
    logoBg: "light",
    // screenshotUrl: "/projects/masutabros.webp",
    liveUrl: "https://masutabros.com",
  },
  {
    id: "gravity-financial",
    name: "Gravity Financial",
    industry: "Financial Services",
    // status: "Completed",
    services: ["Website Design & Development"],
    description:
      "Professional business website created for Gravity Financial to establish a clear, trustworthy online presence.",
    logoUrl: "/projects/gravityfinancial-logo.png",
    logoBg: "dark",
    // screenshotUrl: "/projects/gravityfinancial.webp",
    liveUrl: "https://www.gravityfinancial.com.au",
  },
  {
    id: "kanav-infra",
    name: "Kanav Infra Solutions",
    industry: "Telecom Infrastructure & Training",
    // status: "Ongoing",
    services: ["Website Design & Development"],
    description:
      "Business website developed for Kanav Infra Solutions showcasing their telecom infrastructure services and training programs.",
    logoUrl: "/projects/kanavinfras-logo.jpg",
    logoBg: "light",
    // screenshotUrl: "/projects/kanavinfras.webp",
    liveUrl: "https://kanavinfras.com",
  },
];
