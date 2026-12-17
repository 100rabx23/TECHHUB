import { NextResponse } from "next/server";
import { getAllEnquiries } from "@/db/queries";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi(["ADMIN", "EDITOR"]);
  if ("errorResponse" in auth) return auth.errorResponse;

  const items = await getAllEnquiries();
  return NextResponse.json({ enquiries: items });
}
