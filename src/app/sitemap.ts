import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  getActiveServices,
  getPublishedBlogPosts,
  getPublishedCaseStudies,
  getPublishedProjects,
} from "@/db/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const [servicesList, projectsList, caseStudiesList, blogList] = await Promise.all([
    getActiveServices(),
    getPublishedProjects(),
    getPublishedCaseStudies(),
    getPublishedBlogPosts(),
  ]);

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/technologies",
    "/portfolio",
    "/case-studies",
    "/internships-training",
    "/careers",
    "/blog",
    "/contact",
    "/quote",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceEntries: MetadataRoute.Sitemap = servicesList.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: svc.updatedAt,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectEntries: MetadataRoute.Sitemap = projectsList.map((proj) => ({
    url: `${baseUrl}/portfolio/${proj.slug}`,
    lastModified: proj.updatedAt,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const studyEntries: MetadataRoute.Sitemap = caseStudiesList.map((study) => ({
    url: `${baseUrl}/case-studies/${study.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const blogEntries: MetadataRoute.Sitemap = blogList.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...serviceEntries,
    ...projectEntries,
    ...studyEntries,
    ...blogEntries,
  ];
}
