"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, GraduationCap } from "lucide-react";
import { IconResolver } from "@/components/ui/IconResolver";
import type { ServiceRecord } from "@/db/schema";

const filterTabs = [
  { key: "all", label: "All Capabilities (12)" },
  { key: "engineering", label: "Web, Mobile & Software" },
  { key: "infra", label: "Cloud, Security & AI" },
  { key: "growth", label: "Design, Data & Growth" },
];

function belongsToTab(svc: ServiceRecord, tab: string): boolean {
  if (tab === "all") return svc.division !== "academy";
  if (tab === "engineering") {
    return ["web-development", "mobile-app-development", "software-development", "ecommerce-solutions"].includes(
      svc.slug
    );
  }
  if (tab === "infra") {
    return ["cloud-devops-solutions", "cybersecurity", "ai-automation", "it-consulting-support"].includes(
      svc.slug
    );
  }
  if (tab === "growth") {
    return ["ui-ux-product-design", "data-database-solutions", "digital-marketing"].includes(
      svc.slug
    );
  }
  return true;
}

export function ServicesShowcaseClient({ services }: { services: ServiceRecord[] }) {
  const [activeTab, setActiveTab] = useState("all");

  const enterpriseList = useMemo(
    () => services.filter((svc) => belongsToTab(svc, activeTab)),
    [services, activeTab]
  );

  const academyService = services.find((svc) => svc.division === "academy");

  return (
    <div className="space-y-10">
      {/* Consistent Underlined / Crisp Tab Strip */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#e5e5e5] pb-3">
        {filterTabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-[2px] px-4 py-2 text-[13px] font-semibold transition-colors ${
                active
                  ? "bg-[#1a1a1a] text-white"
                  : "bg-[#f5f5f5] text-[#4a4a4a] hover:bg-[#eaeaea] hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Uniform Architectural Grid — Strict 1px Hairline + Top Signal Rule */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {enterpriseList.map((svc) => (
          <Link
            key={svc.slug}
            href={`/services/${svc.slug}`}
            className="group relative flex flex-col justify-between border border-[#e5e5e5] bg-white p-7 transition-all hover:border-[#cccccc] hover:shadow-md"
          >
            {/* Top precision highlight bar on hover */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
            />

            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-wider text-[#5a8f00] uppercase">
                  {svc.category}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#f7f7f7] text-[#1a1a1a] transition-colors group-hover:bg-[#76b900] group-hover:text-black">
                  <IconResolver name={svc.iconName} className="h-4 w-4 stroke-[1.75]" />
                </div>
              </div>

              <h3 className="mt-5 text-[20px] font-bold tracking-[-0.02em] text-[#111111]">
                {svc.title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">
                {svc.shortDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {svc.deliverables.slice(0, 3).map((del) => (
                  <span
                    key={del}
                    className="rounded-[2px] bg-[#f5f5f5] px-2.5 py-1 text-[11px] font-medium text-[#4a4a4a]"
                  >
                    {del}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-1 border-t border-[#f0f0f0] pt-4 text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#5a8f00]">
              <span>Explore {svc.title}</span>
              <ChevronRight className="h-4 w-4 text-[#76b900] transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      {/* Dedicated Business Division Feature Banner (Matches Hero Frosted Studio Language) */}
      {academyService && (
        <div className="relative overflow-hidden rounded-[4px] border border-[#2a2a2a] bg-black text-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-studio-blur.jpg"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />

          <div className="relative grid gap-8 p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wider text-[#76b900] uppercase">
                <GraduationCap className="h-4 w-4" />
                Separate Business Division — SerabTech Academy
              </div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
                {academyService.title}
              </h3>
              <p className="max-w-2xl text-[14px] leading-relaxed text-[#d2d2d7] sm:text-[15px]">
                {academyService.shortDescription} Full-stack web, Python, Java, React, UI/UX, and Cybersecurity cohorts featuring live industry projects, university partnerships, and verified assessments.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {academyService.deliverables.slice(0, 5).map((item) => (
                  <span
                    key={item}
                    className="rounded-[2px] border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/internships-training"
                className="inline-flex w-full items-center justify-center rounded-[2px] bg-[#76b900] px-6 py-3 text-[14px] font-bold text-black transition-colors hover:bg-[#68a300] sm:w-auto"
              >
                Explore SerabTech Academy
              </Link>
              <Link
                href={`/services/${academyService.slug}`}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-white hover:text-[#76b900]"
              >
                View program syllabus
                <ChevronRight className="h-4 w-4 text-[#76b900]" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
