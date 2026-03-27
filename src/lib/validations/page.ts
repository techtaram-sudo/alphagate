import { z } from "zod";

import {
  contentStatusSchema,
  optionalUrlOrPathSchema,
  pathRegex,
  slugRegex,
} from "@/lib/validations/shared";

export const createPageSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).regex(slugRegex),
  path: z.string().min(1).regex(pathRegex),
  excerpt: z.string().max(400).optional().nullable(),
  content: z.string().optional().nullable(),
  featuredImage: optionalUrlOrPathSchema,
  status: contentStatusSchema.default("DRAFT"),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogTitle: z.string().max(90).optional().nullable(),
  ogImage: optionalUrlOrPathSchema,
  customCode: z.string().optional().nullable(),
  customSchema: z.string().optional().nullable(),
});

export const updatePageSchema = createPageSchema.partial();

export type CreatePageInput = z.infer<typeof createPageSchema>;
export type UpdatePageInput = z.infer<typeof updatePageSchema>;
