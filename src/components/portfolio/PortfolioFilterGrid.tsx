"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ProjectRecord } from "@/db/schema";

export function PortfolioFilterGrid({ projects }: { projects: ProjectRecord[] }) {
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const industries = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.industry)))],
    [projects]
  );

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchIndustry = selectedIndustry === "All" || p.industry === selectedIndustry;
      const matchCategory = selectedCategory === "All" || p.category === selectedCategory;
      return matchIndustry && matchCategory;
    });
  }, [projects, selectedIndustry, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border border-[#e5e5e5] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setSelectedIndustry(ind)}
              className={`rounded-[2px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedIndustry === ind
                  ? "bg-black text-white"
                  : "bg-[#f5f5f5] text-[#4a4a4a] hover:bg-[#eaeaea]"
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        <select
          aria-label="Filter by discipline"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-[2px] border border-[#d4d4d4] bg-white px-3 py-1.5 text-xs font-medium text-[#111111] focus:border-[#76b900] focus:outline-none"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Disciplines" : cat}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="border border-dashed border-[#d4d4d4] bg-white p-12 text-center">
          <p className="text-sm font-medium text-[#4a4a4a]">
            No projects match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedIndustry("All");
              setSelectedCategory("All");
            }}
            className="mt-3 text-xs font-semibold text-[#5a8f00] hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group relative flex flex-col justify-between border border-[#e5e5e5] bg-white p-6 transition-all hover:border-[#cccccc] hover:shadow-md"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
              />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                    {project.industry}
                  </span>
                  {project.isDemo && (
                    <span className="rounded-[2px] border border-[#e5e5e5] bg-[#f7f7f7] px-2 py-0.5 font-mono text-[10px] font-medium text-[#555555]">
                      Demo Project
                    </span>
                  )}
                </div>

                <h2 className="mt-4 text-[18px] font-bold tracking-[-0.015em] text-[#111111] group-hover:text-[#5a8f00]">
                  {project.title}
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[#555555]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] bg-[#f5f5f5] px-2 py-0.5 font-mono text-[11px] text-[#333333]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#f0f0f0] pt-4">
                <span className="text-[11px] text-[#666666]">{project.category}</span>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:text-[#5a8f00]"
                >
                  View Project
                  <ChevronRight className="h-4 w-4 text-[#76b900]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
