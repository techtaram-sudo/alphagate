import { z } from "zod";

import {
  optionalUrlOrPathSchema,
  optionalUrlSchema,
} from "@/lib/validations/shared";

export const createTeamMemberSchema = z.object({
  name: z.string().min(1).max(160),
  role: z.string().min(1).max(160),
  bio: z.string().max(800).optional().nullable(),
  photo: optionalUrlOrPathSchema,
  linkedinUrl: optionalUrlSchema,
  twitterUrl: optionalUrlSchema,
  isLeadership: z.boolean().default(false),
  displayOrder: z.coerce.number().int().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const updateTeamMemberSchema = createTeamMemberSchema.partial();

export type CreateTeamMemberInput = z.infer<typeof createTeamMemberSchema>;
export type UpdateTeamMemberInput = z.infer<typeof updateTeamMemberSchema>;
