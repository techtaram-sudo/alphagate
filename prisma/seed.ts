import bcrypt from "bcryptjs";
import { PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

function log(message: string) {
  process.stdout.write(`${message}\n`);
}

async function main() {
  log("Seeding database...");

  const password = await bcrypt.hash("AlphaGate@2026", 12);

  await prisma.user.upsert({
    where: { email: "admin@alphagate.in" },
    update: {},
    create: {
      name: "AlphaGate Admin",
      email: "admin@alphagate.in",
      password,
      role: UserRole.SUPER_ADMIN,
    },
  });

  log("Created admin user: admin@alphagate.in");

  const services = [
    {
      title: "Blockchain Development",
      slug: "blockchain-development",
      icon: "Blocks",
      categoryLabel: "Development Services",
      displayOrder: 1,
      shortDescription:
        "Build DeFi protocols, NFT marketplaces, crypto exchanges, and smart contracts.",
      answerCapsule:
        "We help founders and enterprises launch blockchain products with secure smart contracts, clear platform architecture, and delivery systems built for real users, not just demos.",
      heroStats: [
        { label: "Core Focus", value: "Smart contracts and product architecture" },
        { label: "Delivery Model", value: "Strategy, build, QA, and launch support" },
        { label: "Ideal For", value: "Founders, fintech teams, and Web3 operators" },
      ],
      targetAudiences: [
        "Token and protocol founders",
        "Fintech teams exploring blockchain rails",
        "Startups building wallets, exchanges, or marketplaces",
      ],
      painPoints: [
        {
          title: "Unclear technical scope",
          description:
            "Teams often know the market they want to serve but not which contract flows, admin controls, and launch requirements belong in the first release.",
        },
        {
          title: "Security and launch risk",
          description:
            "Poorly sequenced contract work, weak QA, and missing operational controls create launch delays and unnecessary exposure.",
        },
        {
          title: "Disconnected vendors",
          description:
            "Protocol logic, frontend delivery, and growth preparation frequently sit with separate vendors who do not share one execution rhythm.",
        },
      ],
      whyChooseUs: [
        {
          title: "Execution-minded planning",
          description:
            "We scope products around what can be shipped reliably and supported after launch, not just what looks good in a roadmap deck.",
        },
        {
          title: "Cross-functional delivery",
          description:
            "Architecture, product experience, QA, and launch readiness are treated as one workstream so the build remains coherent.",
        },
        {
          title: "Operational clarity",
          description:
            "We design admin and reporting workflows that help internal teams actually run the platform after release.",
        },
      ],
      certifications: ["Secure deployment workflows", "Structured QA reviews", "Production release checklists"],
      partnerships: ["Polygon ecosystem tooling", "EVM-compatible infrastructure", "Fintech product advisory"],
      keyCapabilities: [
        "Smart Contracts",
        "DeFi Protocols",
        "NFT Marketplaces",
        "Crypto Exchanges",
        "Token Development",
        "Blockchain Wallets",
      ],
      techStack: [
        { category: "Contracts", items: ["Solidity", "Hardhat", "OpenZeppelin"] },
        { category: "Frontend", items: ["Next.js", "TypeScript", "WalletConnect"] },
        { category: "Data and Ops", items: ["Prisma", "PostgreSQL", "Monitoring"] },
      ],
      engagementModels: [
        {
          title: "MVP build sprint",
          description:
            "Best for teams validating a new blockchain product and needing the first production-ready release.",
          idealFor: "Founders and early-stage product teams",
        },
        {
          title: "Delivery partner model",
          description:
            "A longer-running delivery setup for companies that need architecture, implementation, and iteration support.",
          idealFor: "Scaling platforms and internal product teams",
        },
      ],
      relatedSlugs: ["web3-marketing", "whitepaper-writing", "web-development"],
    },
    {
      title: "Web3 Marketing",
      slug: "web3-marketing",
      icon: "Megaphone",
      categoryLabel: "Marketing & Strategy",
      displayOrder: 2,
      shortDescription:
        "ICO marketing, NFT campaigns, token marketing, and crypto community growth.",
      answerCapsule:
        "We build Web3 go-to-market systems that turn launch attention into qualified community growth, partner momentum, and measurable user activation.",
      heroStats: [
        { label: "Core Focus", value: "Launch strategy and community growth" },
        { label: "Channels", value: "Creators, communities, CRM, and content" },
        { label: "Best Fit", value: "Protocols, wallets, and token launches" },
      ],
      targetAudiences: [
        "Web3 founders preparing a launch",
        "Ecosystems growing adoption and community",
        "Token teams needing structured GTM execution",
      ],
      painPoints: [
        {
          title: "Attention without activation",
          description:
            "Many launches generate impressions and community noise but fail to convert interest into onboarding, usage, or qualified pipeline.",
        },
        {
          title: "Weak operating rhythm",
          description:
            "Campaigns, creators, community, and CRM often run in parallel without a shared reporting system or accountability cadence.",
        },
        {
          title: "Fragmented messaging",
          description:
            "Teams speak differently to investors, creators, partners, and users, which makes the launch story harder to trust and repeat.",
        },
      ],
      whyChooseUs: [
        {
          title: "Operator-level GTM planning",
          description:
            "We design launch systems around sequencing, channel roles, and follow-up discipline instead of vanity campaign volume.",
        },
        {
          title: "Community plus analytics",
          description:
            "We connect creator and community work to CRM, activation metrics, and weekly review loops that teams can actually use.",
        },
        {
          title: "Message consistency",
          description:
            "Our planning helps teams keep the narrative aligned across launch assets, partner briefings, and conversion paths.",
        },
      ],
      certifications: ["Launch readiness planning", "Campaign analytics discipline", "Community workflow design"],
      partnerships: ["Creator networks", "Community tooling", "Web3 analytics stacks"],
      keyCapabilities: [
        "ICO Marketing",
        "NFT Marketing",
        "Token Campaigns",
        "Crypto PR",
        "Community Management",
        "Influencer Marketing",
      ],
      techStack: [
        { category: "Acquisition", items: ["Paid social", "Email platforms", "Landing pages"] },
        { category: "CRM and Ops", items: ["HubSpot", "Notion", "Looker Studio"] },
        { category: "Community", items: ["Discord", "Telegram", "Partner workflows"] },
      ],
      engagementModels: [
        {
          title: "Launch readiness sprint",
          description:
            "A focused engagement for narrative, campaign architecture, and channel planning before launch.",
          idealFor: "Teams with a fixed launch window",
        },
        {
          title: "Ongoing growth operations",
          description:
            "A retained model for teams needing community, analytics, and lifecycle execution after launch.",
          idealFor: "Products optimizing activation and retention",
        },
      ],
      relatedSlugs: ["blockchain-development", "seo", "digital-marketing"],
    },
    {
      title: "SEO Services",
      slug: "seo",
      icon: "Search",
      categoryLabel: "Marketing & Strategy",
      displayOrder: 3,
      shortDescription:
        "Technical SEO, local SEO, AI/GEO optimization, and content strategy.",
      answerCapsule:
        "We improve search visibility through technical fixes, better content architecture, and authority-building systems designed for both classic search and AI-assisted discovery.",
      heroStats: [
        { label: "Core Focus", value: "Technical SEO and content systems" },
        { label: "Growth Lens", value: "Qualified demand over vanity traffic" },
        { label: "Best Fit", value: "B2B, Web3, and service-led brands" },
      ],
      targetAudiences: [
        "B2B companies needing qualified organic growth",
        "Service firms improving authority and lead quality",
        "Web3 brands building non-paid discovery channels",
      ],
      painPoints: [
        {
          title: "Traffic with low business intent",
          description:
            "Many sites attract visits that do not map cleanly to pipeline, qualified inquiries, or the right buying journeys.",
        },
        {
          title: "Weak site structure",
          description:
            "Important pages often overlap, compete with each other, or fail to signal expertise clearly enough to search engines and buyers.",
        },
        {
          title: "No operational content system",
          description:
            "Teams publish inconsistently, lack review standards, and struggle to tie technical work to actual growth outcomes.",
        },
      ],
      whyChooseUs: [
        {
          title: "Technical and strategic depth",
          description:
            "We work on crawl health, page intent, internal linking, content planning, and reporting as one connected system.",
        },
        {
          title: "Built for modern search behavior",
          description:
            "Our work accounts for entity clarity, expert authorship, and AI-assisted search behavior alongside traditional SEO.",
        },
        {
          title: "Decision-ready reporting",
          description:
            "We focus on metrics that support better decisions, not dashboards filled with disconnected movement.",
        },
      ],
      certifications: ["Technical SEO workflows", "Editorial planning systems", "Search reporting frameworks"],
      partnerships: ["Search Console", "Ahrefs", "GA4 and reporting tools"],
      keyCapabilities: [
        "Technical SEO",
        "Local SEO",
        "E-commerce SEO",
        "AI SEO / GEO",
        "Content Strategy",
        "Link Building",
      ],
      techStack: [
        { category: "Audit", items: ["Search Console", "Screaming Frog", "Ahrefs"] },
        { category: "Content", items: ["Topic maps", "Editorial workflows", "Schema markup"] },
        { category: "Reporting", items: ["GA4", "Looker Studio", "Custom dashboards"] },
      ],
      engagementModels: [
        {
          title: "SEO foundation sprint",
          description:
            "An engagement focused on audit findings, architecture fixes, and a clear action plan for the next quarter.",
          idealFor: "Sites with weak technical health or unclear page strategy",
        },
        {
          title: "Growth retainer",
          description:
            "Ongoing SEO support spanning technical work, content planning, and reporting rhythm.",
          idealFor: "Brands building organic as a long-term growth channel",
        },
      ],
      relatedSlugs: ["digital-marketing", "web-development", "web3-marketing"],
    },
    {
      title: "Digital Marketing",
      slug: "digital-marketing",
      icon: "TrendingUp",
      categoryLabel: "Marketing & Strategy",
      displayOrder: 4,
      shortDescription:
        "PPC advertising, social media marketing, content marketing, and email campaigns.",
      answerCapsule:
        "We build digital marketing systems that combine paid media, lifecycle messaging, analytics, and conversion discipline so growth becomes more predictable.",
      heroStats: [
        { label: "Core Focus", value: "Paid, lifecycle, and funnel performance" },
        { label: "Reporting", value: "Channel accountability and lead quality" },
        { label: "Best Fit", value: "Growth-stage service and SaaS brands" },
      ],
      targetAudiences: [
        "B2B and SaaS teams improving demand generation",
        "Brands needing tighter channel reporting",
        "Companies scaling campaigns across paid and owned channels",
      ],
      painPoints: [
        {
          title: "Campaigns without system discipline",
          description:
            "Paid and owned channels often operate independently, which makes attribution noisy and slows down optimization.",
        },
        {
          title: "Weak landing page conversion",
          description:
            "Brands spend on acquisition while underinvesting in offer clarity, page structure, and follow-up sequences.",
        },
        {
          title: "Reporting that does not drive action",
          description:
            "Teams get channel metrics but still cannot tell what deserves more budget, what should be fixed, and what should be cut.",
        },
      ],
      whyChooseUs: [
        {
          title: "Funnel-minded execution",
          description:
            "We look beyond clicks to the quality of the journey from acquisition through qualification and follow-up.",
        },
        {
          title: "Cross-channel coordination",
          description:
            "Creative, offers, landing pages, lifecycle messaging, and reporting are treated as one system instead of isolated tasks.",
        },
        {
          title: "Commercial visibility",
          description:
            "Our reporting is designed to help leadership understand efficiency, bottlenecks, and the next decision to make.",
        },
      ],
      certifications: ["Paid media planning", "Lifecycle campaign design", "Performance reporting routines"],
      partnerships: ["Google Ads", "Meta Ads", "CRM and email platforms"],
      keyCapabilities: [
        "PPC Advertising",
        "Social Media Marketing",
        "Content Marketing",
        "Email Marketing",
        "Analytics",
        "CRO",
      ],
      techStack: [
        { category: "Paid Media", items: ["Google Ads", "Meta Ads", "Retargeting"] },
        { category: "Lifecycle", items: ["Email automation", "CRM workflows", "Lead scoring"] },
        { category: "Measurement", items: ["GA4", "UTM governance", "Dashboarding"] },
      ],
      engagementModels: [
        {
          title: "Campaign acceleration sprint",
          description:
            "A focused reset on offers, paid structure, landing pages, and reporting to improve channel efficiency.",
          idealFor: "Teams with active spend but weak outcomes",
        },
        {
          title: "Managed growth partner",
          description:
            "An ongoing model for campaign management, lifecycle optimization, and funnel reporting.",
          idealFor: "Brands scaling demand generation across channels",
        },
      ],
      relatedSlugs: ["seo", "web3-marketing", "web-development"],
    },
    {
      title: "Web Development",
      slug: "web-development",
      icon: "Code2",
      categoryLabel: "Development Services",
      displayOrder: 5,
      shortDescription:
        "React, Next.js, custom web applications, e-commerce, and CMS development.",
      answerCapsule:
        "We design and build fast, scalable web platforms that support marketing, operations, and product growth without creating a maintenance burden for internal teams.",
      heroStats: [
        { label: "Core Focus", value: "Performance, CMS, and product-ready builds" },
        { label: "Stack", value: "Modern frontend and structured backend workflows" },
        { label: "Best Fit", value: "Brands rebuilding outdated sites or shipping web apps" },
      ],
      targetAudiences: [
        "Companies rebuilding outdated marketing sites",
        "Teams launching custom internal or customer-facing apps",
        "Brands needing scalable CMS-driven experiences",
      ],
      painPoints: [
        {
          title: "Slow, fragile websites",
          description:
            "Legacy websites often become hard to update, expensive to maintain, and too brittle for modern SEO and conversion needs.",
        },
        {
          title: "Disconnected content and engineering",
          description:
            "Marketing teams need speed while engineering teams need structure, and most stacks fail one side or the other.",
        },
        {
          title: "Scaling issues after launch",
          description:
            "Sites built for speed to launch are often not built for governance, analytics, or future feature growth.",
        },
      ],
      whyChooseUs: [
        {
          title: "Performance-first delivery",
          description:
            "We build for speed, maintainability, and a cleaner authoring experience from the first release.",
        },
        {
          title: "Strategy tied to implementation",
          description:
            "Information architecture, SEO needs, design, and technical constraints are planned together instead of handed off in fragments.",
        },
        {
          title: "Long-term usability",
          description:
            "We care about what your internal team has to live with after launch, not just what passes QA on release day.",
        },
      ],
      certifications: ["Modern frontend delivery", "Structured CMS modeling", "Release QA workflows"],
      partnerships: ["Vercel-ready workflows", "Headless CMS patterns", "Analytics integration"],
      keyCapabilities: [
        "React / Next.js",
        "E-commerce",
        "Custom Web Apps",
        "CMS Development",
        "API Development",
        "WordPress",
      ],
      techStack: [
        { category: "Frontend", items: ["Next.js", "TypeScript", "Tailwind CSS"] },
        { category: "Backend", items: ["Prisma", "PostgreSQL", "Auth.js"] },
        { category: "Operations", items: ["Vercel", "CI workflows", "Monitoring"] },
      ],
      engagementModels: [
        {
          title: "Website rebuild",
          description:
            "A project-based engagement for marketing sites, case study hubs, and SEO-ready content platforms.",
          idealFor: "Brands modernizing their public web presence",
        },
        {
          title: "Custom web app delivery",
          description:
            "A scoped build for internal tools, portals, and customer-facing product workflows.",
          idealFor: "Teams shipping productized web experiences",
        },
      ],
      relatedSlugs: [
        "mobile-app-development",
        "ai-ml-development",
        "blockchain-development",
      ],
    },
    {
      title: "Mobile App Development",
      slug: "mobile-app-development",
      icon: "Smartphone",
      categoryLabel: "Development Services",
      displayOrder: 6,
      shortDescription:
        "iOS, Android, React Native, and Flutter cross-platform mobile apps.",
      answerCapsule:
        "We build mobile products that balance user experience, engineering quality, and release discipline so teams can launch confidently and iterate without chaos.",
      heroStats: [
        { label: "Core Focus", value: "Cross-platform and native product delivery" },
        { label: "Lifecycle", value: "Build, QA, release, and iteration" },
        { label: "Best Fit", value: "Startups and brands launching mobile-first products" },
      ],
      targetAudiences: [
        "Startups launching mobile products",
        "Companies extending web platforms into mobile",
        "Teams replacing underperforming existing apps",
      ],
      painPoints: [
        {
          title: "Slow release cycles",
          description:
            "Mobile teams often lose momentum because planning, QA, and release management are not built into the delivery system.",
        },
        {
          title: "Fragmented user experience",
          description:
            "Apps can feel disconnected from the website, backend, and marketing systems that are supposed to support them.",
        },
        {
          title: "Technical debt early in the product",
          description:
            "Products launched too quickly without structure become expensive to stabilize once users arrive.",
        },
      ],
      whyChooseUs: [
        {
          title: "Launch-aware delivery",
          description:
            "We design the app, release process, QA rhythm, and product backlog as one connected delivery motion.",
        },
        {
          title: "Cross-platform pragmatism",
          description:
            "We choose the stack based on product needs, team constraints, and iteration speed rather than trend-chasing.",
        },
        {
          title: "Product continuity",
          description:
            "We pay attention to how mobile connects with backend systems, analytics, and the broader customer journey.",
        },
      ],
      certifications: ["Mobile release workflows", "Cross-platform delivery", "QA and launch readiness"],
      partnerships: ["App store deployment patterns", "Firebase workflows", "Mobile analytics tooling"],
      keyCapabilities: [
        "iOS Development",
        "Android Development",
        "React Native",
        "Flutter",
        "App Store Optimization",
        "UI/UX Design",
      ],
      techStack: [
        { category: "Mobile", items: ["React Native", "Flutter", "Native integrations"] },
        { category: "Backend", items: ["APIs", "Authentication", "Notifications"] },
        { category: "Measurement", items: ["Crash tracking", "Analytics", "Release monitoring"] },
      ],
      engagementModels: [
        {
          title: "App launch build",
          description:
            "A project engagement for teams shipping a new app from planning through first-store release.",
          idealFor: "New products and MVPs",
        },
        {
          title: "Mobile iteration partner",
          description:
            "Ongoing support for feature delivery, QA, app store operations, and user-experience refinement.",
          idealFor: "Teams actively growing a live app",
        },
      ],
      relatedSlugs: [
        "web-development",
        "ai-ml-development",
        "blockchain-development",
      ],
    },
    {
      title: "AI & ML Development",
      slug: "ai-ml-development",
      icon: "Brain",
      categoryLabel: "Development Services",
      displayOrder: 7,
      shortDescription:
        "Custom AI agents, ML model development, data annotation, and AI integration.",
      answerCapsule:
        "We help teams turn AI from an isolated experiment into a practical operating system for automation, reporting, customer workflows, and internal decision support.",
      heroStats: [
        { label: "Core Focus", value: "AI workflows and product integration" },
        { label: "Approach", value: "Practical systems over demo-only prototypes" },
        { label: "Best Fit", value: "Service businesses, SaaS teams, and operators" },
      ],
      targetAudiences: [
        "Teams operationalizing AI in delivery workflows",
        "Products adding AI-assisted experiences",
        "Organizations improving reporting and internal efficiency",
      ],
      painPoints: [
        {
          title: "AI pilots that never operationalize",
          description:
            "Many teams experiment with tools but never build the structure, review flow, and integrations needed for sustained use.",
        },
        {
          title: "Poor fit between AI and actual work",
          description:
            "Workflows are often designed around tool novelty rather than the real bottlenecks teams need to remove.",
        },
        {
          title: "No governance or measurement",
          description:
            "Without clear quality checks and ownership, AI systems can create inconsistency instead of reducing it.",
        },
      ],
      whyChooseUs: [
        {
          title: "Operations-first thinking",
          description:
            "We start with the workflow, decision, or process that needs to improve and design the AI system around that reality.",
        },
        {
          title: "Structured adoption",
          description:
            "Our work includes prompts, review loops, integrations, and team usage patterns so the solution survives first contact with day-to-day work.",
        },
        {
          title: "Clear business use cases",
          description:
            "We focus on AI systems that improve delivery speed, reporting quality, or customer experience in a measurable way.",
        },
      ],
      certifications: ["AI workflow design", "Evaluation-minded implementation", "Automation integration patterns"],
      partnerships: ["LLM platform workflows", "API-driven automations", "Knowledge system design"],
      keyCapabilities: [
        "Custom AI Agents",
        "ML Model Development",
        "Data Annotation",
        "NLP Solutions",
        "Computer Vision",
        "AI Integration",
      ],
      techStack: [
        { category: "AI Layer", items: ["LLM APIs", "Prompt systems", "Evaluation loops"] },
        { category: "Integration", items: ["Custom APIs", "Internal tools", "Automation workflows"] },
        { category: "Knowledge", items: ["Structured content", "Vector search", "Reporting pipelines"] },
      ],
      engagementModels: [
        {
          title: "AI discovery sprint",
          description:
            "A short engagement to identify the highest-value workflows and define a practical implementation roadmap.",
          idealFor: "Teams exploring where AI should fit first",
        },
        {
          title: "AI build partner",
          description:
            "A delivery model for designing, implementing, and refining AI-enabled workflows or product features.",
          idealFor: "Teams moving from experimentation to production",
        },
      ],
      relatedSlugs: [
        "web-development",
        "blockchain-development",
        "digital-marketing",
      ],
    },
    {
      title: "Whitepaper Writing",
      slug: "whitepaper-writing",
      icon: "FileText",
      categoryLabel: "Marketing & Strategy",
      displayOrder: 8,
      shortDescription:
        "Crypto whitepapers, technical documentation, pitch decks, and litepaper writing.",
      answerCapsule:
        "We turn complex products into credible, structured documents that help investors, buyers, partners, and internal teams understand the opportunity and trust the execution plan.",
      heroStats: [
        { label: "Core Focus", value: "Whitepapers and technical storytelling" },
        { label: "Formats", value: "Whitepapers, litepapers, decks, and documentation" },
        { label: "Best Fit", value: "Token launches, startups, and technical products" },
      ],
      targetAudiences: [
        "Founders preparing investor or launch documents",
        "Token teams needing credible market and product positioning",
        "Technical companies explaining complex systems clearly",
      ],
      painPoints: [
        {
          title: "Complex products explained poorly",
          description:
            "Teams often know their product deeply but struggle to package it into a narrative that outside stakeholders can follow and trust.",
        },
        {
          title: "Inconsistent messaging across documents",
          description:
            "Pitch decks, whitepapers, token materials, and landing pages frequently tell slightly different stories, weakening confidence.",
        },
        {
          title: "Low-credibility launch collateral",
          description:
            "Generic or rushed documents can make a legitimate product feel less mature than it actually is.",
        },
      ],
      whyChooseUs: [
        {
          title: "Strategic storytelling",
          description:
            "We connect market positioning, product logic, and execution credibility so the document feels grounded and persuasive.",
        },
        {
          title: "Technical translation",
          description:
            "Complex architecture and workflow details are explained clearly without flattening what makes the product differentiated.",
        },
        {
          title: "Document consistency",
          description:
            "We help teams align whitepapers, pitch decks, and public messaging around one coherent narrative.",
        },
      ],
      certifications: ["Long-form technical writing", "Launch narrative development", "Investor-facing documentation"],
      partnerships: ["Founder strategy workshops", "Token launch planning", "Pitch deck messaging"],
      keyCapabilities: [
        "Crypto Whitepapers",
        "Litepapers",
        "Technical Documentation",
        "Pitch Decks",
        "Tokenomics Design",
        "Business Plans",
      ],
      techStack: [
        { category: "Research", items: ["Founder interviews", "Market synthesis", "Competitive review"] },
        { category: "Narrative", items: ["Positioning", "Document structure", "Messaging systems"] },
        { category: "Delivery", items: ["Whitepapers", "Decks", "Technical docs"] },
      ],
      engagementModels: [
        {
          title: "Single document engagement",
          description:
            "A focused project for a whitepaper, litepaper, or technical document with revisions and stakeholder input.",
          idealFor: "Launches and investor-ready collateral",
        },
        {
          title: "Narrative package",
          description:
            "A broader engagement covering whitepaper messaging, deck support, and supporting launch copy alignment.",
          idealFor: "Teams preparing multiple launch-facing assets",
        },
      ],
      relatedSlugs: [
        "blockchain-development",
        "web3-marketing",
        "digital-marketing",
      ],
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {
        ...service,
        status: "PUBLISHED",
      },
      create: {
        ...service,
        status: "PUBLISHED",
      },
    });
  }

  log(`Seeded ${services.length} services`);

  const settings = [
    {
      key: "site_name",
      value: "AlphaGate",
      group: "general",
      label: "Site Name",
      type: "text",
    },
    {
      key: "site_tagline",
      value: "Blockchain Development, Web3 Marketing & AI Solutions",
      group: "general",
      label: "Tagline",
      type: "text",
    },
    {
      key: "site_url",
      value: "https://alphagate.in",
      group: "general",
      label: "Site URL",
      type: "url",
    },
    {
      key: "contact_email",
      value: "info@alphagate.in",
      group: "general",
      label: "Contact Email",
      type: "email",
    },
    {
      key: "contact_phone",
      value: "+91 9521389201",
      group: "general",
      label: "Phone (India)",
      type: "text",
    },
    {
      key: "address_india",
      value:
        "113, Chandra Plaza, Mewar Circle Shobhagpura, Udaipur, Rajasthan 313001",
      group: "general",
      label: "India Address",
      type: "textarea",
    },
    {
      key: "address_usa",
      value: "56 Newark St, Hoboken, New Jersey 07030, US",
      group: "general",
      label: "USA Address",
      type: "textarea",
    },
    {
      key: "social_linkedin",
      value: "https://www.linkedin.com/company/alphagate",
      group: "general",
      label: "LinkedIn URL",
      type: "url",
    },
    {
      key: "social_twitter",
      value: "https://twitter.com/AlphaGateIn",
      group: "general",
      label: "Twitter/X URL",
      type: "url",
    },
    {
      key: "social_github",
      value: "https://github.com/alphagate",
      group: "general",
      label: "GitHub URL",
      type: "url",
    },
    {
      key: "meta_title_suffix",
      value: "| AlphaGate",
      group: "seo",
      label: "Meta Title Suffix",
      type: "text",
    },
    {
      key: "default_meta_description",
      value:
        "Full-stack blockchain development, Web3 marketing, SEO, AI/ML, and digital services. 50+ projects delivered from India & USA.",
      group: "seo",
      label: "Default Meta Description",
      type: "textarea",
    },
    {
      key: "default_og_image",
      value: "/images/og-default.jpg",
      group: "seo",
      label: "Default OG Image",
      type: "image",
    },
    {
      key: "google_site_verification",
      value: "",
      group: "seo",
      label: "Google Site Verification",
      type: "text",
    },
    {
      key: "google_analytics_id",
      value: "",
      group: "integrations",
      label: "Google Analytics ID",
      type: "text",
    },
  ];

  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {},
      create: setting,
    });
  }

  log(`Seeded ${settings.length} settings`);

  await prisma.author.upsert({
    where: { slug: "alphagate-team" },
    update: {},
    create: {
      name: "AlphaGate Team",
      slug: "alphagate-team",
      email: "content@alphagate.in",
      role: "Content Team",
      bio: "The AlphaGate content team comprises blockchain developers, Web3 marketers, and AI specialists sharing insights on the latest in digital technology.",
      expertise: ["Blockchain", "Web3", "AI/ML", "SEO", "Digital Marketing"],
    },
  });

  log("Created default author");

  const categories = [
    { name: "Blockchain", slug: "blockchain" },
    { name: "Web3", slug: "web3" },
    { name: "AI & ML", slug: "ai-ml" },
    { name: "SEO", slug: "seo" },
    { name: "Digital Marketing", slug: "digital-marketing" },
    { name: "Web Development", slug: "web-development" },
    { name: "Case Study", slug: "case-study" },
    { name: "Industry News", slug: "industry-news" },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: category,
    });
  }

  log(`Seeded ${categories.length} categories`);
  log("Seeding complete");
  log("Admin login: admin@alphagate.in");
  log("Password: AlphaGate@2026");
  log("URL: http://localhost:3000/admin");
}

main()
  .catch((error: unknown) => {
    const message =
      error instanceof Error ? (error.stack ?? error.message) : String(error);
    process.stderr.write(`Seed failed: ${message}\n`);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
