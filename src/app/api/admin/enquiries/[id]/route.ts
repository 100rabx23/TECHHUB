import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { enquiryStatusSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = enquiryStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry status." }, { status: 400 });
  }

  const db = await getDb();
  const [updated] = await db
    .update(enquiries)
    .set({ status: parsed.data.status, updatedAt: new Date() })
    .where(eq(enquiries.id, numericId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["ADMIN"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid enquiry ID." }, { status: 400 });
  }

  const db = await getDb();
  const deleted = await db.delete(enquiries).where(eq(enquiries.id, numericId)).returning();
  if (deleted.length === 0) {
    return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
  }

  return NextResponse.json({ success: true });
}
