import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getCaseStudyBySlug } from "@/db/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: study.title,
    description: study.summary,
  };
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);
  if (!study || !study.published) {
    notFound();
  }

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868b] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Case Studies
          </Link>
          <p className="mt-5 font-mono text-[11px] font-semibold tracking-wider text-[#76b900] uppercase">
            {study.industry} · {study.clientType}
          </p>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            {study.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#a1a1a6]">{study.summary}</p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] space-y-5 px-4 sm:px-6 lg:px-8">
          <div className="border border-[#e5e5e5] bg-white p-7">
            <h2 className="text-lg font-bold text-[#111111]">Challenge</h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">{study.challenge}</p>
          </div>
          <div className="border border-[#e5e5e5] bg-white p-7">
            <h2 className="text-lg font-bold text-[#111111]">Architectural Approach</h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">{study.approach}</p>
          </div>
          <div className="border border-[#e5e5e5] bg-white p-7">
            <h2 className="text-lg font-bold text-[#111111]">Solution &amp; Deliverables</h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#555555]">{study.solution}</p>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {study.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[14px] text-[#333333]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border border-white/10 bg-black p-7 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-bold">Apply this blueprint to your systems</h2>
              <p className="mt-1 text-xs text-[#a1a1a6]">
                Schedule an architecture review with our engineering leads.
              </p>
            </div>
            <Link
              href="/quote"
              className="shrink-0 rounded-[2px] bg-[#76b900] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#68a300]"
            >
              Request Proposal
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-20"><div className="h-96 animate-pulse bg-[#f5f5f5]" /></div>}>
      <CaseStudyDetailContent params={params} />
    </Suspense>
  );
}
