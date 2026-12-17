import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = projectSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project payload." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [updated] = await db
    .update(projects)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(projects.id, numericId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  revalidateTag("projects", "max");
  revalidateTag("projects", "max");
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath(`/portfolio/${updated.slug}`);

  return NextResponse.json({ project: updated });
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
    return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
  }

  const db = await getDb();
  const deleted = await db.delete(projects).where(eq(projects.id, numericId)).returning();
  if (deleted.length === 0) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }

  revalidateTag("projects", "max");
  revalidatePath("/");
  revalidatePath("/portfolio");

  return NextResponse.json({ success: true });
}
