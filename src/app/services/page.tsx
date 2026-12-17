import type { Metadata } from "next";
import Link from "next/link";
import { Check, ChevronRight, GraduationCap } from "lucide-react";
import { IconResolver } from "@/components/ui/IconResolver";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/db/queries";

export const metadata: Metadata = {
  title: "IT Services & Solutions",
  description: `Explore all 12 full-service IT capabilities from ${siteConfig.name}: web & mobile apps, enterprise software, UI/UX, Cloud & DevOps, cybersecurity, AI automation, digital marketing, and technical training.`,
};

export default async function ServicesPage() {
  const allServices = await getActiveServices();
  const enterpriseServices = allServices.filter((s) => s.division !== "academy");
  const academyService = allServices.find((s) => s.division === "academy");

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Service Architecture
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Complete End-to-End IT &amp; Digital Transformation Services
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            From custom React and Next.js products and enterprise ERPs to Kubernetes infrastructure, penetration testing, AI workflows, and technical training.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {enterpriseServices.map((service) => (
              <div
                key={service.slug}
                className="group relative flex flex-col justify-between border border-[#e5e5e5] bg-white p-7 transition-all hover:border-[#cccccc] hover:shadow-md"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] bg-transparent transition-colors group-hover:bg-[#76b900]"
                />
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold tracking-wider text-[#5a8f00] uppercase">
                      {service.category}
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-[3px] bg-[#f5f5f5] text-[#111111]">
                      <IconResolver name={service.iconName} className="h-4 w-4" />
                    </div>
                  </div>

                  <h2 className="mt-4 text-[20px] font-bold tracking-[-0.02em] text-[#111111]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#555555]">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#f0f0f0] pt-4">
                    {service.deliverables.slice(0, 5).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[12px] text-[#333333]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5a8f00]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#f0f0f0] pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:text-[#5a8f00]"
                  >
                    Service Details
                    <ChevronRight className="h-4 w-4 text-[#76b900]" />
                  </Link>
                  <Link
                    href={`/quote?service=${service.slug}`}
                    className="text-[12px] font-medium text-[#666666] hover:text-black"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {academyService && (
            <div className="mt-12 border border-[#2a2a2a] bg-black p-8 text-white sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="space-y-3 lg:col-span-8">
                  <div className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wider text-[#76b900] uppercase">
                    <GraduationCap className="h-4 w-4" />
                    Dedicated Business Division — SerabTech Academy
                  </div>
                  <h2 className="text-2xl font-bold sm:text-3xl">{academyService.title}</h2>
                  <p className="text-[14px] leading-relaxed text-[#a1a1a6] sm:text-[15px]">
                    {academyService.fullDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                  <Link
                    href="/internships-training"
                    className="inline-flex w-full items-center justify-center rounded-[2px] bg-[#76b900] px-6 py-3 text-[14px] font-bold text-black hover:bg-[#68a300] sm:w-auto"
                  >
                    Explore SerabTech Academy
                  </Link>
                  <Link
                    href={`/services/${academyService.slug}`}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-white hover:text-[#76b900]"
                  >
                    View curriculum spec
                    <ChevronRight className="h-4 w-4 text-[#76b900]" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
