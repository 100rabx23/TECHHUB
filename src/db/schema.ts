import {
  pgTable,
  serial,
  text,
  boolean,
  integer,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export interface ProcessStep {
  title: string;
  description: string;
}

export const adminUsers = pgTable("admin_users", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("ADMIN"), // ADMIN | EDITOR
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  code: text("code").notNull(), // A - L
  title: text("title").notNull(),
  category: text("category").notNull(),
  division: text("division").notNull().default("enterprise"), // enterprise | academy
  shortDescription: text("short_description").notNull(),
  fullDescription: text("full_description").notNull(),
  iconName: text("icon_name").notNull().default("Code2"),
  deliverables: jsonb("deliverables").$type<string[]>().notNull().default([]),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  processSteps: jsonb("process_steps").$type<ProcessStep[]>().notNull().default([]),
  useCases: jsonb("use_cases").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(true),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  industry: text("industry").notNull(),
  category: text("category").notNull(),
  isDemo: boolean("is_demo").notNull().default(true),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  summary: text("summary").notNull(),
  challenge: text("challenge").notNull(),
  solution: text("solution").notNull(),
  architectureNotes: text("architecture_notes").notNull(),
  outcomes: jsonb("outcomes").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(true),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  industry: text("industry").notNull(),
  clientType: text("client_type").notNull(),
  isDemo: boolean("is_demo").notNull().default(true),
  summary: text("summary").notNull(),
  challenge: text("challenge").notNull(),
  approach: text("approach").notNull(),
  solution: text("solution").notNull(),
  deliverables: jsonb("deliverables").$type<string[]>().notNull().default([]),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  published: boolean("published").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  authorName: text("author_name").notNull(),
  authorRole: text("author_role").notNull(),
  readTime: text("read_time").notNull().default("5 min read"),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  published: boolean("published").notNull().default(true),
  publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  type: text("type").notNull().default("contact"), // contact | quote | service | internship | career
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  company: text("company").notNull().default(""),
  serviceSlug: text("service_slug").notNull().default(""),
  budgetRange: text("budget_range").notNull().default(""),
  timeline: text("timeline").notNull().default(""),
  subject: text("subject").notNull().default(""),
  message: text("message").notNull(),
  metadata: jsonb("metadata").$type<Record<string, string>>().notNull().default({}),
  status: text("status").notNull().default("new"), // new | in_review | responded | archived
  ipHash: text("ip_hash").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type ServiceRecord = typeof services.$inferSelect;
export type ProjectRecord = typeof projects.$inferSelect;
export type CaseStudyRecord = typeof caseStudies.$inferSelect;
export type BlogPostRecord = typeof blogPosts.$inferSelect;
export type EnquiryRecord = typeof enquiries.$inferSelect;
