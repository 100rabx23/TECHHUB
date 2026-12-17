"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  ChevronRight,
  Cloud,
  Code2,
  Cpu,
  Database,
  Gauge,
  GraduationCap,
  Lock,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";

interface SpotlightSlide {
  id: string;
  tabCategory: string;
  tabTitle: string;
  layout: "light-split" | "dark-orbital" | "glass-dock";
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  imageSrc: string;
  imageAlt: string;
}

const slides: SpotlightSlide[] = [
  {
    id: "spotlight",
    tabCategory: "Spotlight",
    tabTitle: "Full-Service Engineering",
    layout: "light-split",
    eyebrow: "Enterprise IT & Digital Solutions",
    headline: "Engineering Digital Solutions. Empowering Businesses.",
    subtitle:
      "We help businesses innovate, build, secure and scale through powerful technology solutions.",
    primaryCtaLabel: "Explore Our Services",
    primaryCtaHref: "/services",
    secondaryCtaLabel: "Let's Discuss Your Project",
    secondaryCtaHref: "/quote",
    imageSrc: "/images/hero-workspace.jpg",
    imageAlt: "Senior software engineer architecting systems in a modern studio",
  },
  {
    id: "cloud",
    tabCategory: "Cloud & DevOps",
    tabTitle: "Resilient Multi-Cloud",
    layout: "dark-orbital",
    eyebrow: "Cloud Infrastructure",
    headline: "Zero-Downtime Cloud & Kubernetes Platforms",
    subtitle:
      "Architecting fault-tolerant AWS, Microsoft Azure, and Google Cloud environments with automated CI/CD, Docker orchestration, and continuous observability.",
    primaryCtaLabel: "Explore Cloud & DevOps",
    primaryCtaHref: "/services/cloud-devops-solutions",
    secondaryCtaLabel: "View Stack",
    secondaryCtaHref: "/technologies",
    imageSrc: "/images/hero-orbital.jpg",
    imageAlt: "Orbital cloud infrastructure and global compute network horizon",
  },
  {
    id: "ai-dock",
    tabCategory: "AI & Security",
    tabTitle: "Intelligent Systems Across Sectors",
    layout: "glass-dock",
    eyebrow: "AI, Security & Enterprise Platforms",
    headline: "Intelligent Systems Built Across Industries",
    subtitle:
      "From grounded AI assistants and custom ERPs to OWASP-verified cybersecurity and cross-platform mobile products—engineered for production reliability.",
    primaryCtaLabel: "Explore AI & Automation",
    primaryCtaHref: "/services/ai-automation",
    imageSrc: "/images/hero-studio-blur.jpg",
    imageAlt: "Warm architectural studio background for AI and industry capabilities",
  },
  {
    id: "software",
    tabCategory: "Enterprise ERP",
    tabTitle: "Custom Business Software",
    layout: "light-split",
    eyebrow: "Software Development",
    headline: "Tailored CRM, ERP & Automation Suites",
    subtitle:
      "Purpose-built inventory, billing, accounting, HR, and university management systems modeled directly around your operational workflows.",
    primaryCtaLabel: "Explore Software Systems",
    primaryCtaHref: "/services/software-development",
    secondaryCtaLabel: "View Demo Projects",
    secondaryCtaHref: "/portfolio",
    imageSrc: "/images/hero-workspace.jpg",
    imageAlt: "Enterprise software engineering workstation",
  },
  {
    id: "security",
    tabCategory: "Cybersecurity",
    tabTitle: "Zero-Trust Protection",
    layout: "dark-orbital",
    eyebrow: "Application & Web Security",
    headline: "Penetration Testing & End-to-End Security Audits",
    subtitle:
      "Identify vulnerabilities before attackers do with OWASP-aligned code reviews, RBAC verification, encryption hardening, and continuous monitoring.",
    primaryCtaLabel: "Explore Cybersecurity",
    primaryCtaHref: "/services/cybersecurity",
    secondaryCtaLabel: "Request Security Audit",
    secondaryCtaHref: "/quote?service=cybersecurity",
    imageSrc: "/images/hero-orbital.jpg",
    imageAlt: "Global security monitoring and resilient cloud perimeter",
  },
  {
    id: "academy",
    tabCategory: "Academy Division",
    tabTitle: "Internships & Training",
    layout: "glass-dock",
    eyebrow: "SerabTech Academy",
    headline: "Bridging Campus Theory & Production Engineering",
    subtitle:
      "Dedicated technical training and live-project internship cohorts across Full-Stack Web, Python, Java, React, UI/UX, and Cybersecurity.",
    primaryCtaLabel: "Visit SerabTech Academy",
    primaryCtaHref: "/internships-training",
    imageSrc: "/images/hero-studio-blur.jpg",
    imageAlt: "SerabTech Academy training and engineering mentorship studio",
  },
];

const dockItems = [
  {
    label: "Cybersecurity",
    href: "/services/cybersecurity",
    caption: "Penetration testing, OWASP audits & zero-trust protection",
    icon: ShieldCheck,
  },
  {
    label: "Enterprise ERP",
    href: "/services/software-development",
    caption: "Custom CRM, ERP, inventory, billing & campus platforms",
    icon: Code2,
  },
  {
    label: "Mobile Apps",
    href: "/services/mobile-app-development",
    caption: "Native iOS, Android, Flutter & React Native engineering",
    icon: Smartphone,
  },
  {
    label: "AI & Automation",
    href: "/services/ai-automation",
    caption: "Grounded AI copilots, chatbots & intelligent workflow automation",
    icon: Bot,
  },
  {
    label: "Cloud & DevOps",
    href: "/services/cloud-devops-solutions",
    caption: "AWS, Azure, GCP, Docker, Kubernetes & automated CI/CD",
    icon: Cloud,
  },
  {
    label: "Data & BI",
    href: "/services/data-database-solutions",
    caption: "PostgreSQL architecture, optimization & executive reporting",
    icon: Database,
  },
  {
    label: "Academy",
    href: "/internships-training",
    caption: "University internships, live industry projects & assessments",
    icon: GraduationCap,
  },
];

export function HeroSpotlightCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [activeDockIdx, setActiveDockIdx] = useState(3);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const current = slides[activeIndex];
  const isDarkSurface = current.layout !== "light-split";

  return (
    <section
      className={`relative overflow-hidden border-b transition-colors duration-500 ${
        isDarkSurface
          ? "border-white/10 bg-black text-white"
          : "border-[#e5e5e5] bg-white text-[#1a1a1a]"
      }`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Media for Full-Bleed Dark/Glass Slides */}
      <AnimatePresence mode="wait">
        {current.layout === "dark-orbital" && (
          <motion.div
            key={`bg-${current.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageSrc}
              alt=""
              className="h-full w-full object-cover object-right opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-transparent" />
          </motion.div>
        )}

        {current.layout === "glass-dock" && (
          <motion.div
            key={`bg-${current.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageSrc}
              alt=""
              className="h-full w-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Slide Content */}
      <div className="relative mx-auto max-w-[1280px] px-4 pt-10 pb-8 sm:px-6 lg:px-8 lg:pt-14 lg:pb-10">
        <div className="min-h-[420px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {current.layout === "light-split" && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="grid items-center gap-10 lg:grid-cols-12"
              >
                {/* Left Editorial Copy */}
                <div className="space-y-5 lg:col-span-5">
                  <p className="text-[13px] font-semibold tracking-wide text-[#1a1a1a]">
                    {current.eyebrow}
                  </p>
                  <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#111111] sm:text-5xl lg:leading-[1.08]">
                    {current.headline}
                  </h1>
                  <p className="text-[16px] leading-relaxed text-[#4a4a4a]">
                    {current.subtitle}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={current.primaryCtaHref}
                      className="inline-flex items-center justify-center rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black transition-colors hover:bg-[#68a300]"
                    >
                      {current.primaryCtaLabel}
                    </Link>
                    {current.secondaryCtaHref && (
                      <Link
                        href={current.secondaryCtaHref}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#1a1a1a] transition-colors hover:text-[#5a8f00]"
                      >
                        {current.secondaryCtaLabel}
                        <ChevronRight className="h-4 w-4 text-[#76b900]" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Right Studio Image + Floating Frosted Architecture Overlay (NVIDIA Screenshot 1 Style) */}
                <div className="relative lg:col-span-7">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[4px] bg-neutral-900 shadow-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.imageSrc}
                      alt={current.imageAlt}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-black/20" />

                    {/* 3 Connected Frosted Glass Telemetry Nodes */}
                    <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-10">
                      <div className="flex w-full max-w-lg items-center justify-between gap-2 sm:gap-4">
                        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/35 bg-white/15 text-white shadow-xl backdrop-blur-md sm:h-24 sm:w-24">
                          <Gauge className="h-7 w-7 stroke-[1.5]" />
                          <span className="mt-1.5 text-[10px] font-medium tracking-wide uppercase">
                            Scale
                          </span>
                        </div>

                        <div className="h-px flex-1 bg-gradient-to-r from-white/30 via-white/80 to-white/30" />

                        <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-white/50 bg-white/20 text-white shadow-2xl backdrop-blur-lg sm:h-32 sm:w-32">
                          <Workflow className="h-9 w-9 stroke-[1.5] text-white" />
                          <span className="mt-2 text-[11px] font-semibold tracking-wide uppercase">
                            Build Core
                          </span>
                        </div>

                        <div className="h-px flex-1 bg-gradient-to-r from-white/30 via-white/80 to-white/30" />

                        <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/35 bg-white/15 text-white shadow-xl backdrop-blur-md sm:h-24 sm:w-24">
                          <Lock className="h-7 w-7 stroke-[1.5]" />
                          <span className="mt-1.5 text-[10px] font-medium tracking-wide uppercase">
                            Secure
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {current.layout === "dark-orbital" && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="max-w-xl space-y-5 py-6"
              >
                <p className="text-[13px] font-semibold tracking-wide text-[#76b900]">
                  {current.eyebrow}
                </p>
                <h1 className="text-4xl font-bold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.08]">
                  {current.headline}
                </h1>
                <p className="text-[16px] leading-relaxed text-[#d2d2d7]">
                  {current.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href={current.primaryCtaHref}
                    className="inline-flex items-center justify-center rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black transition-colors hover:bg-[#68a300]"
                  >
                    {current.primaryCtaLabel}
                  </Link>
                  {current.secondaryCtaHref && (
                    <Link
                      href={current.secondaryCtaHref}
                      className="inline-flex items-center gap-1 text-[14px] font-semibold text-white hover:text-[#76b900]"
                    >
                      {current.secondaryCtaLabel}
                      <ChevronRight className="h-4 w-4 text-[#76b900]" />
                    </Link>
                  )}
                </div>
              </motion.div>
            )}

            {current.layout === "glass-dock" && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mx-auto flex w-full max-w-4xl flex-col items-center space-y-5 py-2 text-center"
              >
                <p className="text-[13px] font-semibold tracking-wide text-[#e5e5e5]">
                  {current.eyebrow}
                </p>
                <h1 className="text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl">
                  {current.headline}
                </h1>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[#e5e5e5]">
                  {current.subtitle}
                </p>
                <div className="pt-1">
                  <Link
                    href={current.primaryCtaHref}
                    className="inline-flex items-center justify-center rounded-[2px] bg-[#76b900] px-5 py-2.5 text-[14px] font-bold text-black transition-colors hover:bg-[#68a300]"
                  >
                    {current.primaryCtaLabel}
                  </Link>
                </div>

                {/* Frosted Glass 7-Icon Dock (NVIDIA Screenshot 3 Style) */}
                <div className="w-full pt-4">
                  <div className="mx-auto grid max-w-3xl grid-cols-4 gap-2 rounded-2xl border border-white/25 bg-white/15 p-2 shadow-2xl backdrop-blur-xl sm:grid-cols-7">
                    {dockItems.map((item, idx) => {
                      const Icon = item.icon;
                      const isActive = idx === activeDockIdx;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setActiveDockIdx(idx)}
                          className={`group flex flex-col items-center justify-center rounded-xl py-3.5 transition-all ${
                            isActive
                              ? "border border-white/40 bg-white/25 text-white shadow-lg"
                              : "text-white/80 hover:bg-white/10 hover:text-white"
                          }`}
                          aria-label={item.label}
                        >
                          <Icon className="h-7 w-7 stroke-[1.4]" />
                          <span className="mt-1.5 text-[10px] font-medium tracking-tight">
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-2 text-[12px] text-white/90">
                    <Cpu className="h-3.5 w-3.5 text-[#76b900]" />
                    <span>{dockItems[activeDockIdx].caption}</span>
                    <Link
                      href={dockItems[activeDockIdx].href}
                      className="font-semibold text-[#76b900] hover:underline"
                    >
                      Explore ›
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom 6-Tab Spotlight Progress Bar (Matches all 3 NVIDIA Screenshots) */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setPaused(true);
                }}
                className="group text-left focus:outline-none"
              >
                <div
                  className={`h-[3px] w-full overflow-hidden rounded-full ${
                    isDarkSurface ? "bg-white/20" : "bg-[#dcdcdc]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      key={`bar-${slide.id}-${paused ? "p" : "r"}`}
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: paused ? 0.35 : 6.5, ease: "linear" }}
                      className="h-full bg-[#76b900]"
                    />
                  )}
                </div>
                <p
                  className={`mt-2.5 text-[11px] font-semibold ${
                    isDarkSurface
                      ? isActive
                        ? "text-white"
                        : "text-white/55 group-hover:text-white/80"
                      : isActive
                      ? "text-[#1a1a1a]"
                      : "text-[#767676] group-hover:text-[#1a1a1a]"
                  }`}
                >
                  {slide.tabCategory}
                </p>
                <p
                  className={`mt-0.5 line-clamp-1 text-[12px] ${
                    isDarkSurface
                      ? isActive
                        ? "font-medium text-white"
                        : "text-white/60"
                      : isActive
                      ? "font-semibold text-[#111111]"
                      : "text-[#555555]"
                  }`}
                >
                  {slide.tabTitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
