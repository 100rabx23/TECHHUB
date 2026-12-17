import type { Metadata } from "next";
import { PortfolioFilterGrid } from "@/components/portfolio/PortfolioFilterGrid";
import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/db/queries";

export const metadata: Metadata = {
  title: "Portfolio & Projects",
  description: `Explore representative software, web, mobile, e-commerce, and AI demonstration projects engineered by ${siteConfig.name}.`,
};

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Engineering Showcase
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Portfolio &amp; Architectural Demonstrations
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            Filter our reference builds by industry and engineering discipline. Demonstration builds are explicitly tagged.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <PortfolioFilterGrid projects={projects} />
        </div>
      </section>
    </div>
  );
}
