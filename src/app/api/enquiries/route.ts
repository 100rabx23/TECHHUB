import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { sendEnquiryNotificationEmail } from "@/lib/email";
import { checkRateLimit, extractClientIp, hashClientIp, isLikelyBotSubmission } from "@/lib/spam";
import { enquiryCreateSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const ip = extractClientIp(request);
    const ipHash = hashClientIp(ip);
    const rate = checkRateLimit(`enquiry:${ipHash}`, 8, 10 * 60 * 1000);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many submissions received. Please try again in ${rate.retryAfterSec} seconds or email us at info@serabtech.in.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = enquiryCreateSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message || "Please verify the form fields and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const spamCheck = isLikelyBotSubmission({
      website: data.website,
      formStartedAt: data.formStartedAt,
    });

    if (spamCheck.isSpam) {
      return NextResponse.json(
        { error: "Submission rejected by automated spam protection. Please submit normally." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db
      .insert(enquiries)
      .values({
        type: data.type,
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone || "",
        company: data.company || "",
        serviceSlug: data.serviceSlug || "",
        budgetRange: data.budgetRange || "",
        timeline: data.timeline || "",
        subject: data.subject || "",
        message: data.message,
        metadata: data.metadata || {},
        status: "new",
        ipHash,
      })
      .returning();

    try {
      await sendEnquiryNotificationEmail({
        id: created.id,
        type: data.type,
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        serviceSlug: data.serviceSlug,
        budgetRange: data.budgetRange,
        timeline: data.timeline,
        subject: data.subject,
        message: data.message,
      });
    } catch (emailErr) {
      console.error("Email notification dispatch error (enquiry preserved in DB):", emailErr);
    }

    return NextResponse.json(
      {
        success: true,
        id: created.id,
        message:
          "Thank you. Your enquiry has been recorded and routed to our team—we typically respond within one business day.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Enquiry POST error:", error);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }
}
