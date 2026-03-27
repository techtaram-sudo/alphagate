import { z } from "zod";

import { cuidSchema, optionalUrlOrPathSchema } from "@/lib/validations/shared";

export const createTestimonialSchema = z.object({
  quote: z.string().min(1).max(2000),
  authorName: z.string().min(1).max(160),
  authorRole: z.string().max(160).optional().nullable(),
  authorCompany: z.string().max(160).optional().nullable(),
  authorAvatar: optionalUrlOrPathSchema,
  rating: z.coerce.number().int().min(1).max(5).optional().nullable(),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  caseStudyId: cuidSchema.optional().nullable(),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

export type CreateTestimonialInput = z.infer<typeof createTestimonialSchema>;
export type UpdateTestimonialInput = z.infer<typeof updateTestimonialSchema>;
