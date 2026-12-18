import { redirect } from "next/navigation";

export function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value : "";
}

export function formError(page: string, message: string): never {
  redirect(page + "?errore=" + encodeURIComponent(message));
}
