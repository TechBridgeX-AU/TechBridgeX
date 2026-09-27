import type { Metadata } from "next";

export const siteConfig = {
  name: "TechBridgeX",
  legalName: "TechBridgeX Digital Studio Pty Ltd",
  domain: "techbridgex.com.au",
  url: "https://techbridgex.com.au",
  tagline: "Technology built for growth.",
  description:
    "TechBridgeX is a premier Australian creative technology studio & engineering lab. We bridge strategy, world-class design, custom software engineering, and digital growth engines.",
  keywords: [
    "TechBridgeX",
    "Digital Technology Studio Australia",
    "Custom Software Development Melbourne",
    "Web Design & Development Sydney",
    "Mobile App Development Brisbane",
    "SEO & Search Growth Australia",
    "Creative Tech Agency Perth",
    "Next.js Engineers Australia",
    "Full-stack Web Applications",
    "Enterprise Software Solutions",
  ],
  authors: [{ name: "TechBridgeX Studio", url: "https://techbridgex.com.au" }],
  creator: "TechBridgeX",
  publisher: "TechBridgeX",
  locale: "en_AU",
  locations: ["Melbourne", "Sydney", "Brisbane", "Perth"],
  email: "hello@techbridgex.com.au",
};

export const defaultMetadata: Metadata = {
  title: {
    default: "TechBridgeX — Technology Built for Growth | Creative Tech Studio",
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
    title: "TechBridgeX — Technology Built for Growth",
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "TechBridgeX — Creative Technology Studio Australia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechBridgeX — Technology Built for Growth",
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
  address: {
    "@type": "PostalAddress",
    addressCountry: "AU",
    addressRegion: "VIC",
    addressLocality: "Melbourne",
  },
  areaServed: ["Melbourne", "Sydney", "Brisbane", "Perth", "Australia"],
  knowsAbout: [
    "Web Application Development",
    "Custom Software Engineering",
    "Mobile Applications",
    "Digital Marketing Strategy",
    "Search Engine Optimization (SEO)",
    "Cloud Architecture",
  ],
  sameAs: [
    "https://linkedin.com/company/techbridgex",
    "https://github.com/techbridgex",
    "https://x.com/techbridgex",
  ],
};
