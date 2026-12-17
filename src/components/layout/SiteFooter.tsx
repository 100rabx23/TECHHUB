import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { IndiaFlagIcon } from "@/components/ui/IndiaFlagIcon";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.whatsappDefaultMessage
      )}`
    : null;

  return (
    <footer className="border-t border-[#e5e5e5] bg-[#f7f7f7] text-[#4a4a4a]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 pb-10 sm:grid-cols-4 lg:grid-cols-5">
          <div className="col-span-2 space-y-3 sm:col-span-4 lg:col-span-1">
            <BrandLogo variant="light" />
            <p className="text-[12px] leading-relaxed text-[#666666]">
              End-to-end IT engineering, enterprise software, cloud, cybersecurity, AI, and technical training.
            </p>
            <div className="pt-1 text-[12px] leading-relaxed text-[#4a4a4a]">
              <p className="inline-flex items-center gap-2 font-semibold text-[#111111]">
                <IndiaFlagIcon className="h-3.5 w-5" />
                <span>Corporate Office — India</span>
              </p>
              <address className="mt-1 not-italic text-[#555555]">
                {siteConfig.headquarters.line1}
                <br />
                {siteConfig.headquarters.line2}
                <br />
                {siteConfig.headquarters.line3}
              </address>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] font-bold text-[#111111]">Services</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li><Link href="/services/web-development" className="hover:text-black">Web Development</Link></li>
              <li><Link href="/services/mobile-app-development" className="hover:text-black">Mobile Apps</Link></li>
              <li><Link href="/services/software-development" className="hover:text-black">Software &amp; ERP</Link></li>
              <li><Link href="/services/cloud-devops-solutions" className="hover:text-black">Cloud &amp; DevOps</Link></li>
              <li><Link href="/services/cybersecurity" className="hover:text-black">Cybersecurity</Link></li>
              <li><Link href="/services/ai-automation" className="hover:text-black">AI &amp; Automation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold text-[#111111]">Company</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li><Link href="/about" className="hover:text-black">About Us</Link></li>
              <li><Link href="/industries" className="hover:text-black">Industries</Link></li>
              <li><Link href="/technologies" className="hover:text-black">Technologies</Link></li>
              <li><Link href="/portfolio" className="hover:text-black">Portfolio</Link></li>
              <li><Link href="/case-studies" className="hover:text-black">Case Studies</Link></li>
              <li><Link href="/blog" className="hover:text-black">Blog &amp; Insights</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold text-[#111111]">Divisions</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li><Link href="/internships-training" className="hover:text-black">SerabTech Academy</Link></li>
              <li><Link href="/careers" className="hover:text-black">Careers</Link></li>
              <li><Link href="/services" className="hover:text-black">All 12 Services</Link></li>
              <li><Link href="/admin" className="hover:text-black">Admin Console</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[12px] font-bold text-[#111111]">Contact</h3>
            <ul className="mt-3 space-y-2 text-[12px]">
              <li><Link href="/quote" className="font-semibold text-[#5a8f00] hover:underline">Request a Quote</Link></li>
              <li><Link href="/contact" className="hover:text-black">Contact Us</Link></li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-black">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.hrEmail}`} className="hover:text-black">
                  {siteConfig.hrEmail}
                </a>
              </li>
              {siteConfig.phone && (
                <li>
                  <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="hover:text-black">
                    {siteConfig.phone}
                  </a>
                </li>
              )}
              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-black"
                  >
                    WhatsApp Direct ›
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#e0e0e0] pt-6 text-[12px] text-[#666666] sm:flex-row sm:items-center">
          <p>© 2026 {siteConfig.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-black">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-black">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-black">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
