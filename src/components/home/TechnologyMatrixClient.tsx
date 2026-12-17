"use client";

import { useMemo, useState } from "react";
import { technologiesCatalog } from "@/config/site";

const stackFilters = [
  { key: "all", label: "All Technologies" },
  { key: "frontend", label: "Frontend & Design" },
  { key: "backend", label: "Backend & Data" },
  { key: "mobile", label: "Mobile" },
  { key: "cloud", label: "Cloud & DevOps" },
];

function matchFilter(category: string, key: string): boolean {
  if (key === "all") return true;
  const c = category.toLowerCase();
  if (key === "frontend") return c.includes("frontend") || c.includes("design");
  if (key === "backend") return c.includes("backend") || c.includes("database") || c.includes("language");
  if (key === "mobile") return c.includes("mobile");
  if (key === "cloud") return c.includes("cloud");
  return true;
}

export function TechnologyMatrixClient() {
  const [filter, setFilter] = useState("all");

  const items = useMemo(
    () => technologiesCatalog.filter((t) => matchFilter(t.category, filter)),
    [filter]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {stackFilters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`rounded-[2px] px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                active
                  ? "bg-[#76b900] text-black"
                  : "border border-white/15 bg-white/[0.04] text-[#d2d2d7] hover:bg-white/10"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((tech) => (
          <div
            key={tech.name}
            className="group relative bg-[#0c0c0e] p-5 transition-colors hover:bg-[#16161a]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors group-hover:bg-[#76b900]"
            />
            <p className="font-mono text-[10px] tracking-wider text-[#86868b] uppercase">
              {tech.category}
            </p>
            <p className="mt-2 text-[16px] font-bold tracking-[-0.01em] text-white">
              {tech.name}
            </p>
            <p className="mt-1 text-[12px] text-[#76b900]">{tech.badge}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
