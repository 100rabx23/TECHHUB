import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy and data handling practices for ${siteConfig.name}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold tracking-widest text-blue-600 uppercase">
          Legal &amp; Governance
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">Effective Date: December 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">1. Information We Collect</h2>
            <p>
              When you submit a contact request, project quote enquiry, service enquiry, career application, or internship registration on {siteConfig.name}, we collect the information you voluntarily provide—such as your name, email address, phone number, organization name, project scope, and message details.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">2. How We Use Information</h2>
            <p>
              We use submitted enquiry data exclusively to respond to your request, prepare technical or commercial proposals, evaluate internship or job applications, prevent automated spam abuse, and improve our service delivery. We never sell or rent personal data to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">3. Security &amp; Data Protection</h2>
            <p>
              Enquiry records are stored in access-controlled PostgreSQL databases protected by authenticated role-based access, encrypted transport (TLS), and hashed network identifiers for rate-limiting. Administrative sessions use signed HTTP-only cookies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">4. Cookies</h2>
            <p>
              We use strictly necessary session cookies for authenticated administrators accessing the internal management console. Public visitors are not tracked with intrusive third-party advertising cookies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-950">5. Data Rights &amp; Contact</h2>
            <p>
              You may request access, correction, or deletion of any enquiry or application data you have submitted by emailing{" "}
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
