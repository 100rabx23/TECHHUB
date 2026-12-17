import { z } from "zod";

export const enquiryTypeSchema = z.enum([
  "contact",
  "quote",
  "service",
  "internship",
  "career",
]);

export const enquiryCreateSchema = z.object({
  type: enquiryTypeSchema.default("contact"),
  name: z.string().trim().min(2, "Please enter your full name (at least 2 characters).").max(120),
  email: z.string().trim().email("Please provide a valid email address.").max(180),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(140).optional().default(""),
  serviceSlug: z.string().trim().max(120).optional().default(""),
  budgetRange: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  subject: z.string().trim().max(180).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief description (at least 10 characters).")
    .max(4000),
  metadata: z.record(z.string(), z.string()).optional().default({}),
  // Spam-protection fields
  website: z.string().optional().default(""), // Honeypot: must stay empty
  formStartedAt: z.number().optional(),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(["new", "in_review", "responded", "archived"]),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(3).max(160),
  industry: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(80),
  isDemo: z.boolean().default(true),
  technologies: z.array(z.string().trim().min(1)).min(1),
  summary: z.string().trim().min(10).max(600),
  challenge: z.string().trim().min(10).max(2000),
  solution: z.string().trim().min(10).max(2000),
  architectureNotes: z.string().trim().min(5).max(1500),
  outcomes: z.array(z.string().trim().min(2)).default([]),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
});

export const blogPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2)
    .max(140)
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens."),
  title: z.string().trim().min(4).max(200),
  category: z.string().trim().min(2).max(80),
  excerpt: z.string().trim().min(10).max(500),
  content: z.string().trim().min(20).max(20000),
  authorName: z.string().trim().min(2).max(100),
  authorRole: z.string().trim().min(2).max(100),
  readTime: z.string().trim().min(2).max(40).default("5 min read"),
  tags: z.array(z.string().trim().min(1)).default([]),
  published: z.boolean().default(true),
});

export const serviceUpdateSchema = z.object({
  title: z.string().trim().min(2).max(140),
  category: z.string().trim().min(2).max(80),
  shortDescription: z.string().trim().min(10).max(400),
  fullDescription: z.string().trim().min(20).max(4000),
  deliverables: z.array(z.string().trim().min(1)).min(1),
  technologies: z.array(z.string().trim().min(1)).min(1),
  featured: z.boolean(),
  active: z.boolean(),
});

export type EnquiryCreateInput = z.infer<typeof enquiryCreateSchema>;
