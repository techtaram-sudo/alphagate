import { z } from "zod";

import {
  contentStatusSchema,
  cuidSchema,
  optionalUrlOrPathSchema,
  slugRegex,
  tagsSchema,
} from "@/lib/validations/shared";

export const createPostSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).regex(slugRegex),
  excerpt: z.string().max(300).optional().nullable(),
  content: z.string().min(1),
  featuredImage: optionalUrlOrPathSchema,
  imageAlt: z.string().max(200).optional().nullable(),
  tags: tagsSchema,
  status: contentStatusSchema.default("DRAFT"),
  authorId: cuidSchema,
  categoryId: cuidSchema.optional().nullable(),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogTitle: z.string().max(90).optional().nullable(),
  ogImage: optionalUrlOrPathSchema,
  customCode: z.string().optional().nullable(),
  customSchema: z.string().optional().nullable(),
});

export const updatePostSchema = createPostSchema.partial();

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
