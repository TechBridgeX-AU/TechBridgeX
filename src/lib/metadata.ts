import type { Metadata } from "next";

export const siteConfig = {
  name: "TechBridgeX",
  legalName: "TechBridgeX Global Creative Technology Studio",
  domain: "techbridgex.com",
  url: "https://techbridgex.com",
  tagline: "Technology built for worldwide growth.",
  description:
    "TechBridgeX is a premier global creative technology studio & engineering lab. We bridge strategy, world-class design, custom software engineering, and digital growth engines for ambitious enterprises worldwide across America, Canada, Australia, and beyond.",
  keywords: [
    "TechBridgeX",
    "Global Digital Technology Studio",
    "Custom Software Engineering Worldwide",
    "Web Design & Development USA Canada Australia",
    "Full-Stack Web Applications",
    "Enterprise Software Solutions",
    "Mobile App Development",
    "SEO & Search Growth Global",
    "Next.js Engineers",
    "Cloud Architecture & High-Performance Engineering",
    "Worldwide Digital Product Studio",
  ],
  authors: [{ name: "TechBridgeX Studio", url: "https://techbridgex.com" }],
  creator: "TechBridgeX",
  publisher: "TechBridgeX",
  locale: "en_US",
  locations: ["United States", "Canada", "Australia", "United Kingdom", "Worldwide"],
  email: "autechbridgex@gmail.com",
};

export const defaultMetadata: Metadata = {
  title: {
    default: "TechBridgeX — Technology Built for Growth | Global Creative Tech Studio",
    template: "%s | TechBridgeX",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: "TechBridgeX — Technology Built for Worldwide Growth",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechBridgeX — Global Creative Technology Studio & Engineering Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechBridgeX — Technology Built for Worldwide Growth",
    description: siteConfig.description,
    images: ["/og-image.png"],
    creator: "@TechBridgeX",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  description: siteConfig.description,
  email: siteConfig.email,
  areaServed: [
    "United States",
    "Canada",
    "Australia",
    "United Kingdom",
    "Europe",
    "Worldwide",
    "Global",
  ],
  knowsAbout: [
    "Web Application Development",
    "Custom Software Engineering",
    "Mobile Applications",
    "Digital Marketing Strategy",
    "Search Engine Optimization (SEO)",
    "Cloud Architecture",
    "Distributed Edge Systems",
  ],
  sameAs: [
    "https://linkedin.com/company/techbridgex",
    "https://github.com/techbridgex",
    "https://x.com/techbridgex",
  ],
};
