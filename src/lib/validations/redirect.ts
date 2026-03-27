import { z } from "zod";

import { redirectTypeSchema } from "@/lib/validations/shared";

export const createRedirectSchema = z.object({
  from: z.string().min(1).startsWith("/"),
  to: z.string().min(1),
  statusCode: redirectTypeSchema.default("PERMANENT"),
  isActive: z.boolean().default(true),
});

export const updateRedirectSchema = createRedirectSchema.partial();

export type CreateRedirectInput = z.infer<typeof createRedirectSchema>;
export type UpdateRedirectInput = z.infer<typeof updateRedirectSchema>;
