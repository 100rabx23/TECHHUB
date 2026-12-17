import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { IconResolver } from "@/components/ui/IconResolver";
import { industriesCatalog, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: `Discover how ${siteConfig.name} engineers technology solutions for Healthcare, Education, E-commerce, Finance, Real Estate, Manufacturing, Hospitality, and Startups.`,
};

export default function IndustriesPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Industry Expertise
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Technology Solutions Tailored to Your Sector
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            We design software architectures aligned to the regulatory, operational, and user demands of eight core industries.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
          {industriesCatalog.map((ind) => (
            <div
              key={ind.slug}
              id={ind.slug}
              className="scroll-mt-20 border border-[#e5e5e5] bg-white p-7 sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-3 lg:col-span-6">
                  <div className="inline-flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#f5f5f5] text-[#5a8f00]">
                      <IconResolver name={ind.icon} className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#5a8f00] uppercase">
                      {ind.name}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                    {ind.headline}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#555555] sm:text-[15px]">
                    {ind.summary}
                  </p>
                </div>

                <div className="space-y-4 border border-[#efefef] bg-[#fafafa] p-5 lg:col-span-6">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#666666] uppercase">
                    Key Deliverables
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {ind.solutions.map((sol) => (
                      <li key={sol} className="flex items-start gap-2 text-[13px] text-[#222222]">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-1">
                    <Link
                      href={`/quote?industry=${encodeURIComponent(ind.name)}`}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:text-[#5a8f00]"
                    >
                      Discuss a {ind.name} Solution
                      <ChevronRight className="h-4 w-4 text-[#76b900]" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
