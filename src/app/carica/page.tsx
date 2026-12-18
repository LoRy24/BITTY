import { redirect } from "next/navigation";
import { areaFor, requireUser } from "@/lib/auth";

export default async function UploadPage() {
  redirect(areaFor((await requireUser()).role) + "#carica");
}
