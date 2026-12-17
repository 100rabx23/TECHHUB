"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/config/site";

export type EnquiryFormType = "contact" | "quote" | "service" | "internship" | "career";

interface EnquiryFormProps {
  type: EnquiryFormType;
  defaultServiceSlug?: string;
  serviceOptions?: { slug: string; title: string }[];
  darkSurface?: boolean;
  submitLabel?: string;
  heading?: string;
  subheading?: string;
}

const budgetOptions = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $40,000",
  "$40,000 – $100,000+",
  "Dedicated Monthly Retainer",
];

const timelineOptions = [
  "Immediate (Within 2 weeks)",
  "1 – 2 Months",
  "3 – 6 Months",
  "Flexible / Exploratory",
];

const internshipTracks = [
  "Full-Stack Web Development (React & Next.js)",
  "Python Programming & Automation",
  "Java Enterprise Development",
  "React Frontend Engineering",
  "UI/UX & Figma Product Design",
  "Cybersecurity & Application Security",
  "University Institutional Cohort Partnership",
];

const careerRoles = [
  "Senior Full-Stack Engineer (Next.js / Node.js)",
  "Mobile Application Engineer (Flutter / React Native)",
  "Cloud & DevOps Architect (AWS / Kubernetes)",
  "Application Security Engineer",
  "UI/UX Product Designer",
  "Technical Mentor (SerabTech Academy)",
  "General / Open Application",
];

export function EnquiryForm({
  type,
  defaultServiceSlug = "",
  serviceOptions = [],
  darkSurface = false,
  submitLabel,
  heading,
  subheading,
}: EnquiryFormProps) {
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [serviceSlug, setServiceSlug] = useState(defaultServiceSlug);
  const [budgetRange, setBudgetRange] = useState("");
  const [timeline, setTimeline] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extraTrackOrRole, setExtraTrackOrRole] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const labelText = darkSurface ? "text-[#d2d2d7]" : "text-[#424245]";
  const inputStyles = darkSurface
    ? "w-full rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6e6e73] focus:border-[#2997ff] focus:outline-none focus:ring-2 focus:ring-[#2997ff]/25"
    : "w-full rounded-xl border border-[#d2d2d7] bg-white px-3.5 py-2.5 text-sm text-[#1d1d1f] placeholder:text-[#86868b] focus:border-[#0071e3] focus:outline-none focus:ring-2 focus:ring-[#0071e3]/20";

  const whatsappUrl = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        `Hello ${siteConfig.name}, I would like to discuss a ${type} enquiry${
          serviceSlug ? ` regarding ${serviceSlug}` : ""
        }.`
      )}`
    : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please share a bit more detail (at least 10 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const metadata: Record<string, string> = {};
      if (type === "internship" && extraTrackOrRole) {
        metadata.track = extraTrackOrRole;
      }
      if (type === "career" && extraTrackOrRole) {
        metadata.role = extraTrackOrRole;
      }

      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          email,
          phone,
          company,
          serviceSlug,
          budgetRange,
          timeline,
          subject:
            subject ||
            (extraTrackOrRole ? `${type.toUpperCase()}: ${extraTrackOrRole}` : ""),
          message,
          metadata,
          website,
          formStartedAt: startedAtRef.current,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || "Unable to submit right now. Please check your entries.");
      } else {
        setSuccessMsg(
          data.message ||
            "Your submission has been saved and routed to our team."
        );
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setBudgetRange("");
        setTimeline("");
        setSubject("");
        setMessage("");
        setExtraTrackOrRole("");
      }
    } catch {
      setErrorMsg("Network error while sending your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-5">
      {(heading || subheading) && (
        <div className="space-y-1.5">
          {heading && (
            <h3 className={`text-xl font-semibold ${darkSurface ? "text-white" : "text-slate-950"}`}>
              {heading}
            </h3>
          )}
          {subheading && (
            <p className={`text-sm ${darkSurface ? "text-slate-300" : "text-slate-600"}`}>
              {subheading}
            </p>
          )}
        </div>
      )}

      {successMsg && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            darkSurface
              ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
              : "border-emerald-200 bg-emerald-50 text-emerald-900"
          }`}
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
          <div>
            <p className="font-medium">Enquiry Received</p>
            <p className="mt-0.5 opacity-90">{successMsg}</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            darkSurface
              ? "border-rose-400/30 bg-rose-500/10 text-rose-200"
              : "border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
          <p>{errorMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`website-${type}`}>Website</label>
          <input
            id={`website-${type}`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`name-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Full Name *
            </label>
            <input
              id={`name-${type}`}
              type="text"
              required
              placeholder="Alex Rivera"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor={`email-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Work or Personal Email *
            </label>
            <input
              id={`email-${type}`}
              type="email"
              required
              placeholder="alex@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputStyles}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`phone-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Phone / WhatsApp Number
            </label>
            <input
              id={`phone-${type}`}
              type="tel"
              placeholder="+1 (555) 012-3456"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputStyles}
            />
          </div>

          <div>
            <label htmlFor={`company-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              {type === "internship"
                ? "University / Institution"
                : type === "career"
                ? "Current Organization / Portfolio URL"
                : "Company / Organization"}
            </label>
            <input
              id={`company-${type}`}
              type="text"
              placeholder={
                type === "internship"
                  ? "State Institute of Technology"
                  : type === "career"
                  ? "github.com/username or Current Role"
                  : "Acme Enterprises"
              }
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={inputStyles}
            />
          </div>
        </div>

        {(type === "quote" || (type === "contact" && serviceOptions.length > 0)) && serviceOptions.length > 0 && (
          <div>
            <label htmlFor={`service-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Primary Service Interest
            </label>
            <select
              id={`service-${type}`}
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              className={inputStyles}
            >
              <option value="" className="text-slate-900">
                Select a service area (optional)
              </option>
              {serviceOptions.map((svc) => (
                <option key={svc.slug} value={svc.slug} className="text-slate-900">
                  {svc.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "quote" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="budget-quote" className={`mb-1.5 block text-xs font-medium ${labelText}`}>
                Estimated Budget Range
              </label>
              <select
                id="budget-quote"
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className={inputStyles}
              >
                <option value="" className="text-slate-900">
                  Select budget range
                </option>
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt} className="text-slate-900">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="timeline-quote" className={`mb-1.5 block text-xs font-medium ${labelText}`}>
                Target Timeline
              </label>
              <select
                id="timeline-quote"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={inputStyles}
              >
                <option value="" className="text-slate-900">
                  Select target timeline
                </option>
                {timelineOptions.map((opt) => (
                  <option key={opt} value={opt} className="text-slate-900">
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {type === "internship" && (
          <div>
            <label htmlFor="track-internship" className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Program / Track Selection
            </label>
            <select
              id="track-internship"
              value={extraTrackOrRole}
              onChange={(e) => setExtraTrackOrRole(e.target.value)}
              className={inputStyles}
            >
              <option value="" className="text-slate-900">
                Choose a training or internship track
              </option>
              {internshipTracks.map((track) => (
                <option key={track} value={track} className="text-slate-900">
                  {track}
                </option>
              ))}
            </select>
          </div>
        )}

        {type === "career" && (
          <div>
            <label htmlFor="role-career" className={`mb-1.5 block text-xs font-medium ${labelText}`}>
              Position / Discipline
            </label>
            <select
              id="role-career"
              value={extraTrackOrRole}
              onChange={(e) => setExtraTrackOrRole(e.target.value)}
              className={inputStyles}
            >
              <option value="" className="text-slate-900">
                Select target role
              </option>
              {careerRoles.map((role) => (
                <option key={role} value={role} className="text-slate-900">
                  {role}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor={`message-${type}`} className={`mb-1.5 block text-xs font-medium ${labelText}`}>
            {type === "internship"
              ? "Your Background, Skills & Preferred Cohort Dates *"
              : type === "career"
              ? "Experience Summary, Tech Stack & Links (GitHub / LinkedIn) *"
              : "Project Requirements & Goals *"}
          </label>
          <textarea
            id={`message-${type}`}
            rows={4}
            required
            placeholder={
              type === "quote"
                ? "Describe your target users, core features, integrations, and security or cloud preferences..."
                : type === "internship"
                ? "Share your current semester/degree, programming experience, and whether you are applying individually or for a university cohort..."
                : type === "career"
                ? "Tell us about systems you have built, your primary stack, and link your GitHub or portfolio..."
                : "Tell us what you are looking to build, modernize, or secure..."
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={inputStyles}
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-[2px] bg-[#76b900] px-6 py-2.5 text-sm font-bold text-black transition-colors hover:bg-[#68a300] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                {submitLabel ||
                  (type === "quote"
                    ? "Submit Quote Request"
                    : type === "internship"
                    ? "Apply for Academy Track"
                    : type === "career"
                    ? "Submit Application"
                    : "Send Enquiry")}
              </>
            )}
          </button>

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition-colors ${
                darkSurface
                  ? "border-white/15 text-[#d2d2d7] hover:bg-white/10"
                  : "border-[#d2d2d7] text-[#1d1d1f] hover:bg-[#f5f5f7]"
              }`}
            >
              <MessageCircle className="h-4 w-4 text-[#76b900]" />
              WhatsApp Direct
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
