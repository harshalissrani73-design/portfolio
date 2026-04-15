import { z } from "zod";

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  message: z
    .string()
    .trim()
    .min(20, "Message should be at least 20 characters.")
    .max(2000, "Message is too long."),
  source: z.string().trim().min(2).max(60)
});

export const analyticsVisitSchema = z.object({
  page: z
    .string()
    .trim()
    .min(1)
    .max(120)
    .regex(/^\/[a-zA-Z0-9/_-]*$/, "Invalid page path.")
});

export const adminLoginSchema = z.object({
  password: z.string().min(1, "Password is required.")
});
