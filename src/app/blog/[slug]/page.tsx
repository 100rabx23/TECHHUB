import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, User } from "lucide-react";
import { getBlogPostBySlug } from "@/db/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

async function BlogPostDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post || !post.published) {
    notFound();
  }

  const blocks = post.content.split("\n\n").filter(Boolean);

  return (
    <article>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868b] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Insights
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-[#76b900] uppercase">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#a1a1a6]">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#a1a1a6]">{post.excerpt}</p>

          <div className="mt-6 flex items-center gap-3 border-t border-white/15 pt-5 text-xs text-[#d2d2d7]">
            <div className="flex h-8 w-8 items-center justify-center rounded-[2px] bg-white/10">
              <User className="h-4 w-4 text-[#76b900]" />
            </div>
            <div>
              <p className="font-semibold text-white">{post.authorName}</p>
              <p className="text-[#86868b]">{post.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          <div className="space-y-5 text-[15px] leading-relaxed text-[#333333]">
            {blocks.map((block, index) => {
              if (block.startsWith("### ")) {
                return (
                  <h2 key={index} className="pt-4 text-xl font-bold text-[#111111]">
                    {block.replace(/^###\s+/, "")}
                  </h2>
                );
              }
              return <p key={index}>{block}</p>;
            })}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-[#e5e5e5] pt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] bg-[#f5f5f5] px-2.5 py-1 font-mono text-xs text-[#333333]"
              >
                #{tag}
              </span>
            ))}
          </div>

          <div className="mt-8 border border-[#e5e5e5] bg-[#f7f7f7] p-6 sm:flex sm:items-center sm:justify-between">
            <div>
              <h3 className="text-base font-bold text-[#111111]">
                Have questions on implementing this?
              </h3>
              <p className="mt-1 text-xs text-[#555555]">
                Connect with our engineering team for an architecture consultation.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-4 inline-flex shrink-0 items-center rounded-[2px] bg-[#76b900] px-4 py-2 text-xs font-bold text-black hover:bg-[#68a300] sm:mt-0"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

export default function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-3xl px-4 py-20"><div className="h-96 animate-pulse bg-[#f5f5f5]" /></div>}>
      <BlogPostDetailContent params={params} />
    </Suspense>
  );
}
