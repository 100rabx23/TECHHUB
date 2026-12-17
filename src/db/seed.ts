import bcrypt from "bcryptjs";
import { count } from "drizzle-orm";
import type { AppDatabase } from "./index";
import { adminUsers, blogPosts, caseStudies, projects, services } from "./schema";
import { seedBlogPosts, seedCaseStudies, seedProjects, seedServices } from "./seed-data";

export async function seedDatabaseIfEmpty(db: AppDatabase): Promise<void> {
  const [{ value: serviceCount }] = await db.select({ value: count() }).from(services);
  if (Number(serviceCount) === 0) {
    await db.insert(services).values(seedServices);
  }

  const [{ value: projectCount }] = await db.select({ value: count() }).from(projects);
  if (Number(projectCount) === 0) {
    await db.insert(projects).values(seedProjects);
  }

  const [{ value: caseStudyCount }] = await db.select({ value: count() }).from(caseStudies);
  if (Number(caseStudyCount) === 0) {
    await db.insert(caseStudies).values(seedCaseStudies);
  }

  const [{ value: blogCount }] = await db.select({ value: count() }).from(blogPosts);
  if (Number(blogCount) === 0) {
    await db.insert(blogPosts).values(seedBlogPosts);
  }

  const [{ value: adminCount }] = await db.select({ value: count() }).from(adminUsers);
  if (Number(adminCount) === 0) {
    const email = (process.env.ADMIN_SEED_EMAIL || "admin@serabtech.in").toLowerCase();
    const password = process.env.ADMIN_SEED_PASSWORD || "ChangeMe!2026";
    const name = process.env.ADMIN_SEED_NAME || "Platform Administrator";
    const passwordHash = await bcrypt.hash(password, 10);

    await db.insert(adminUsers).values({
      name,
      email,
      passwordHash,
      role: "ADMIN",
    });
  }
}
