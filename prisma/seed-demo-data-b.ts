import { demoAssetUrls } from "./seed-demo-utils";

export const demoCaseStudies = [
  {
    title: "Launching a Layer-2 Property Tokenization Platform in 14 Weeks",
    slug: "layer-2-property-tokenization-platform",
    clientName: "BrickMint Capital",
    industry: "Real Estate Fintech",
    duration: "14 weeks",
    year: 2025,
    services: ["Blockchain Architecture", "UX Planning", "Admin Operations"],
    technologies: ["Next.js", "Solidity", "Polygon CDK", "Prisma", "PostgreSQL"],
    description:
      "AlphaGate designed the launch-ready foundation for a tokenized real estate platform with investor onboarding, issuance workflows, and a cleaner admin operating layer.",
    challenge:
      "The client had investor demand and legal direction but lacked a coherent product scope. Multiple vendors had proposed isolated components without solving the operational flow between onboarding, issuance, and investor updates.",
    solution:
      "We reframed the product around the minimum trusted transaction flow, aligned the compliance handoff with product checkpoints, and built a launch stack that the operations team could actually run without parallel spreadsheets.",
    results:
      "The first release went live with a smaller but more reliable feature set, reducing launch risk while giving the client a clear roadmap for the next funding and expansion milestones.",
    actions: [
      "MVP scope definition",
      "Investor journey mapping",
      "Operations dashboard design",
      "Launch analytics setup",
    ],
    metric: "Faster launch planning and clearer onboarding",
    resultMetrics: [
      { label: "Launch timeline", value: "14 weeks" },
      { label: "Manual ops reduction", value: "42%" },
      { label: "Investor onboarding completion", value: "31% uplift" },
    ],
    featuredImage: demoAssetUrls.blockchain,
    galleryImages: [demoAssetUrls.blockchain, demoAssetUrls.growth],
    status: "PUBLISHED" as const,
    isFeatured: true,
    metaTitle: "Property Tokenization Case Study",
    metaDescription:
      "See how AlphaGate helped launch a real estate tokenization platform with clearer scope, investor onboarding, and delivery controls.",
    ogTitle: "Layer-2 Property Tokenization Platform",
    ogImage: demoAssetUrls.blockchain,
    customSchema: null,
    categorySlug: "case-study",
  },
  {
    title: "Growing a DeFi Wallet Through Community-Led Activation",
    slug: "defi-wallet-community-led-activation",
    clientName: "Nexa Wallet",
    industry: "Consumer Web3",
    duration: "10 weeks",
    year: 2025,
    services: ["Growth Strategy", "Creator Programs", "Lifecycle Automation"],
    technologies: ["HubSpot", "Notion", "GA4", "Looker Studio", "Typeform"],
    description:
      "AlphaGate reworked the wallet's launch system so community activity translated into wallet creation, product education, and repeat usage rather than scattered engagement.",
    challenge:
      "The wallet had early attention from creators and communities, but conversion quality was weak. Campaigns drove traffic while onboarding friction and unclear education reduced wallet activation and retention.",
    solution:
      "We rebuilt the go-to-market system around message hierarchy, onboarding checkpoints, CRM tagging, and weekly operating reviews so the team could see what channels influenced activation instead of just impressions.",
    results:
      "The launch team moved from noisy campaign reporting to channel-by-channel accountability, which improved creator ROI and tightened the follow-up loop across community, CRM, and product education.",
    actions: [
      "Channel audit",
      "Lifecycle messaging",
      "Creator briefing system",
      "Activation dashboard design",
    ],
    metric: "Higher activation from campaign traffic",
    resultMetrics: [
      { label: "Wallet activation rate", value: "+27%" },
      { label: "Qualified creator applications", value: "2.1x" },
      { label: "Weekly reporting prep time", value: "-55%" },
    ],
    featuredImage: demoAssetUrls.growth,
    galleryImages: [demoAssetUrls.growth, demoAssetUrls.ai],
    status: "PUBLISHED" as const,
    isFeatured: true,
    metaTitle: "DeFi Wallet Growth Case Study",
    metaDescription:
      "A case study on improving DeFi wallet activation through community systems, CRM structure, and campaign discipline.",
    ogTitle: "Community-Led Activation for a DeFi Wallet",
    ogImage: demoAssetUrls.growth,
    customSchema: null,
    categorySlug: "case-study",
  },
  {
    title: "Building an AI Search Visibility Engine for a B2B SaaS Brand",
    slug: "ai-search-visibility-engine-for-b2b-saas",
    clientName: "OpsPilot Cloud",
    industry: "B2B SaaS",
    duration: "12 weeks",
    year: 2026,
    services: ["Technical SEO", "Content Architecture", "AI Workflow Design"],
    technologies: ["Next.js", "Search Console", "Ahrefs", "Looker Studio", "OpenAI"],
    description:
      "AlphaGate helped a SaaS brand reorganize its content and entity structure to become more citation-ready for AI search experiences and expert-led research workflows.",
    challenge:
      "The client had content volume but weak topical consolidation, fragmented author trust signals, and inconsistent links between service pages, thought leadership, and proof assets.",
    solution:
      "We rebuilt the information architecture around intent clusters, connected authors to expertise-led content, and introduced a content operating workflow that kept new material closer to product truth.",
    results:
      "The company improved discoverability for high-intent research terms while making it easier for sales and marketing teams to reuse better-structured content in outbound and nurture programs.",
    actions: [
      "Content inventory and pruning",
      "Entity and author alignment",
      "AI search readiness roadmap",
      "Editorial workflow redesign",
    ],
    metric: "More authority in high-intent search journeys",
    resultMetrics: [
      { label: "High-intent organic sessions", value: "+38%" },
      { label: "Demo requests from organic", value: "+24%" },
      { label: "Content production cycle time", value: "-33%" },
    ],
    featuredImage: demoAssetUrls.ai,
    galleryImages: [demoAssetUrls.ai, demoAssetUrls.blockchain],
    status: "PUBLISHED" as const,
    isFeatured: false,
    metaTitle: "AI Search Visibility Case Study",
    metaDescription:
      "See how AlphaGate improved AI search readiness, organic visibility, and content operations for a B2B SaaS company.",
    ogTitle: "AI Search Visibility Engine for SaaS",
    ogImage: demoAssetUrls.ai,
    customSchema: null,
    categorySlug: "case-study",
  },
];

export const demoTestimonials = [
  {
    quote:
      "AlphaGate helped us stop trying to launch everything at once. Their team cut through the noise, redesigned the delivery sequence, and gave our operations team a workflow we could actually sustain after launch.",
    authorName: "Ethan Cole",
    authorRole: "Founder",
    authorCompany: "BrickMint Capital",
    authorAvatar: demoAssetUrls.blockchain,
    rating: 5,
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    caseStudySlug: "layer-2-property-tokenization-platform",
  },
  {
    quote:
      "What stood out was the operating discipline. AlphaGate did not just run campaigns. They built the reporting and lifecycle structure that helped us understand where activation was really happening.",
    authorName: "Mia Fernandez",
    authorRole: "Growth Lead",
    authorCompany: "Nexa Wallet",
    authorAvatar: demoAssetUrls.growth,
    rating: 5,
    isActive: true,
    isFeatured: true,
    displayOrder: 2,
    caseStudySlug: "defi-wallet-community-led-activation",
  },
  {
    quote:
      "The content work became dramatically more useful once AlphaGate connected our product knowledge, author expertise, and search intent into one system. It changed both SEO performance and internal confidence.",
    authorName: "Daniel Wu",
    authorRole: "VP Marketing",
    authorCompany: "OpsPilot Cloud",
    authorAvatar: demoAssetUrls.ai,
    rating: 5,
    isActive: true,
    isFeatured: false,
    displayOrder: 3,
    caseStudySlug: "ai-search-visibility-engine-for-b2b-saas",
  },
];

export const demoTeamMembers = [
  {
    name: "Rohan Vyas",
    role: "Founder & Strategy Lead",
    bio: "Rohan works directly with leadership teams to define delivery priorities, align launch sequencing, and turn high-stakes initiatives into structured execution plans.",
    photo: demoAssetUrls.blockchain,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: null,
    isLeadership: true,
    displayOrder: 1,
    isActive: true,
  },
  {
    name: "Neha Kulkarni",
    role: "Head of Delivery",
    bio: "Neha keeps complex builds on track by connecting scope, stakeholder communication, QA, and release discipline across design, engineering, and content teams.",
    photo: demoAssetUrls.ai,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: null,
    isLeadership: true,
    isActive: true,
    displayOrder: 2,
  },
  {
    name: "Marcus Reed",
    role: "Growth Operations Director",
    bio: "Marcus designs analytics loops, campaign review rituals, and growth workflows that help teams move from activity tracking to real commercial signals.",
    photo: demoAssetUrls.growth,
    linkedinUrl: "https://www.linkedin.com/company/alphagate",
    twitterUrl: "https://twitter.com/AlphaGateIn",
    isLeadership: false,
    isActive: true,
    displayOrder: 3,
  },
];

export const demoCareers = [
  {
    title: "Senior Blockchain Engineer",
    department: "Engineering",
    location: "Udaipur / Remote",
    employmentType: "FULL_TIME" as const,
    description:
      "Lead architecture and implementation for smart contract systems, blockchain integrations, and launch-critical platform features. This role suits someone comfortable owning ambiguous technical decisions and collaborating with product, QA, and delivery stakeholders.",
    requirements:
      "5+ years in software engineering, strong Solidity fundamentals, experience with audits and test automation, and confidence shipping production systems with clear documentation.",
    status: "OPEN" as const,
  },
  {
    title: "Performance Marketing Strategist",
    department: "Growth",
    location: "Hoboken / Hybrid",
    employmentType: "FULL_TIME" as const,
    description:
      "Own campaign strategy across paid search, paid social, landing page experimentation, and reporting. You will work closely with content, design, and account leads to improve pipeline quality rather than just channel volume.",
    requirements:
      "Proven experience in B2B or Web3 growth, strong analytical judgment, working knowledge of GA4 and CRM systems, and the ability to explain tradeoffs to non-specialists.",
    status: "OPEN" as const,
  },
  {
    title: "AI Automation Engineer",
    department: "Applied AI",
    location: "Remote",
    employmentType: "CONTRACT" as const,
    description:
      "Design internal copilots, content workflows, and reporting automations that improve delivery efficiency for service teams. The role balances product thinking with hands-on integration work.",
    requirements:
      "Experience shipping LLM-assisted workflows, comfort with structured prompting and evaluation, strong API integration skills, and a bias toward practical systems over demos.",
    status: "OPEN" as const,
  },
];

export const demoMediaItems = [
  {
    filename: "blockchain-infrastructure.svg",
    url: demoAssetUrls.blockchain,
    key: "demo/blockchain-infrastructure.svg",
    mimeType: "image/svg+xml",
    width: 1600,
    height: 900,
    alt: "Abstract illustration for blockchain infrastructure work",
    title: "Blockchain Infrastructure",
    thumbnailUrl: demoAssetUrls.blockchain,
    cardUrl: demoAssetUrls.blockchain,
    heroUrl: demoAssetUrls.blockchain,
    uploadedBy: "seed-script",
  },
  {
    filename: "growth-command-center.svg",
    url: demoAssetUrls.growth,
    key: "demo/growth-command-center.svg",
    mimeType: "image/svg+xml",
    width: 1600,
    height: 900,
    alt: "Dashboard-themed illustration for growth operations",
    title: "Growth Command Center",
    thumbnailUrl: demoAssetUrls.growth,
    cardUrl: demoAssetUrls.growth,
    heroUrl: demoAssetUrls.growth,
    uploadedBy: "seed-script",
  },
  {
    filename: "ai-ops-workflow.svg",
    url: demoAssetUrls.ai,
    key: "demo/ai-ops-workflow.svg",
    mimeType: "image/svg+xml",
    width: 1600,
    height: 900,
    alt: "Illustration representing AI workflow orchestration",
    title: "AI Ops Workflow",
    thumbnailUrl: demoAssetUrls.ai,
    cardUrl: demoAssetUrls.ai,
    heroUrl: demoAssetUrls.ai,
    uploadedBy: "seed-script",
  },
];

export const demoRedirects = [
  {
    from: "/blog/web3-launch-checklist",
    to: "/web3-launch-readiness",
    statusCode: "PERMANENT" as const,
    isActive: true,
  },
  {
    from: "/insights/ai-seo-guide",
    to: "/blog/what-ai-search-means-for-b2b-service-companies",
    statusCode: "PERMANENT" as const,
    isActive: true,
  },
  {
    from: "/company",
    to: "/about",
    statusCode: "TEMPORARY" as const,
    isActive: true,
  },
];
