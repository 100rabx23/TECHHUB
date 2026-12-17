import { cacheLife, cacheTag } from "next/cache";
import { asc, desc, eq } from "drizzle-orm";
import { getDb } from "./index";
import {
  blogPosts,
  caseStudies,
  enquiries,
  projects,
  services,
  type BlogPostRecord,
  type CaseStudyRecord,
  type EnquiryRecord,
  type ProjectRecord,
  type ServiceRecord,
} from "./schema";

export async function getActiveServices(): Promise<ServiceRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");
  const db = await getDb();
  return db
    .select()
    .from(services)
    .where(eq(services.active, true))
    .orderBy(asc(services.sortOrder), asc(services.id));
}

export async function getAllServices(): Promise<ServiceRecord[]> {
  const db = await getDb();
  return db.select().from(services).orderBy(asc(services.sortOrder), asc(services.id));
}

export async function getServiceBySlug(slug: string): Promise<ServiceRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");
  const db = await getDb();
  const rows = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getPublishedProjects(): Promise<ProjectRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");
  const db = await getDb();
  return db
    .select()
    .from(projects)
    .where(eq(projects.published, true))
    .orderBy(desc(projects.featured), asc(projects.id));
}

export async function getAllProjects(): Promise<ProjectRecord[]> {
  const db = await getDb();
  return db.select().from(projects).orderBy(desc(projects.createdAt), asc(projects.id));
}

export async function getProjectBySlug(slug: string): Promise<ProjectRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("projects");
  const db = await getDb();
  const rows = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getPublishedCaseStudies(): Promise<CaseStudyRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("case-studies");
  const db = await getDb();
  return db
    .select()
    .from(caseStudies)
    .where(eq(caseStudies.published, true))
    .orderBy(asc(caseStudies.id));
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("case-studies");
  const db = await getDb();
  const rows = await db.select().from(caseStudies).where(eq(caseStudies.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getPublishedBlogPosts(): Promise<BlogPostRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blogs");
  const db = await getDb();
  return db
    .select()
    .from(blogPosts)
    .where(eq(blogPosts.published, true))
    .orderBy(desc(blogPosts.publishedAt), asc(blogPosts.id));
}

export async function getAllBlogPosts(): Promise<BlogPostRecord[]> {
  const db = await getDb();
  return db.select().from(blogPosts).orderBy(desc(blogPosts.publishedAt), asc(blogPosts.id));
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostRecord | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("blogs");
  const db = await getDb();
  const rows = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getAllEnquiries(): Promise<EnquiryRecord[]> {
  const db = await getDb();
  return db.select().from(enquiries).orderBy(desc(enquiries.createdAt), desc(enquiries.id));
}
