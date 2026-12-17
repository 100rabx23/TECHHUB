import type { Metadata } from "next";
import Link from "next/link";
import { TechnologiesShowcaseClient } from "@/components/technologies/TechnologiesShowcaseClient";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Technologies",
  description: `Explore the modern technology stack ${siteConfig.name} uses across frontend, backend, mobile, databases, cloud, DevOps, and design systems.`,
};

export default function TechnologiesPage() {
  return (
    <div>
      {/* Hero with Bespoke Studio Hardware Visual */}
      <section className="relative overflow-hidden border-b border-white/10 bg-black py-16 text-white sm:py-20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/tech-stack-hero.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-85"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/25" />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Engineering Stack
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Proven Technologies Chosen for Performance and Maintainability
          </h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#d2d2d7] sm:text-[17px]">
            Explore the frameworks, languages, databases, and multi-cloud infrastructure powering {siteConfig.name} platforms.
          </p>
        </div>
      </section>

      {/* Interactive Animated Visual Grid */}
      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] space-y-12 px-4 sm:px-6 lg:px-8">
          <TechnologiesShowcaseClient />

          <div className="flex flex-col items-start justify-between gap-4 border border-white/10 bg-black p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">Need architecture guidance for your stack?</h2>
              <p className="mt-1 text-sm text-[#a1a1a6]">
                Our architects can audit your existing codebase or propose an end-to-end blueprint.
              </p>
            </div>
            <Link
              href="/quote"
              className="shrink-0 rounded-[2px] bg-[#76b900] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#68a300]"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
