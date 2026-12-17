import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/db/queries";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: `Request a tailored software engineering, cloud, cybersecurity, or digital marketing proposal from ${siteConfig.name}.`,
};

async function QuoteFormContainer({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; industry?: string; subject?: string }>;
}) {
  const [services, resolvedSearch] = await Promise.all([
    getActiveServices(),
    searchParams,
  ]);

  const serviceOptions = services.map((s) => ({ slug: s.slug, title: s.title }));
  const defaultService = resolvedSearch.service || "";

  return (
    <EnquiryForm
      type="quote"
      defaultServiceSlug={defaultService}
      serviceOptions={serviceOptions}
      heading="Project Scope & Proposal Request"
      subheading={
        resolvedSearch.industry
          ? `Tailored proposal for ${resolvedSearch.industry}`
          : resolvedSearch.subject
          ? `Reference inquiry: ${resolvedSearch.subject}`
          : "Provide your project parameters below for an actionable technical estimate."
      }
    />
  );
}

export default function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; industry?: string; subject?: string }>;
}) {
  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Project Scoping &amp; Estimates
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Request a Custom Engineering Quote
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            Tell us what you are building, your timeline, and budget range. We respond with an architectural approach, milestone breakdown, and pricing options.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="space-y-4 border border-[#e5e5e5] bg-white p-6">
              <h2 className="text-base font-bold text-[#111111]">What Happens Next</h2>
              <ul className="space-y-3 text-[13px] text-[#555555]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                  <span>Senior architect reviews your scope within 24 business hours.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                  <span>You receive a structured milestone plan, stack recommendation, and cost range.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                  <span>Mutual NDA available prior to sharing proprietary specifications.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border border-[#e5e5e5] bg-white p-6 sm:p-8 lg:col-span-8">
            <Suspense fallback={<div className="h-96 animate-pulse bg-[#f5f5f5]" />}>
              <QuoteFormContainer searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
