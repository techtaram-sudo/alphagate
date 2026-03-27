import { z } from "zod";

import { optionalUrlSchema } from "@/lib/validations/shared";

export const createMediaSchema = z.object({
  filename: z.string().min(1).max(255),
  url: z.string().url(),
  key: z.string().min(1),
  mimeType: z.string().min(1).max(120),
  size: z.coerce.number().int().min(0),
  width: z.coerce.number().int().min(0).optional().nullable(),
  height: z.coerce.number().int().min(0).optional().nullable(),
  alt: z.string().max(200).optional().nullable(),
  title: z.string().max(200).optional().nullable(),
  thumbnailUrl: optionalUrlSchema,
  cardUrl: optionalUrlSchema,
  heroUrl: optionalUrlSchema,
  uploadedBy: z.string().optional().nullable(),
});

export const updateMediaSchema = createMediaSchema.partial();

export type CreateMediaInput = z.infer<typeof createMediaSchema>;
export type UpdateMediaInput = z.infer<typeof updateMediaSchema>;
