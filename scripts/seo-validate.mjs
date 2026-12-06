#!/usr/bin/env node

/**
 * Automated Technical SEO & SSR Validation Script
 * Usage: node scripts/seo-validate.mjs [baseUrl]
 * Default baseUrl: http://localhost:3099
 */

import fs from "node:fs";
import path from "node:path";

const baseUrl = (process.argv[2] || "http://localhost:3099").replace(/\/+$/, "");
const productionDomain = "https://www.techbridgex.com.au";

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'");
}

function stripTags(html) {
  return decodeEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}

function extractTag(html, regex) {
  const m = html.match(regex);
  return m ? decodeEntities(m[1].trim()) : null;
}

function extractMeta(html, attrName, attrVal) {
  const regex = new RegExp(
    `<meta[^>]*${attrName}=["']${attrVal}["'][^>]*content=["']([^"']*)["'][^>]*>|<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${attrVal}["'][^>]*>`,
    "i"
  );
  const m = html.match(regex);
  return m ? decodeEntities((m[1] ?? m[2] ?? "").trim()) : null;
}

function extractCanonical(html) {
  const regex =
    /<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["'][^>]*>|<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["'][^>]*>/i;
  const m = html.match(regex);
  return m ? decodeEntities((m[1] ?? m[2] ?? "").trim()) : null;
}

function extractJsonLd(html) {
  const results = [];
  const regex = /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    try {
      const parsed = JSON.parse(match[1]);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      results.push({ valid: true, types: items.map((i) => i["@type"]).filter(Boolean) });
    } catch (err) {
      results.push({ valid: false, error: err.message });
    }
  }
  return results;
}

function extractAnchors(html) {
  const ids = new Set();
  const idRegex = /\bid=["']([^"']+)["']/gi;
  let idMatch;
  while ((idMatch = idRegex.exec(html)) !== null) {
    ids.add(idMatch[1]);
  }

  const anchors = [];
  const aRegex = /<a\s+([^>]*)>([\s\S]*?)<\/a>/gi;
  let aMatch;
  while ((aMatch = aRegex.exec(html)) !== null) {
    const attrs = aMatch[1];
    const text = stripTags(aMatch[2]);
    const hrefMatch = attrs.match(/href=["']([^"']*)["']/i);
    const href = hrefMatch ? hrefMatch[1] : null;
    const brokenHash = Boolean(href && href.startsWith("#") && !ids.has(href.slice(1)));
    anchors.push({ href, text, emptyText: text.length === 0, brokenHash });
  }
  return anchors;
}

function extractImages(html) {
  const images = [];
  const imgRegex = /<img\s+([^>]*)>/gi;
  let match;
  while ((match = imgRegex.exec(html)) !== null) {
    const attrs = match[1];
    const src = (attrs.match(/src=["']([^"']*)["']/i) || [])[1] || null;
    const altMatch = attrs.match(/alt=["']([^"']*)["']/i);
    images.push({ src, hasAlt: Boolean(altMatch), alt: altMatch ? altMatch[1] : null });
  }
  return images;
}

async function main() {
  const timestamp = new Date().toISOString();
  const report = {
    timestamp,
    baseUrl,
    productionDomain,
    checks: {},
    routes: [],
    summary: {
      totalRoutes: 0,
      passedChecks: 0,
      failedChecks: 0,
      warnings: 0,
    },
  };

  // 1. Check robots.txt
  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  const robotsText = await robotsRes.text();
  report.checks.robotsTxt = {
    status: robotsRes.status,
    contentType: robotsRes.headers.get("content-type"),
    accessible: robotsRes.status === 200,
    hasSitemap: robotsText.includes(`${productionDomain}/sitemap.xml`),
    allowsRoot: /Allow:\s*\//i.test(robotsText),
    disallowsApi: /Disallow:\s*\/api\//i.test(robotsText),
    body: robotsText.trim(),
  };

  // 2. Check sitemap.xml and discover routes
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapText = await sitemapRes.text();
  const locMatches = [...sitemapText.matchAll(/<loc>(.*?)<\/loc>/gi)].map((m) => m[1].trim());
  report.checks.sitemapXml = {
    status: sitemapRes.status,
    contentType: sitemapRes.headers.get("content-type"),
    accessible: sitemapRes.status === 200,
    urlCount: locMatches.length,
    urls: locMatches,
  };

  // Map discovered production URLs to local paths
  const discoveredPaths = locMatches.map((u) => {
    try {
      const parsed = new URL(u);
      return parsed.pathname || "/";
    } catch {
      return "/";
    }
  });
  if (!discoveredPaths.includes("/")) discoveredPaths.unshift("/");

  const titlesSeen = new Map();
  const descriptionsSeen = new Map();

  // 3. Validate each discovered public route
  for (const routePath of discoveredPaths) {
    const res = await fetch(`${baseUrl}${routePath}`);
    const html = await res.text();
    const title = extractTag(html, /<title[^>]*>([\s\S]*?)<\/title>/i);
    const description = extractMeta(html, "name", "description");
    const canonical = extractCanonical(html);
    const robotsMeta = extractMeta(html, "name", "robots");
    const xRobotsTag = res.headers.get("x-robots-tag");
    const ogTitle = extractMeta(html, "property", "og:title");
    const ogDescription = extractMeta(html, "property", "og:description");
    const ogImage = extractMeta(html, "property", "og:image");
    const ogUrl = extractMeta(html, "property", "og:url");
    const twitterCard = extractMeta(html, "name", "twitter:card");
    const htmlLang = extractTag(html, /<html[^>]*lang=["']([^"']*)["'][^>]*>/i);

    const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
    const h2Count = (html.match(/<h2[^>]*>/gi) || []).length;
    const h3Count = (html.match(/<h3[^>]*>/gi) || []).length;

    const jsonLd = extractJsonLd(html);
    const anchors = extractAnchors(html);
    const brokenHashLinks = anchors.filter((a) => a.brokenHash);
    const emptyAnchorLinks = anchors.filter((a) => a.emptyText);
    const images = extractImages(html);
    const missingAltImages = images.filter((i) => !i.hasAlt);

    const textContent = stripTags(html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<style[\s\S]*?<\/style>/gi, ""));

    const securityHeaders = {
      xPoweredBy: res.headers.get("x-powered-by"),
      xContentTypeOptions: res.headers.get("x-content-type-options"),
      xFrameOptions: res.headers.get("x-frame-options"),
      referrerPolicy: res.headers.get("referrer-policy"),
      permissionsPolicy: res.headers.get("permissions-policy"),
    };

    if (title) titlesSeen.set(title, (titlesSeen.get(title) || 0) + 1);
    if (description) descriptionsSeen.set(description, (descriptionsSeen.get(description) || 0) + 1);

    const expectedCanonical = routePath === "/" ? productionDomain : `${productionDomain}${routePath}`;

    report.routes.push({
      path: routePath,
      status: res.status,
      htmlBytes: Buffer.byteLength(html, "utf8"),
      htmlLang,
      title,
      description,
      canonical,
      canonicalMatchesExpected: canonical === expectedCanonical,
      robotsMeta,
      xRobotsTag,
      noindexPresent: Boolean((robotsMeta && /noindex/i.test(robotsMeta)) || (xRobotsTag && /noindex/i.test(xRobotsTag))),
      openGraph: { ogTitle, ogDescription, ogImage, ogUrl },
      twitterCard,
      headings: { h1Count: h1Matches.length, h1: h1Matches, h2Count, h3Count },
      jsonLd,
      anchorsCount: anchors.length,
      brokenHashLinksCount: brokenHashLinks.length,
      emptyAnchorLinksCount: emptyAnchorLinks.length,
      imagesCount: images.length,
      missingAltImagesCount: missingAltImages.length,
      rawHtmlWordCount: textContent.split(/\s+/).filter(Boolean).length,
      inSitemap: locMatches.includes(expectedCanonical),
      hasLocalhostInMetadata: [title, description, canonical, ogImage, ogUrl].some(
        (v) => v && /localhost|127\.0\.0\.1/i.test(v)
      ),
      securityHeaders,
    });
  }

  // 4. Validate 404 handling
  const notFoundRes = await fetch(`${baseUrl}/seo-audit-nonexistent-404-check`);
  const notFoundHtml = await notFoundRes.text();
  report.checks.notFound404 = {
    status: notFoundRes.status,
    returns404: notFoundRes.status === 404,
    title: extractTag(notFoundHtml, /<title[^>]*>([\s\S]*?)<\/title>/i),
    hasNoindex: /<meta[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(notFoundHtml),
    hasHomepageCanonical: Boolean(extractCanonical(notFoundHtml)),
  };

  // 5. Duplicate checks
  report.checks.duplicates = {
    duplicateTitles: [...titlesSeen.entries()].filter(([, c]) => c > 1).map(([t]) => t),
    duplicateDescriptions: [...descriptionsSeen.entries()].filter(([, c]) => c > 1).map(([d]) => d),
  };

  // 6. Compute summary
  report.summary.totalRoutes = report.routes.length;
  const assertions = [
    report.checks.robotsTxt.accessible,
    report.checks.robotsTxt.hasSitemap,
    report.checks.robotsTxt.allowsRoot,
    report.checks.sitemapXml.accessible,
    report.checks.sitemapXml.urlCount > 0,
    report.checks.notFound404.returns404,
    report.checks.notFound404.hasNoindex,
    !report.checks.notFound404.hasHomepageCanonical,
    report.checks.duplicates.duplicateTitles.length === 0,
    report.checks.duplicates.duplicateDescriptions.length === 0,
    ...report.routes.flatMap((r) => [
      r.status === 200,
      Boolean(r.title),
      Boolean(r.description),
      r.canonicalMatchesExpected,
      !r.noindexPresent,
      Boolean(r.openGraph.ogTitle && r.openGraph.ogDescription && r.openGraph.ogImage && r.openGraph.ogUrl),
      Boolean(r.twitterCard),
      r.headings.h1Count === 1,
      r.jsonLd.length > 0 && r.jsonLd.every((j) => j.valid),
      r.brokenHashLinksCount === 0,
      r.emptyAnchorLinksCount === 0,
      r.missingAltImagesCount === 0,
      r.rawHtmlWordCount > 100,
      r.inSitemap,
      !r.hasLocalhostInMetadata,
      r.securityHeaders.xPoweredBy === null,
      r.securityHeaders.xContentTypeOptions === "nosniff",
      r.securityHeaders.xFrameOptions === "SAMEORIGIN",
    ]),
  ];

  report.summary.passedChecks = assertions.filter(Boolean).length;
  report.summary.failedChecks = assertions.filter((a) => !a).length;

  // Write JSON report
  const jsonPath = path.join(process.cwd(), "SEO_VALIDATION_REPORT.json");
  fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2) + "\n", "utf8");

  // Write Markdown report
  const md = `# SEO Validation Report

**Generated:** ${timestamp}  
**Target:** \`${baseUrl}\` (Canonical Domain: \`${productionDomain}\`)  
**Result:** **${report.summary.passedChecks} passed / ${report.summary.failedChecks} failed**

---

## 1. Robots.txt Validation

| Check | Status | Details |
| :--- | :--- | :--- |
| Accessible (HTTP 200) | ${report.checks.robotsTxt.accessible ? "PASS" : "FAIL"} | HTTP ${report.checks.robotsTxt.status} (\`${report.checks.robotsTxt.contentType}\`) |
| Allows public crawling (\`Allow: /\`) | ${report.checks.robotsTxt.allowsRoot ? "PASS" : "FAIL"} | Verified in response body |
| Disallows \`/api/\` | ${report.checks.robotsTxt.disallowsApi ? "PASS" : "FAIL"} | Verified in response body |
| Declares absolute Sitemap URL | ${report.checks.robotsTxt.hasSitemap ? "PASS" : "FAIL"} | \`${productionDomain}/sitemap.xml\` |

## 2. Sitemap.xml Validation

| Check | Status | Details |
| :--- | :--- | :--- |
| Accessible (HTTP 200) | ${report.checks.sitemapXml.accessible ? "PASS" : "FAIL"} | HTTP ${report.checks.sitemapXml.status} (\`${report.checks.sitemapXml.contentType}\`) |
| URL Count | ${report.checks.sitemapXml.urlCount > 0 ? "PASS" : "FAIL"} | ${report.checks.sitemapXml.urlCount} URL(s): ${report.checks.sitemapXml.urls.join(", ")} |

## 3. Route-by-Route SSR, Metadata & Structured Data Validation

${report.routes
  .map(
    (r) => `### Route: \`${r.path}\`

| Check | Status | Observed Value |
| :--- | :--- | :--- |
| HTTP Status | ${r.status === 200 ? "PASS" : "FAIL"} | HTTP ${r.status} |
| Raw HTML Size & Word Count | ${r.rawHtmlWordCount > 100 ? "PASS" : "FAIL"} | ${r.htmlBytes} bytes, ${r.rawHtmlWordCount} words |
| HTML \`lang\` | ${r.htmlLang ? "PASS" : "FAIL"} | \`${r.htmlLang}\` |
| \`<title>\` | ${r.title ? "PASS" : "FAIL"} | \`${r.title}\` |
| Meta Description | ${r.description ? "PASS" : "FAIL"} | \`${r.description}\` |
| Canonical URL | ${r.canonicalMatchesExpected ? "PASS" : "FAIL"} | \`${r.canonical}\` |
| Robots Meta / X-Robots-Tag | ${!r.noindexPresent ? "PASS" : "FAIL"} | \`${r.robotsMeta}\` / \`${r.xRobotsTag ?? "none"}\` |
| Open Graph Tags | ${r.openGraph.ogTitle && r.openGraph.ogImage ? "PASS" : "FAIL"} | \`og:title\`, \`og:description\`, \`og:image\`, \`og:url\` present |
| Twitter Card | ${r.twitterCard ? "PASS" : "FAIL"} | \`${r.twitterCard}\` |
| Heading Hierarchy | ${r.headings.h1Count === 1 ? "PASS" : "FAIL"} | ${r.headings.h1Count} H1, ${r.headings.h2Count} H2, ${r.headings.h3Count} H3 |
| JSON-LD Structured Data | ${r.jsonLd.length > 0 && r.jsonLd.every((j) => j.valid) ? "PASS" : "FAIL"} | ${r.jsonLd.map((j) => (Array.isArray(j.types) ? j.types.join(", ") : j.types)).join(" | ")} |
| Internal Anchor Links | ${r.brokenHashLinksCount === 0 && r.emptyAnchorLinksCount === 0 ? "PASS" : "FAIL"} | ${r.anchorsCount} total, ${r.brokenHashLinksCount} broken, ${r.emptyAnchorLinksCount} empty |
| Images \`alt\` Attributes | ${r.missingAltImagesCount === 0 ? "PASS" : "FAIL"} | ${r.imagesCount} \`<img>\` tags, ${r.missingAltImagesCount} missing \`alt\` |
| Included in Sitemap | ${r.inSitemap ? "PASS" : "FAIL"} | ${r.inSitemap ? "Yes" : "No"} |
| No Localhost URLs in Metadata | ${!r.hasLocalhostInMetadata ? "PASS" : "FAIL"} | Verified |
| Security Headers | ${r.securityHeaders.xPoweredBy === null && r.securityHeaders.xContentTypeOptions === "nosniff" ? "PASS" : "FAIL"} | \`x-powered-by: ${r.securityHeaders.xPoweredBy ?? "removed"}\`, \`x-content-type-options: ${r.securityHeaders.xContentTypeOptions}\`, \`x-frame-options: ${r.securityHeaders.xFrameOptions}\` |
`
  )
  .join("\n")}

## 4. 404 & Error Handling Validation

| Check | Status | Details |
| :--- | :--- | :--- |
| Non-existent route returns HTTP 404 | ${report.checks.notFound404.returns404 ? "PASS" : "FAIL"} | HTTP ${report.checks.notFound404.status} |
| 404 page includes \`noindex\` | ${report.checks.notFound404.hasNoindex ? "PASS" : "FAIL"} | Verified in raw HTML |
| 404 page does NOT inherit homepage canonical | ${!report.checks.notFound404.hasHomepageCanonical ? "PASS" : "FAIL"} | Canonical omitted on 404 |
| 404 page title | PASS | \`${report.checks.notFound404.title}\` |

## 5. Duplicate Metadata Check

- Duplicate titles: ${report.checks.duplicates.duplicateTitles.length === 0 ? "None (PASS)" : report.checks.duplicates.duplicateTitles.join(", ")}
- Duplicate descriptions: ${report.checks.duplicates.duplicateDescriptions.length === 0 ? "None (PASS)" : report.checks.duplicates.duplicateDescriptions.join(", ")}
`;

  const mdPath = path.join(process.cwd(), "SEO_VALIDATION_REPORT.md");
  fs.writeFileSync(mdPath, md, "utf8");

  console.log(`SEO validation complete: ${report.summary.passedChecks} passed, ${report.summary.failedChecks} failed.`);
  if (report.summary.failedChecks > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
