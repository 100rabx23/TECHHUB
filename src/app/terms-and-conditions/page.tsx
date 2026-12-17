import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions governing use of ${siteConfig.name} digital properties and service engagements.`,
};

export default function TermsPage() {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Legal &amp; Governance
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-sm text-slate-500">Effective Date: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">1. Acceptance of Terms</h2>
            <p>
              By accessing this website operated by {siteConfig.legalName}, you agree to these Terms &amp; Conditions. Commercial software engineering, consulting, managed cloud services, and training cohorts are governed by separate written Master Services Agreements (MSA) or Statements of Work (SOW).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">2. Demonstration &amp; Reference Showcase</h2>
            <p>
              Portfolio items and case studies explicitly labeled as &ldquo;Demonstration Project&rdquo; or &ldquo;Blueprint&rdquo; illustrate our architectural methodology and technical capabilities and do not represent endorsed claims regarding unrelated third-party brands.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">3. Intellectual Property</h2>
            <p>
              All site copy, visual systems, architecture diagrams, and source templates published on this website remain the intellectual property of {siteConfig.legalName} unless explicitly licensed under a separate client agreement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">4. Acceptable Use</h2>
            <p>
              Automated scraping, spam submissions, unauthorized security probing against live environments without prior written authorization, or attempts to bypass administrative access controls are strictly prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">5. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{" "}
              <a href={`mailto:${siteConfig.email}`} className="text-blue-600 hover:underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
