import { AccountForm } from "@/components/AccountForm";
import { requireUser } from "@/lib/auth";
export const metadata = { title: "Nuova maestra" };

export default async function Page({
  searchParams,
}: PageProps<"/crea-maestra">) {
  await requireUser("maestra");
  return (
    <AccountForm mode="crea-maestra" error={(await searchParams).errore} />
  );
}
