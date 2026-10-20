import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.techbridgex.com.au/sitemap.xml",
    host: "https://www.techbridgex.com.au",
  };
}
