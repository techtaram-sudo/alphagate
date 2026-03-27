import { z } from "zod";

import { emailRegex } from "@/lib/validations/shared";

export const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().regex(emailRegex, "Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.enum(["under_5k", "5k_15k", "15k_50k", "above_50k", "not_sure"]),
  message: z.string().min(20).max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;
