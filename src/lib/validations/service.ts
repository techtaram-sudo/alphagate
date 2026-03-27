import { z } from "zod";

import {
  contentStatusSchema,
  optionalUrlOrPathSchema,
  slugRegex,
  tagsSchema,
} from "@/lib/validations/shared";

const capabilitySchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
});

const heroStatSchema = z.object({
  label: z.string().min(1).max(120),
  value: z.string().min(1).max(160),
});

const techStackSchema = z.object({
  category: z.string().min(1).max(120),
  items: z.array(z.string().min(1)).min(1),
});

const painPointSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
});

const whyChooseUsSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
  stat: z.string().max(120).optional().nullable(),
});

const engagementModelSchema = z.object({
  name: z.string().min(1).max(200),
  description: z.string().min(1).max(1000),
  priceRange: z.string().max(200).optional().nullable(),
  bestFor: z.string().max(300).optional().nullable(),
});

const subServiceSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).regex(slugRegex),
  description: z.string().max(500).optional().nullable(),
});

const serviceFaqSchema = z.object({
  question: z.string().min(1).max(400),
  answer: z.string().min(1).max(2000),
});

export const createServiceSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).regex(slugRegex),
  icon: z.string().max(100).optional().nullable(),
  categoryLabel: z.string().max(120).optional().nullable(),
  shortDescription: z.string().max(500).optional().nullable(),
  answerCapsule: z.string().max(500).optional().nullable(),
  description: z.string().optional().nullable(),
  contentHeading: z.string().max(200).optional().nullable(),
  whatIsTitle: z.string().max(200).optional().nullable(),
  whatIsContent: z.string().optional().nullable(),
  marketStat: z.string().max(200).optional().nullable(),
  projectsCount: z.coerce.number().int().min(0).optional().nullable(),
  heroStats: z.array(heroStatSchema).optional().nullable(),
  targetAudiences: tagsSchema,
  painPoints: z.array(painPointSchema).optional().nullable(),
  capabilities: z.array(capabilitySchema).optional().nullable(),
  whyChooseUs: z.array(whyChooseUsSchema).optional().nullable(),
  certifications: tagsSchema,
  partnerships: tagsSchema,
  keyCapabilities: tagsSchema,
  techStack: z.array(techStackSchema).optional().nullable(),
  engagementModels: z.array(engagementModelSchema).optional().nullable(),
  relatedSlugs: tagsSchema,
  subServices: z.array(subServiceSchema).default([]),
  faqs: z.array(serviceFaqSchema).default([]),
  status: contentStatusSchema.default("PUBLISHED"),
  displayOrder: z.coerce.number().int().min(0).default(0),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogTitle: z.string().max(90).optional().nullable(),
  ogImage: optionalUrlOrPathSchema,
  customSchema: z.string().optional().nullable(),
});

export const updateServiceSchema = createServiceSchema.partial();

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
