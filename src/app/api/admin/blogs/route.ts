import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getDb } from "@/db";
import { getAllBlogPosts } from "@/db/queries";
import { blogPosts } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { blogPostSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const posts = await getAllBlogPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await request.json();
    const parsed = blogPostSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid blog post payload." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db.insert(blogPosts).values(parsed.data).returning();

    revalidateTag("blogs", "max");
    revalidatePath("/blog");
    revalidatePath(`/blog/${created.slug}`);

    return NextResponse.json({ post: created }, { status: 201 });
  } catch (error) {
    console.error("Create blog post error:", error);
    return NextResponse.json(
      { error: "Unable to create blog post. Ensure slug is unique." },
      { status: 400 }
    );
  }
}
