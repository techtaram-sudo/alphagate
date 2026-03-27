import { z } from "zod";

import {
  careerStatusSchema,
  employmentTypeSchema,
} from "@/lib/validations/shared";

export const createCareerSchema = z.object({
  title: z.string().min(1).max(200),
  department: z.string().min(1).max(120),
  location: z.string().min(1).max(120),
  employmentType: employmentTypeSchema.default("FULL_TIME"),
  description: z.string().optional().nullable(),
  requirements: z.string().optional().nullable(),
  status: careerStatusSchema.default("OPEN"),
});

export const updateCareerSchema = createCareerSchema.partial();

export type CreateCareerInput = z.infer<typeof createCareerSchema>;
export type UpdateCareerInput = z.infer<typeof updateCareerSchema>;
