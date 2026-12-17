import type { Metadata } from "next";
import {
  Award,
  BookOpen,
  Building2,
  Check,
  Code2,
  FolderGit2,
  GraduationCap,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Internship & Training Division — SerabTech Academy",
  description: `SerabTech Academy is the dedicated internship and technical training division of ${siteConfig.name}, offering full-stack, Python, Java, React, UI/UX, and cybersecurity cohorts with live projects and verified assessments.`,
};

const trainingTracks = [
  {
    title: "Web Development Internships",
    duration: "8 – 12 Weeks",
    topics: ["Semantic HTML5 & Tailwind CSS", "JavaScript & TypeScript", "REST API Integration", "Responsive Production Deployments"],
  },
  {
    title: "Full-Stack Development Training",
    duration: "12 – 16 Weeks",
    topics: ["React & Next.js App Router", "Node.js / Express APIs", "PostgreSQL Schema & Auth", "Docker & CI/CD Workflows"],
  },
  {
    title: "Python Programming",
    duration: "6 – 10 Weeks",
    topics: ["Core Python & Data Structures", "FastAPI / Django Backends", "Automation & Scripting", "Data Handling & Testing"],
  },
  {
    title: "Java Programming",
    duration: "8 – 12 Weeks",
    topics: ["OOP & Collections", "Spring Boot Microservices", "SQL & JPA Persistence", "JUnit Testing & Clean Architecture"],
  },
  {
    title: "React Development",
    duration: "6 – 8 Weeks",
    topics: ["Hooks & State Architecture", "TypeScript Components", "Form Validation & Data Fetching", "Performance Optimization"],
  },
  {
    title: "UI/UX Design Training",
    duration: "6 – 10 Weeks",
    topics: ["User Research & Flows", "Wireframing & Interactive Prototypes", "Figma Design Systems", "Accessibility & Dev Handoff"],
  },
  {
    title: "Cybersecurity Training",
    duration: "8 – 12 Weeks",
    topics: ["OWASP Top 10 & AppSec", "Vulnerability Assessment Labs", "Authentication & RBAC Hardening", "Network & Security Monitoring"],
  },
  {
    title: "University Internship Programs",
    duration: "Semester / Custom MoU",
    topics: ["Campus Cohort Curriculum", "Faculty Co-Mentorship", "Live Capstone Evaluations", "Academic Credit Documentation"],
  },
];

const academyDifferentiators = [
  {
    icon: FolderGit2,
    title: "Live Industry Projects",
    desc: "Learners contribute to multi-module codebases using Git branches, pull requests, and issue tracking.",
  },
  {
    icon: Code2,
    title: "Practicing Engineer Mentors",
    desc: "Workshops and code reviews led by active full-stack, cloud, UI/UX, and security engineers.",
  },
  {
    icon: Building2,
    title: "University Partnerships",
    desc: "Structured semester-long internship cohorts, bootcamps, and technical readiness workshops.",
  },
  {
    icon: Award,
    title: "Certificates & Assessments",
    desc: "Every participant completes rubric-based technical evaluations and receives an assessment-backed certificate.",
  },
];

export default function InternshipsTrainingPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wider text-[#76b900] uppercase">
            <GraduationCap className="h-4 w-4" />
            Separate Business Division — {siteConfig.name} Academy
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Internship &amp; Technical Training Programs Built Around Real Engineering
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            SerabTech Academy operates as our dedicated education and talent-development division—bridging university theory and production engineering through guided training, live project sprints, and skill assessments.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#academy-apply"
              className="rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black hover:bg-[#68a300]"
            >
              Apply for Internship / Training
            </a>
            <a
              href="#tracks"
              className="rounded-[2px] border border-white/20 px-5 py-2.5 text-[14px] font-medium text-white hover:bg-white/10"
            >
              Explore Tracks
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e5e5e5] bg-white py-14">
        <div className="mx-auto grid max-w-[1280px] gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          {academyDifferentiators.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="border-t-2 border-[#e0e0e0] pt-4 hover:border-[#76b900]">
                <Icon className="h-5 w-5 text-[#5a8f00]" />
                <h2 className="mt-3 text-[16px] font-bold text-[#111111]">{item.title}</h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#555555]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="tracks" className="border-b border-[#e5e5e5] bg-[#f7f7f7] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
            Programs &amp; Tracks
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-[#111111]">
            Specialized Engineering, Design &amp; Security Tracks
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {trainingTracks.map((track) => (
              <div key={track.title} className="border border-[#e5e5e5] bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <BookOpen className="h-4 w-4 text-[#5a8f00]" />
                  <span className="rounded-[2px] bg-[#f5f5f5] px-2 py-0.5 font-mono text-[11px] text-[#4a4a4a]">
                    {track.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-[16px] font-bold text-[#111111]">{track.title}</h3>
                <ul className="mt-4 space-y-2">
                  {track.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-[12px] text-[#555555]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5a8f00]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="academy-apply" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#5a8f00] uppercase">
              Admissions &amp; Partnerships
            </p>
            <h2 className="text-3xl font-bold tracking-[-0.02em] text-[#111111]">
              Enroll in a Cohort or Partner With Your University
            </h2>
            <p className="text-[14px] leading-relaxed text-[#555555]">
              Submit your application as an individual learner or university coordinator. Our Academy team will reply with cohort dates and curriculum details.
            </p>
            <p className="text-xs text-[#666666]">
              Academy Desk: <span className="font-semibold text-[#111111]">{siteConfig.academyEmail}</span>
            </p>
          </div>

          <div className="border border-[#e5e5e5] bg-[#fafafa] p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm
              type="internship"
              heading="Academy Registration & Cohort Enquiry"
              subheading="Applications are saved securely and reviewed by our training coordinators."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
