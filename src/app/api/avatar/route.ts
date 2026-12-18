import { currentUser } from "@/lib/auth";
import { readObject } from "@/lib/storage";

export async function GET(request: Request) {
  const user = await currentUser();
  const version = new URL(request.url).searchParams.get("v");
  if (!user?.avatar_id || user.avatar_id !== version)
    return new Response(null, { status: 404 });
  const photo = await readObject("avatar/" + user.avatar_id);
  return new Response(photo.Body?.transformToWebStream(), {
    headers: {
      "Content-Type": "image/webp",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
