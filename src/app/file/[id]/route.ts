import { currentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { mayDownload, type Material } from "@/lib/materials";
import { readObject } from "@/lib/storage";

export async function GET(
  _request: Request,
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
  const file = await readObject(material.object_key);
  if (!file.Body) return new Response(null, { status: 404 });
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
