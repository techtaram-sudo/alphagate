import { notFound } from "next/navigation";

import { JsonLd } from "@/components/shared/JsonLd";
import { ServiceBlogPosts } from "@/components/public/sections/service/ServiceBlogPosts";
import { ServiceCTA } from "@/components/public/sections/service/ServiceCTA";
import { ServiceCaseStudies } from "@/components/public/sections/service/ServiceCaseStudies";
import { ServiceExperts } from "@/components/public/sections/service/ServiceExperts";
import { ServiceFaq } from "@/components/public/sections/service/ServiceFaq";
import { ServiceHero } from "@/components/public/sections/service/ServiceHero";
import { ServicePageChrome } from "@/components/public/sections/service/ServicePageChrome";
import { ServiceOfferings } from "@/components/public/sections/service/ServiceOfferings";
import { ServicePainPoints } from "@/components/public/sections/service/ServicePainPoints";
import { ServicePricing } from "@/components/public/sections/service/ServicePricing";
import { ServiceProcess } from "@/components/public/sections/service/ServiceProcess";
import { ServiceRelated } from "@/components/public/sections/service/ServiceRelated";
import { ServiceTechStack } from "@/components/public/sections/service/ServiceTechStack";
import { ServiceTestimonials } from "@/components/public/sections/service/ServiceTestimonials";
import { ServiceTrust } from "@/components/public/sections/service/ServiceTrust";
import { ServiceWhatIs } from "@/components/public/sections/service/ServiceWhatIs";
import { ServiceWhyUs } from "@/components/public/sections/service/ServiceWhyUs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { prisma } from "@/lib/db";
import {
  fallbackServiceFaqs,
  parseEngagementModels,
  parseHeroStats,
  parseServiceTechStack,
  parseSimpleCards,
  parseWhyChooseUs,
} from "@/lib/public-content";
import { getServiceVisibility } from "@/lib/visibility";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;

  const service = await prisma.service.findFirst({
    where: { slug, deletedAt: null, status: "PUBLISHED" },
    include: {
      subServices: {
        orderBy: { displayOrder: "asc" },
      },
      faqs: {
        orderBy: { order: "asc" },
      },
    },
  });

  if (!service) {
    notFound();
  }

  const [visibility, relatedCaseStudies, serviceTestimonials, relatedPosts, relatedServices, team] =
    await Promise.all([
      getServiceVisibility(slug),
      prisma.caseStudy.findMany({
        where: {
          deletedAt: null,
          status: "PUBLISHED",
          OR: [{ serviceId: service.id }, { services: { has: service.title } }],
        },
        take: 3,
        orderBy: { updatedAt: "desc" },
      }),
      prisma.testimonial.findMany({
        where: {
          isActive: true,
          OR: [{ serviceId: service.id }, { isFeatured: true }],
        },
        take: 3,
        orderBy: { displayOrder: "asc" },
      }),
      prisma.post.findMany({
        where: {
          deletedAt: null,
          status: "PUBLISHED",
          OR: [
            { tags: { has: service.slug } },
            { title: { contains: service.title.split(" ")[0] } },
          ],
        },
        take: 3,
        orderBy: { publishedAt: "desc" },
      }),
      prisma.service.findMany({
        where: {
          deletedAt: null,
          status: "PUBLISHED",
          slug: {
            in: service.relatedSlugs.length > 0 ? service.relatedSlugs : [],
          },
        },
        take: 3,
      }),
      prisma.teamMember.findMany({
        where: { deletedAt: null, isActive: true },
        take: 3,
        orderBy: [{ isLeadership: "desc" }, { displayOrder: "asc" }],
      }),
    ]);

  const heroStats =
    parseHeroStats(service.heroStats).length > 0
      ? parseHeroStats(service.heroStats)
      : [
          { label: "Core Focus", value: service.title },
          { label: "Delivery Model", value: "Discovery, execution, QA, and launch support" },
          { label: "Best Fit", value: "Teams that need structure and shipping momentum" },
        ];
  const painPoints = parseSimpleCards(service.painPoints);
  const capabilities = parseSimpleCards(service.capabilities);
  const whyChooseUs = parseWhyChooseUs(service.whyChooseUs);
  const techStack = parseServiceTechStack(service.techStack);
  const engagementModels = parseEngagementModels(service.engagementModels);
  const faqs =
    service.faqs.length > 0
      ? service.faqs.map((faq) => ({ question: faq.question, answer: faq.answer }))
      : fallbackServiceFaqs(service.slug);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];
  const fallbackRelated =
    relatedServices.length > 0
      ? relatedServices
      : await prisma.service.findMany({
          where: {
            deletedAt: null,
            status: "PUBLISHED",
            id: { not: service.id },
          },
          take: 3,
          orderBy: { displayOrder: "asc" },
        });

  const fallbackPosts =
    relatedPosts.length > 0
      ? relatedPosts
      : await prisma.post.findMany({
          where: { deletedAt: null, status: "PUBLISHED" },
          orderBy: { publishedAt: "desc" },
          take: 3,
        });

  return (
    <div className="relative overflow-x-clip bg-white pb-24 md:pb-0">
      <ServicePageChrome />
      <JsonLd
        data={serviceSchema(
          service.title,
          service.answerCapsule || service.shortDescription || `${service.title} delivery services from AlphaGate.`,
          `${process.env.NEXT_PUBLIC_SITE_URL || "https://alphagate.in"}/services/${service.slug}`,
        )}
      />
      {faqs.length > 0 ? <JsonLd data={faqSchema(faqs)} /> : null}
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      {visibility.hero ? (
        <ServiceHero
          breadcrumbs={breadcrumbs}
          title={service.title}
          headline={service.heroHeadline}
          description={service.shortDescription}
          answerCapsule={service.answerCapsule}
          stats={heroStats}
        />
      ) : null}
      {visibility.whatIs ? (
        <ServiceWhatIs
          title={service.whatIsTitle}
          content={service.whatIsContent || service.description}
          marketStat={service.marketStat}
          targetAudiences={service.targetAudiences}
        />
      ) : null}
      {visibility.painPoints && painPoints.length > 0 ? (
        <ServicePainPoints painPoints={painPoints} />
      ) : null}
      {visibility.offerings ? (
        <ServiceOfferings
          title={service.title}
          keyCapabilities={service.keyCapabilities}
          capabilities={capabilities}
          subServices={service.subServices.map((item) => ({
            title: item.title,
            description: item.description || "",
          }))}
        />
      ) : null}
      {visibility.process ? <ServiceProcess serviceTitle={service.title} /> : null}
      {visibility.whyUs && whyChooseUs.length > 0 ? <ServiceWhyUs items={whyChooseUs} /> : null}
      {visibility.testimonials && serviceTestimonials.length > 0 ? (
        <ServiceTestimonials testimonials={serviceTestimonials} />
      ) : null}
      {visibility.trust &&
      (service.certifications.length > 0 || service.partnerships.length > 0) ? (
        <ServiceTrust
          certifications={service.certifications}
          partnerships={service.partnerships}
        />
      ) : null}
      {visibility.caseStudies && relatedCaseStudies.length > 0 ? (
        <ServiceCaseStudies caseStudies={relatedCaseStudies} serviceTitle={service.title} />
      ) : null}
      {visibility.experts && team.length > 0 ? <ServiceExperts team={team} /> : null}
      {visibility.techStack && techStack.length > 0 ? (
        <ServiceTechStack techStack={techStack} />
      ) : null}
      {visibility.pricing && engagementModels.length > 0 ? (
        <ServicePricing engagementModels={engagementModels} serviceTitle={service.title} />
      ) : null}
      {visibility.faq && faqs.length > 0 ? <ServiceFaq faqs={faqs} /> : null}
      {visibility.cta ? <ServiceCTA serviceTitle={service.title} /> : null}
      {visibility.related && fallbackRelated.length > 0 ? (
        <ServiceRelated services={fallbackRelated} />
      ) : null}
      {visibility.blogPosts && fallbackPosts.length > 0 ? (
        <ServiceBlogPosts posts={fallbackPosts} serviceTitle={service.title} />
      ) : null}
    </div>
  );
}
