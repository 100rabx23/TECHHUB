import type { Metadata } from "next";
import { Briefcase, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { IndiaFlagIcon } from "@/components/ui/IndiaFlagIcon";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/db/queries";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} at ${siteConfig.email} or visit our corporate office in Ghatlodiya, Ahmedabad, Gujarat, India.`,
};

export default async function ContactPage() {
  const services = await getActiveServices();
  const serviceOptions = services.map((s) => ({ slug: s.slug, title: s.title }));
  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        siteConfig.whatsappDefaultMessage
      )}`
    : null;

  return (
    <div>
      <section className="border-b border-white/10 bg-black py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#76b900] uppercase">
            Contact {siteConfig.name}
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
            Let&apos;s Discuss Your Technology Roadmap
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6] sm:text-[17px]">
            Reach our engineering, business, or HR desks directly—or connect with our office in Ahmedabad, Gujarat, India.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f7f7] py-16">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <div className="space-y-3 border border-[#e5e5e5] bg-white p-6">
              <h2 className="text-base font-bold text-[#111111]">Official Email &amp; Channels</h2>

              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3.5 border border-[#efefef] bg-[#fafafa] p-4 transition-colors hover:border-[#76b900]"
              >
                <Mail className="mt-0.5 h-5 w-5 text-[#5a8f00]" />
                <div>
                  <p className="text-xs font-medium text-[#666666]">General &amp; Project Enquiries</p>
                  <p className="text-sm font-bold text-[#111111]">{siteConfig.email}</p>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.hrEmail}`}
                className="flex items-start gap-3.5 border border-[#efefef] bg-[#fafafa] p-4 transition-colors hover:border-[#76b900]"
              >
                <Briefcase className="mt-0.5 h-5 w-5 text-[#5a8f00]" />
                <div>
                  <p className="text-xs font-medium text-[#666666]">HR, Careers &amp; Internships</p>
                  <p className="text-sm font-bold text-[#111111]">{siteConfig.hrEmail}</p>
                </div>
              </a>

              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-start gap-3.5 border border-[#efefef] bg-[#fafafa] p-4 transition-colors hover:border-[#76b900]"
                >
                  <Phone className="mt-0.5 h-5 w-5 text-[#5a8f00]" />
                  <div>
                    <p className="text-xs font-medium text-[#666666]">Phone</p>
                    <p className="text-sm font-bold text-[#111111]">{siteConfig.phone}</p>
                  </div>
                </a>
              )}

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 border border-[#76b900]/40 bg-[#f6fbe9] p-4 transition-colors hover:border-[#76b900]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 text-[#5a8f00]" />
                  <div>
                    <p className="text-xs font-medium text-[#4a6f00]">WhatsApp Instant Desk</p>
                    <p className="text-sm font-bold text-[#111111]">
                      Start a WhatsApp Conversation ›
                    </p>
                  </div>
                </a>
              )}
            </div>

            <div className="space-y-4 border border-[#e5e5e5] bg-white p-6">
              <div className="flex items-center justify-between border-b border-[#efefef] pb-3">
                <h2 className="text-base font-bold text-[#111111]">Registered Office</h2>
                <span className="inline-flex items-center gap-2 rounded-[2px] border border-[#e5e5e5] bg-[#fafafa] px-2.5 py-1 text-xs font-semibold text-[#111111]">
                  <IndiaFlagIcon className="h-3.5 w-5" />
                  <span>{siteConfig.headquarters.country}</span>
                </span>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#555555]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                <address className="not-italic leading-relaxed">
                  <span className="block font-semibold text-[#111111]">
                    {siteConfig.name}
                  </span>
                  <span className="block">{siteConfig.headquarters.line1}</span>
                  <span className="block">{siteConfig.headquarters.line2}</span>
                  <span className="block">{siteConfig.headquarters.line3}</span>
                </address>
              </div>

              <div className="flex items-start gap-3 text-sm text-[#555555]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5a8f00]" />
                <div>
                  <p className="font-semibold text-[#111111]">Business Hours</p>
                  <p>{siteConfig.headquarters.hours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-[#e5e5e5] bg-white p-6 sm:p-8 lg:col-span-7">
            <EnquiryForm
              type="contact"
              serviceOptions={serviceOptions}
              heading="Send Us a Message"
              subheading="Share your inquiry and we will respond within one business day."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
