import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getDb } from "@/db";
import { getAllProjects } from "@/db/queries";
import { projects } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";

export async function GET() {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const items = await getAllProjects();
  return NextResponse.json({ projects: items });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project payload." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const [created] = await db.insert(projects).values(parsed.data).returning();

    revalidateTag("projects", "max");
    revalidatePath("/");
    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${created.slug}`);

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Unable to create project. Ensure slug is unique." },
      { status: 400 }
    );
  }
}
