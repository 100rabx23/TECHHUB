import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { getDatabaseEngineInfo, getDb } from "@/db";

export async function GET() {
  try {
    const db = await getDb();
    await db.execute(sql`SELECT 1`);
    const info = getDatabaseEngineInfo();
    return NextResponse.json({
      ok: true,
      database: info.label,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json(
      { ok: false, error: "Database connectivity check failed." },
      { status: 500 }
    );
  }
}
