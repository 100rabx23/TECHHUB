import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { siteConfig } from "@/config/site";
import { getPublishedBlogPosts } from "@/db/queries";

export const metadata: Metadata = {
  title: "Blog & Engineering Insights",
  description: `Technical articles, architecture notes, cloud security guides, and academy insights from ${siteConfig.name}.`,
};

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Insights &amp; Engineering Notes
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Technical Perspectives From Our Engineering Practice
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            Architecture notes on full-stack web engineering, cloud infrastructure, cybersecurity hardening, AI workflows, and developer training.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <BlogExplorer posts={posts} />
        </div>
      </section>
    </div>
  );
}
