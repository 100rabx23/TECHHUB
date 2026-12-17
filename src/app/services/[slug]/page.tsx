import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ChevronRight } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { IconResolver } from "@/components/ui/IconResolver";
import { siteConfig } from "@/config/site";
import { getActiveServices, getServiceBySlug } from "@/db/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} Services`,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} — ${siteConfig.name}`,
      description: service.shortDescription,
    },
  };
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getActiveServices(),
  ]);

  if (!service || !service.active) {
    notFound();
  }

  const related = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.fullDescription,
    serviceType: service.category,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868b] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Services
          </Link>

          <div className="mt-5 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-white/15 bg-white/[0.04] text-[#76b900]">
              <IconResolver name={service.iconName} className="h-5 w-5" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#76b900] uppercase">
              {service.division === "academy" ? "Academy Division" : service.category}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            {service.fullDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#service-enquiry"
              className="rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black hover:bg-[#68a300]"
            >
              Enquire About {service.title}
            </a>
            <Link
              href={`/quote?service=${service.slug}`}
              className="inline-flex items-center gap-1 text-[14px] font-semibold text-white hover:text-[#76b900]"
            >
              Request custom proposal
              <ChevronRight className="h-4 w-4 text-[#76b900]" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div className="border border-[#e5e5e5] bg-white p-7">
              <h2 className="text-xl font-bold text-[#111111]">
                Capabilities &amp; Deliverables
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 border border-[#efefef] bg-[#fafafa] p-3"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                    <span className="text-[13px] font-medium text-[#1a1a1a]">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-[#e5e5e5] bg-white p-7">
              <h2 className="text-xl font-bold text-[#111111]">Delivery Methodology</h2>
              <div className="mt-6 space-y-5">
                {service.processSteps.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[2px] bg-black font-mono text-xs font-bold text-[#76b900]">
                      0{index + 1}
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-[#111111]">{step.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#555555]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-[#e5e5e5] bg-white p-6">
                <h2 className="text-[14px] font-bold text-[#111111]">Typical Use Cases</h2>
                <ul className="mt-4 space-y-2.5 text-[13px] text-[#555555]">
                  {service.useCases.map((uc) => (
                    <li key={uc} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#76b900]" />
                      <span>{uc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#e5e5e5] bg-white p-6">
                <h2 className="text-[14px] font-bold text-[#111111]">Primary Stack</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[2px] border border-[#e5e5e5] bg-[#f7f7f7] px-2.5 py-1 font-mono text-[11px] text-[#333333]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div id="service-enquiry" className="scroll-mt-20 lg:col-span-5">
            <div className="sticky top-20 border border-[#e5e5e5] bg-white p-6 sm:p-7">
              <EnquiryForm
                type={service.division === "academy" ? "internship" : "service"}
                defaultServiceSlug={service.slug}
                heading={`Discuss ${service.title}`}
                subheading="Share your requirements and our domain lead will follow up with a clear technical plan."
                submitLabel={`Request ${service.title} Consultation`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#e5e5e5] bg-white py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-[#111111]">Complementary Services</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group border border-[#e5e5e5] bg-[#fafafa] p-5 transition-colors hover:border-[#cccccc] hover:bg-white"
              >
                <span className="font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                  {item.category}
                </span>
                <h3 className="mt-2 text-[16px] font-bold text-[#111111] group-hover:text-[#5a8f00]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#555555]">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-20"><div className="h-96 animate-pulse bg-[#f5f5f5]" /></div>}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
