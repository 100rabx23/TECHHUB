"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { TechCardStageVisual } from "@/components/technologies/TechStackVisuals";
import { technologiesCatalog } from "@/config/site";

const filterGroups = [
  { key: "all", label: "All Technologies (20)" },
  { key: "frontend", label: "Frontend & Design" },
  { key: "backend", label: "Backend & Languages" },
  { key: "mobile", label: "Mobile" },
  { key: "databases", label: "Databases" },
  { key: "cloud", label: "Cloud & DevOps" },
];

function matchesGroup(category: string, key: string): boolean {
  if (key === "all") return true;
  const c = category.toLowerCase();
  if (key === "frontend") return c.includes("frontend") || c.includes("design");
  if (key === "backend") return c.includes("backend") || c.includes("language");
  if (key === "mobile") return c.includes("mobile");
  if (key === "databases") return c.includes("database");
  if (key === "cloud") return c.includes("cloud");
  return true;
}

export function TechnologiesShowcaseClient() {
  const [activeGroup, setActiveGroup] = useState("all");

  const visibleTech = useMemo(
    () => technologiesCatalog.filter((t) => matchesGroup(t.category, activeGroup)),
    [activeGroup]
  );

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e0e0e0] pb-4">
        <div className="flex flex-wrap gap-2">
          {filterGroups.map((group) => {
            const active = activeGroup === group.key;
            return (
              <button
                key={group.key}
                type="button"
                onClick={() => setActiveGroup(group.key)}
                className={`rounded-[2px] px-4 py-2 text-[13px] font-semibold transition-colors ${
                  active
                    ? "bg-black text-white"
                    : "bg-white text-[#4a4a4a] hover:bg-[#eaeaea] hover:text-black"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-[#666666]">
          Showing {visibleTech.length} technologies
        </span>
      </div>

      {/* Animated Visual Technology Cards */}
      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visibleTech.map((tech, idx) => (
            <motion.article
              layout
              key={tech.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.25) }}
              className="group relative flex flex-col justify-between overflow-hidden border border-[#e5e5e5] bg-white transition-all hover:border-[#76b900] hover:shadow-lg"
            >
              <div>
                <TechCardStageVisual
                  name={tech.name}
                  category={tech.category}
                  index={idx}
                />

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold tracking-wider text-[#5a8f00] uppercase">
                      {tech.category}
                    </span>
                    <span className="rounded-[2px] bg-[#f5f5f5] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4a4a4a]">
                      {tech.badge}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-[18px] font-bold tracking-[-0.015em] text-[#111111]">
                    {tech.name}
                  </h2>

                  <p className="mt-2 text-[13px] leading-relaxed text-[#555555]">
                    {tech.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#f0f0f0] px-5 py-3">
                <Link
                  href={`/quote?subject=${encodeURIComponent(`Project using ${tech.name}`)}`}
                  className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#111111] group-hover:text-[#5a8f00]"
                >
                  Build with {tech.name}
                  <ChevronRight className="h-3.5 w-3.5 text-[#76b900] transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
