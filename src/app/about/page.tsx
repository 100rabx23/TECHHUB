import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Globe2, GraduationCap, Shield, Workflow } from "lucide-react";
import { siteConfig, whyChooseUs } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — our engineering philosophy, full-service IT capabilities, international delivery model, and Sailal Tech Academy.`,
};

const audienceSegments = [
  {
    title: "Startups & Entrepreneurs",
    description:
      "Product validation, Figma prototypes, scalable SaaS MVPs, and technical guidance to launch with confidence.",
  },
  {
    title: "Small & Medium Businesses",
    description:
      "Business websites, custom CRM/ERP automation, e-commerce storefronts, and digital marketing built for growth.",
  },
  {
    title: "Large Enterprises",
    description:
      "Distributed software architectures, cloud migrations, security audits, system integration, and dedicated engineering pods.",
  },
  {
    title: "Educational Institutions & Universities",
    description:
      "Campus ERP systems, LMS portals, and structured industry internship cohorts operated through SerabTech Academy.",
  },
  {
    title: "Individual Professionals",
    description:
      "Portfolio platforms, custom web applications, and career-advancing full-stack & security training tracks.",
  },
  {
    title: "International Clients",
    description:
      "Asynchronous-friendly sprint collaboration, transparent repository access, and overlapping timezone coverage.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Clean Solid Black Header */}
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
              About {siteConfig.name}
            </p>
            <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
              A Modern Technology Partner Built on Engineering Rigor
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
              {siteConfig.name} is a full-service IT solutions and digital transformation company unifying web engineering, mobile apps, enterprise software, cloud infrastructure, cybersecurity, AI automation, and technical education.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[4px] border border-white/15 bg-white p-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/serabtech-logo.jpg"
                alt="SerabTech official brand mark"
                className="mx-auto max-h-60 w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Pillars */}
      <section className="border-b border-[#e5e5e5] bg-white py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
              From Idea to Resilient Production Systems
            </h2>
            <p className="text-[15px] leading-relaxed text-[#555555]">
              Organizations lose momentum coordinating separate vendors for design, full-stack development, cloud hosting, security, and growth. We eliminate that fragmentation with cohesive engineering teams owning the full delivery lifecycle.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Workflow,
                title: "Structured Delivery",
                desc: "Milestone-driven sprints, clean pull requests, and staged previews before production release.",
              },
              {
                icon: Shield,
                title: "Security by Design",
                desc: "Input validation, role-based access control, encrypted transport, and dependency hygiene from day one.",
              },
              {
                icon: Globe2,
                title: "Global Collaboration",
                desc: "Clear written documentation and overlapping timezone support for international partners.",
              },
              {
                icon: GraduationCap,
                title: "SerabTech Academy",
                desc: "Our independent training & internship division cultivating practical engineering talent with universities.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="border border-[#e5e5e5] bg-[#fafafa] p-6">
                  <Icon className="h-5 w-5 text-[#5a8f00]" />
                  <h3 className="mt-3 text-[16px] font-bold text-[#111111]">{card.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#555555]">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="border-b border-[#e5e5e5] bg-[#f7f7f7] py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
            Who We Partner With
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#111111]">
            Tailored Engagement Across Every Stage
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {audienceSegments.map((seg) => (
              <div key={seg.title} className="border border-[#e5e5e5] bg-white p-6">
                <h3 className="text-[16px] font-bold text-[#111111]">{seg.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-[#555555]">{seg.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-black py-20 text-white">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
            How We Work
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => (
              <div key={item.title} className="border-t border-white/15 pt-5">
                <span className="font-mono text-[11px] font-semibold text-[#76b900]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-[16px] font-bold text-white">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#a1a1a6]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-10 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold">Ready to collaborate with {siteConfig.name}?</h2>
              <p className="mt-1 text-sm text-[#a1a1a6]">
                Explore our capabilities or request a tailored engineering proposal.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:text-[#76b900]"
              >
                Explore Services
                <ChevronRight className="h-4 w-4 text-[#76b900]" />
              </Link>
              <Link
                href="/quote"
                className="rounded-[2px] bg-[#76b900] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#68a300]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
