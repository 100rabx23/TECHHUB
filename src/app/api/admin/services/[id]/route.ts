import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { services } from "@/db/schema";
import { requireAdminApi } from "@/lib/auth";
import { serviceUpdateSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = serviceUpdateSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid service update payload." },
      { status: 400 }
    );
  }

  const db = await getDb();
  const [updated] = await db
    .update(services)
    .set({ ...parsed.data, updatedAt: new Date() })
    .where(eq(services.id, numericId))
    .returning();

  if (!updated) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }

  revalidateTag("services", "max");
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${updated.slug}`);

  return NextResponse.json({ service: updated });
}
