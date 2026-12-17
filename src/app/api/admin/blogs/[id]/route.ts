import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { blogPosts } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { blogPostSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = blogPostSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid blog post payload." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [updated] = await db
    .update(blogPosts)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(blogPosts.id, numericId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
  }

  revalidateTag("blogs", "max");
  revalidateTag("blogs", "max");
  revalidatePath("/blog");
  revalidatePath(`/blog/${updated.slug}`);

  return NextResponse.json({ post: updated });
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
    return NextResponse.json({ error: "Invalid post ID." }, { status: 400 });
  }

  const db = await getDb();
  const deleted = await db.delete(blogPosts).where(eq(blogPosts.id, numericId)).returning();
  if (deleted.length === 0) {
    return NextResponse.json({ error: "Blog post not found." }, { status: 404 });
  }

  revalidateTag("blogs", "max");
  revalidatePath("/blog");

  return NextResponse.json({ success: true });
}
