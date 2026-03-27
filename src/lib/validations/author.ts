import { z } from "zod";

import {
  emailRegex,
  optionalUrlOrPathSchema,
  optionalUrlSchema,
  slugRegex,
  tagsSchema,
} from "@/lib/validations/shared";

export const createAuthorSchema = z.object({
  name: z.string().min(1).max(160),
  slug: z.string().min(1).regex(slugRegex),
  email: z.string().regex(emailRegex).optional().nullable(),
  role: z.string().max(120).optional().nullable(),
  bio: z.string().max(500).optional().nullable(),
  bioRich: z.string().optional().nullable(),
  avatar: optionalUrlOrPathSchema,
  linkedinUrl: optionalUrlSchema,
  twitterUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  websiteUrl: optionalUrlSchema,
  expertise: tagsSchema,
  isActive: z.boolean().default(true),
  metaTitle: z.string().max(60).optional().nullable(),
  metaDescription: z.string().max(160).optional().nullable(),
  ogImage: optionalUrlOrPathSchema,
  customSchema: z.string().optional().nullable(),
});

export const updateAuthorSchema = createAuthorSchema.partial();

export type CreateAuthorInput = z.infer<typeof createAuthorSchema>;
export type UpdateAuthorInput = z.infer<typeof updateAuthorSchema>;
