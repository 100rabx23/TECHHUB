import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getPublishedCaseStudies } from "@/db/queries";

export const metadata: Metadata = {
  title: "Case Studies & Engineering Blueprints",
  description: `Architectural case studies and technical transformation blueprints prepared by ${siteConfig.name}.`,
};

export default async function CaseStudiesPage() {
  const studies = await getPublishedCaseStudies();

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Deep Dives &amp; Blueprints
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Case Studies &amp; Reference Architectures
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            How we approach legacy migrations, zero-trust security hardening, real-time commerce sync, and structured engineering training.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
          {studies.map((study) => (
            <article
              key={study.slug}
              className="group relative border border-[#e5e5e5] bg-white p-7 transition-colors hover:border-[#cccccc] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                  {study.industry} · {study.clientType}
                </span>
                {study.isDemo && (
                  <span className="rounded-[2px] border border-[#e5e5e5] bg-[#f7f7f7] px-2.5 py-0.5 font-mono text-[10px] text-[#555555]">
                    Reference Blueprint
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-xl font-bold tracking-[-0.02em] text-[#111111] sm:text-2xl">
                {study.title}
              </h2>
              <p className="mt-2 max-w-4xl text-[14px] leading-relaxed text-[#555555] sm:text-[15px]">
                {study.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#f0f0f0] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] bg-[#f5f5f5] px-2.5 py-0.5 font-mono text-[11px] text-[#333333]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/case-studies/${study.slug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:text-[#5a8f00]"
                >
                  Read Blueprint
                  <ChevronRight className="h-4 w-4 text-[#76b900]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
