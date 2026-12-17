"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const serviceDropdownLinks = [
  { label: "Web Development", href: "/services/web-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "Software & ERP Systems", href: "/services/software-development" },
  { label: "UI/UX & Product Design", href: "/services/ui-ux-product-design" },
  { label: "Cloud & DevOps", href: "/services/cloud-devops-solutions" },
  { label: "Cybersecurity", href: "/services/cybersecurity" },
  { label: "AI & Automation", href: "/services/ai-automation" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "IT Consulting & Support", href: "/services/it-consulting-support" },
  { label: "Data & Databases", href: "/services/data-database-solutions" },
  { label: "E-commerce Solutions", href: "/services/ecommerce-solutions" },
];

const companyDropdownLinks = [
  { label: "About Us", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Blog & Insights", href: "/blog" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "company" | null>(null);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className="sticky top-0 z-50 border-b border-[#e5e5e5] bg-white/95 text-[#1a1a1a] backdrop-blur-xl"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="flex items-center transition-opacity hover:opacity-85"
            aria-label="SerabTech Home"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo variant="light" />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            <div onMouseEnter={() => setOpenMenu("services")}>
              <Link
                href="/services"
                className={`inline-flex items-center gap-1 py-3 text-[13px] transition-colors ${
                  pathname.startsWith("/services")
                    ? "font-semibold text-black"
                    : "text-[#4a4a4a] hover:text-black"
                }`}
              >
                Services
                <ChevronDown className="h-3 w-3 opacity-60" />
              </Link>
            </div>

            <Link
              href="/technologies"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-3 text-[13px] transition-colors ${
                pathname.startsWith("/technologies")
                  ? "font-semibold text-black"
                  : "text-[#4a4a4a] hover:text-black"
              }`}
            >
              Technologies
            </Link>

            <Link
              href="/industries"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-3 text-[13px] transition-colors ${
                pathname.startsWith("/industries")
                  ? "font-semibold text-black"
                  : "text-[#4a4a4a] hover:text-black"
              }`}
            >
              Industries
            </Link>

            <Link
              href="/portfolio"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-3 text-[13px] transition-colors ${
                pathname.startsWith("/portfolio")
                  ? "font-semibold text-black"
                  : "text-[#4a4a4a] hover:text-black"
              }`}
            >
              Portfolio
            </Link>

            <Link
              href="/internships-training"
              onMouseEnter={() => setOpenMenu(null)}
              className={`py-3 text-[13px] transition-colors ${
                pathname.startsWith("/internships-training")
                  ? "font-semibold text-[#5a8f00]"
                  : "text-[#4a4a4a] hover:text-black"
              }`}
            >
              Academy
            </Link>
          </nav>
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <div onMouseEnter={() => setOpenMenu("company")}>
            <button
              type="button"
              className="inline-flex items-center gap-1 py-3 text-[13px] text-[#4a4a4a] transition-colors hover:text-black"
            >
              Company
              <ChevronDown className="h-3 w-3 opacity-60" />
            </button>
          </div>

          <Link
            href="/contact"
            onMouseEnter={() => setOpenMenu(null)}
            className={`text-[13px] transition-colors ${
              pathname === "/contact"
                ? "font-semibold text-black"
                : "text-[#4a4a4a] hover:text-black"
            }`}
          >
            Contact
          </Link>

          <Link
            href="/quote"
            className="rounded-[2px] bg-[#76b900] px-3.5 py-1.5 text-[12px] font-bold text-black transition-colors hover:bg-[#68a300]"
          >
            Get Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-8 w-8 items-center justify-center rounded text-[#1a1a1a] hover:bg-neutral-100 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {openMenu === "services" && (
        <div className="hidden border-t border-[#e5e5e5] bg-white shadow-lg lg:block">
          <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-8 px-8 py-8">
            <div className="col-span-8">
              <p className="mb-4 text-[11px] font-semibold tracking-wider text-[#767676] uppercase">
                IT Services
              </p>
              <div className="grid grid-cols-3 gap-x-6 gap-y-2.5">
                {serviceDropdownLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMenu(null)}
                    className="text-[14px] font-medium text-[#1a1a1a] transition-colors hover:text-[#5a8f00]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-span-4 border-l border-[#e5e5e5] pl-8">
              <p className="mb-3 text-[11px] font-semibold tracking-wider text-[#5a8f00] uppercase">
                Separate Division
              </p>
              <Link
                href="/internships-training"
                onClick={() => setOpenMenu(null)}
                className="block space-y-1.5 rounded-[2px] border border-[#e5e5e5] bg-[#f7f7f7] p-4 transition-colors hover:border-[#76b900]"
              >
                <p className="text-[14px] font-bold text-[#1a1a1a]">SerabTech Academy</p>
                <p className="text-[12px] leading-relaxed text-[#555555]">
                  Industry internships, Python/Java/React cohorts, UI/UX, and cybersecurity assessments.
                </p>
                <span className="inline-block pt-1 text-[12px] font-semibold text-[#5a8f00]">
                  Explore division ›
                </span>
              </Link>
              <Link
                href="/services"
                onClick={() => setOpenMenu(null)}
                className="mt-3 inline-block text-[12px] font-semibold text-[#1a1a1a] hover:text-[#5a8f00]"
              >
                View all 12 services ›
              </Link>
            </div>
          </div>
        </div>
      )}

      {openMenu === "company" && (
        <div className="hidden border-t border-[#e5e5e5] bg-white shadow-lg lg:block">
          <div className="mx-auto max-w-[1280px] px-8 py-6">
            <div className="flex flex-wrap gap-x-10 gap-y-2">
              {companyDropdownLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenMenu(null)}
                  className="text-[14px] font-medium text-[#1a1a1a] transition-colors hover:text-[#5a8f00]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="border-t border-[#e5e5e5] bg-white px-5 py-6 lg:hidden">
          <div className="grid grid-cols-2 gap-3 text-[14px] font-medium text-[#1a1a1a]">
            {[
              { label: "Services", href: "/services" },
              { label: "Technologies", href: "/technologies" },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "Industries", href: "/industries" },
              { label: "Academy", href: "/internships-training" },
              { label: "About Us", href: "/about" },
              { label: "Careers", href: "/careers" },
              { label: "Insights", href: "/blog" },
              { label: "Contact", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#eeeeee] py-2.5 hover:text-[#5a8f00]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="block rounded-[2px] bg-[#76b900] py-2.5 text-center text-[14px] font-bold text-black"
            >
              Get Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
