import type { Metadata } from "next";
import { Briefcase } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Careers",
  description: `Explore engineering, design, cloud, cybersecurity, and mentorship career opportunities at ${siteConfig.name}.`,
};

const openPositions = [
  {
    title: "Senior Full-Stack Engineer (Next.js / Node.js)",
    team: "Product Engineering",
    location: "Remote / Hybrid",
    summary: "Architect TypeScript web applications, relational PostgreSQL schemas, and high-reliability API integrations.",
  },
  {
    title: "Mobile Application Engineer (Flutter / React Native)",
    team: "Mobile Engineering",
    location: "Remote / Hybrid",
    summary: "Deliver smooth iOS and Android experiences with offline resilience, native bridges, and automated releases.",
  },
  {
    title: "Cloud & DevOps Architect (AWS / Kubernetes)",
    team: "Infrastructure & SRE",
    location: "Remote / Hybrid",
    summary: "Design Terraform IaC modules, Kubernetes clusters, CI/CD pipelines, and multi-region observability.",
  },
  {
    title: "Application Security Engineer",
    team: "Cybersecurity",
    location: "Remote / Hybrid",
    summary: "Lead OWASP security reviews, vulnerability assessments, penetration testing, and secure architecture guidance.",
  },
  {
    title: "UI/UX Product Designer",
    team: "Design Systems",
    location: "Remote / Hybrid",
    summary: "Craft enterprise SaaS workflows, interactive Figma prototypes, and accessible component token systems.",
  },
  {
    title: "Technical Mentor — SerabTech Academy",
    team: "Academy Division",
    location: "Hybrid / Campus",
    summary: "Guide university cohorts and interns across React, Python, Java, UI/UX, and live engineering capstone projects.",
  },
];

export default function CareersPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Careers at {siteConfig.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Build Software That Organizations Rely On
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            We hire thoughtful engineers, designers, cloud architects, security specialists, and mentors who care about clean systems and honest communication.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-6">
            <h2 className="text-2xl font-bold text-[#111111]">Open Roles</h2>
            <p className="text-[14px] text-[#555555]">
              Select a role or submit an open application with your portfolio or GitHub profile.
            </p>
            <div className="space-y-3 pt-2">
              {openPositions.map((role) => (
                <div key={role.title} className="border border-[#e5e5e5] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#5a8f00] uppercase">
                      <Briefcase className="h-3.5 w-3.5" />
                      {role.team}
                    </span>
                    <span className="rounded-[2px] bg-[#f5f5f5] px-2 py-0.5 font-mono text-[11px] text-[#555555]">
                      {role.location}
                    </span>
                  </div>
                  <h3 className="mt-2 text-[16px] font-bold text-[#111111]">{role.title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#555555]">{role.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="sticky top-20 border border-[#e5e5e5] bg-white p-6 sm:p-8">
              <EnquiryForm
                type="career"
                heading="Submit Your Application"
                subheading={`Questions? Email ${siteConfig.careersEmail}`}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
