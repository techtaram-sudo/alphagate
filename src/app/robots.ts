import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "GPTBot", allow: "/", disallow: ["/admin/", "/api/admin/"] },
      { userAgent: "ClaudeBot", allow: "/", disallow: ["/admin/", "/api/admin/"] },
      { userAgent: "PerplexityBot", allow: "/", disallow: ["/admin/", "/api/admin/"] },
      { userAgent: "Googlebot", allow: "/", disallow: ["/admin/", "/api/admin/"] },
      { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/admin/", "/api/auth/"] },
    ],
    sitemap: "https://alphagate.in/sitemap.xml",
  };
}
