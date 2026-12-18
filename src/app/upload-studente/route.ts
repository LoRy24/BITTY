import { handleUpload } from "@/lib/upload";

export function POST(request: Request) {
  return handleUpload(request, "studente");
}
