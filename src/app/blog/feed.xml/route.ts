import { prisma } from "@/lib/db";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in";
  const posts = await prisma.post.findMany({
    where: { status: "PUBLISHED", deletedAt: null },
    orderBy: { publishedAt: "desc" },
    take: 20,
    include: {
      author: { select: { name: true } },
      category: { select: { name: true } },
    },
  });

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AlphaGate Blog — Blockchain, Web3 &amp; AI Insights</title>
    <link>https://alphagate.in/blog</link>
    <description>Expert perspectives on blockchain development, Web3 marketing, AI, and digital growth.</description>
    <language>en-US</language>
    <atom:link href="https://alphagate.in/blog/feed.xml" rel="self" type="application/rss+xml"/>
    ${posts
      .map(
        (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>https://alphagate.in/blog/${post.slug}</link>
      <guid isPermaLink="true">https://alphagate.in/blog/${post.slug}</guid>
      <pubDate>${post.publishedAt?.toUTCString()}</pubDate>
      <author>info@alphagate.in (${post.author.name})</author>
      <category><![CDATA[${post.category?.name || "General"}]]></category>
      <description><![CDATA[${post.excerpt || ""}]]></description>
      ${
        post.featuredImage
          ? `<enclosure url="${
              post.featuredImage.startsWith("http")
                ? post.featuredImage
                : `${baseUrl}${post.featuredImage}`
            }" type="image/jpeg"/>`
          : ""
      }
    </item>`,
      )
      .join("")}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
