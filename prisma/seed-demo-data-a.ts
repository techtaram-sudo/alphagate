import { demoAssetUrls, renderRichText } from "./seed-demo-utils";

export const demoCategories = [
  {
    name: "Blockchain",
    slug: "blockchain",
    description:
      "Guides, builds, and field lessons from token launches, protocol engineering, and blockchain product strategy.",
    metaTitle: "Blockchain Insights | AlphaGate",
    metaDescription:
      "Explore practical blockchain insights covering smart contracts, token design, infrastructure, and product execution.",
  },
  {
    name: "Web3",
    slug: "web3",
    description:
      "Content focused on community growth, wallet activation, user onboarding, and launch strategy for Web3 teams.",
    metaTitle: "Web3 Growth Insights | AlphaGate",
    metaDescription:
      "Read Web3 growth frameworks for launch planning, activation loops, creator campaigns, and retention strategy.",
  },
  {
    name: "AI & ML",
    slug: "ai-ml",
    description:
      "Applied AI content for workflow automation, model integration, data operations, and AI search visibility.",
    metaTitle: "AI and ML Strategy | AlphaGate",
    metaDescription:
      "Learn how AI and ML can improve operations, marketing systems, reporting, and digital product delivery.",
  },
  {
    name: "SEO",
    slug: "seo",
    description:
      "Technical SEO, AI search, content architecture, and measurement systems for service companies and SaaS teams.",
    metaTitle: "SEO Strategy Articles | AlphaGate",
    metaDescription:
      "Discover SEO and AI search tactics for B2B growth, technical health, authority building, and content planning.",
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    description:
      "Performance campaigns, attribution systems, funnel analysis, and demand generation programs that scale.",
    metaTitle: "Digital Marketing Playbooks | AlphaGate",
    metaDescription:
      "See digital marketing playbooks for paid media, funnel strategy, creative testing, and reporting discipline.",
  },
  {
    name: "Web Development",
    slug: "web-development",
    description:
      "Implementation notes on Next.js, CMS architecture, performance, UX systems, and scalable delivery workflows.",
    metaTitle: "Web Development Notes | AlphaGate",
    metaDescription:
      "Browse web development guidance on performance, CMS implementation, frontend systems, and delivery quality.",
  },
  {
    name: "Case Study",
    slug: "case-study",
    description:
      "Detailed project breakdowns showing the scope, delivery method, outcomes, and measurable business impact.",
    metaTitle: "Client Case Studies | AlphaGate",
    metaDescription:
      "Review real client case studies with delivery context, execution details, and measured outcomes from AlphaGate.",
  },
  {
    name: "Industry News",
    slug: "industry-news",
    description:
      "Curated perspective pieces on shifts across blockchain, AI, search, compliance, and digital go-to-market.",
    metaTitle: "Industry News and Commentary | AlphaGate",
    metaDescription:
      "Stay current with AlphaGate commentary on industry changes across blockchain, AI, search, and digital growth.",
  },
];

export const demoAuthors = [
  {
    name: "AlphaGate Team",
    slug: "alphagate-team",
    email: "content@alphagate.in",
    role: "Editorial Team",
    bio: "A cross-functional editorial desk made up of strategists, engineers, marketers, and operators from the AlphaGate delivery team.",
    bioRich: renderRichText([
      {
        heading: "What the team covers",
        paragraphs: [
          "The AlphaGate editorial desk turns delivery experience into practical guidance for founders, operators, and in-house teams.",
          "We publish from real build rooms, launch sprints, migration projects, analytics audits, and performance reviews rather than abstract commentary.",
        ],
      },
      {
        heading: "Areas of expertise",
        bullets: [
          "Blockchain product planning and launch execution",
          "Web3 growth loops and community operations",
          "B2B SEO, AI search, and technical content systems",
          "Delivery operations for websites, apps, and AI workflows",
        ],
      },
    ]),
    avatar: demoAssetUrls.blockchain,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: "https://twitter.com/AlphaGateIn",
    githubUrl: "https://github.com/alphagate",
    websiteUrl: "https://alphagate.in",
    expertise: ["Blockchain Strategy", "Web3 Growth", "SEO", "AI Operations"],
    isActive: true,
    metaTitle: "AlphaGate Team",
    metaDescription:
      "Meet the AlphaGate editorial team sharing practical guidance on blockchain, growth, SEO, and AI implementation.",
    ogImage: demoAssetUrls.blockchain,
    customSchema: null,
  },
  {
    name: "Priya Sharma",
    slug: "priya-sharma",
    email: "priya.sharma@alphagate.in",
    role: "Head of Web3 Growth",
    bio: "Priya leads launch strategy, community systems, and campaign analytics for Web3 and fintech accounts across India, the US, and MENA.",
    bioRich: renderRichText([
      {
        heading: "Background",
        paragraphs: [
          "Priya works at the intersection of launch operations, creator programs, and performance reporting for token products and B2B SaaS brands.",
          "Her work usually begins before launch, when messaging, activation mechanics, and partner sequencing still need structure.",
        ],
      },
      {
        heading: "Focus areas",
        bullets: [
          "Launch readiness and partner sequencing",
          "Community activation, CRM, and retention systems",
          "Campaign reporting and decision-making frameworks",
        ],
      },
    ]),
    avatar: demoAssetUrls.growth,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: "https://twitter.com/AlphaGateIn",
    githubUrl: null,
    websiteUrl: "https://alphagate.in",
    expertise: ["Go-To-Market", "Community Growth", "Analytics", "Web3 Marketing"],
    isActive: true,
    metaTitle: "Priya Sharma | AlphaGate",
    metaDescription:
      "Priya Sharma writes about Web3 growth systems, launch planning, and campaign analytics for high-stakes digital products.",
    ogImage: demoAssetUrls.growth,
    customSchema: null,
  },
  {
    name: "Arjun Mehta",
    slug: "arjun-mehta",
    email: "arjun.mehta@alphagate.in",
    role: "AI Systems Architect",
    bio: "Arjun designs AI-assisted delivery workflows, search visibility programs, and internal automation systems for service-led organizations.",
    bioRich: renderRichText([
      {
        heading: "Work philosophy",
        paragraphs: [
          "Arjun focuses on practical AI systems that reduce manual friction, improve reporting quality, and speed up decision cycles.",
          "He is especially interested in how AI search changes discoverability, authority, and content architecture for expert-led companies.",
        ],
      },
      {
        heading: "Core interests",
        bullets: [
          "AI workflow design and team adoption",
          "LLM-ready content systems and structured knowledge",
          "Operational reporting and internal copilots",
        ],
      },
    ]),
    avatar: demoAssetUrls.ai,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: null,
    githubUrl: "https://github.com/alphagate",
    websiteUrl: "https://alphagate.in",
    expertise: ["AI Automation", "LLM Search", "Workflow Design", "Analytics"],
    isActive: true,
    metaTitle: "Arjun Mehta | AlphaGate",
    metaDescription:
      "Arjun Mehta writes about AI workflow design, LLM search visibility, and practical automation for delivery teams.",
    ogImage: demoAssetUrls.ai,
    customSchema: null,
  },
];

export const demoPages = [
  {
    title: "About AlphaGate",
    slug: "about-alphagate",
    path: "/about",
    excerpt:
      "AlphaGate helps ambitious teams launch, grow, and scale digital products across blockchain, growth, SEO, and AI operations.",
    content: renderRichText([
      {
        heading: "Built for execution",
        paragraphs: [
          "AlphaGate was built to solve the messy middle between strategy decks and production delivery. We work with founders and in-house teams that need a partner comfortable with both architecture and execution pressure.",
          "Across blockchain, growth, web platforms, and AI systems, our job is to create clarity, reduce launch risk, and move work into production with steady momentum.",
        ],
      },
      {
        heading: "How we operate",
        paragraphs: [
          "Projects begin with diagnostics: what is live, what is blocked, where the funnel leaks, and which workstreams need sequencing first.",
          "From there we define delivery tracks, decision cadences, and measurement rules so the client team can see progress without chasing updates.",
        ],
        bullets: [
          "Strategy tied directly to implementation",
          "Lean delivery rituals with weekly decision checkpoints",
          "Documentation that makes handoff and scaling easier",
        ],
      },
      {
        heading: "Who we work best with",
        paragraphs: [
          "We are most effective with teams launching a new product, repairing a weak acquisition engine, modernizing an outdated web stack, or operationalizing AI inside a service business.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.blockchain,
    status: "PUBLISHED" as const,
    metaTitle: "About AlphaGate",
    metaDescription:
      "Learn how AlphaGate helps teams execute across blockchain, growth, SEO, web delivery, and AI systems.",
    ogTitle: "About AlphaGate",
    ogImage: demoAssetUrls.blockchain,
    customCode: null,
    customSchema: null,
  },
  {
    title: "Contact AlphaGate",
    slug: "contact-alphagate",
    path: "/contact",
    excerpt:
      "Speak with AlphaGate about a new build, a growth bottleneck, a delivery rescue, or an AI workflow you want to operationalize.",
    content: renderRichText([
      {
        heading: "When to reach out",
        paragraphs: [
          "The best conversations start with context. Share what you are building, what is stuck, who owns the work internally, and what success should look like in the next ninety days.",
          "That gives us enough surface area to recommend the right sprint shape, team mix, and reporting structure.",
        ],
      },
      {
        heading: "Typical engagements",
        bullets: [
          "Protocol and platform launches that need technical and marketing coordination",
          "SEO or web rebuilds where traffic quality and conversion both need attention",
          "AI-enabled internal systems for reporting, documentation, or service delivery",
        ],
      },
      {
        heading: "What happens next",
        paragraphs: [
          "We review the brief, flag the main dependencies, and come back with a practical outline of scope, timeline, and likely tradeoffs before any build starts.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.growth,
    status: "PUBLISHED" as const,
    metaTitle: "Contact AlphaGate",
    metaDescription:
      "Get in touch with AlphaGate for blockchain development, growth strategy, SEO, web delivery, or AI system design.",
    ogTitle: "Contact AlphaGate",
    ogImage: demoAssetUrls.growth,
    customCode: null,
    customSchema: null,
  },
  {
    title: "Web3 Launch Readiness",
    slug: "web3-launch-readiness",
    path: "/web3-launch-readiness",
    excerpt:
      "A planning page for teams preparing a protocol, token, wallet, or ecosystem launch and needing a clear delivery framework.",
    content: renderRichText([
      {
        heading: "What launch readiness really means",
        paragraphs: [
          "A strong launch is not just a campaign calendar. It is product clarity, partner sequencing, conversion paths, analytics hygiene, and a support system that can absorb attention once it arrives.",
          "This page outlines the framework AlphaGate uses when a team needs to align launch messaging with technical milestones and operating readiness.",
        ],
      },
      {
        heading: "The AlphaGate checklist",
        bullets: [
          "Narrative and ICP clarity before paid amplification begins",
          "Landing pages, onboarding paths, and CRM flows tested end to end",
          "Content, community, and partner motions mapped to the first ninety days",
          "Dashboards designed around activation, retention, and qualified pipeline",
        ],
      },
      {
        heading: "Why teams use this page",
        paragraphs: [
          "This page works as a planning anchor for internal stakeholders who need to see how launch workstreams connect before budget and timelines are finalized.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.ai,
    status: "PUBLISHED" as const,
    metaTitle: "Web3 Launch Readiness",
    metaDescription:
      "Use AlphaGate's Web3 launch readiness framework to align product, growth, analytics, and delivery before launch.",
    ogTitle: "Web3 Launch Readiness",
    ogImage: demoAssetUrls.ai,
    customCode: null,
    customSchema: null,
  },
];

export const demoPosts = [
  {
    title: "How to Scope an MVP for a Real-World Asset Tokenization Platform",
    slug: "scope-mvp-for-rwa-tokenization-platform",
    excerpt:
      "A practical framework for founders deciding what belongs in the first release of an asset tokenization product and what should wait.",
    content: renderRichText([
      {
        heading: "Start with movement, not features",
        paragraphs: [
          "An MVP for tokenization should focus on the minimum transaction flow that proves demand, trust, and operational feasibility. That usually means fewer surface features and more attention on compliance checkpoints, investor experience, and back-office reliability.",
          "Teams often overbuild dashboards and underinvest in issuer workflows, approvals, and transfer controls. The first version needs to make one path work cleanly before it tries to look complete.",
        ],
      },
      {
        heading: "The first release should answer three questions",
        bullets: [
          "Can the platform onboard the right users without manual chaos?",
          "Can the token issuance and transaction flow be explained simply to non-technical stakeholders?",
          "Can operations monitor activity, exceptions, and approvals without building parallel spreadsheets?",
        ],
      },
      {
        heading: "What to defer",
        paragraphs: [
          "Secondary marketplace complexity, custom analytics layers, and advanced segmentation can all wait until the core issuance and servicing flows are stable. The MVP needs confidence more than breadth.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.blockchain,
    imageAlt: "Planning framework for an RWA tokenization MVP",
    tags: ["Tokenization", "Blockchain", "MVP Planning", "Product Strategy"],
    status: "PUBLISHED" as const,
    publishedAt: new Date("2026-02-03T09:00:00.000Z"),
    metaTitle: "Scoping an RWA Tokenization MVP",
    metaDescription:
      "Learn how to scope an MVP for a real-world asset tokenization platform without overbuilding the first release.",
    ogTitle: "How to Scope an MVP for Tokenization",
    ogImage: demoAssetUrls.blockchain,
    customCode: null,
    customSchema: null,
    authorSlug: "alphagate-team",
    categorySlug: "blockchain",
    readTime: 7,
  },
  {
    title: "A Web3 Go-To-Market Stack That Survives the First 90 Days",
    slug: "web3-go-to-market-stack-first-90-days",
    excerpt:
      "A durable launch stack for Web3 teams that need more than hype: messaging, CRM, partner motion, analytics, and retention.",
    content: renderRichText([
      {
        heading: "Why most launch stacks break",
        paragraphs: [
          "Launch teams often assemble tools quickly but never define the operating rhythm behind them. CRM gets populated without scoring rules, community channels grow without retention plans, and reporting turns into a weekly debate about which numbers matter.",
          "A useful go-to-market stack is less about software volume and more about how clearly each tool supports the journey from awareness to activation.",
        ],
      },
      {
        heading: "What the stack needs",
        bullets: [
          "A message hierarchy for partners, creators, community, and investors",
          "One source of truth for lead and member status",
          "Channel-level tracking tied to activation events instead of vanity traffic",
          "A weekly operating review with actions assigned by owner and deadline",
        ],
      },
      {
        heading: "What to protect",
        paragraphs: [
          "The first ninety days are when launch excitement meets delivery reality. Teams that survive the period treat follow-up, onboarding, and feedback loops as products, not admin tasks.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.growth,
    imageAlt: "Web3 go-to-market operating stack dashboard",
    tags: ["Web3", "Go-To-Market", "Community", "Analytics"],
    status: "PUBLISHED" as const,
    publishedAt: new Date("2026-02-16T09:30:00.000Z"),
    metaTitle: "Web3 GTM Stack for 90 Days",
    metaDescription:
      "See the Web3 go-to-market stack AlphaGate uses to support launch, activation, reporting, and retention.",
    ogTitle: "A Web3 GTM Stack That Lasts",
    ogImage: demoAssetUrls.growth,
    customCode: null,
    customSchema: null,
    authorSlug: "priya-sharma",
    categorySlug: "web3",
    readTime: 6,
  },
  {
    title: "What AI Search Means for B2B Service Companies in 2026",
    slug: "what-ai-search-means-for-b2b-service-companies",
    excerpt:
      "AI search is changing how expert-led businesses earn visibility, authority, and trust before a prospect ever fills out a form.",
    content: renderRichText([
      {
        heading: "The shift is not just about rankings",
        paragraphs: [
          "AI search compresses the discovery journey. Prospects are getting synthesized answers before they ever click through to a website, which means authority is shaped by clarity, structure, and citation readiness as much as keyword positioning.",
          "For service firms, this raises the bar on topical depth, entity consistency, and the internal discipline required to keep content current.",
        ],
      },
      {
        heading: "What good teams change first",
        bullets: [
          "They consolidate duplicate pages and clarify page intent",
          "They publish expert-led answers with stronger internal structure",
          "They connect service pages, case studies, and author entities more intentionally",
          "They measure assisted discovery rather than relying on last-click thinking",
        ],
      },
      {
        heading: "Why this matters now",
        paragraphs: [
          "Companies that move early will not simply gain traffic. They will build trust faster because their expertise becomes easier for both humans and AI systems to interpret.",
        ],
      },
    ]),
    featuredImage: demoAssetUrls.ai,
    imageAlt: "AI search impact on B2B visibility and authority",
    tags: ["AI Search", "SEO", "B2B Marketing", "Content Strategy"],
    status: "PUBLISHED" as const,
    publishedAt: new Date("2026-03-02T10:15:00.000Z"),
    metaTitle: "AI Search for B2B Service Firms",
    metaDescription:
      "Understand how AI search is reshaping visibility and trust for B2B service companies in 2026.",
    ogTitle: "What AI Search Means in 2026",
    ogImage: demoAssetUrls.ai,
    customCode: null,
    customSchema: null,
    authorSlug: "arjun-mehta",
    categorySlug: "seo",
    readTime: 8,
  },
];
