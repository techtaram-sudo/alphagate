import { z } from "zod";

import { slugRegex } from "@/lib/validations/shared";

export const createCategorySchema = z.object({
  name: z.string().min(1).max(120),
  slug: z.string().min(1).regex(slugRegex),
  description: z.string().max(300).optional().nullable(),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
});

export const updateCategorySchema = createCategorySchema.partial();

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
