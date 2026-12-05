import type { Metadata } from "next";

export const siteConfig = {
  name: "TechBridgeX",
  legalName: "TechBridgeX Digital Technology Partner",
  domain: "techbridgex.com.au",
  url: "https://www.techbridgex.com.au",
  tagline: "Technology made simple. Business made better.",
  title: "TechBridgeX — Websites, Custom Software & Digital Growth",
  description:
    "TechBridgeX builds websites, develops custom software, and helps Australian and international businesses reach more customers online.",
  keywords: [
    "TechBridgeX",
    "Website Design & Development Australia",
    "Custom Software Development",
    "Mobile App Development",
    "Digital Marketing",
    "Search Engine Optimisation (SEO)",
    "Cloud & Hosting Solutions",
    "Business Technology Partner",
  ],
  authors: [{ name: "TechBridgeX", url: "https://www.techbridgex.com.au" }],
  creator: "TechBridgeX",
  publisher: "TechBridgeX",
  locale: "en_AU",
  locations: ["Australia", "United States", "Canada", "United Kingdom", "Worldwide"],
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
    "Website Design & Development",
    "Custom Software Development",
    "Mobile App Development",
    "Digital Marketing",
    "Search Engine Optimisation (SEO)",
    "Cloud & Hosting Solutions",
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
  serviceType: "Website Design, Custom Software & Digital Growth",
  provider: {
    "@id": `${siteConfig.url}/#organization`,
  },
  areaServed: ["Australia", "Worldwide"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "TechBridgeX Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website Design & Development",
          description:
            "Professional websites designed to help your business stand out, build trust, and attract more enquiries.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Development",
          description:
            "Software built around your business to simplify everyday tasks and save time.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          description:
            "Easy-to-use mobile apps for iOS and Android that connect your business with your customers.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing",
          description:
            "Practical online marketing to reach more people, build your brand, and generate new enquiries.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Search Engine Optimisation (SEO)",
          description:
            "Improve your visibility on Google so potential customers find your business online.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cloud & Hosting Solutions",
          description:
            "Reliable cloud and website hosting solutions that keep your business systems running smoothly.",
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
      name: "What services does TechBridgeX provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "TechBridgeX provides website design and development, custom software development, mobile app development, digital marketing, search engine optimisation (SEO), and cloud and hosting solutions.",
      },
    },
    {
      "@type": "Question",
      name: "Who does TechBridgeX work with?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We work with small, medium, and large businesses across Australia and internationally.",
      },
    },
    {
      "@type": "Question",
      name: "Do we need technical knowledge to work with TechBridgeX?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. We communicate in plain English and guide you through every step from planning and design through to launch and ongoing support.",
      },
    },
  ],
};
