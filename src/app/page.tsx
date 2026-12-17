import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { HeroSpotlightCarousel } from "@/components/hero/HeroSpotlightCarousel";
import { ServicesShowcaseClient } from "@/components/home/ServicesShowcaseClient";
import { TechnologyMatrixClient } from "@/components/home/TechnologyMatrixClient";
import { IconResolver } from "@/components/ui/IconResolver";
import {
  industriesCatalog,
  siteConfig,
  trustPillars,
  whyChooseUs,
} from "@/config/site";
import { getActiveServices, getPublishedProjects } from "@/db/queries";

async function HomeDynamicSections() {
  const [servicesList, projectsList] = await Promise.all([
    getActiveServices(),
    getPublishedProjects(),
  ]);

  const featuredProjects = projectsList.slice(0, 4);
  const serviceOptions = servicesList.map((s) => ({ slug: s.slug, title: s.title }));

  return (
    <>
      {/* Section 2: Complete IT Services Architecture */}
      <section id="services-overview" className="border-b border-[#e5e5e5] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
                Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                End-to-End IT Solutions &amp; Engineering Services
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#555555]">
                Every capability—from custom React and Next.js web platforms to enterprise ERPs, cloud orchestration, cybersecurity, AI automation, and specialized training.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-[#1a1a1a] hover:text-[#5a8f00]"
            >
              View all service specs
              <ChevronRight className="h-4 w-4 text-[#76b900]" />
            </Link>
          </div>

          <ServicesShowcaseClient services={servicesList} />
        </div>
      </section>

      {/* Section 3: Unified Dark Obsidian Band — Why Choose Us + Interactive Technology Matrix */}
      <section className="border-b border-white/10 bg-black py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Why Choose Us */}
          <div className="grid gap-12 border-b border-white/15 pb-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
                Engineering Standards
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Why Choose {siteConfig.name}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#a1a1a6]">
                Consistent architectural standards across every project—combining transparent communication, custom software craft, and resilient security.
              </p>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 text-[14px] font-semibold text-white hover:text-[#76b900]"
                >
                  About our engineering team
                  <ChevronRight className="h-4 w-4 text-[#76b900]" />
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {whyChooseUs.map((item, idx) => (
                <div
                  key={item.title}
                  className="border-t border-white/15 pt-5 transition-colors hover:border-[#76b900]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#76b900]">
                      0{idx + 1}
                    </span>
                    <IconResolver name={item.icon} className="h-4 w-4 text-[#86868b]" />
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#a1a1a6]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Technology Stack Matrix */}
          <div className="pt-16">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
                  Technology Ecosystem
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                  Technologies We Use
                </h2>
              </div>
              <Link
                href="/technologies"
                className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-white hover:text-[#76b900]"
              >
                Complete technology catalog
                <ChevronRight className="h-4 w-4 text-[#76b900]" />
              </Link>
            </div>

            <TechnologyMatrixClient />
          </div>
        </div>
      </section>

      {/* Section 4: Our Work — Uniform Demonstration Showcase */}
      <section className="border-b border-[#e5e5e5] bg-[#f7f7f7] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
                Our Work
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Representative Builds &amp; Demonstration Projects
              </h2>
              <p className="mt-3 text-[15px] text-[#555555]">
                Realistic reference implementations demonstrating our engineering capabilities. Each demonstration project is clearly labeled until live client engagements are published.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-[#1a1a1a] hover:text-[#5a8f00]"
            >
              Explore full portfolio
              <ChevronRight className="h-4 w-4 text-[#76b900]" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="group relative flex flex-col justify-between border border-[#e5e5e5] bg-white p-8 transition-all hover:border-[#cccccc] hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
                />
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                      {project.industry} · {project.category}
                    </span>
                    {project.isDemo && (
                      <span className="rounded-[2px] border border-[#e5e5e5] bg-[#f7f7f7] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#555555]">
                        Demonstration Project
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-[22px] font-bold tracking-[-0.02em] text-[#111111] group-hover:text-[#5a8f00]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] bg-[#f5f5f5] px-2.5 py-1 font-mono text-[11px] text-[#333333]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-1 border-t border-[#f0f0f0] pt-4 text-[13px] font-semibold text-[#1a1a1a] group-hover:text-[#5a8f00]">
                  <span>View Project</span>
                  <ChevronRight className="h-4 w-4 text-[#76b900] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Industries We Serve */}
      <section className="border-b border-[#e5e5e5] bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
                Industries We Serve
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Domain-Aligned Digital Transformation
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-[#1a1a1a] hover:text-[#5a8f00]"
            >
              Explore industry solutions
              <ChevronRight className="h-4 w-4 text-[#76b900]" />
            </Link>
          </div>

          <div className="grid gap-px border border-[#e5e5e5] bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
            {industriesCatalog.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries#${ind.slug}`}
                className="group relative bg-white p-6 transition-colors hover:bg-[#fafafa]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors group-hover:bg-[#76b900]"
                />
                <div className="flex items-center justify-between">
                  <h3 className="text-[17px] font-bold text-[#111111] group-hover:text-[#5a8f00]">
                    {ind.name}
                  </h3>
                  <IconResolver name={ind.icon} className="h-4 w-4 text-[#767676] group-hover:text-[#5a8f00]" />
                </div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#555555]">
                  {ind.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Final CTA — Obsidian Studio Consultation */}
      <section id="contact-cta" className="bg-black py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-6 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
                Start a Conversation
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Have an Idea? Let&apos;s Build Something Powerful.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#a1a1a6]">
                Partner directly with our engineering architects for custom web and mobile development, enterprise software, cloud migrations, cybersecurity, AI automation, or university academy programs.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/quote"
                  className="rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black transition-colors hover:bg-[#68a300]"
                >
                  Request Detailed Quote
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-[14px] font-semibold text-white hover:text-[#76b900]"
                >
                  Schedule consultation
                  <ChevronRight className="h-4 w-4 text-[#76b900]" />
                </Link>
              </div>
            </div>

            <div className="rounded-[4px] border border-white/15 bg-[#0c0c0e] p-6 sm:p-8 lg:col-span-7">
              <EnquiryForm
                type="contact"
                darkSurface
                serviceOptions={serviceOptions}
                heading="Send a Direct Project Enquiry"
                subheading="Every enquiry is saved securely and routed directly to our engineering desk."
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function HomeSectionsFallback() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="h-56 animate-pulse bg-[#f5f5f5]" />
        <div className="h-56 animate-pulse bg-[#f5f5f5]" />
        <div className="h-56 animate-pulse bg-[#f5f5f5]" />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Flagship NVIDIA + Apple Spotlight Hero Carousel */}
      <HeroSpotlightCarousel />

      {/* Trust Strip — Clean 4-Column Hairline Spec Band (No invented metrics or logos) */}
      <section className="border-b border-[#e5e5e5] bg-[#f7f7f7] py-10">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t-2 border-[#d4d4d4] pt-4 transition-colors hover:border-[#76b900]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-[14px] font-bold text-[#111111]">{pillar.title}</h2>
                  <IconResolver name={pillar.icon} className="h-4 w-4 text-[#5a8f00]" />
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#555555]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<HomeSectionsFallback />}>
        <HomeDynamicSections />
      </Suspense>
    </div>
  );
}
