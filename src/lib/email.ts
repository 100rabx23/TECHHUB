import nodemailer from "nodemailer";

export interface EnquiryEmailPayload {
  id: number;
  type: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  serviceSlug?: string;
  budgetRange?: string;
  timeline?: string;
  subject?: string;
  message: string;
}

export async function sendEnquiryNotificationEmail(
  payload: EnquiryEmailPayload
): Promise<{ delivered: boolean; mode: "smtp" | "logged" }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true";
  const from = process.env.SMTP_FROM || "SerabTech <no-reply@serabtech.in>";
  const to = process.env.ENQUIRY_NOTIFY_EMAIL || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@serabtech.in";

  if (!host || !user || !pass) {
    console.info(
      `[Email:DevLog] Enquiry #${payload.id} (${payload.type}) from ${payload.name} <${payload.email}> saved to PostgreSQL. Configure SMTP_* env vars to enable outbound SMTP delivery.`
    );
    return { delivered: false, mode: "logged" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const subjectLine = `[SerabTech ${payload.type.toUpperCase()}] ${
    payload.subject || payload.serviceSlug || "New Website Enquiry"
  } — ${payload.name}`;

  const textBody = [
    `Enquiry ID: #${payload.id}`,
    `Type: ${payload.type}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.company ? `Company: ${payload.company}` : null,
    payload.serviceSlug ? `Service: ${payload.serviceSlug}` : null,
    payload.budgetRange ? `Budget: ${payload.budgetRange}` : null,
    payload.timeline ? `Timeline: ${payload.timeline}` : null,
    "",
    "Message:",
    payload.message,
  ]
    .filter(Boolean)
    .join("\n");

  await transporter.sendMail({
    from,
    to,
    replyTo: payload.email,
    subject: subjectLine,
    text: textBody,
  });

  return { delivered: true, mode: "smtp" };
}
