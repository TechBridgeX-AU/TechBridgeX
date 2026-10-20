import type { Metadata } from "next";

export const siteConfig = {
  name: "TechBridgeX",
  legalName: "TechBridgeX Global Creative Technology Studio",
  domain: "techbridgex.com",
  url: "https://www.techbridgex.com.au",
  tagline: "Technology built for worldwide growth.",
  title: "TechBridgeX — Technology Built for Worldwide Digital Growth",
  description:
    "TechBridgeX is a global creative technology studio & engineering lab bridging design, custom software, and digital growth engines for enterprises worldwide.",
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
  authors: [{ name: "TechBridgeX Studio", url: "https://www.techbridgex.com.au" }],
  creator: "TechBridgeX",
  publisher: "TechBridgeX",
  locale: "en_US",
  locations: ["United States", "Canada", "Australia", "United Kingdom", "Worldwide"],
  email: "info@techbridgex.com.au",
};

export const defaultMetadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | TechBridgeX",
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  publisher: siteConfig.publisher,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "TechBridgeX — Global Creative Technology Studio & Engineering Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [`${siteConfig.url}/og-image.png`],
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
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo.png`,
  image: `${siteConfig.url}/og-image.png`,
  description: siteConfig.description,
  email: siteConfig.email,
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "Canada" },
    { "@type": "Country", name: "Australia" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "AdministrativeArea", name: "Worldwide" },
  ],
  knowsAbout: [
    "Web Application Development",
    "Custom Software Engineering",
    "Mobile Applications",
    "Digital Marketing Strategy",
    "Search Engine Optimization (SEO)",
    "Cloud Architecture",
    "Distributed Edge Systems",
    "Next.js App Router Architecture",
  ],
  sameAs: [
    "https://linkedin.com/company/techbridgex",
    "https://github.com/techbridgex",
    "https://x.com/techbridgex",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Support & Engineering Consultations",
    email: siteConfig.email,
    availableLanguage: ["English"],
  },
};

export const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: `${siteConfig.url}/`,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: {
    "@id": `${siteConfig.url}/#organization`,
  },
  inLanguage: "en",
};

export const jsonLdWebPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.url}/#webpage`,
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: `${siteConfig.url}/`,
    name: siteConfig.name,
  },
  about: {
    "@id": `${siteConfig.url}/#organization`,
  },
};

export const jsonLdServices = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${siteConfig.url}/#services`,
  serviceType: "Creative Technology Studio & Engineering Lab",
  provider: {
    "@id": `${siteConfig.url}/#organization`,
  },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "TechBridgeX Digital Capabilities",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Design & Development",
          description:
            "Award-caliber, blazing fast web applications engineered with Next.js, TypeScript, and modern headless architecture.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Engineering",
          description:
            "Robust cloud-native backends, microservices, and bespoke software automating enterprise workflows.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile Applications",
          description:
            "Fluid iOS & Android applications with native performance, gesture physics, and real-time offline sync.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing & Growth Engines",
          description:
            "Data-driven acquisition funnels, conversion optimization, and automated lead routing.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "SEO & Search Engine Dominance",
          description:
            "Deep technical search infrastructure, semantic schema graphs, sub-second TTFB, and Core Web Vitals optimization.",
        },
      },
    ],
  },
};

export const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${siteConfig.url}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "Where does TechBridgeX operate and provide engineering services?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "TechBridgeX operates as a global creative technology studio collaborating with enterprises across the United States, Canada, Australia, the United Kingdom, and worldwide.",
      },
    },
    {
      "@type": "Question",
      name: "What technologies does TechBridgeX build with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We specialize in Next.js, React, TypeScript, Node.js, distributed cloud systems, PostgreSQL, Redis, React Native, and high-performance WebGL/Canvas graphics.",
      },
    },
    {
      "@type": "Question",
      name: "Who owns the code and intellectual property produced by TechBridgeX?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Clients retain 100% complete, unrestricted ownership of all codebases, Git repositories, designs, and cloud infrastructure.",
      },
    },
  ],
};
