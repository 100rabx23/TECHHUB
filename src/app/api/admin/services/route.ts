import { NextResponse } from "next/server";
import { getAllServices } from "@/db/queries";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const items = await getAllServices();
  return NextResponse.json({ services: items });
}
