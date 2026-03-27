import { z } from "zod";

export const slugRegex = /^[a-z0-9-]+$/;
export const pathRegex = /^\/[a-z0-9/_-]*$/;
export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const contentStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
export const userRoleSchema = z.enum([
  "SUPER_ADMIN",
  "ADMIN",
  "EDITOR",
  "VIEWER",
]);
export const employmentTypeSchema = z.enum([
  "FULL_TIME",
  "PART_TIME",
  "CONTRACT",
  "FREELANCE",
  "INTERNSHIP",
]);
export const careerStatusSchema = z.enum(["OPEN", "CLOSED", "DRAFT"]);
export const redirectTypeSchema = z.enum(["PERMANENT", "TEMPORARY"]);

export const cuidSchema = z.string().cuid();
export const tagsSchema = z.array(z.string().min(1)).default([]);

export const urlOrPathSchema = z
  .string()
  .refine(
    (value) => value.startsWith("/") || URL.canParse(value),
    "Invalid URL",
  );

export const optionalUrlSchema = z.string().url().optional().nullable();
export const optionalUrlOrPathSchema = urlOrPathSchema.optional().nullable();
