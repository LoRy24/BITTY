import sharp from "sharp";
import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { mayDownload, type Material } from "@/lib/materials";
import { readObject } from "@/lib/storage";

export async function GET(
  request: Request,
  { params }: RouteContext<"/file/[id]">,
) {
  const user = await currentUser();
  if (!user)
    return new Response(null, { status: 303, headers: { Location: "/login" } });
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) > 2147483647)
    return new Response(null, { status: 404 });
  const { rows } = await db.query<Material>(
    "SELECT * FROM materials WHERE id = $1",
    [id],
  );
  const material = rows[0];
  if (!material) return new Response(null, { status: 404 });
  if (!mayDownload(user, material))
    return new Response("Accesso negato.", { status: 403 });
  const preview = new URL(request.url).searchParams.get("anteprima") === "1";
  if (preview && material.kind !== "galleria")
    return new Response(null, { status: 404 });
  const file = await readObject(material.object_key);
  if (!file.Body) return new Response(null, { status: 404 });
  if (preview) {
    // Solo immagini ricodificate possono essere mostrate direttamente nel browser.
    const bytes = await file.Body.transformToByteArray();
    const image = sharp(bytes, { limitInputPixels: 60_000_000 });
    const metadata = await image.metadata().catch(() => null);
    if (!metadata || !["jpeg", "png", "webp", "gif"].includes(metadata.format))
      return new Response(null, { status: 415 });
    const thumbnail = await image.rotate().resize(680, 340).webp().toBuffer();
    return new Response(new Uint8Array(thumbnail), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  }
  return new Response(file.Body.transformToWebStream(), {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition":
        "attachment; filename*=UTF-8''" +
        encodeURIComponent(material.filename).replace(
          /['()*]/g,
          (c) => "%" + c.charCodeAt(0).toString(16),
        ),
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
