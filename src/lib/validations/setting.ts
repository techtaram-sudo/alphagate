import { z } from "zod";

export const createSettingSchema = z.object({
  key: z.string().min(1).max(120),
  value: z.string(),
  group: z.string().min(1).max(60).default("general"),
  label: z.string().max(160).optional().nullable(),
  type: z.string().min(1).max(40).default("text"),
});

export const updateSettingSchema = createSettingSchema.partial();

export type CreateSettingInput = z.infer<typeof createSettingSchema>;
export type UpdateSettingInput = z.infer<typeof updateSettingSchema>;
