import { z } from "zod";

import { emailRegex, userRoleSchema } from "@/lib/validations/shared";

export const createUserSchema = z.object({
  name: z.string().min(1).max(120).optional().nullable(),
  email: z.string().regex(emailRegex, "Invalid email address"),
  password: z.string().min(8).max(100),
  role: userRoleSchema.default("EDITOR"),
  isActive: z.boolean().default(true),
});

export const updateUserSchema = createUserSchema
  .omit({ password: true })
  .extend({
    password: z.string().min(8).max(100).optional().nullable(),
  })
  .partial();

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
