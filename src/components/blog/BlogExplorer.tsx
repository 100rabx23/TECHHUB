"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, Clock, Search } from "lucide-react";
import type { BlogPostRecord } from "@/db/schema";

export function BlogExplorer({ posts }: { posts: BlogPostRecord[] }) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = selectedCategory === "All" || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border border-[#e5e5e5] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#767676]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles or topics..."
            aria-label="Search blog articles"
            className="w-full rounded-[2px] border border-[#d4d4d4] bg-[#fafafa] py-2 pr-3.5 pl-10 text-sm text-[#111111] placeholder:text-[#767676] focus:border-[#76b900] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-[2px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-black text-white"
                  : "bg-[#f5f5f5] text-[#4a4a4a] hover:bg-[#eaeaea]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-dashed border-[#d4d4d4] bg-white p-12 text-center">
          <p className="text-sm font-medium text-[#4a4a4a]">
            No articles matched &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="mt-3 text-xs font-semibold text-[#5a8f00] hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="group relative flex flex-col justify-between border border-[#e5e5e5] bg-white p-6 transition-all hover:border-[#cccccc] hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#666666]">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 text-[18px] font-bold leading-snug text-[#111111] group-hover:text-[#5a8f00]">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#555555]">{post.excerpt}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#f0f0f0] pt-4">
                <div>
                  <p className="text-xs font-bold text-[#111111]">{post.authorName}</p>
                  <p className="text-[11px] text-[#666666]">{post.authorRole}</p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#5a8f00]"
                >
                  Read
                  <ChevronRight className="h-3.5 w-3.5 text-[#76b900]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
