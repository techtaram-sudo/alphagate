import { z } from "zod";

import {
  contentStatusSchema,
  cuidSchema,
  optionalUrlOrPathSchema,
  slugRegex,
  tagsSchema,
} from "@/lib/validations/shared";

const resultMetricSchema = z.object({
  label: z.string().min(1).max(120),
  value: z.string().min(1).max(120),
});

export const createCaseStudySchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).regex(slugRegex),
  clientName: z.string().max(160).optional().nullable(),
  industry: z.string().max(120).optional().nullable(),
  duration: z.string().max(80).optional().nullable(),
  year: z.coerce.number().int().min(2000).max(2100).optional().nullable(),
  services: tagsSchema,
  technologies: tagsSchema,
  description: z.string().max(600).optional().nullable(),
  challenge: z.string().optional().nullable(),
  solution: z.string().optional().nullable(),
  results: z.string().optional().nullable(),
  actions: tagsSchema,
  metric: z.string().max(160).optional().nullable(),
  resultMetrics: z.array(resultMetricSchema).optional().nullable(),
  featuredImage: optionalUrlOrPathSchema,
  galleryImages: z.array(z.string()).default([]),
  status: contentStatusSchema.default("DRAFT"),
  isFeatured: z.boolean().default(false),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogTitle: z.string().max(90).optional().nullable(),
  ogImage: optionalUrlOrPathSchema,
  customSchema: z.string().optional().nullable(),
  categoryId: cuidSchema.optional().nullable(),
  serviceId: cuidSchema.optional().nullable(),
});

export const updateCaseStudySchema = createCaseStudySchema.partial();

export type CreateCaseStudyInput = z.infer<typeof createCaseStudySchema>;
export type UpdateCaseStudyInput = z.infer<typeof updateCaseStudySchema>;
