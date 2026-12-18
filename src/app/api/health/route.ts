import { db } from "@/lib/db";
import { checkBucket } from "@/lib/storage";

export const dynamic = "force-dynamic";
export async function GET() {
  try {
    await Promise.all([
      db.query("SELECT 1 FROM materials LIMIT 0"),
      checkBucket(),
    ]);
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "unavailable" }, { status: 503 });
  }
}
