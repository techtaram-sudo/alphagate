import { statSync } from "node:fs";
import path from "node:path";
import type { PrismaClient } from "@prisma/client";

import {
  demoAuthors,
  demoCategories,
  demoPages,
  demoPosts,
} from "./seed-demo-data-a";
import {
  demoCareers,
  demoCaseStudies,
  demoMediaItems,
  demoRedirects,
  demoTeamMembers,
  demoTestimonials,
} from "./seed-demo-data-b";

function getAssetSize(url: string) {
  const assetPath = path.join(process.cwd(), "public", url.replace(/^\//, ""));
  return statSync(assetPath).size;
}

async function upsertTeamMember(
  prisma: PrismaClient,
  data: {
    name: string;
    role: string;
    bio: string;
    photo: string;
    linkedinUrl: string | null;
    twitterUrl: string | null;
    isLeadership: boolean;
    displayOrder: number;
    isActive: boolean;
  },
) {
  const existing = await prisma.teamMember.findFirst({
    where: { name: data.name },
  });

  if (existing) {
    return prisma.teamMember.update({
      where: { id: existing.id },
      data: { ...data, deletedAt: null },
    });
  }

  return prisma.teamMember.create({ data });
}

async function upsertCareer(
  prisma: PrismaClient,
  data: {
    title: string;
    department: string;
    location: string;
    employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "FREELANCE" | "INTERNSHIP";
    description: string;
    requirements: string;
    status: "OPEN" | "CLOSED" | "DRAFT";
  },
) {
  const existing = await prisma.career.findFirst({
    where: { title: data.title },
  });

  if (existing) {
    return prisma.career.update({
      where: { id: existing.id },
      data: { ...data, deletedAt: null },
    });
  }

  return prisma.career.create({ data });
}

async function upsertTestimonial(
  prisma: PrismaClient,
  data: {
    quote: string;
    authorName: string;
    authorRole: string;
    authorCompany: string;
    authorAvatar: string;
    rating: number;
    isActive: boolean;
    isFeatured: boolean;
    displayOrder: number;
    caseStudyId: string | null;
  },
) {
  const existing = await prisma.testimonial.findFirst({
    where: { authorName: data.authorName },
  });

  if (existing) {
    return prisma.testimonial.update({
      where: { id: existing.id },
      data,
    });
  }

  return prisma.testimonial.create({ data });
}

export async function seedDemoContent(prisma: PrismaClient, log: (message: string) => void) {
  for (const category of demoCategories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }
  log(`Seeded ${demoCategories.length} detailed categories`);

  for (const author of demoAuthors) {
    await prisma.author.upsert({
      where: { slug: author.slug },
      update: author,
      create: author,
    });
  }
  log(`Seeded ${demoAuthors.length} authors`);

  for (const page of demoPages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: page,
      create: page,
    });
  }
  log(`Seeded ${demoPages.length} pages`);

  const authorRecords = await prisma.author.findMany({
    where: { slug: { in: demoAuthors.map((author) => author.slug) } },
    select: { id: true, slug: true },
  });
  const authorIdBySlug = new Map(
    authorRecords.map((author) => [author.slug, author.id] as const),
  );

  const categoryRecords = await prisma.category.findMany({
    where: { slug: { in: demoCategories.map((category) => category.slug) } },
    select: { id: true, slug: true },
  });
  const categoryIdBySlug = new Map(
    categoryRecords.map((category) => [category.slug, category.id] as const),
  );

  for (const post of demoPosts) {
    const authorId = authorIdBySlug.get(post.authorSlug);
    const categoryId = categoryIdBySlug.get(post.categorySlug);

    if (!authorId || !categoryId) {
      throw new Error(`Missing relation for post "${post.slug}"`);
    }

    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
        imageAlt: post.imageAlt,
        tags: post.tags,
        status: post.status,
        publishedAt: post.publishedAt,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        ogTitle: post.ogTitle,
        ogImage: post.ogImage,
        customCode: post.customCode,
        customSchema: post.customSchema,
        authorId,
        categoryId,
        readTime: post.readTime,
        deletedAt: null,
      },
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
        imageAlt: post.imageAlt,
        tags: post.tags,
        status: post.status,
        publishedAt: post.publishedAt,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        ogTitle: post.ogTitle,
        ogImage: post.ogImage,
        customCode: post.customCode,
        customSchema: post.customSchema,
        authorId,
        categoryId,
        readTime: post.readTime,
      },
    });
  }
  log(`Seeded ${demoPosts.length} posts`);

  for (const caseStudy of demoCaseStudies) {
    const categoryId = categoryIdBySlug.get(caseStudy.categorySlug);

    if (!categoryId) {
      throw new Error(`Missing category for case study "${caseStudy.slug}"`);
    }

    await prisma.caseStudy.upsert({
      where: { slug: caseStudy.slug },
      update: {
        title: caseStudy.title,
        clientName: caseStudy.clientName,
        industry: caseStudy.industry,
        duration: caseStudy.duration,
        year: caseStudy.year,
        services: caseStudy.services,
        technologies: caseStudy.technologies,
        description: caseStudy.description,
        challenge: caseStudy.challenge,
        solution: caseStudy.solution,
        results: caseStudy.results,
        actions: caseStudy.actions,
        metric: caseStudy.metric,
        resultMetrics: caseStudy.resultMetrics,
        featuredImage: caseStudy.featuredImage,
        galleryImages: caseStudy.galleryImages,
        status: caseStudy.status,
        isFeatured: caseStudy.isFeatured,
        metaTitle: caseStudy.metaTitle,
        metaDescription: caseStudy.metaDescription,
        ogTitle: caseStudy.ogTitle,
        ogImage: caseStudy.ogImage,
        customSchema: caseStudy.customSchema,
        categoryId,
        serviceId: null,
        deletedAt: null,
      },
      create: {
        title: caseStudy.title,
        slug: caseStudy.slug,
        clientName: caseStudy.clientName,
        industry: caseStudy.industry,
        duration: caseStudy.duration,
        year: caseStudy.year,
        services: caseStudy.services,
        technologies: caseStudy.technologies,
        description: caseStudy.description,
        challenge: caseStudy.challenge,
        solution: caseStudy.solution,
        results: caseStudy.results,
        actions: caseStudy.actions,
        metric: caseStudy.metric,
        resultMetrics: caseStudy.resultMetrics,
        featuredImage: caseStudy.featuredImage,
        galleryImages: caseStudy.galleryImages,
        status: caseStudy.status,
        isFeatured: caseStudy.isFeatured,
        metaTitle: caseStudy.metaTitle,
        metaDescription: caseStudy.metaDescription,
        ogTitle: caseStudy.ogTitle,
        ogImage: caseStudy.ogImage,
        customSchema: caseStudy.customSchema,
        categoryId,
        serviceId: null,
      },
    });
  }
  log(`Seeded ${demoCaseStudies.length} case studies`);

  const caseStudyRecords = await prisma.caseStudy.findMany({
    where: { slug: { in: demoCaseStudies.map((caseStudy) => caseStudy.slug) } },
    select: { id: true, slug: true },
  });
  const caseStudyIdBySlug = new Map(
    caseStudyRecords.map((caseStudy) => [caseStudy.slug, caseStudy.id] as const),
  );

  for (const testimonial of demoTestimonials) {
    await upsertTestimonial(prisma, {
      quote: testimonial.quote,
      authorName: testimonial.authorName,
      authorRole: testimonial.authorRole,
      authorCompany: testimonial.authorCompany,
      authorAvatar: testimonial.authorAvatar,
      rating: testimonial.rating,
      isActive: testimonial.isActive,
      isFeatured: testimonial.isFeatured,
      displayOrder: testimonial.displayOrder,
      caseStudyId: caseStudyIdBySlug.get(testimonial.caseStudySlug) ?? null,
    });
  }
  log(`Seeded ${demoTestimonials.length} testimonials`);

  for (const member of demoTeamMembers) {
    await upsertTeamMember(prisma, member);
  }
  log(`Seeded ${demoTeamMembers.length} team members`);

  for (const career of demoCareers) {
    await upsertCareer(prisma, career);
  }
  log(`Seeded ${demoCareers.length} careers`);

  for (const item of demoMediaItems) {
    await prisma.media.upsert({
      where: { key: item.key },
      update: { ...item, size: getAssetSize(item.url) },
      create: { ...item, size: getAssetSize(item.url) },
    });
  }
  log(`Seeded ${demoMediaItems.length} media items`);

  for (const redirect of demoRedirects) {
    await prisma.redirect.upsert({
      where: { from: redirect.from },
      update: redirect,
      create: redirect,
    });
  }
  log(`Seeded ${demoRedirects.length} redirects`);
}
