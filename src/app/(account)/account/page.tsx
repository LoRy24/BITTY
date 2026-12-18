import { redirect } from "next/navigation";
import { areaFor, requireUser } from "@/lib/auth";

export default async function Page() {
  redirect(areaFor((await requireUser()).role));
}
