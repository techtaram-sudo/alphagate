const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "AlphaGate",
    url: BASE_URL,
    logo: { "@type": "ImageObject", url: `${BASE_URL}/images/logo.png` },
    description:
      "Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services.",
    foundingDate: "2018",
    email: "info@alphagate.in",
    telephone: "+91-9521389201",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "113, Chandra Plaza, Mewar Circle Shobhagpura",
        addressLocality: "Udaipur",
        addressRegion: "Rajasthan",
        postalCode: "313001",
        addressCountry: "IN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "56 Newark St",
        addressLocality: "Hoboken",
        addressRegion: "NJ",
        postalCode: "07030",
        addressCountry: "US",
      },
    ],
    sameAs: [
      "https://www.linkedin.com/company/alphagate",
      "https://twitter.com/AlphaGateIn",
    ],
    knowsAbout: [
      "Blockchain Development",
      "Web3 Marketing",
      "Smart Contracts",
      "DeFi",
      "NFT",
      "AI Development",
      "SEO",
    ],
  };
}

export function serviceSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: { "@type": "Organization", "@id": `${BASE_URL}/#organization` },
    areaServed: "Worldwide",
    serviceType: name,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: `${url}#contact`,
    },
  };
}

export function articleSchema(post: {
  title: string;
  slug: string;
  excerpt: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
  author: { name: string; slug: string };
  featuredImage: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    url: `${BASE_URL}/blog/${post.slug}`,
    image: post.featuredImage ? [post.featuredImage] : [`${BASE_URL}/images/og-default.jpg`],
    datePublished: post.publishedAt?.toISOString(),
    dateModified: post.updatedAt.toISOString(),
    author: {
      "@type": "Person",
      name: post.author.name,
      url: `${BASE_URL}/authors/${post.author.slug}`,
    },
    publisher: { "@type": "Organization", "@id": `${BASE_URL}/#organization` },
    mainEntityOfPage: `${BASE_URL}/blog/${post.slug}`,
    inLanguage: "en-US",
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items
      .filter((item): item is { label: string; href: string } => Boolean(item.href))
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.label,
        item: `${BASE_URL}${item.href}`,
      })),
  };
}

export function personSchema(author: {
  name: string;
  slug: string;
  bio: string | null;
  jobTitle?: string | null;
  role?: string | null;
  avatar: string | null;
  linkedinUrl: string | null;
  twitterUrl: string | null;
  expertise: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    url: `${BASE_URL}/authors/${author.slug}`,
    jobTitle: author.jobTitle ?? author.role ?? null,
    description: author.bio,
    image: author.avatar,
    worksFor: { "@type": "Organization", "@id": `${BASE_URL}/#organization` },
    sameAs: [author.linkedinUrl, author.twitterUrl].filter(
      (value): value is string => Boolean(value),
    ),
    knowsAbout: author.expertise,
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BASE_URL}/#localbusiness`,
    name: "AlphaGate",
    url: BASE_URL,
    telephone: "+91-9521389201",
    email: "info@alphagate.in",
    address: {
      "@type": "PostalAddress",
      streetAddress: "113, Chandra Plaza",
      addressLocality: "Udaipur",
      addressRegion: "Rajasthan",
      postalCode: "313001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.5854,
      longitude: 73.7125,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "18:00",
    },
  };
}
