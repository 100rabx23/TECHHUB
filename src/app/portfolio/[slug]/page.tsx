import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectBySlug } from "@/db/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Portfolio`,
    description: project.summary,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project || !project.published) {
    notFound();
  }

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#86868b] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] font-semibold tracking-wider text-[#76b900] uppercase">
              {project.industry} · {project.category}
            </span>
            {project.isDemo && (
              <span className="rounded-[2px] border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white">
                Demonstration Build
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto max-w-[1280px] space-y-6 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-[#e5e5e5] bg-white p-7">
              <h2 className="text-lg font-bold text-[#111111]">Problem Statement</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#555555]">{project.challenge}</p>
            </div>
            <div className="border border-[#e5e5e5] bg-white p-7">
              <h2 className="text-lg font-bold text-[#111111]">Engineered Solution</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#555555]">{project.solution}</p>
            </div>
          </div>

          <div className="border border-[#e5e5e5] bg-white p-7">
            <h2 className="text-lg font-bold text-[#111111]">Architecture Notes</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-[#555555]">
              {project.architectureNotes}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] bg-[#f5f5f5] px-3 py-1 font-mono text-xs text-[#333333]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border border-[#e5e5e5] bg-white p-7">
            <h2 className="text-lg font-bold text-[#111111]">Key Capabilities Delivered</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5 text-[14px] text-[#333333]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border border-white/10 bg-black p-8 text-white sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold">
                Building a similar system for your organization?
              </h2>
              <p className="mt-1 text-sm text-[#a1a1a6]">
                Discuss how {siteConfig.name} can tailor this architecture to your requirements.
              </p>
            </div>
            <Link
              href={`/quote?subject=${encodeURIComponent(project.title)}`}
              className="shrink-0 rounded-[2px] bg-[#76b900] px-5 py-2.5 text-sm font-bold text-black hover:bg-[#68a300]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-[1280px] px-4 py-20"><div className="h-96 animate-pulse bg-[#f5f5f5]" /></div>}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
